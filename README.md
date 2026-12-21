# Vaishnavi Jadhav — a hand-drawn sea-chart portfolio

An interactive portfolio drawn as a nautical explorer's chart: six projects,
each an island you sail to and land on. Light-mode, hand-drawn SVG art,
React + Vite + TypeScript. No photos, no 3D models.

## Run it

```bash
npm install
npm run dev        # local dev server
npm run lint       # ESLint (flat config in eslint.config.js)
npm run typecheck  # tsc --noEmit
npm run build      # typecheck + production build into dist/
npm run preview    # serve the production build
npm run fetch:repos  # optional, manual: refresh src/data/repos.generated.json
                     # from the GitHub API (never runs during `npm run build`)
```

## Make it yours (edit these two files)

- `src/data/profile.ts` — name, bio, education, certifications, skills, socials.
- `src/data/projects.ts` — every island: copy, highlights, tech stack, links,
  headline stat, and map placement (`map.x / map.y` are centre coordinates in
  the 2400×1500 chart world). Adding a GitHub/demo URL for CodeSync there
  makes its card buttons appear automatically — it's currently "on request".

## Résumé link

Drop your PDF at `public/resume.pdf` (it overwrites the placeholder) and the
"Résumé" buttons will serve it at `/resume.pdf`.

## Modes

- **Chart** — free pan/zoom sea chart (drag, wheel, pinch, keyboard) with a
  minimap and live coordinates/zoom readout. Click an island to land: the
  boat sails over, the camera glides in, a paper card opens, and the island
  earns a "Charted ✓" stamp (saved in localStorage). The ⚓ tally in the
  header opens the **Voyage Log**; the speaker button plays gentle generated
  ocean sound (off until you turn it on).
- **Tour** — scroll-guided voyage; the chart camera sails to each island as
  its card comes into view.
- **Index** — all six islands grouped by coast; also the mobile/keyboard
  friendly path.

## Deploy on Vercel

Settings live in `vercel.json` (Vite preset), so a dashboard import just
needs the defaults confirmed:

- **Framework Preset:** Vite
- **Build Command:** `npm run build`
- **Output Directory:** `dist`
- **Install Command:** `npm install`
- **Environment variables:** none — the site makes no GitHub API calls at
  build or runtime. (`GITHUB_TOKEN` in `.env.example` is only for the
  manual local `npm run fetch:repos`; never set it on Vercel.)

`vercel.json` also adds the SPA fallback rewrite (`/(.*)` → `/index.html`
for unknown paths; real files like `/resume.pdf`, `/og.png` and
`/assets/*` are still served directly), security headers (CSP allowing
Google Fonts + the GitHub avatar host), and immutable caching for hashed
`/assets/*` files.

CLI alternative (from this repo root):

```bash
npm install -g vercel   # or use npx vercel
vercel link             # link this folder to a Vercel project
vercel                  # preview deployment
vercel --prod           # production deployment
```

Note: `public/resume.pdf` currently ships as a placeholder — replace it
with the real résumé before sharing the link. After the first production
deploy, set `og:url` in `index.html` to the production domain and make
`og:image` absolute (there is a TODO comment next to it).

Deploy `dist/` anywhere static (Vercel, Netlify, GitHub Pages).
Design tokens live in `src/index.css` (`--paper`, `--ink`, `--copper`, …).
