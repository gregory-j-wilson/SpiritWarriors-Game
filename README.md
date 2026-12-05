# SpiritWarriors : THE GAME

A choose-your-adventure game through **SpiritWarriors, Volume One** (Episodes 1–10), by Gregory John Wilson.

Pick a warrior (John, Marcus, Caleb, Daniel or Ronnie). The story is told from that warrior's point of view. When a lie rises up like a dark tower, sword cards rise from the bottom of the screen, each one a verse (NKJV). One card is the sharpest sword for that moment. The others earn partial credit, and the game explains why the best one cuts deepest.

## Stack

- React 18 + Vite
- Netlify Functions + **Netlify Blobs** for accounts and saved progress (`netlify/functions/api.mjs`)
- Guests save to the browser's localStorage. A new account takes over any guest progress on that device.
- Theme song: `public/audio/spirit-warriors-theme.mp3` (toggle in the top bar, with volume)

## Deploy on Netlify

1. In Netlify: **Add new site → Import from GitHub →** `SpiritWarriors-Game`.
2. Build settings come from `netlify.toml` (`npm run build`, publish `dist`, functions in `netlify/functions`).
3. Deploy. Netlify Blobs needs no setup. A token-signing secret is created in the `sw-meta` store on first use (or set `SW_TOKEN_SECRET` in environment variables if you prefer).

Local dev: `npm install`, then `npx netlify dev` (for the API) or `npm run dev` (guest mode only).

## Story files

`src/story/ep1.js` … `ep10.js`: each episode has a shared closing and one route per warrior. Step types:

- `scene`: paragraphs (`*text*` renders italic)
- `choice`: options with result paragraphs and `light`
- `battle`: `foe`, `lie`, and four `cards` with `tier` 1–4 (1 = best) and a `why`

Scripture taken from the New King James Version®. Copyright © 1982 by Thomas Nelson. Used by permission. All rights reserved.
