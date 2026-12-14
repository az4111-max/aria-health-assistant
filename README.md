# Aria: AI Health Assistant (2030 simulation)

A design prototype for **Health AI Protocols · Design Thinking** (NYU Shanghai, Fall 2026).
Team: Celina Hong, Abigail Zhang, Irene Zou.

Aria is a simulated health assistant that tests a *trust protocol*: no sycophancy, a visible confidence meter, "unknown is not no", red-flag screening with consent-based escalation, and a double-check before declining emergency care.

> This is a student design prototype. It is **not medical advice** and must not be used for real health decisions. The 911 call and texts are simulated.

## Try it
- **Live app:** https://az4111-max.github.io/aria-health-assistant/
- Two test users are built in: **Alex** (default) and **Alex 2.0** (asthma, breathing strain on wearables), under *Settings → Test user*.
- Step-by-step demo scripts that reach the match results: [`demo-scripts.md`](demo-scripts.md).

## Modes
- **AI mode:** open-ended chat powered by Google Gemini (gemini-3.5-flash-lite), through a small Cloudflare Worker relay (`cloudflare/worker.js`). The API key lives only in the Worker, never in the page.
- **Standard mode:** a scripted, rule-based questionnaire. Aria falls back to it automatically if the AI service is unavailable.

## Run your own copy
1. Fork this repo and enable GitHub Pages (Settings → Pages → Deploy from branch `main`, root).
2. Create a Cloudflare Worker, paste in `cloudflare/worker.js`, and change `ALLOWED` to your Pages address.
3. In the Worker's *Settings → Variables and Secrets*, add a secret `GEMINI_API_KEY` (free from Google AI Studio).
4. In `index.html`, set `ARIA_API` to your Worker's URL.

## Files
- `index.html`: the whole app (single file).
- `cloudflare/worker.js`: Cloudflare Worker relay to Gemini, limited to this site, with a basic rate limit.
- `demo-scripts.md`: demo walkthroughs for Alex and Alex 2.0.
