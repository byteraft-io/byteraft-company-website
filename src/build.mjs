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
import { LANGS, ALL_LANGS, ROUTES, ORIGIN, href, HIDDEN_CASES, CASES, SUBPAGES, isLive, servicesFor, hasRoute, routesFor } from './config.mjs';
import { shell, esc } from './layout.mjs';
import * as P from './pages.mjs';
import zhHant from './copy/zh-hant.mjs';
import en from './copy/en.mjs';
import { POSTS } from './posts/index.mjs';
import twOverrides from './copy/zh-tw.mjs';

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
  ['分判', '分包'], ['金钥', '密钥'], ['唯读', '只读'], ['压缩档', '压缩包'], ['上载', '上传'], ['网域', '域名'], ['搜寻', '搜索'], ['保安', '安全'], ['帐单', '账单'], ['汇出', '导出'], ['汇入', '导入'], ['甚么', '什么'], ['纪录', '记录'], ['讯息', '消息'], ['落单', '下单'], ['执货', '拣货'], ['谘询', '咨询'], ['查询', '咨询'], ['视乎', '取决于'], ['规例', '法规'], ['资讯', '信息'], ['储存', '存储'], ['载入', '加载'], ['开启你', '打开你'], ['营运商', '运营商'], ['营运', '运营'], ['套件', '组件'], ['预设', '默认'], ['介面', '界面'],
  // After the words above, on their results.
  ['重复咨询', '重复查询'],
  ['记忆体', '内存'],
  ['无痕视窗贴上', '无痕窗口粘贴'],
  ['资料表', '数据表'],
  ['资料列权限', '行级权限'],
  ['秘密密钥', '私有密钥'],
  ['卷动', '滚动'],
  ['在背景执行', '在后台运行'],
  ['重复呼叫', '重复调用'],
  ['身分证', '身份证'],
  ['存取控制', '访问控制'],
  ['用哪个邮件', '用哪个邮箱'],
  ['私人邮件名下', '私人邮箱名下'],
  ['效能', '性能'],
  ['字型', '字体'],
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
/* ---------- Taiwan Traditional Chinese ---------- */
// OpenCC fixes character variants only (HK -> Taiwan standard forms). Wording is changed by TW_WORDS, in order,
// and anything that needs rewriting rather than swapping (titles, location, facts) comes from copy/zh-tw.mjs.
const TW_WORDS = [
  ['臺', '台'], ['軟件', '軟體'], ['硬件', '硬體'], ['互聯網', '網際網路'], ['網絡', '網路'], ['用戶', '使用者'], ['數據', '資料'],
  ['信息', '資訊'], ['視頻', '影片'], ['默認', '預設'], ['質量', '品質'], ['打印', '列印'], ['上載', '上傳'], ['甚麼', '什麼'],
  ['項目', '專案'], ['<h2>寄存</h2>', '<h2>網站主機</h2>'], ['本網站寄存於', '本網站架設於'], ['網站寄存', '網站代管'], ['系統寄存', '系統代管'], ['寄存', '代管'], ['保養協議', '維護合約'], ['保養', '維護'],
  ['監察', '監控'], ['數碼', '數位'], ['視像會議', '視訊會議'], ['視像', '視訊'], ['電郵', '電子郵件'], ['短訊', '簡訊'], ['私隱', '隱私'],
  ['度身訂造', '客製化'], ['質素', '品質'], ['帳戶', '帳號'], ['觸控屏', '觸控螢幕'], ['操作屏', '操作螢幕'], ['顯示屏', '顯示螢幕'],
  ['屏幕', '螢幕'], ['非牟利機構', '非營利組織'], ['非牟利', '非營利'], ['中小企', '中小企業'], ['中小企業業', '中小企業'],
  ['社企', '社會企業'], ['社會企業業', '社會企業'], ['查詢表格', '洽詢表單'], ['諮詢表格', '諮詢表單'], ['查詢', '洽詢'], ['發出洽詢', '送出洽詢'],
  ['網上', '線上'], ['積分', '點數'], ['證書', '憑證'], ['人手對數', '人工對帳'], ['人手', '人工'], ['抄單', '手動抄寫單據'],
  ['視乎', '取決於'], ['規例', '法規'], ['相片', '照片'], ['營運商', '業者'], ['旅遊巴', '遊覽車'], ['巴士公司', '客運公司'], ['巴士', '公車'],
  ['WhatsApp Business 的官方接口', 'LINE 官方帳號的 Messaging API'], ['WhatsApp Business', 'LINE 官方帳號'], ['WhatsApp', 'LINE'],
  ['HK$', 'NT$'], ['.hk', '.tw'], ['尚餘 74 日', '剩餘 74 天'], ['好生活有限公司', '好生活股份有限公司'], ['同一班人', '同一個團隊'],
  ['回滾', '還原'], ['開支', '開銷'], ['文書工作', '文書作業'], ['發出提醒', '發送提醒'], ['提示範本', '提示詞範本'], ['先講清楚', '先說清楚'],
  ['義工', '志工'], ['水平', '水準'], ['接口', '介面'], ['在線', '線上'],
  // Taiwan service names and search terms (keyword research 2026-12-11): 網頁設計, APP 開發, 客製化系統開發, AI 導入,
  // AI 課程／內訓, 網站代管與系統維護 (IT 委外). 培訓 reads as Hong Kong; 查詢 means "look up" in Taiwan.
  ['AI 培訓及工作坊', 'AI 課程與內訓工作坊'], ['AI 培訓工作坊', 'AI 內訓工作坊'], ['AI 培訓', 'AI 課程'], ['培訓工作坊', '內訓工作坊'],
  ['、培訓同事', '、教同事使用'], ['培訓同事', '教同事使用'], ['培訓', '教育訓練'],
  ['AI 方案', 'AI 導入'], ['IT 支援及維護', 'IT 維護與代管'], ['IT 支援', 'IT 維護'], ['App 開發', 'APP 開發'],
  ['系統開發', '客製化系統開發'], ['客製化客製化', '客製化'], ['個案', '案例'], ['計劃', '計畫'], ['開發商', '開發廠商'], ['供應商', '廠商'],
  ['域名', '網域'], ['收集', '蒐集'], ['跟進不會遺漏', '追蹤不會遺漏'], ['轉交同事跟進', '轉交同事處理'], ['之後有人跟進', '後續有人接手'], ['跟進', '後續處理'],
  ['直接電子郵件至', '直接來信至'], ['電子郵件至', '來信至'], ['電子郵件給我們', '來信給我們'], ['填寫以下表格', '填寫以下表單'], ['表格會開啟', '表單會開啟'],
];
const isObj = (v) => v && typeof v === 'object' && !Array.isArray(v);
const deepMerge = (a, b) => { for (const [k, v] of Object.entries(b)) a[k] = typeof v === 'function' ? v(a[k]) : isObj(v) && isObj(a[k]) ? deepMerge(a[k], v) : v; return a; };
function toTW(obj) {
  const cache = join(SRC, 'copy', 'zh-tw.generated.json');
  let tw;
  if (!has('opencc')) {
    console.warn('opencc not found: using committed', cache);
    tw = JSON.parse(readFileSync(cache, 'utf8'));
  } else {
    const t1 = execFileSync('opencc', ['-c', 'hk2t.json'], { input: JSON.stringify(obj, null, 1), maxBuffer: 1 << 26 });
    let s = execFileSync('opencc', ['-c', 't2tw.json'], { input: t1, maxBuffer: 1 << 26 }).toString();
    for (const [a, b] of TW_WORDS) s = s.split(a).join(b);
    tw = JSON.parse(s);
    writeFileSync(cache, JSON.stringify(tw, null, 1) + '\n');
  }
  return deepMerge(tw, twOverrides);
}
// Articles are Hong Kong only, so they are added after the Taiwan copy is made and before Simplified Chinese is.
const twCopy = toTW(zhHant);
for (const [t, key] of [[zhHant, 'zh-Hant'], [en, 'en']]) t.posts = Object.fromEntries(POSTS.map((p) => [p.id, p[key]]));
const COPY = { 'zh-Hant': zhHant, en, 'zh-Hans': toHans(zhHant), 'zh-TW': twCopy };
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
const OLD = ['en', 'zh-hans', 'tw', ...Object.values(ROUTES).filter(Boolean).map((r) => r.split('/')[0])];
for (const d of new Set(OLD)) rmSync(out(d), { recursive: true, force: true });

const routeHtml = (html, lang) => html.replace(/\{route:([a-z]+)\}/g, (_, r) => href(lang, r));
const headingText = { 'zh-Hant': new Set(), 'zh-Hans': new Set(), 'zh-TW': new Set() };
const collect = (lang, html) => {
  if (!headingText[lang]) return;
  const re = /<(h1|h2|h3|h4|summary|b)\b[^>]*>([\s\S]*?)<\/\1>/g;
  let m;
  while ((m = re.exec(html))) for (const ch of m[2].replace(/<[^>]+>/g, '')) headingText[lang].add(ch);
};

let count = 0;
const drafts = [];
const built = {};
for (const L of ALL_LANGS) {
  if (!isLive(L.key)) drafts.push('/' + L.prefix);
  const t = COPY[L.key];
  const render = (route, page) => {
    const result = page;
    const html = routeHtml(shell(t, L.key, route, { ...result, version }, result.body), L.key);
    collect(L.key, html);
    built[L.prefix + ROUTES[route] + 'index.html'] = html;
    write(L.prefix + ROUTES[route] + 'index.html', html);
    count++;
  };
  const meta = (title, description) => ({ title, description });
  render('home', { ...meta(t.home.title, t.home.description), ...P.home(t, L.key) });
  for (const id of servicesFor(L.key)) render(id, { ...meta(t.services[id].page.title, t.services[id].page.description), ...P.service(t, L.key, id) });
  render('work', { ...meta(t.pages.work.title, t.pages.work.description), ...P.workIndex(t, L.key) });
  for (const id of CASES) render(id, { ...meta(t.cases[id].detail.title, t.cases[id].detail.description), ...P.caseStudy(t, L.key, id) });
  render('about', { ...meta(t.pages.about.title, t.pages.about.description), ...P.about(t, L.key) });
  render('contact', { ...meta(t.pages.contact.title, t.pages.contact.description), ...P.contact(t, L.key) });
  if (hasRoute(L.key, 'pricing')) render('pricing', { ...meta(t.pages.pricing.title, t.pages.pricing.description), ...P.pricing(t, L.key) });
  render('faq', { ...meta(t.pages.faq.title, t.pages.faq.description), ...P.faqPage(t, L.key) });
  render('privacy', { ...meta(t.pages.privacy.title, t.pages.privacy.description), ...P.privacy(t, L.key) });
  for (const id of Object.keys(SUBPAGES)) if (hasRoute(L.key, id)) render(id, { ...meta(t.services[id].page.title, t.services[id].page.description), ...P.service(t, L.key, id) });
  if (hasRoute(L.key, 'blog')) {
    render('blog', { ...meta(t.pages.blog.title, t.pages.blog.description), ...P.blogIndex(t, L.key) });
    for (const p of POSTS) render(p.id, { ...meta(t.posts[p.id].title, t.posts[p.id].description), ...P.blogPost(t, L.key, p) });
  }
  if (hasRoute(L.key, 'partners')) render('partners', { ...meta(t.pages.partners.title, t.pages.partners.description), ...P.partners(t, L.key) });
  if (hasRoute(L.key, 'legal')) render('legal', { ...meta(t.pages.legal.title, t.pages.legal.description), ...P.legal(t, L.key) });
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
/* lastmod moves only when a page's HTML changes (ignoring the asset ?v= hash), so Google can trust it. */
const committed = (p) => { try { return execFileSync('git', ['show', `HEAD:${p}`], { cwd: ROOT, encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }); } catch { return null; } };
const unversioned = (s) => s.replace(/\?v=[\w.-]+/g, '');
const prevLastmod = Object.fromEntries([...(committed('sitemap.xml') || '').matchAll(/<loc>([^<]+)<\/loc>[\s\S]*?<lastmod>([^<]+)<\/lastmod>/g)].map((m) => [m[1], m[2]]));
const lastmod = (loc, file) => {
  const old = committed(file);
  return prevLastmod[loc] && old !== null && unversioned(old) === unversioned(built[file]) ? prevLastmod[loc] : today;
};
// Each published page once, with the published languages that have the same page as its alternates (same rule as <head>).
const urls = Object.keys(ROUTES).flatMap((route) => LANGS.filter((L) => routesFor(L.key).includes(route)).map((L, _, have) => {
  const alts = have.length < 2 ? [] : have.flatMap((A) => A.hreflang.map((h) => `    <xhtml:link rel="alternate" hreflang="${h}" href="${ORIGIN}${href(A.key, route)}"/>`));
  if (alts.length && hasRoute('zh-Hant', route)) alts.push(`    <xhtml:link rel="alternate" hreflang="x-default" href="${ORIGIN}${href('zh-Hant', route)}"/>`);
  const loc = ORIGIN + href(L.key, route);
  return `  <url>\n    <loc>${loc}</loc>\n${alts.map((a) => a + '\n').join('')}    <lastmod>${lastmod(loc, L.prefix + ROUTES[route] + 'index.html')}</lastmod>\n  </url>`;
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
  'display-tw': subset(CJK_TTC + '#3', 'assets/fonts/display-tw.woff2', [...new Set([...headingText['zh-TW'], ...punct])].filter((c) => c.charCodeAt(0) > 0x2000).sort().join('')),
  'display-hans': subset(CJK_TTC + '#2', 'assets/fonts/display-hans.woff2', [...new Set([...headingText['zh-Hans'], ...punct])].filter((c) => c.charCodeAt(0) > 0x2000).sort().join('')),
};
if (existsSync(join(SRC, 'fonts', 'OFL.txt'))) copyFileSync(join(SRC, 'fonts', 'OFL.txt'), out('assets/fonts/OFL.txt'));

console.log(`built ${count} pages (v${version})${drafts.length ? `, drafts (noindex, not committed): ${drafts.join(' ')}` : ''}; fonts: ${Object.entries(fontResults).map(([k, v]) => `${k} ${v}`).join(', ')}`);
