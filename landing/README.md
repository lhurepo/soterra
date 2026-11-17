# Soterra landing page

The public page for Soterra: the disaster hotline and its companion app, the Marina Earthquake demo told on a
scroll-driven clock, what counts as a source, how it's built, the team. The copy follows the 2-minute pitch in
`docs/PITCH.md`. Light theme from the iOS app's palette. Static site built with Vite, GSAP (ScrollTrigger) and
self-hosted fonts (Outfit for display, Atkinson Hyperlegible Next and Mono for text and timestamps).

## Run it

```bash
cd landing
npm ci
npm run dev       # http://localhost:5173
npm run build     # writes dist/
npm run preview   # serves dist/ on http://localhost:4173
```

## Deploy on Netlify

Connect the GitHub repo in Netlify and set **Base directory** to `landing`. Netlify then reads
`landing/netlify.toml` (build command `npm run build`, publish directory `dist`, Node 22) and needs nothing else.

Without connecting the repo: run `npm run build` and drag `landing/dist` onto the Netlify deploys page, or use
`npx netlify-cli deploy --dir=dist --prod` from `landing/`.

`og:image` uses Netlify's `URL` build variable for an absolute link. Manual drag-and-drop deploys don't set it,
so social previews only show the image on Git-connected builds.

## What's where

| Path | What |
| --- | --- |
| `index.html` | All copy and markup. Every claim follows `docs/PITCH.md` and the code it describes |
| `src/styles.css` | Tokens (brand palette from `docs/soterra-brand-package/colors/`, light theme from `ios/Soterra/DesignSystem/Palette.swift`) and layout |
| `src/main.js` | Copy button, hero motion, the scroll-driven minute (desktop) and the list fallback |
| `public/brand/` | Logos and icons copied from `docs/soterra-brand-package/` (04-mist on the light page) |
| `public/stack/` | Official logos of the stack, from each company's own brand assets (see below) |
| `public/og.png` | 1200×630 social card, rendered from HTML with the brand fonts |
| `.claude/skills/` | Landing-page skills used while building this page (see below) |

## Behavior

- Desktop (at least 861 px wide and 620 px tall) with motion allowed: the minute section sticks and scrolling
  runs the clock from 0:00 to 2:30; the phone, captions and copy follow it.
- Phones and Reduce Motion: the steps read top to bottom, each with its own phone screen; the rail sticks under
  the top bar and its clock follows the step in view.
- Without JavaScript everything is still readable; only the clock rail is hidden.

## Content rules

- The Marina Earthquake, its agencies and all posts are fictional demo data and are labeled as simulated.
- No invented users, partners, metrics or latency figures. The Kerr County and ProPublica facts come from
  `docs/PITCH.md`.
- Keep "In danger? Call 911" and the footer line: "Soterra shares official information. It does not replace
  emergency services."
- The phone number is not printed on the page; the "Call Soterra" buttons link to it with `tel:`.

## Stack logos in `public/stack/`

Trademarks of their owners, used unmodified to say what Soterra is built with (Convex's file has its empty
margin trimmed with the `viewBox`; the Claude wordmark's text colour is set to `#141413`):

| File | Source |
| --- | --- |
| `cartesia.svg` | `cartesia-logo-primary.svg` from [cartesia.ai/brand](https://cartesia.ai/brand) |
| `convex.svg` | `Logos/SVG/logo-color.svg` from [convex.dev/brand](https://www.convex.dev/brand) (`/resources/logos.zip`) |
| `apify.svg` | `/img/apify-logo/wordmark.svg` from [apify.com](https://apify.com) (the press kit is a Google Drive folder) |
| `claude.svg` | The Claude wordmark from [claude.com](https://claude.com) |

## Skills in `.claude/skills/`

Downloaded for this page and read before use:

- `landing-page-generator` from [alirezarezvani/claude-skills](https://github.com/alirezarezvani/claude-skills)
  (product-team), with its reference files; the Python scaffolder was left out.
- `antigravity-design-expert` from [sickn33/agentic-awesome-skills](https://github.com/sickn33/agentic-awesome-skills),
  standing in for "claude-skills-landing" (GSAP and 3D CSS), whose source page could not be fetched.
- `gsap-animation` from [qdhenry/claude-command-suite](https://github.com/qdhenry/claude-command-suite); a
  frontmatter header was added so Claude Code loads it.

"Landing Page Creator" (`kuse-ai/kuse-skills`) is listed on claudemarketplaces.com, but its GitHub repository
returns "not found", so it isn't included.
