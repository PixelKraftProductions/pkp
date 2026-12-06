# QRScan website

This folder is a buildless GitHub Pages site. Publish the `site/` folder as the Pages source, or copy its contents to the repository root if your Pages workflow expects root files.

Pages setup: GitHub repository → Settings → Pages → Deploy from a branch → select the branch and `/site` folder when available.

Pages included:

- `index.html` — animated landing page
- `how-to-use.html` — scanner and QR creation walkthrough
- `faq.html` — expandable FAQ
- `about.html` — QRScan and Pixel Kraft Productions
- `contact.html` — contact form that links to the official PKP page
- `privacy.html` and `terms.html` — product policy pages

The theme toggle persists in `localStorage`, and all pages share `styles.css`, `script.js`, and the small `layout.js` header/footer injector.
