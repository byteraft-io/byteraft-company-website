// One article: a numbered page of the account book. The cover is a form about its subject; the text is in the reader's own font.
import { ORIGIN, PRICES, MENU, href } from './config.mjs';
import { br, marks, titled, nobr, pieces } from './lib/html.mjs';
import { price } from './layout.mjs';
import { cta } from './parts.mjs';
import { day } from './copy/blog.mjs';
import { postParts } from './lib/post.mjs';
import { number } from './posts/index.mjs';


const priceKey = Object.fromEntries(MENU.flatMap((g) => g.items.flatMap((i) => [i, ...(i.kids || [])])).filter((i) => i.price).map((i) => [i.id, i.price]));

export function article(p, { t, k, L, c, posts, art, cover, alternates }) {
  const url = href(k, 'blog') + p.slug + '/'; const { body, toc, sources } = postParts(p, k, art, t);
  if (!p.n) throw new Error(`article ${p.no} is written but has no number: give it the next free n in posts/index.mjs`);
  const topic = t.topics[p.topic]; const title = nobr(p.title);
  if (k !== 'en') { for (const [s, max] of [[p.title, 9.6], ...[...p.body.matchAll(/<h([23])[^>]*>([\s\S]*?)<\/h\1>/g)].map((m) => [m[2], m[1] === '2' ? 12.2 : 16])]) for (const [x, n] of pieces(s)) if (n > max && k === 'zh-Hant') console.warn(`! article ${p.no}: too long for a phone line, add a | : ${x}`); }
  const share = `/assets/share/blog-${p.slug}-${L.key.toLowerCase()}.png`;
  // what to read next: the ones chosen for this article, then others for the same reader, as far as they are written
  const live = posts.filter((x) => !x.soon && x.no !== p.no); const next = [...new Set([...p.more.map((n) => live.find((x) => x.no === n)), ...live.filter((x) => x.reader === p.reader)].filter(Boolean))].slice(0, 3);
  const services = p.services.map((id) => `<li><a href="${href(k, id)}"><strong>${c.svc[id] ? c.svc[id][0] : c.nav[id]}</strong>${priceKey[id] ? price(c, k, PRICES[priceKey[id]]) : ''}<span aria-hidden="true">→</span></a></li>`).join('');
  // an article may ask its own closing question (front matter: ask, askp); the general one is for those that compare products
  const [askH, askP] = p.ask ? [p.ask, p.askp] : t.ask[p.reader]; const cited = sources.split('<li').length - 1;
  const pic = cover(p.no); const paper = (/fill="(#[0-9a-f]+)"/.exec(pic) || [])[1] || '#fff'; const long = pieces(p.title).reduce((n, [, w]) => n + w, 0) > (k === 'en' ? 32 : 27);
  const cut = body.indexOf('<h2'); const lead = body.slice(0, cut), rest = body.slice(cut);
  const html = `<article class="art ${p.reader}">
<header class="ahead"><p class="aline"><a class="d" href="${href(k, 'blog')}">Blog</a><a class="d" href="${href(k, 'blog')}#${p.topic}">${nobr(topic[1])}</a><span class="no">№ ${number(p)}</span></p>
<h1 class="${p.title.includes('|') ? 'mk' : ''}${long ? ' long' : ''}">${marks(p.title)}</h1><div class="acover" style="background:${paper}">${pic}</div>
<dl class="afacts"><div><dt class="d">${t.by}</dt><dd>Byteraft</dd></div><div><dt class="d">${t.published}</dt><dd><time datetime="${p.published}">${day(p.published, k)}</time></dd></div><div><dt class="d">${t.checked}</dt><dd><time datetime="${p.checked}">${day(p.checked, k)}</time></dd></div><div class="who"><dt class="d">${t.reader}</dt><dd>${t.who[p.reader]}</dd></div></dl></header>
<div class="agrid${toc.length > 3 ? '' : ' short'}"><div class="txt n lead1">
${lead}</div>
${toc.length > 3 ? `<nav class="toc" aria-labelledby="toc"><div><p class="lab" id="toc">${t.toc}</p><ol>${toc.map(([id, s]) => `<li><a href="#${id}">${br(s)}</a></li>`).join('')}</ol></div></nav>` : ''}
<div class="txt n">
${rest}
</div>
<footer class="asrc">${cited > 10 ? `<details open><summary><h2>${t.sources}</h2><span>${t.count.replace('{n}', cited)}</span></summary><ol class="n">${sources}</ol></details>` : `<h2>${t.sources}</h2><ol class="n">${sources}</ol>`}</footer></div>
</article>
<section class="aend"><div class="ask1"><h2>${br(askH)}</h2><p>${askP}</p></div><div class="ask2"><h2 class="lab">${t.service}</h2><ul>${services}</ul></div>${cta(c.ui.cta, href(k, 'contact'))}</section>
${next.length ? `<section class="anext n${next.length}"><h2>${t.next}</h2><ul>${next.map((x) => `<li>${cover(x.no)}<a href="${href(k, 'blog')}${x.slug}/"><b class="no">${number(x)}</b><h3>${titled(x.title)}</h3></a></li>`).join('')}</ul></section>` : ''}`;
  const ld = [{
    '@type': 'BlogPosting', '@id': ORIGIN + url + '#article', headline: title, description: p.description, image: [ORIGIN + share], datePublished: p.published, dateModified: p.checked, inLanguage: L.html, articleSection: nobr(topic[1]),
    author: { '@type': 'Organization', '@id': ORIGIN + '/#org', name: 'Byteraft', url: ORIGIN + '/' }, publisher: { '@id': ORIGIN + '/#org' }, mainEntityOfPage: ORIGIN + url, isPartOf: { '@id': ORIGIN + href(k, 'blog') + '#blog' },
  }];
  return { title: p.seo, ogTitle: title, description: p.description, paper: 'white', article: { date: p.published, checked: p.checked }, share, url, alternates, body: html, ld, js: (art && art.js) || [], css: (art && art.css) || '',
    crumbs: [{ label: 'Byteraft', route: 'home' }, { label: 'Blog', route: 'blog' }, { label: title }] };
}
