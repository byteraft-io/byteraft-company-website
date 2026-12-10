#!/usr/bin/env node
// Renders the social-share images, favicons and logo from HTML with Playwright.
// Dev-only; run after changing the brand or the share text:
//   PLAYWRIGHT_DIR=/path/to/node_modules node src/make-images.mjs
// The site must be built first (fonts are read from assets/fonts).
import { writeFileSync, rmSync } from 'node:fs';
import { createRequire } from 'node:module';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const require = createRequire(join(process.env.PLAYWRIGHT_DIR || join(ROOT, 'node_modules'), 'x.js'));
const { chromium } = require('playwright');

const markPath = 'M7.5 8l-4 4 4 4M16.5 8l4 4-4 4M13.8 5l-3.6 14';
const favicon = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><rect width="32" height="32" rx="8" fill="#0d3b34"/><g transform="translate(4 4)"><path d="${markPath}" fill="none" stroke="#ffb03c" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></g></svg>\n`;
writeFileSync(join(ROOT, 'favicon.svg'), favicon);

const fontFace = (name, file) => `@font-face{font-family:"${name}";src:url("${pathToFileURL(join(ROOT, 'assets/fonts', file))}") format("woff2");font-weight:400 800}`;
const share = {
  'og-zh-hant.png': { lang: 'zh-Hant', cjk: 'display-hant.woff2', h: '公司沒有 IT 部？<br>由我們做你的 IT 團隊。', p: '網頁設計 · App 及系統開發 · AI 方案及培訓 · IT 支援' },
  'og-zh-hans.png': { lang: 'zh-Hans', cjk: 'display-hans.woff2', h: '公司没有 IT 部？<br>由我们做你的 IT 团队。', p: '网页设计 · App 及系统开发 · AI 方案及培训 · IT 支持' },
  'og-zh-tw.png': { lang: 'zh-Hant-TW', cjk: 'display-tw.woff2', pfont: '"Noto Sans CJK TC"', h: '公司沒有 IT 部？<br>由我們做你的 IT 團隊。', p: '網頁設計 · APP 與系統開發 · AI 導入與課程 · IT 維護' },
  'og-en.png': { lang: 'en', cjk: 'display-hant.woff2', h: 'No IT department?<br>We can be your IT team.', p: 'Web design · Apps and systems · AI solutions and training · IT support' },
};

const page = (body, css) => `<!DOCTYPE html><html><head><meta charset="utf-8"><style>${fontFace('D', 'display-latin.woff2')}${css}*{margin:0;box-sizing:border-box}</style></head><body>${body}</body></html>`;
const markSvg = (size, stroke = 2.3) => `<svg width="${size}" height="${size}" viewBox="0 0 24 24"><path d="${markPath}" fill="none" stroke="#ffb03c" stroke-width="${stroke}" stroke-linecap="round" stroke-linejoin="round"/></svg>`;

const browser = await chromium.launch();
try {
  const ctx = await browser.newContext({ deviceScaleFactor: 1 });
  const p = await ctx.newPage();
  const tmp = join(ROOT, 'src', '.render.html');
  const show = async (html) => { writeFileSync(tmp, html); await p.goto(pathToFileURL(tmp).href); await p.evaluate(() => document.fonts.ready); };
  for (const [file, s] of Object.entries(share)) {
    await p.setViewportSize({ width: 1200, height: 630 });
    await show(page(`
      <div class="card"><div class="brand"><span class="m">${markSvg(44)}</span>Byteraft</div>
      <h1 lang="${s.lang}">${s.h}</h1><p lang="${s.lang}">${s.p}</p><div class="url">www.byteraft.io</div></div>`,
      `${fontFace('C', s.cjk)}
      body{width:1200px;height:630px;background:#0d3b34;font-family:D,C,sans-serif;color:#fff}
      .card{position:absolute;inset:0;padding:72px 80px;background:radial-gradient(900px 500px at 100% 120%, #1f6156 0, transparent 70%)}
      .brand{display:flex;align-items:center;gap:16px;font-size:34px;font-weight:800}
      .m{width:68px;height:68px;border-radius:18px;background:#164e45;display:grid;place-items:center}
      h1{font-size:76px;line-height:1.18;margin-top:70px;font-weight:700}
      p{margin-top:30px;font-size:30px;color:#b7d0c5;font-family:D,${s.pfont || '"Noto Sans CJK HK"'},"Noto Sans CJK SC",sans-serif;font-weight:400}
      .url{position:absolute;right:80px;top:84px;font-size:24px;color:#ffb03c;font-weight:700}`));
    await p.screenshot({ path: join(ROOT, 'assets', file) });
  }
  const icon = async (size, file, radius) => {
    await p.setViewportSize({ width: size, height: size });
    await show(page(`<div class="i">${markSvg(Math.round(size * 0.62), 2.4)}</div>`, `body{width:${size}px;height:${size}px;background:transparent}.i{width:${size}px;height:${size}px;border-radius:${radius}px;background:#0d3b34;display:grid;place-items:center}`));
    await p.screenshot({ path: join(ROOT, file), omitBackground: true });
  };
  await icon(32, 'favicon-32.png', 8);
  await icon(180, 'apple-touch-icon.png', 0);
  await icon(512, 'assets/logo.png', 112);
} finally {
  rmSync(join(ROOT, 'src', '.render.html'), { force: true });
  await browser.close();
}
console.log('images written');
