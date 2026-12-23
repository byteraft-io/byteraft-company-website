# Byteraft Limited: company website

The website of **Byteraft Limited**, a Hong Kong software company: https://www.byteraft.io. GitHub Pages serves the root of `main`; `CNAME` sets the domain. Everything tracked in this repository is public.

## Build

Plain static HTML from a Node script without dependencies. Edit in `src/`, build, look at the result, and commit the sources together with the generated files.

```sh
node src/build.mjs                  # every page, sitemap.xml, 404.html and assets/ (well under a second)
node src/build.mjs pricing          # one page module, or "posts" for the articles
python3 -m http.server 8791         # preview at http://127.0.0.1:8791/
```

`uv` cuts new font files and `opencc` makes the Simplified text. Without them the build still runs: it keeps the font files and the Simplified text of the last build.

| Path | What it is |
|------|-----------|
| `src/config.mjs` | Domain, languages, address of every page, services, prices, email. Optional facts (WhatsApp and LINE numbers, names, photos, registration number, the address that receives enquiries) stay off the site while empty. |
| `src/pages/*.mjs` | One file per page: address, styles, copy for each language, markup. A new file is picked up by itself. |
| `src/layout.mjs`, `src/service.mjs`, `src/parts.mjs` | Header, menu and footer; the top of a page; tables, lists, questions and the enquiry form. |
| `src/copy/` | Copy shared by all pages: menu, footer, form, blog home, other companies' prices. |
| `src/posts/` | Articles. `index.mjs` lists them; each folder has the text (`zh-Hant.html`, `en.html`), sometimes figures (`art.mjs`) and a calculator (`calc.mjs`). |
| `src/art/cover.mjs` | The cover of every article: a few large words. |
| `src/order/`, `src/calc/`, `src/demo/` | The working order demo, the calculators inside articles, and the sample website at `/demo/`. |
| `src/styles.css`, `src/css/` | Shared styles and one file per page. |
| `src/site.js`, `src/form.js` and others | Small scripts. Every page can be read without them. |
| `src/lib/` | Fonts, Simplified Chinese, line breaks in headings, article pages. |
| `src/fonts/` | Master fonts, all under the SIL Open Font License (`OFL.txt`). Each page gets files with only the characters it prints. |
| `src/studio/` | Makes the product pictures (see below). |
| `src/images/` | The pictures of Alpha AIR: two photographs taken in a coach, and the driver's device. |

## Design

Dark page, one orange, white bands for the parts people read. The type is Instrument Sans with Noto Sans HK, TC and SC, in two weights. Colours and sizes are at the top of `src/styles.css`.

An inner page always has the same order: name, one line, two buttons and a picture; price and facts on white; the thing itself, working where possible; questions; related articles; the enquiry form. Screens that show made-up data are labelled as samples.

## Languages

- `/` Traditional Chinese for Hong Kong, `/en/` English, `/zh-hans/` Simplified Chinese, `/tw/` the Taiwan site with two services and its own text.
- Simplified Chinese is generated from the Hong Kong text: characters by OpenCC, then Mainland wording from the list in `src/lib/hans.mjs`. A `'zh-Hans'` block in a page corrects single lines.
- In headings, questions and table headings `|` marks where a line may break. Questions also break after their commas.

## Articles

1. Make a folder in `src/posts/`, add a row to `src/posts/index.mjs` and the words of its cover to `src/art/cover.mjs`. `n` is the number readers see: it follows the order of going live and never changes.
2. `published` is the day the article goes live, `checked` the day its facts were last opened at the source. When facts are checked again, change `checked`.
3. Build, make the pictures for sharing, build once more. Blog home, sitemap, language links and structured data follow.

## Prices

Our three starting prices are in `src/config.mjs`. They also stand in some answers and articles, so search for the old figure when one changes. Other companies' prices are in `src/copy/firms.mjs`, each with a link to its public page and the date it was read.

## Pictures

- **Product pictures** (`assets/pic/`): `node src/studio/shoot.mjs [scene] [language]` photographs the sample screens in `src/studio/screens.mjs` and puts them on a laptop and phones in Blender. What it needs is written at the top of the file. `src/studio/console.mjs` sets the screen of the Alpha AIR driver's device.
- **Pictures for sharing** (`assets/share/`), icons and the sample website: `node src/make-images.mjs` (needs Playwright; paths in `PLAYWRIGHT` and `CHROMIUM`). It photographs only what changed since the last time; `--all` makes everything again. Run it after a build, then build once more.

## Privacy

The site loads nothing from other hosts, sets no cookies and tracks nobody. `/privacy/` describes exactly that, so change it first if this ever changes.
