// 404. The slip you hand in to have an old order looked up: the number asked for in handwriting, and the answer in a red
// box stamp. One file serves every address and every language, so the slip is printed in three languages.
import { LANGS, ORIGIN, href } from '../config.mjs';
import { cta, serial } from '../parts.mjs';

export const route = 'missing';
export const file = '404.html'; // GitHub Pages shows this file for any address that does not exist
export const css = ['missing'];

export const copy = { 'zh-Hant': {
  title: '找不到這一頁｜Byteraft', description: '這個網址可能已經更改，或者漏了一個字。可以返回首頁，或者由服務、收費、案例和 Blog 找到你想看的內容。',
  doc: ['查單紙', 'LOOK-UP SLIP'], rows: ['要找的網址', '結果', '可以改查'],
  stamp: '查無此單', h: '找不到這一頁', en: 'Page not found', p: '這個網址可能已經更改，或者漏了一個字。', pe: 'The address may have changed, or a letter may be missing.',
  back: '返回首頁', others: [['en', 'English home page'], ['zh-Hans', '简体中文首页'], ['zh-TW', '台灣站']],
} };

export function render(t, { k, c }) {
  const link = (r, label) => `<li><a class="tx" href="${href(k, r)}">${label}</a></li>`;
  const body = `<section class="mis"><div class="mh"><p class="ttl">${t.doc[0]}<em>${t.doc[1]}</em></p>${serial('404')}</div>
<dl><div class="m1"><dt class="d">${t.rows[0]}</dt><dd><span class="pen" id="asked">?</span></dd></div>
<div class="m2"><dt class="d">${t.rows[1]}</dt><dd><p class="nx d" aria-hidden="true"><span>${t.stamp}</span></p><div><h1>${t.h}<small lang="en">${t.en}</small></h1><p>${t.p}<br><span lang="en">${t.pe}</span></p></div></dd></div>
<div class="m3"><dt class="d">${t.rows[2]}</dt><dd><ul>${link('services', c.nav.all)}${link('pricing', c.nav.pricing)}${link('work', c.nav.work)}${link('blog', c.nav.blog)}${link('faq', c.nav.faq)}${link('contact', c.nav.contact)}</ul><ul class="n">${t.others.map(([l, label]) => `<li><a class="tx" href="${href(l, 'home')}" lang="${LANGS.find((x) => x.key === l).html}">${label}</a></li>`).join('')}</ul></dd></div></dl>${cta(t.back, href(k, 'home'))}</section>
<script>(function(){try{var s=decodeURIComponent(location.pathname);if(s!=='/404.html')document.getElementById('asked').textContent=s.length>44?s.slice(0,43)+'…':s}catch(e){}})()</script>`;
  const ascii = Array.from({ length: 94 }, (_, i) => `&#${33 + i};`).join('');
  return { title: t.title, description: t.description, paper: 'pink', noindex: true, url: '/', body, fonts: `<span class="pen">${ascii}…</span>`, alternates: LANGS.filter((l) => l.site === 'hk').map((l) => ({ l, url: ORIGIN + href(l.key, 'home') })) };
}
