# Haoran Liu — Academic Homepage

A portable, dependency-free academic website designed for GitHub Pages.

## Structure

- `index.html` — concise main home page
- `cv.html` — dedicated CV viewer
- `research.html` — research and working papers
- `zh/index.html` — redirect for legacy Chinese homepage links
- `assets/` — shared styles, scripts, and imagery

## Updating the CV

Replace `assets/docs/Haoran_Liu_CV.pdf` in place. The page renders all pages
directly from this file; Open PDF and Download use the same source. Preview
over HTTP, not file://. Mozilla PDF.js 6.5.438 is bundled in `assets/js/pdfjs/`
(Apache-2.0, legacy minified modules renamed from .mjs to .js).

## Local preview

Serve the repository root with any static HTTP server. No build step is required.

## Publishing

The site uses relative URLs and is published through GitHub Pages from the repository's `main` branch.

Before committing CSS or JavaScript changes, run `node scripts/version-assets.mjs`,
then `node scripts/version-assets.mjs --check`. Commit the updated references
with the changed files. Versions include the CSS, scripts, PDF.js modules,
local fonts and responsive image references. Replacing the PDF alone needs no build.

## Images and fonts

The original photos are the source of truth. After changing a banner, logo or
grid cover, run `node scripts/build-previews.cjs` (Sharp and jpegtran required)
before refreshing versions. Keep the crop geometry in sync with academic.css.
The album itself loads original JPEGs, starting with the current frame.

The site serves Source Sans 3, Source Serif 4 and Crimson Pro locally (Google
Fonts Latin WOFF2). The icon fonts are WOFF2 subsets of Academicons 1.9.4
(E9D4, E9D9, E916) and Font Awesome Free 6.4.2 (solid F0E0, F028; brands
F0E1). Licenses and attribution are included in `assets/fonts`.
