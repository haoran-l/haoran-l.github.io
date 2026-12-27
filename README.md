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
with the changed files. Versions are based on file contents, including the
CV-only stylesheet and PDF.js modules. Replacing the PDF alone needs no build.
