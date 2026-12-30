# The Latin K 2027 website

Static HTML, CSS and JavaScript site for The Latin K 2027. Ready to host on Cloudflare Pages or GitHub Pages.

## Folder layout

- `index.html`, `tickets.html`, `partner.html`, `faqs.html`, `404.html`
- `zh/` Chinese pages
- `css/` styles
- `js/` scripts
- `assets/` fonts, images and video used by the site
- `partners-benefits/` partner benefits PDF

Unused source images are not included.

## Preview locally

```bash
cd latink-website
python3 -m http.server 8080
```

Open http://localhost:8080

## Upload to GitHub

1. Create an empty GitHub repository.
2. Open Add file, then Upload files.
3. Drag the whole `latink-website` folder into the upload box so the folders stay intact.
4. Commit the upload.

GitHub browser uploads accept up to 100 files at a time. This site is under that limit.

## Cloudflare Pages

1. Create a Pages project.
2. Upload this folder, or connect the repo and leave the output directory as `/`.
3. No build command is required.
4. After the domain is live, replace `https://latink.hk` in the HTML, `sitemap.xml`, `robots.txt` and `llms.txt`.

## Current content notes

- Buy Tickets links to https://www.mexcham.hk/
- Ticket prices: one-day HK$80, weekend HK$140 per adult; children under 13 enter free; workshops are independent of the entrance fee and workshop prices are TBC
- 2027 programme is coming soon, except the Day 1 opening ceremony
- Chinese pages are Traditional Chinese versions of the English pages
- Partner form opens the visitor's email app to info@mexcham.hk and connect@louderglobal.com
- Partner rates and benefits follow partners-benefits/partners-benefits-the-latin-k-2026.pdf
- Food and Business are open all day during festival hours
- Hero video: YouTube `uhXfDTUSeTI`
