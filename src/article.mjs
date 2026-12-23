// One article: its title on black, its text on white with the contents beside it, then the service it leads to.
import { ORIGIN, PRICES, MENU, href } from './config.mjs';
import { br, nobr, pieces } from './lib/html.mjs';
import { from, flat, ar } from './layout.mjs';
import { cta, rows, sh } from './parts.mjs';
import { day } from './copy/blog.mjs';
import { postParts } from './lib/post.mjs';

const priceKey = Object.fromEntries(MENU.flatMap(flat).filter((i) => i.price).map((i) => [i.id, i.price]));

export function article(p, { t, k, L, c, posts, art, alternates }) {
  const url = href(k, 'blog') + p.slug + '/'; const { body, toc, sources } = postParts(p, k, art, t);
  if (!p.n) throw new Error(`article ${p.no} is written but has no number: give it the next free n in posts/index.mjs`);
  const topic = t.topics[p.topic]; const title = nobr(p.title);
  if (k === 'zh-Hant') for (const [s, max] of [[p.title, 10], ...[...p.body.matchAll(/<h([23])[^>]*>([\s\S]*?)<\/h\1>/g)].map((m) => [m[2], m[1] === '2' ? 12.8 : 16])]) for (const [x, n] of pieces(s)) if (n > max) console.warn(`! article ${p.no}: too long for a phone line, add a | : ${x}`);
  const share = `/assets/share/blog-${p.slug}-${L.key.toLowerCase()}.jpg`;
  // what to read next: the ones chosen for this article, then others for the same reader, as far as they are written
  const live = posts.filter((x) => !x.soon && x.no !== p.no); const next = [...new Set([...p.more.map((n) => live.find((x) => x.no === n)), ...live.filter((x) => x.reader === p.reader), ...live].filter(Boolean))].slice(0, 3).map((x) => x.no);
  const services = p.services.map((id) => `<li><a href="${href(k, id)}"><b>${c.svc[id] ? c.svc[id][0] : c.nav[id]}</b><span>${priceKey[id] ? from(c, k, PRICES[priceKey[id]]) : ''}</span>${ar}</a></li>`).join('');
  // an article may ask its own closing question (front matter: ask, askp); the general one is for those that compare products
  const [askH, askP] = p.ask ? [p.ask, p.askp] : t.ask[p.reader]; const cited = sources.split('<li').length - 1;
  const long = pieces(p.title).reduce((n, [, w]) => n + w, 0) > (k === 'en' ? 34 : 30); const cut = body.indexOf('<h2'); const lead = body.slice(0, cut), rest = body.slice(cut);
  const fact = (a, b) => `<div><dt>${a}</dt><dd>${b}</dd></div>`;
  const html = `<article class="art ${p.reader}"><header class="top ahead"><div class="w"><nav class="crumb" aria-label="${c.ui.crumbs}"><ol><li><a href="${href(k, 'home')}">${c.ui.home}</a></li><li><a href="${href(k, 'blog')}">Blog</a></li><li><a href="${href(k, 'blog')}#${p.topic}">${topic[0]}</a></li></ol></nav>
<h1${long ? ' class="long"' : ''}>${br(p.title)}</h1><dl class="afacts">${fact(t.published, `<time datetime="${p.published}">${day(p.published, k)}</time>`)}${fact(t.checked, `<time datetime="${p.checked}">${day(p.checked, k)}</time>`)}${fact(t.reader, t.who[p.who || p.reader])}</dl></div></header>
<div class="wt t0 ab"><div class="w ag">${toc.length > 3 ? `<nav class="toc" aria-labelledby="toc"><div><p class="b" id="toc">${t.toc}</p><ol>${toc.map(([id, s]) => `<li><a href="#${id}">${s}</a></li>`).join('')}</ol></div></nav>` : ''}
<div class="txt lead1">
${lead}</div>
<div class="txt">
${rest}
</div>
<footer class="asrc">${cited > 10 ? `<details open><summary><h2>${t.sources}</h2><span class="r">${t.count.replace('{n}', cited)}</span></summary><ol>${sources}</ol></details>` : `<h2>${t.sources}</h2><ol>${sources}</ol>`}</footer></div></div>
</article>
<section class="sc"><div class="w aend"><div><h2>${br(askH)}</h2><p>${askP}</p>${cta(c.ui.cta, href(k, 'contact'))}</div><div><h3 class="r">${t.service}</h3><ul>${services}</ul></div></div></section>
${next.length ? `<section class="sc last"><div class="w">${sh(t.next)}${rows({ k, posts }, next, 3)}</div></section>` : ''}`;
  const ld = [{
    '@type': 'BlogPosting', '@id': ORIGIN + url + '#article', headline: title, description: p.description, image: [ORIGIN + share], datePublished: p.published, dateModified: p.checked, inLanguage: L.html, articleSection: nobr(topic[1]),
    author: { '@type': 'Organization', '@id': ORIGIN + '/#org', name: 'Byteraft', url: ORIGIN + '/' }, publisher: { '@id': ORIGIN + '/#org' }, mainEntityOfPage: ORIGIN + url, isPartOf: { '@id': ORIGIN + href(k, 'blog') + '#blog' },
  }];
  return { title: p.seo, ogTitle: title, description: p.description, article: { date: p.published, checked: p.checked }, share, url, alternates, body: html, ld, js: (art && art.js) || [], css: (art && art.css) || '',
    crumbs: [{ label: 'Byteraft', route: 'home' }, { label: 'Blog', route: 'blog' }, { label: title }] };
}
