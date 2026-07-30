# Byteraft Limited — company website

The marketing site for **Byteraft Limited**, a software studio based in Hong Kong. Single
self-contained `index.html` (no build step, no dependencies, no external requests) designed
for **GitHub Pages**, plus a static `privacy.html`.

**Live domain:** https://www.byteraft.io

## What's here

| File | Purpose |
|------|---------|
| `index.html` | The whole site — HTML, CSS and JS inline. |
| `assets/og.svg` | Social share image (Open Graph / Twitter). |
| `assets/alpha-air-*.jpg` | Real Alpha AIR photos for the IT9 case study. |
| `CNAME` | GitHub Pages custom domain (`www.byteraft.io`). |
| `robots.txt`, `sitemap.xml` | SEO. |
| `404.html` | Branded not-found page. |
| `.nojekyll` | Tells GitHub Pages to serve files as-is (no Jekyll). |

## Features

- **Trilingual** — English, 繁體中文, 简体中文. The language **auto-detects** from the
  browser (`navigator.languages`), can be switched with the `EN / 繁 / 简` control, is
  remembered in `localStorage`, and is shareable via `?lang=zh-Hant` / `?lang=zh-Hans`.
  English lives in the HTML (so crawlers and no-JS visitors get real content); the Chinese
  strings are in the `window.I18N` object and swapped in by `data-i18n` keys.
- **Light / dark** — follows the OS by default, with a manual toggle (remembered).
- **SEO** — canonical + `hreflang` alternates, Open Graph, Twitter cards, JSON-LD
  `Organization`, sitemap and robots.
- **Responsive** and reduced-motion aware; no external fonts, scripts, or trackers.

## Deploy on GitHub Pages

1. Push this folder to a GitHub repo.
2. **Settings → Pages →** deploy from the `main` branch, root.
3. The `CNAME` file sets the custom domain `www.byteraft.io`. Point a `CNAME` DNS record
   for `www` at `<your-user>.github.io`. (Remove/edit `CNAME` if you use the default
   `*.github.io` URL — and update the absolute URLs in `index.html`, `sitemap.xml`,
   `robots.txt` to match.)

## Editing

- **Copy:** edit the English text inside the element in `index.html`, then update the same
  `data-i18n` key inside `window.I18N` for `zh-Hant` and `zh-Hans`.
- **Cross-links** to the product site point at `https://fwmh.byteraft.io`.
- The `assets/og.svg` share image is an SVG; swap in a 1200×630 PNG/JPG if a platform you
  care about doesn't render SVG previews (and update the `og:image` URLs).
