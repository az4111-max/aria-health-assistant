// Vercel serverless function: forwards Aria's chat to the Portkey AI gateway.
// Set these in Vercel > Project > Settings > Environment Variables:
//   PORTKEY_API_KEY  (required)  your NYU Portkey API key
//   PORTKEY_MODEL    (required)  model slug from the Portkey Model Catalog, e.g. "@openai/gpt-4o-mini"
//   PORTKEY_CONFIG   (optional)  a Portkey config id, e.g. for A/B tests or fallbacks
const hits = new Map(); // best-effort per-IP rate limit
const LIMIT = 40, WINDOW_MS = 60 * 60 * 1000;

function extractJson(text) {
  const t = String(text || '').replace(/^```(?:json)?\s*|\s*```$/g, '').trim();
  try { return JSON.parse(t); } catch {}
  const a = t.indexOf('{'), b = t.lastIndexOf('}');
  if (a >= 0 && b > a) { try { return JSON.parse(t.slice(a, b + 1)); } catch {} }
  return null;
}

module.exports = async (req, res) => {
  const ready = !!(process.env.PORTKEY_API_KEY && process.env.PORTKEY_MODEL);
  if (req.method === 'GET') return res.status(200).json({ ready });
  if (req.method !== 'POST') return res.status(405).end();
  if (!ready) return res.status(503).json({ error: 'not_configured' });

  const ip = (req.headers['x-forwarded-for'] || '').split(',')[0] || 'unknown';
  const now = Date.now(), h = (hits.get(ip) || []).filter(t => now - t < WINDOW_MS);
  if (h.length >= LIMIT) return res.status(429).json({ error: 'rate_limited' });
  h.push(now); hits.set(ip, h);

  const messages = Array.isArray(req.body && req.body.messages) ? req.body.messages.slice(-40) : null;
  if (!messages || JSON.stringify(messages).length > 120000) return res.status(400).json({ error: 'bad_request' });

  const headers = { 'content-type': 'application/json', 'x-portkey-api-key': process.env.PORTKEY_API_KEY };
  if (process.env.PORTKEY_CONFIG) headers['x-portkey-config'] = process.env.PORTKEY_CONFIG;
  try {
    const r = await fetch('https://api.portkey.ai/v1/chat/completions', {
      method: 'POST', headers,
      body: JSON.stringify({
        model: process.env.PORTKEY_MODEL,
        max_tokens: 1500,
        messages: [{ role: 'system', content: 'Reply with a single JSON object only, no prose and no code fences.' },
          ...messages.map(m => ({ role: m.role === 'assistant' ? 'assistant' : 'user', content: String(m.content) }))]
      })
    });
    const data = await r.json();
    if (!r.ok) return res.status(502).json({ error: 'upstream_error', status: r.status });
    const obj = extractJson(data.choices && data.choices[0] && data.choices[0].message && data.choices[0].message.content);
    if (!obj) return res.status(502).json({ error: 'invalid_json' });
    return res.status(200).json(obj);
  } catch (e) {
    return res.status(502).json({ error: 'upstream_error' });
  }
};
