#!/bin/sh
# Cuts the fonts again. Needed when the words change and the build says characters are missing. Needs uv.
# Usage: src/demo/tools/fonts.sh <path to ChironGoRoundTC[wght].ttf from github.com/google/fonts, ofl/chirongoroundtc>
set -e
here=$(cd "$(dirname "$0")" && pwd); tmp=$(mktemp)
node -e "import('$here/../build.mjs').then(async () => { const { PAGES } = await import('$here/../pages.mjs'), { document } = await import('$here/../parts.mjs'), { wanted } = await import('$here/../fonts/fonts.mjs'); const zh = (await import('$here/../copy/zh.mjs')).default, en = (await import('$here/../copy/en.mjs')).default; const pages = []; for (const [k, c, o] of [['zh', zh, en], ['en', en, zh]]) for (const [n, f] of Object.entries(PAGES)) pages.push([k, document(c, o, n, f(c, o), {})]); process.stdout.write(JSON.stringify(wanted(pages))); })" > "$tmp"
uv run --quiet --no-project --with 'fonttools[woff]' --with shapely --with numpy --with scipy --with contourpy --with pillow python "$here/fonts.py" "$1" "$tmp" "$here/../fonts"
rm -f "$tmp"
