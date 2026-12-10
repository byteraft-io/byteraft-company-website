#!/usr/bin/env node
// Builds the static site into the repository root (served by GitHub Pages).
//   node src/build.mjs
// Optional tools: `opencc` (regenerates Simplified Chinese from Traditional) and `uvx` + fonttools
// (re-subsets the web fonts when heading text changes). Without them the committed outputs are reused.
import { readFileSync, writeFileSync, mkdirSync, rmSync, existsSync, copyFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { LANGS, ROUTES, SERVICES, ORIGIN, href, HIDDEN_CASES, CASES } from './config.mjs';
import { shell, esc } from './layout.mjs';
import * as P from './pages.mjs';
import zhHant from './copy/zh-hant.mjs';
import en from './copy/en.mjs';

const SRC = dirname(fileURLToPath(import.meta.url));
const ROOT = join(SRC, '..');
const out = (p) => join(ROOT, p);
const write = (p, s) => { mkdirSync(dirname(out(p)), { recursive: true }); writeFileSync(out(p), s); };
const has = (cmd) => { try { execFileSync('sh', ['-c', `command -v ${cmd}`], { stdio: 'ignore' }); return true; } catch { return false; } };

/* ---------- Simplified Chinese ---------- */
// Character conversion by OpenCC (HK -> Simplified), then Hong Kong wording -> Mainland wording.
const HANS_WORDS = [
  ['程式码', '代码'], ['原始码', '源代码'], ['程式', '程序'], ['伺服器', '服务器'], ['资料库', '数据库'], ['结构化资料', '结构化数据'],
  ['电邮', '邮件'], ['短讯', '短信'], ['视像', '视频'], ['寄存', '托管'], ['登入', '登录'], ['帐户', '账户'],
  ['度身订造', '量身定制'], ['中小企', '中小企业'], ['中小企业业', '中小企业'], ['社企', '社会企业'], ['社会企业业', '社会企业'],
  ['非牟利机构', '非营利机构'], ['质素', '质量'], ['私隐', '隐私'], ['档案', '文件'], ['工作天', '工作日'],
  ['支援', '支持'], ['保养', '维护'], ['讯号', '信号'], ['旅游巴', '旅游大巴'], ['巴士', '公交车'], ['相片', '照片'],
  ['谘询', '咨询'], ['查询', '咨询'], ['视乎', '取决于'], ['规例', '法规'], ['资讯', '信息'], ['储存', '存储'], ['载入', '加载'], ['开启你', '打开你'], ['营运商', '运营商'], ['营运', '运营'], ['套件', '组件'], ['预设', '默认'], ['介面', '界面'],
];
function toHans(obj) {
  const cache = join(SRC, 'copy', 'zh-hans.generated.json');
  if (!has('opencc')) {
    console.warn('opencc not found: using committed', cache);
    return JSON.parse(readFileSync(cache, 'utf8'));
  }
  let s = execFileSync('opencc', ['-c', 'hk2s.json'], { input: JSON.stringify(obj, null, 1), maxBuffer: 1 << 26 }).toString();
  for (const [a, b] of HANS_WORDS) s = s.split(a).join(b);
  const hans = JSON.parse(s);
  // Proper names that keep their published form.
  hans.cases.gtmap.name = 'GT Map 美旅地图';
  writeFileSync(cache, JSON.stringify(hans, null, 1) + '\n');
  return hans;
}
const COPY = { 'zh-Hant': zhHant, en, 'zh-Hans': toHans(zhHant) };
// While GT Map is hidden, swap in the copy that does not mention it (kept in each copy file under gtmapHidden).
if (HIDDEN_CASES.has('gtmap')) for (const t of Object.values(COPY)) {
  const o = t.gtmapHidden;
  t.home.workP = o.workP;
  Object.assign(t.pages.work, { description: o.workDescription, short: o.workShort });
  t.services.ai.page.extra.find((x) => x.own).body = o.aiOwnBody;
}

/* ---------- assets ---------- */
const css = readFileSync(join(SRC, 'styles.css'), 'utf8');
const js = readFileSync(join(SRC, 'site.js'), 'utf8');
const version = createHash('sha256').update(css + js).digest('hex').slice(0, 10);
write('assets/site.css', css);
write('assets/site.js', js);

/* ---------- pages ---------- */
const OLD = ['en', 'zh-hans', ...Object.values(ROUTES).filter(Boolean).map((r) => r.split('/')[0])];
for (const d of new Set(OLD)) rmSync(out(d), { recursive: true, force: true });

const routeHtml = (html, lang) => html.replace(/\{route:([a-z]+)\}/g, (_, r) => href(lang, r));
const headingText = { 'zh-Hant': new Set(), 'zh-Hans': new Set() };
const collect = (lang, html) => {
  if (!headingText[lang]) return;
  const re = /<(h1|h2|h3|h4|summary|b)\b[^>]*>([\s\S]*?)<\/\1>/g;
  let m;
  while ((m = re.exec(html))) for (const ch of m[2].replace(/<[^>]+>/g, '')) headingText[lang].add(ch);
};

let count = 0;
for (const L of LANGS) {
  const t = COPY[L.key];
  const render = (route, page) => {
    const result = page;
    const html = routeHtml(shell(t, L.key, route, { ...result, version }, result.body), L.key);
    collect(L.key, html);
    write(L.prefix + ROUTES[route] + 'index.html', html);
    count++;
  };
  const meta = (title, description) => ({ title, description });
  render('home', { ...meta(t.home.title, t.home.description), ...P.home(t, L.key) });
  for (const id of SERVICES) render(id, { ...meta(t.services[id].page.title, t.services[id].page.description), ...P.service(t, L.key, id) });
  render('work', { ...meta(t.pages.work.title, t.pages.work.description), ...P.workIndex(t, L.key) });
  for (const id of CASES) render(id, { ...meta(t.cases[id].detail.title, t.cases[id].detail.description), ...P.caseStudy(t, L.key, id) });
  render('about', { ...meta(t.pages.about.title, t.pages.about.description), ...P.about(t, L.key) });
  render('contact', { ...meta(t.pages.contact.title, t.pages.contact.description), ...P.contact(t, L.key) });
  render('privacy', { ...meta(t.pages.privacy.title, t.pages.privacy.description), ...P.privacy(t, L.key) });
}

/* ---------- 404, old URLs ---------- */
const nf = [COPY['zh-Hant'].notFound, COPY.en.notFound];
write('404.html', `<!DOCTYPE html>
<html lang="zh-Hant-HK">
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>${esc(nf[0].title)}</title><meta name="robots" content="noindex"><link rel="icon" href="/favicon.svg" type="image/svg+xml"><link rel="stylesheet" href="/assets/site.css?v=${version}"></head>
<body><main id="main"><section class="sec"><div class="wrap" style="max-width:720px">
<h1>${nf[0].h1}</h1><p class="lede" style="margin:16px 0 28px">${nf[0].p}</p><p><a class="btn btn-primary" href="/">${nf[0].back}</a></p>
<hr style="border:0;border-top:1px solid var(--line);margin:48px 0">
<h2 lang="en" style="font-size:28px">${nf[1].h1}</h2><p class="lede" lang="en" style="margin:12px 0 24px">${nf[1].p}</p><p lang="en"><a class="btn btn-ghost" href="/en/">${nf[1].back}</a></p>
</div></section></main></body></html>
`);
write('privacy.html', `<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><title>Privacy | Byteraft</title><meta name="robots" content="noindex"><link rel="canonical" href="${ORIGIN}/privacy/"><meta http-equiv="refresh" content="0; url=/privacy/"></head><body><p><a href="/privacy/">Privacy</a></p></body></html>\n`);

/* ---------- sitemap + robots ---------- */
const today = new Date().toISOString().slice(0, 10);
const urls = Object.keys(ROUTES).filter((route) => !HIDDEN_CASES.has(route)).flatMap((route) => LANGS.map((L) => {
  const alts = LANGS.flatMap((A) => A.hreflang.map((h) => `    <xhtml:link rel="alternate" hreflang="${h}" href="${ORIGIN}${href(A.key, route)}"/>`));
  alts.push(`    <xhtml:link rel="alternate" hreflang="x-default" href="${ORIGIN}${href('zh-Hant', route)}"/>`);
  return `  <url>\n    <loc>${ORIGIN}${href(L.key, route)}</loc>\n${alts.join('\n')}\n    <lastmod>${today}</lastmod>\n  </url>`;
}));
write('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls.join('\n')}\n</urlset>\n`);
write('robots.txt', `User-agent: *\nAllow: /\nDisallow: /src/\n\nSitemap: ${ORIGIN}/sitemap.xml\n`);

/* ---------- fonts ---------- */
function subset(src, outFile, text, extra = []) {
  const charsFile = out(outFile.replace(/\.woff2$/, '.chars.txt'));
  const prev = existsSync(charsFile) ? readFileSync(charsFile, 'utf8') : null;
  if (prev === text && existsSync(out(outFile))) return 'unchanged';
  if (!has('uvx') || !existsSync(src.split('#')[0])) {
    console.warn(`cannot subset ${outFile} (missing uvx or ${src}); headings may fall back to system fonts for new characters`);
    return 'skipped';
  }
  const [file, num] = src.split('#');
  const tmp = join(SRC, '.subset-text.txt');
  writeFileSync(tmp, text);
  execFileSync('uvx', ['--from', 'fonttools[woff]', 'pyftsubset', file, ...(num ? [`--font-number=${num}`] : []), `--text-file=${tmp}`, '--flavor=woff2', `--output-file=${out(outFile)}`, '--layout-features=*', '--no-hinting', '--desubroutinize', ...extra], { stdio: 'inherit' });
  rmSync(tmp);
  writeFileSync(charsFile, text);
  return 'built';
}
const LATIN = Array.from({ length: 0x7f - 0x20 }, (_, i) => String.fromCharCode(0x20 + i)).join('') + '’‘“”–—…·•→←×é';
const CJK_TTC = '/usr/share/fonts/noto-cjk/NotoSansCJK-Bold.ttc';
const punct = '，。、；：？！「」『』（）《》〈〉…—・';
mkdirSync(out('assets/fonts'), { recursive: true });
const fontResults = {
  'display-latin': subset(join(SRC, 'fonts', 'WixMadeforDisplay.ttf'), 'assets/fonts/display-latin.woff2', LATIN),
  'text-latin': subset(join(SRC, 'fonts', 'WixMadeforText.ttf'), 'assets/fonts/text-latin.woff2', LATIN),
  'display-hant': subset(CJK_TTC + '#4', 'assets/fonts/display-hant.woff2', [...new Set([...headingText['zh-Hant'], ...punct])].filter((c) => c.charCodeAt(0) > 0x2000).sort().join('')),
  'display-hans': subset(CJK_TTC + '#2', 'assets/fonts/display-hans.woff2', [...new Set([...headingText['zh-Hans'], ...punct])].filter((c) => c.charCodeAt(0) > 0x2000).sort().join('')),
};
if (existsSync(join(SRC, 'fonts', 'OFL.txt'))) copyFileSync(join(SRC, 'fonts', 'OFL.txt'), out('assets/fonts/OFL.txt'));

console.log(`built ${count} pages (v${version}); fonts: ${Object.entries(fontResults).map(([k, v]) => `${k} ${v}`).join(', ')}`);
