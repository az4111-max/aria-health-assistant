// Cloudflare Worker: relays Aria's chat to Google Gemini. The API key never reaches the browser.
// Settings > Variables and Secrets:
//   GEMINI_API_KEY (Secret, required)   a Google AI Studio API key
//   GEMINI_MODEL   (Text, optional)     defaults to gemini-3.5-flash-lite
const ALLOWED = ['https://az4111-max.github.io'];
const hits = new Map(); const LIMIT = 40, WINDOW_MS = 3600000;

function cors(origin) {
  return { 'Access-Control-Allow-Origin': ALLOWED.includes(origin) ? origin : ALLOWED[0],
           'Access-Control-Allow-Methods': 'GET, POST, OPTIONS', 'Access-Control-Allow-Headers': 'content-type',
           'Vary': 'Origin' };
}
function json(obj, status, h) { return new Response(JSON.stringify(obj), { status, headers: { ...h, 'content-type': 'application/json' } }); }
function extractJson(text) {
  const t = String(text || '').replace(/^```(?:json)?\s*|\s*```$/g, '').trim();
  try { return JSON.parse(t); } catch {}
  const a = t.indexOf('{'), b = t.lastIndexOf('}');
  if (a >= 0 && b > a) { try { return JSON.parse(t.slice(a, b + 1)); } catch {} }
  return null;
}

export default {
  async fetch(req, env) {
    const origin = req.headers.get('Origin') || '', h = cors(origin);
    if (req.method === 'OPTIONS') return new Response(null, { headers: h });
    const ready = !!env.GEMINI_API_KEY;
    if (req.method === 'GET') return json({ ready }, 200, h);
    if (req.method !== 'POST') return json({ error: 'method' }, 405, h);
    if (!ALLOWED.includes(origin)) return json({ error: 'forbidden' }, 403, h);
    if (!ready) return json({ error: 'not_configured' }, 503, h);

    const ip = req.headers.get('CF-Connecting-IP') || 'unknown', now = Date.now();
    const list = (hits.get(ip) || []).filter(t => now - t < WINDOW_MS);
    if (list.length >= LIMIT) return json({ error: 'rate_limited' }, 429, h);
    list.push(now); hits.set(ip, list);

    let body; try { body = await req.json(); } catch { return json({ error: 'bad_request' }, 400, h); }
    const messages = Array.isArray(body && body.messages) ? body.messages.slice(-40) : null;
    if (!messages || JSON.stringify(messages).length > 120000) return json({ error: 'bad_request' }, 400, h);

    const headers = { 'content-type': 'application/json', 'authorization': 'Bearer ' + env.GEMINI_API_KEY };
    try {
      const r = await fetch('https://generativelanguage.googleapis.com/v1beta/openai/chat/completions', {
        method: 'POST', headers,
        body: JSON.stringify({ model: env.GEMINI_MODEL || 'gemini-3.5-flash-lite', max_tokens: 6000,
          messages: [{ role: 'system', content: 'Reply with a single JSON object only, no prose and no code fences.' },
            ...messages.map(m => ({ role: m.role === 'assistant' ? 'assistant' : 'user', content: String(m.content) }))] })
      });
      const data = await r.json();
      if (!r.ok) return json({ error: 'upstream_error', status: r.status, detail: (Array.isArray(data) ? data[0] : data)?.error?.message }, 502, h);
      const obj = extractJson(data.choices && data.choices[0] && data.choices[0].message && data.choices[0].message.content);
      return obj ? json(obj, 200, h) : json({ error: 'invalid_json' }, 502, h);
    } catch (e) { return json({ error: 'upstream_error' }, 502, h); }
  }
};
