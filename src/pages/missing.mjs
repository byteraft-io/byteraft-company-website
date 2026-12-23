// 404. One file serves every address and every language: Chinese first, English beside it, and the way to the other homes.
import { LANGS, ORIGIN, href } from '../config.mjs';
import { cta, img } from '../parts.mjs';

export const route = 'missing';
export const file = '404.html'; // GitHub Pages shows this file for any address that does not exist
export const css = ['missing'];

export const copy = { 'zh-Hant': {
  title: '找不到這一頁｜Byteraft', description: '這個網址可能已經更改，或者漏了一個字。可以返回首頁，或者由服務、收費、案例和 Blog 找到你想看的內容。',
  h: '找不到這一頁', en: 'Page not found', p: '網址可能已經更改，或者漏了一個字。', pe: 'The address may have changed, or a letter may be missing.', asked: '你要找的網址',
  back: '返回首頁', instead: '可以改看', others: [['en', 'English home page'], ['zh-Hans', '简体中文首页'], ['zh-TW', '台灣站']],
} };

export function render(t, { k, c }) {
  const link = (r, label) => `<li><a href="${href(k, r)}">${label}</a></li>`;
  const body = `<section class="top pic"><div class="w"><div class="tt"><p class="crumb">404</p><h1>${t.h}</h1><p class="ln b" lang="en">${t.en}</p>
<p class="ld">${t.p}<br><span lang="en">${t.pe}</span></p><p class="dm" id="asked" hidden>${t.asked}　<code></code></p><div class="bt">${cta(t.back, href(k, 'home'))}</div></div></div>${img('missing', k, '', 1760, 1320, 'class="pc" fetchpriority="high"')}</section>
<section class="sc mis"><div class="w"><h2>${t.instead}</h2><ul class="b">${link('services', c.nav.all)}${link('pricing', c.nav.pricing)}${link('work', c.nav.work)}${link('blog', c.nav.blog)}${link('faq', c.nav.faq)}${link('contact', c.nav.contact)}</ul>
<ul class="oth">${t.others.map(([l, label]) => `<li><a class="tx" href="${href(l, 'home')}" lang="${LANGS.find((x) => x.key === l).html}">${label}</a></li>`).join('')}</ul></div></section>
<script>(function(){try{var s=decodeURIComponent(location.pathname),e=document.getElementById('asked');if(s!=='/404.html'){e.lastChild.textContent=s.length>60?s.slice(0,59)+'…':s;e.hidden=false}}catch(e){}})()</script>`;
  return { title: t.title, description: t.description, noindex: true, url: '/', body, alternates: LANGS.filter((l) => l.site === 'hk').map((l) => ({ l, url: ORIGIN + href(l.key, 'home') })) };
}
