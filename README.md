# Disentangle Lab — Research Website

Static bilingual (`ES` / `EN`) research website for **Disentangle Lab** (`https://disentanglelab.com`), led by **Maria Contreras**, designed with a strict monochrome technical-drawing system (`#FFFFFF`, `#0A0A0A`, and greys with inverted dark mode).

## Key Features

- **Strict Monochrome Technical Drawing System:** `1px` hairline rules, visible 48px drafting grid, zero shadows, zero rounded corners, and `Invert` dark mode (`data-theme="dark"`).
- **Scroll-Driven "From Knot to Grid" SVG:** Bezier threads and knot nodes in `FIG. 01` interpolate continuously into an orthogonal grid on scroll.
- **Shape-Differentiated Experiment Log:** Tracks `REPLICATED` (solid fill), `IN PROGRESS` (solid outline), and `FAILED` (dashed outline) runs paired with **Decision / Takeaway** blocks drawn directly from the 8 research repositories under `https://github.com/Disentangle-Lab`.
- **Verified Publications & Artifacts:** Links directly to `arXiv:2607.00185`, `arXiv:2606.23943`, permanent Zenodo DOIs, Apache-2.0 / open-licensed repositories, Hugging Face DOIs, and the live Khipu Structural Graph Explorer.

## Deploying on Vercel (`disentanglelab.com`)

1. Import this repository in **Vercel** (`Add New → Project`).
2. Leave **Framework Preset** as `Other` (no build command needed; root directory `./`).
3. In Vercel **Project Settings → Domains**, add `disentanglelab.com` (and `www.disentanglelab.com`) and copy the DNS records Vercel provides to your domain registrar.

## Files

- `index.html` — Semantic layout, canonical/Open Graph tags, marginalia columns, and scroll-reactive SVG plate.
- `css/styles.css` — Monochrome light/inverted theme variables, WCAG AA metadata contrast (`>= 0.75rem`), and technical tables.
- `js/data.js` — Verified Disentangle Lab bilingual catalog (`ES`/`EN`), experiment log, arXiv/Zenodo publications, and 8 repositories.
- `js/app.js` — Scroll-driven SVG Bezier interpolation, theme switcher, bilingual state, filters, and BibTeX actions.
- `assets/` — Lab knot emblem (`disentangle-knot.jpg`) and social card banner (`disentangle-banner.jpg`).
- `robots.txt` & `sitemap.xml` — Search indexing configuration for `https://disentanglelab.com/`.
