# Aarachitt Ventures Pvt Ltd — Website

**Build Brands. Generate Growth. Create Impact.**

An interactive, animated single-page site inspired by the editorial elegance of
tresmarescapital.com and the modern, product-led polish of graphite.com — with
real 3D (Three.js) and motion (GSAP).

## Files
- `index.html` — markup & all sections
- `styles.css` — full dark design system, layout & animations
- `script.js` — 3D hero, scroll animations, gamified services, AI co-pilot, forms

## Run it
Just open `index.html` in a browser. (For the web fonts, 3D library and GSAP to
load, you need an internet connection — they come from public CDNs.)

For a local server (recommended):
```bash
cd avpl-website
python3 -m http.server 8080
# visit http://localhost:8080
```

Or deploy the folder to any static host (Netlify, Vercel, GitHub Pages, etc.).

## Features
- **3D hero** — animated wireframe icosahedrons + a 900-point particle field that
  follows the mouse (Three.js, auto-pauses off-screen).
- **Kinetic hero headline** with staggered reveal + scroll parallax (GSAP).
- **Custom cursor**, magnetic buttons, tilt cards, scroll-progress bar.
- **Gamified Services** — 14 expandable cards with a "Services explored: X/14"
  progress bar; exploring all 14 unlocks a conversion CTA.
- **Impact section** — animated stat counters + tabbed tiles (Brands /
  Institutions / Ventures) with hover-reveal story snippets.
- **AI Marketing Co-Pilot** — chat widget with pre-seeded prompts. Works in a
  smart demo mode out of the box; add an OpenAI key (gear icon) for live GPT
  answers. The key is stored only in the browser's localStorage.
- **Contact form** that composes a mailto draft.
- Fully **responsive** + respects `prefers-reduced-motion`.

## Customising
- **Colours / fonts:** edit the CSS variables in the `:root` block of `styles.css`.
- **Services / clients:** edit the `SERVICES` and `IMPACT` arrays at the top of `script.js`.
- **AI behaviour:** edit the `SYSTEM` prompt string in `script.js`.
- **Contact email:** change `hello@aarachittventures.com` in `script.js`.
- **AI key for production:** rather than asking each visitor for a key, proxy the
  OpenAI call through your own backend and point the `ENDPOINT` in `callOpenAI` at it.

## Notes / next steps (from the brief)
- Swap placeholder social links in the footer for real URLs.
- Add real logos for clients/institutions if available.
- Add real metrics (events run, campaigns delivered) to the counters.
- Add favicon + OG image.
