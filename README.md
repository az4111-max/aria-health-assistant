# Aria: AI Health Assistant (2030 simulation)

A design prototype for **Health AI Protocols · Design Thinking** (NYU Shanghai, Fall 2026).
Team: Celina Hong, Abigail Zhang, Irene Zou.

Aria is a simulated health assistant that tests a *trust protocol*: no sycophancy, a visible confidence meter, "unknown is not no", red-flag screening with consent-based escalation, and a double-check before declining emergency care.

> This is a student design prototype. It is **not medical advice** and must not be used for real health decisions. The 911 call and texts are simulated.

## Try it
- **Live app:** see the link in the repository's About section.
- Two test users are built in: **Alex** (default) and **Alex 2.0** (asthma, breathing strain on wearables), under *Settings → Test user*.
- Step-by-step demo scripts that reach the match results: [`demo-scripts.md`](demo-scripts.md).

## Modes
- **AI mode:** open-ended chat through NYU's Portkey AI gateway (`/api/chat`). The API key lives only on the server.
- **Standard mode:** a scripted, rule-based questionnaire. Aria falls back to it automatically if the AI service is unavailable.

## Run your own copy
1. Import this repo into [Vercel](https://vercel.com) (no build settings needed).
2. In *Settings → Environment Variables*, set `PORTKEY_API_KEY` and `PORTKEY_MODEL` (a model slug from your Portkey Model Catalog, e.g. `@openai/gpt-4o-mini`). `PORTKEY_CONFIG` is optional.
3. Redeploy.

## Files
- `index.html`: the whole app (single file).
- `api/chat.js`: serverless relay to the Portkey gateway, with a basic rate limit.
- `demo-scripts.md`: demo walkthroughs for Alex and Alex 2.0.
