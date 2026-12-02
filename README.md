# foloi.gr

Static site (HTML/CSS/JS). Host on Cloudflare Pages: framework preset "None", build command empty, output directory `/`.

## Before going live
1. Replace `YOUR_WEB3FORMS_ACCESS_KEY` in `contact.html` with your Web3Forms key.
2. Replace `assets/logo.png` and `assets/hero.jpg` with the original high-resolution files.

## Editing content
- Products: `data/products.json`; Ισολογισμοί (PDFs): `data/documents.json` and `assets/uploads/`. Both can be edited through Pages CMS (`.pages.yml`).
- To preview locally run `python3 -m http.server` in this folder (the pages load JSON, so they won't work from a double-click).
