#!/usr/bin/env node
// Dev-only: makes the product pictures. The sample screens (screens.mjs) are photographed, put on a laptop and phones in a
// dark studio (scene.py, Blender with a graphics card) and saved in assets/pic/ as <scene>-<language>.webp.
//   node src/studio/shoot.mjs [--draft] [scene,scene] [zh,en,hans,tw]
// Needs Playwright (PLAYWRIGHT, CHROMIUM), Blender 4.2 or later (BLENDER), ImageMagick, and FONTS=<folder with the original
// fonts named in src/fonts/make-masters.py>.
import { writeFileSync, mkdirSync, readFileSync, existsSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { createRequire } from 'node:module';
import { join, dirname } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { page, size } from './screens.mjs';
import { toHans } from '../lib/hans.mjs';

const HERE = dirname(fileURLToPath(import.meta.url)); const ROOT = dirname(dirname(HERE)); const TMP = join(HERE, '.cache'); const OUT = join(ROOT, 'assets/pic');
mkdirSync(TMP, { recursive: true }); mkdirSync(OUT, { recursive: true });
const draft = process.argv.includes('--draft'); const [names, langs] = process.argv.slice(2).filter((x) => !x.startsWith('--'));

// device, screen, place on the floor, angle
const L = (tex, x, y, rz) => ({ k: 'l', tex, at: [x, y], rz }); const P = (tex, x, y, rz) => ({ k: 'p', tex, at: [x, y], rz });
// bars, the building blocks of the name: x, y, width, length, height; lit = orange
const B = (x, y, w, l, h, more = {}) => ({ k: 'b', at: [x, y], size: [w, l, h], ...more });
const HERO = { size: [1760, 1320], s: 224, f: 4, small: 960 }; const HK = ['zh', 'en', 'hans'];
export const SCENES = {
  home: { size: [2880, 1500], s: 256, dev: [L('orders', -.25, 0, 9), P('route', 1.35, -1.3, 2)], cam: [-1.1, -9.4, 1.7], to: [.18, 0, .9], mm: 60, f: 4, q: 82, w: 2400, small: 1600 },
  'home-m': { size: [1200, 1010], s: 256, dev: [L('orders', -.25, 0, 9), P('route', 1.35, -1.3, 2)], cam: [-1.1, -9.4, 1.7], to: [.1, 0, .8], mm: 73, f: 4 },
  chat: { size: [1500, 1060], s: 192, dev: [P('chat', -.5, 0, 16), P('route', .5, .25, -14)], cam: [0, -8.4, 1.3], to: [0, 0, .76], mm: 112, f: 4 },
  doc: { size: [1500, 1060], s: 192, dev: [L('doc', 0, .1, 12)], cam: [-.9, -9.2, 2.2], to: [.02, 0, .88], mm: 84, f: 4 },
  web: { ...HERO, dev: [L('site', .3, .1, -9), P('sitem', -1.22, -1.15, 12)], cam: [.7, -9.4, 1.7], to: [-.12, 0, .86], mm: 74 },
  systems: { ...HERO, dev: [L('book', -.2, .1, 10), P('stock', 1.32, -1.15, -4)], cam: [-.9, -9.4, 1.8], to: [.16, 0, .86], mm: 74 },
  orders: { ...HERO, dev: [L('orders', .2, 0, -16)], cam: [1.4, -8.6, 1.9], to: [.27, 0, .88], mm: 72 },
  crm: { ...HERO, dev: [L('crm', .3, .35, -10), P('follow', -1.12, -1.15, 12)], cam: [.7, -9.4, 1.8], to: [-.02, 0, .87], mm: 74 },
  apps: { ...HERO, dev: [P('shop', -.98, .5, 20), P('card', 0, -.5, 2), P('staff', .98, .5, -17)], cam: [0, -8.6, 1.35], to: [0, 0, .76], mm: 92 },
  ai: { ...HERO, dev: [L('doc', .32, .3, -10), P('chat', -1.15, -1.25, 13)], cam: [.7, -9.4, 1.75], to: [-.1, 0, .86], mm: 74 },
  training: { ...HERO, dev: [L('prompt', 0, 0, 13)], cam: [-1.2, -8.8, 2], to: [-.14, 0, .88], mm: 76 },
  aicode: { ...HERO, dev: [L('review', .1, 0, -14)], cam: [1.2, -8.6, 1.7], to: [.17, 0, .88], mm: 76 },
  speed: { ...HERO, dev: [L('speed', 0, 0, 14)], cam: [-1.3, -8.7, 1.9], to: [-.14, 0, .88], mm: 75 },
  support: { ...HERO, dev: [L('month', -.25, .2, 9), P('status', 1.3, -1.1, -6)], cam: [-.9, -9.4, 1.75], to: [.14, 0, .86], mm: 74 },
  // Bars for the pages that show no screen. Eight of them for the eight letters and bits; the two lit ones spell B, 01000010.
  about: { ...HERO, bars: true, link: true, turn: 24, dev: [...'01000010'].map((c, i) => B((i - 3.5) * .47, [0, .1, -.06, .05, -.1, .03, .08, -.04][i], .41, 3, .34, { z: [.02, .16, 0, .05, .02, 0, .16, .04][i], lit: c === '1' })), cam: [-.4, -9.2, 4.3], to: [.02, .1, .1], mm: 67 },
  services: { ...HERO, bars: true, link: true, turn: -22, dev: Array.from({ length: 10 }, (_, i) => B((i - 4.5) * .4, 0, .34, 2.6, .3, i === 6 ? { z: .62, lit: true } : {})), cam: [.4, -9.2, 4], to: [.04, .1, .22], mm: 66 },
  // plates, one for every HK$2,000 of the three starting prices
  pricing: { ...HERO, bars: true, link: true, turn: 17, dev: [[-1.02, 9], [0, 34], [1.02, 2.4]].flatMap(([x, n], c) => Array.from({ length: Math.round(n) }, (_, i) => B(x + Math.sin(i * 7.3 + c) * .006, Math.cos(i * 5.1 + c) * .006, .8, .8, .042, { z: i * .05, rz: Math.sin(i * 3.7 + c * 2) * .8, lit: c === 1 }))), cam: [-.5, -9, 3], to: [.02, 0, .74], mm: 74 },
  partners: { ...HERO, bars: true, link: true, turn: 22, dev: [0, 1, 2, 3, 4].map((i) => B((i - 2) * .66, 0, .58, 2.7, .4, i === 3 ? { z: .84, lit: true, ry: 8 } : {})), cam: [-.4, -9.2, 3.9], to: [0, .1, .36], mm: 68 },
  missing: { ...HERO, bars: true, link: true, turn: 24, dev: [0, 1, 2, 3, 4, 6, 7].map((i) => B((i - 3.5) * .47, .5, .41, 2.7, .34)).concat(B(.2, -2.2, .41, 2.7, .34, { lit: true, rz: 82 })), cam: [-.4, -9.4, 4.5], to: [.1, -.35, 0], mm: 64 },
  // Taiwan
  twhome: { size: [2880, 1500], s: 256, dev: [L('board', -.25, 0, 9), P('plan', 1.35, -1.3, 2)], cam: [-1.1, -9.4, 1.7], to: [.18, 0, .9], mm: 60, f: 4, q: 82, w: 2400, small: 1600, only: ['tw'] },
  'twhome-m': { size: [1200, 1010], s: 256, dev: [L('board', -.25, 0, 9), P('plan', 1.35, -1.3, 2)], cam: [-1.1, -9.4, 1.7], to: [.1, 0, .8], mm: 73, f: 4, only: ['tw'] },
  outsource: { ...HERO, dev: [L('quote', 0, 0, -14)], cam: [1.2, -8.7, 1.8], to: [.15, 0, .88], mm: 76, only: ['tw'] },
  startup: { ...HERO, dev: [L('board', -.2, .1, 10), P('plan', 1.32, -1.15, -4)], cam: [-.9, -9.4, 1.8], to: [.16, 0, .86], mm: 74, only: ['tw'] },
};
const FONTS = process.env.FONTS; const face = (file, family) => `@font-face{font-family:"${family}";src:url(${pathToFileURL(join(FONTS, file))});font-weight:100 900}`;
const HTML = { zh: 'zh-Hant-HK', en: 'en', hans: 'zh-Hans', tw: 'zh-Hant-TW' }; const CJK = { zh: 'NotoSansHK.ttf', en: 'NotoSansHK.ttf', hans: 'NotoSansSC.ttf', tw: 'NotoSansTC.ttf' };
const jobs = []; const want = new Map();
for (const [name, sc] of Object.entries(SCENES)) { if (names && !names.split(',').includes(name)) continue;
  for (const l of sc.bars ? [''] : sc.only || HK) { if (l && langs && !langs.split(',').includes(l)) continue; for (const d of sc.dev) if (d.tex) want.set(d.tex + '-' + l, [d.tex, l]); jobs.push([name, l, sc]); } }

/* the screens */
const { chromium } = createRequire(import.meta.url)(process.env.PLAYWRIGHT || 'playwright'); const browser = await chromium.launch(process.env.CHROMIUM ? { executablePath: process.env.CHROMIUM } : {});
await Promise.all([...want.values()].map(async ([name, l]) => {
  const png = join(TMP, `${name}-${l}.png`); let w, h, z, url;
  if (name.startsWith('site')) { [w, h, z] = name === 'site' ? [1440, 900, 2] : [390, 844, 3]; url = `${process.env.SITE || 'http://127.0.0.1:8791'}/demo/${l === 'en' ? 'en/' : ''}`; } // our own sample website, /demo/
  else { [w, h, z] = size(name); const fonts = face('Instrument.ttf', 'Hanken Grotesk') + face(CJK[l], 'Noto Sans HK').replace('"Noto Sans HK"', '"Noto Sans CJK HK"');
    let html = page(name, l === 'en' ? (a, b) => b ?? a : (a) => a, fonts); if (l === 'hans') html = toHans({ html }, ROOT, false).html;
    const f = join(TMP, `${name}-${l}.html`); writeFileSync(f, html.replace('<!doctype html>', `<!doctype html><html lang="${HTML[l]}">`)); url = pathToFileURL(f).href; }
  const g = await browser.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: z, reducedMotion: 'reduce' }); await g.goto(url, { waitUntil: 'networkidle' }); await g.evaluate(() => document.fonts.ready); await g.waitForTimeout(400); await g.screenshot({ path: png }); await g.close();
}));
await browser.close(); console.log(want.size, 'screens');

/* the pictures: only those whose screens or scene have changed */
const MEMO = join(TMP, 'made.json'); const made = existsSync(MEMO) ? JSON.parse(readFileSync(MEMO, 'utf8')) : {}; let shot = 0;
// The darkest tones are lifted to the colour of the page, so that a picture has no visible edge and no bands in the dark.
const save = (from, to, w, q) => execFileSync('magick', [from, '(', '+clone', '-fill', '#0d1016', '-colorize', '100', ')', '-compose', 'Lighten', '-composite', '-resize', w + 'x', '-strip', '-quality', String(q), '-define', 'webp:method=6', '-define', 'webp:use-sharp-yuv=1', to]);
for (const [name, l, sc] of jobs) {
  const out = l ? `${name}-${l}` : name; const raw = join(TMP, `r-${out}${draft ? '-draft' : ''}.png`); const tex = sc.bars ? [] : sc.dev.map((d) => join(TMP, `${d.tex}-${l}.png`));
  const { q = 84, w = sc.size[0], small = 0, bars, ...scene } = sc; const sum = createHash('sha256').update(JSON.stringify(scene)).update(tex.map((f) => createHash('sha256').update(readFileSync(f)).digest('hex')).join('')).digest('hex').slice(0, 16);
  if (draft || made[out] !== sum || !existsSync(raw)) {
    const j = join(TMP, 'job.json'); writeFileSync(j, JSON.stringify([{ ...scene, dark: true, out: raw, dev: sc.dev.map((d, i) => ({ ...d, ...(tex[i] ? { tex: tex[i] } : {}) })), ...(draft ? { size: sc.size.map((x) => Math.round(x / 3)), s: 24 } : {}) }]));
    execFileSync(process.env.BLENDER || 'blender', ['-b', '--factory-startup', '--python-exit-code', '1', '-P', join(HERE, 'scene.py'), '--', j], { stdio: ['ignore', 'ignore', 'pipe'] }); shot++;
    if (!draft) { made[out] = sum; writeFileSync(MEMO, JSON.stringify(made)); }
  }
  if (draft) continue;
  save(raw, join(OUT, out + '.webp'), w, q); if (small) save(raw, join(OUT, out + '-s.webp'), small, q);
}
console.log(jobs.length, 'pictures,', shot, 'rendered');
