#!/usr/bin/env node
// Dev-only: sets the driver's screen of Alpha AIR in real type and fits it to the device in the picture. The screen shows a
// route and stops that are public (route 94, Rushden). Run it only when the screen changes:   node src/studio/console.mjs
//   src/images/alpha-air-driver-console.jpg   the device, 1536 x 1024: the screen in it is painted over
//   assets/pic/console.webp                   the same, cut out, for the pages
// Needs Playwright (PLAYWRIGHT, CHROMIUM) and ImageMagick.
import { readFileSync, writeFileSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { createRequire } from 'node:module';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = dirname(dirname(dirname(fileURLToPath(import.meta.url)))); const { chromium } = createRequire(import.meta.url)(process.env.PLAYWRIGHT || 'playwright');
const JPG = join(ROOT, 'src/images/alpha-air-driver-console.jpg'); const WEBP = join(ROOT, 'assets/pic/console.webp');
// the corners of the glass in the large picture: left top, right top, right bottom, left bottom; and where the cut-out begins
const GLASS = [[384.4, 121.2], [1347.2, 195], [1348.4, 821.8], [384.4, 909]]; const CUT = [156, 49]; const W = 1024, H = 600;

const stops = ['(Rushden) Rushden Lakes', 'Rushden Waitrose', '(Rushden) Oakley Arms PH', '(Rushden) Adnitt Road', '(Rushden) Salvation Army Citadel', '(Rushden) Skinners Hill Layby'];
const ring = (d) => `<circle cx="32" cy="32" r="25" fill="#b4f7f6"/><path d="${d}" fill="none" stroke="#ff4632" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>`;
const play = '<circle cx="32" cy="32" r="25" fill="#b4f7f6"/><path d="M25 20.5v23l19-11.5z" fill="#ff4632"/>';
const ICON = {
  A1: ring('M21 37l11-11 11 11'), A2: ring('M21 27l11 11 11-11'), A3: play, B3: play,
  A4: '<text x="32" y="53" text-anchor="middle" font-size="58" font-weight="700" fill="#b4f7f6">A</text>',
  C1: '<path d="M14 14q0-8 18-8t18 8v34h-4v7h-8v-7H26v7h-8v-7h-4z" fill="#b4f7f6"/><path d="M20 17h24v14H20z" fill="#ff4632"/><circle cx="22" cy="40" r="3.4" fill="#ff4632"/><circle cx="42" cy="40" r="3.4" fill="#ff4632"/>',
  C2: '<path d="M8 25h14L46 11v42L22 39h-1l3 14h-9l-3-14H8z" fill="#b4f7f6"/><path d="M50 25q7 7 0 14" fill="none" stroke="#b4f7f6" stroke-width="5" stroke-linecap="round"/>',
  C3: '<path d="M32 6q4 0 4 4 12 3 12 16 0 13 6 19H10q6-6 6-19 0-13 12-16 0-4 4-4z" fill="#b4f7f6"/><path d="M25 49h14q-1 7-7 7t-7-7z" fill="#b4f7f6"/>',
};
const key = (id, col, row) => `<div class="k" style="left:${616 + col * 138}px;top:${157 + row * 110}px"><i>${id}</i><svg viewBox="0 0 64 64">${ICON[id]}</svg></div>`;
const screen = `<div id="s"><header><svg class="bk" viewBox="0 0 48 48"><circle cx="24" cy="24" r="22" fill="#3a3a3c"/><path d="M34 24H15m8-8l-8 8 8 8" fill="none" stroke="#e2dbe2" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></svg><b>SUN&ensp;24-08-2025&ensp;11:37:52</b>
<svg style="left:808px" viewBox="0 0 48 48"><path d="M24 5L4 25h6v18h10V31h8v12h10V25h6z" fill="#3a3a3c"/></svg><svg style="left:866px" viewBox="0 0 48 48"><rect x="5" y="9" width="38" height="31" rx="3" fill="#3a3a3c"/><path d="M7 13l17 15 17-15" fill="none" stroke="#e2dbe2" stroke-width="4"/></svg>
<svg style="left:922px" viewBox="0 0 48 48" fill="none" stroke="#3a3a3c" stroke-width="4.5" stroke-linecap="round"><path d="M5 12h38M5 24h38M5 36h38"/><g fill="#e2dbe2"><circle cx="19" cy="12" r="4.5"/><circle cx="32" cy="24" r="4.5"/><circle cx="17" cy="36" r="4.5"/></g></svg>
<svg style="left:974px" viewBox="0 0 48 48" fill="none" stroke="#1fc31f" stroke-width="5" stroke-linecap="round"><path d="M4 19q20-17 40 0M12 28q12-10 24 0"/><circle cx="24" cy="37" r="3.5" fill="#1fc31f"/></svg></header>
<nav><span><svg viewBox="0 0 48 48"><path d="M40 9v14q0 5-5 5H12m9-9l-10 9 10 9" fill="none" stroke="#e9fbfb" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/></svg></span><u></u><em>A</em></nav>
<main><h1>94</h1><ol>${stops.map((s, i) => `<li${i === 2 ? ' class="on"' : ''}><b>${i}</b>${s}</li>`).join('')}</ol>${key('A1', 0, 0)}${key('A2', 0, 1)}${key('A3', 0, 2)}${key('A4', 0, 3)}${key('B3', 1, 2)}${key('C1', 2, 0)}${key('C2', 2, 1)}${key('C3', 2, 2)}</main></div>`;
const css = `*{box-sizing:border-box;margin:0;padding:0}body{background:none;width:max-content}img{display:block}
#s{position:absolute;left:0;top:0;width:${W}px;height:${H}px;transform-origin:0 0;background:#aff5f4;font:26px/1.2 "Liberation Sans",Arimo,Arial,sans-serif;color:#1d2427;overflow:hidden}
#s header{position:absolute;inset:0 0 auto;height:76px;background:#e0d9e0}#s header b{position:absolute;left:330px;top:20px;font-size:31px;color:#2c2c2e;white-space:pre}#s header svg{position:absolute;top:17px;width:42px;height:42px}#s header .bk{left:32px;width:44px;height:44px;top:16px}
#s nav{position:absolute;left:0;top:76px;bottom:0;width:78px;background:#585c61}#s nav span{position:absolute;left:12px;top:12px;width:56px;height:64px;border-radius:8px;background:#0a7ff2;display:grid;place-items:center}#s nav span svg{width:38px}#s nav u{position:absolute;left:25px;top:112px;width:30px;height:30px;border-radius:50%;background:#aff5f4}#s nav em{position:absolute;left:0;right:0;bottom:22px;text-align:center;font:700 46px/1 "Liberation Sans",Arial,sans-serif;color:#55c234}
#s main{position:absolute;left:0;top:76px;right:0;bottom:0}#s h1{position:absolute;left:100px;top:16px;font-size:36px;color:#f0321c}#s main::before{content:"";position:absolute;left:78px;right:0;top:70px;border-top:1.5px solid #8fd9da}
#s ol{position:absolute;left:78px;top:84px;width:530px;list-style:none;font-size:27px}#s li{display:flex;align-items:center;height:69px;padding-left:20px;white-space:nowrap}#s li b{width:62px;color:#1d2427;padding-left:8px}#s li.on{color:#f0321c;font-weight:700}
.k{position:absolute;margin-top:-76px;width:126px;height:102px;border-radius:9px;background:#ff4632;box-shadow:0 2px 3px #0002}.k i{position:absolute;left:8px;top:6px;font:17px/1 "Liberation Sans",Arial,sans-serif;color:#d6f8f7}.k svg{position:absolute;left:36px;top:26px;width:56px;height:56px}`;
/** The matrix that carries the flat screen to four corners. */
const carry = ([[x0, y0], [x1, y1], [x2, y2], [x3, y3]]) => { const dx1 = x1 - x2, dx2 = x3 - x2, dx3 = x0 - x1 + x2 - x3, dy1 = y1 - y2, dy2 = y3 - y2, dy3 = y0 - y1 + y2 - y3; const d = dx1 * dy2 - dx2 * dy1; const g = (dx3 * dy2 - dx2 * dy3) / d, h = (dx1 * dy3 - dx3 * dy1) / d;
  const a = x1 - x0 + g * x1, b = x3 - x0 + h * x3, m = y1 - y0 + g * y1, e = y3 - y0 + h * y3; return `matrix3d(${[a / W, m / W, 0, g / W, b / H, e / H, 0, h / H, 0, 0, 1, 0, x0, y0, 0, 1].join(',')})`; };

const browser = await chromium.launch({ executablePath: process.env.CHROMIUM });
for (const [file, type, w, h, off] of [[JPG, 'jpeg', 1536, 1024, [0, 0]], [WEBP, 'webp', 1231, 948, CUT]]) {
  const page = await browser.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: 2 }); // twice the size, then halved: smooth edges
  await page.setContent(`<style>${css}#s{transform:${carry(GLASS.map(([x, y]) => [x - off[0], y - off[1]]))}}</style><img width="${w}" height="${h}" src="data:image/${type};base64,${readFileSync(file).toString('base64')}">${screen}`); await page.waitForTimeout(300);
  const png = await page.screenshot({ omitBackground: true }); await page.close();
  writeFileSync(file, execFileSync('magick', type === 'webp' ? ['png:-', '-resize', '50%', '-quality', '86', '-define', 'webp:alpha-quality=90', 'webp:-'] : ['png:-', '-background', 'white', '-flatten', '-resize', '50%', '-quality', '90', 'jpg:-'], { input: png, maxBuffer: 1 << 26 }));
}
await browser.close(); console.log('driver’s screen set');
