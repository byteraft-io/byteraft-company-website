/* Pieces that every page of the sample website shares. */
import { hero } from './art/heroes.mjs';

export const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
/** Text whose lines may only break at "|". */
export const lines = (s) => s.split('|').map((t) => `<span class="ln">${esc(t)}</span>`).join(' ').replace(/(?<=[\u3000-\u9fff\uff00-\uffef]<\/span>) (?=<span)/g, '');
export const url = (c, page, hash = '') => `${c.base}${page === 'home' ? '' : `${page}/`}${hash}`;
const isEnglish = (c) => c.lang === 'en-HK';
/** A price with the words around it in the order the language wants. */
export const price = (c, [per, amount, from]) => {
  const f = from ? `<span class="r9 from">${c.from}</span>` : '', p = per ? `<span class="r7 per">${per}</span>` : '', a = `<span class="num">$${amount}</span>`;
  return `<span class="price${from ? '' : ' flat'}">${(isEnglish(c) ? [f, a, p] : [p, a, f]).filter(Boolean).join(' ')}</span>`;
};
export const button = (c, cls = '') => `<a class="btn r9${cls && ` ${cls}`}" href="${url(c, 'contact')}">${c.ask}</a>`;

const ORDER = ['home', 'services', 'prices', 'about', 'contact'];
const bar = (c) => `<aside class="sample" aria-label="${c.bar[0]}"><p><b>${c.bar[0]}</b>${isEnglish(c) ? ' ' : '　'}${c.bar[1]}</p><a href="${c.back}">${c.bar[2]}</a></aside>`;
const top = (c, o, page) => `<header class="top"><a class="logo r9" href="${url(c, 'home')}">${c.brand}</a>
<nav class="r7" aria-label="${c.navLabel}">${ORDER.map((p) => `<a href="${url(c, p)}"${p === page ? ' aria-current="page"' : ''}>${c.nav[p]}</a>`).join('')}</nav>
<a class="lang r7" href="${url(o, page)}" hreflang="${o.lang}" lang="${c.other.lang}">${c.other.label}</a></header>`;

/** The hot first screen: heading, words, then the drawing. */
export const opening = (page, { h1, lead, more = '' }) => `<div class="hero"><div class="say"><h1>${lines(h1)}</h1><p class="lead r7">${lines(lead)}</p>${more}</div>
${hero(page, 'wide')}${hero(page, 'tall')}</div>`;

/** Everything the floating button on a phone may travel over. It stops where the page has its own button again. */
export const run = (c, body) => `<div class="run">${body}<p class="float">${button(c)}</p></div>`;
/** The last thing on a page: phone number and button. */
export const call = (c) => `<section class="call"><h2 class="r7">${c.phone}</h2><p class="num big">${c.tel}</p><p class="r7">${c.foot.hours}</p>${button(c, 'cold')}</section>`;

const foot = (c, page) => `<footer><div><p class="logo r9">${c.brand}</p><p>${c.phone} ${c.tel}<br>${c.foot.address}<br>${c.foot.hours}</p></div>
<ul class="r7" role="list">${ORDER.map((p) => `<li><a href="${url(c, p)}"${p === page ? ' aria-current="page"' : ''}>${c.nav[p]}</a></li>`).join('')}</ul>
<p class="note">${lines(c.foot.note)}</p></footer>`;

export function document(c, o, page, { title, desc, body, script = '' }, v) {
  const l = isEnglish(c) ? 'en' : 'zh';
  return `<!DOCTYPE html>
<html lang="${c.lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}｜${esc(c.suffix)}</title>
<meta name="description" content="${esc(desc)}">
<meta name="robots" content="noindex">
<meta name="theme-color" content="#111111">
<link rel="icon" href="/demo/assets/icon.svg" type="image/svg+xml">
<link rel="preload" href="/demo/assets/round-${l}-900.woff2?v=${v.fonts}" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/demo/assets/site.css?v=${v.css}">
</head>
<body class="${l} p-${page}">
<a class="skip" href="#main">${c.skip}</a>
${bar(c)}
${top(c, o, page)}
<main id="main">
${body}
</main>
${foot(c, page)}
${script ? `<script src="/demo/assets/${script}?v=${v.js}" defer></script>\n` : ''}</body>
</html>
`;
}
