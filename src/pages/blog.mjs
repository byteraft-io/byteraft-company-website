// Blog: the index of an account book. Topics are its thumb tabs, cut lower and lower down the edge as in a real one.
import { href } from '../config.mjs';
import { br, titled, nobr } from '../lib/html.mjs';
import copy from '../copy/blog.mjs';
import { TOPICS, FIRST, number } from '../posts/index.mjs';

export const route = 'blog';
export const css = ['blog'];
export { copy };
const PAPERS = ['yellow', 'pink', 'white'];


export function render(t, { k, c, posts, cover }) {
  const have = new Map(posts.map((p) => [p.no, p]));
  const url = (p) => href(k, 'blog') + p.slug + '/';
  const topics = TOPICS.map((id) => ({ id, name: t.topics[id], list: posts.filter((p) => p.topic === id) })).filter((x) => x.list.length);
  const line = (p) => `<li>${p.soon ? '<span class="row">' : `<a class="row" href="${url(p)}">`}<b class="no">${number(p)}</b><h3>${titled(p.title)}</h3><p>${p.short}</p><span class="who">${t.who[p.reader]}</span>${p.soon ? '</span>' : '</a>'}</li>`;
  const first = (who) => FIRST[who].map((n) => have.get(n)).filter(Boolean); const show = Math.min(4, Math.max(1, Math.min(first('owner').length, first('tech').length)));
  const way = (who) => { const list = first(who).slice(0, show); const p = list[0]; if (!p) return '';
    return `<section class="door ${who}"><h2>${titled(t.first[who])}</h2><a class="lead" href="${url(p)}">${cover(p.no)}<span><b class="no">${number(p)}</b><strong>${titled(p.title)}</strong></span></a><ul>${list.slice(1).map((x) => `<li>${x.soon ? `<span>` : `<a href="${url(x)}">`}<b class="no">${number(x)}</b><strong>${titled(x.title)}</strong>${x.soon ? '</span>' : '</a>'}</li>`).join('')}</ul></section>`; };
  const body = `<header class="bhead"><h1>${t.h1}</h1><h2>${br(t.sub)}</h2><p>${t.lede}</p></header>
<div class="doors">${way('owner')}${way('tech')}</div>
<div class="book"><div class="btop"><h2>${t.index}${t.indexEn ? `<em>${t.indexEn}</em>` : ''}</h2>${t.cols.map((x) => `<span class="d" aria-hidden="true">${x}</span>`).join('')}<nav aria-label="${t.tabs}" style="--n:${[1, 1, 2, 3, 4, 3, 3, 4, 4][topics.length]}">${topics.map((x) => `<a class="d" href="#${x.id}">${x.name[0]}</a>`).join('')}</nav></div>
${topics.map((x, i) => `<section class="tp ${PAPERS[i % 3]}" id="${x.id}" style="--i:${i}"><div class="tn"><h2>${x.name[0]}</h2><p>${br(x.name[1])}</p></div><ul>${x.list.map(line).join('')}</ul><div class="tabs" aria-hidden="true">${topics.map((y, j) => (j < i ? '<i></i>' : `<a class="d ${PAPERS[j % 3]}${j === i ? ' on' : ''}" href="#${y.id}" tabindex="-1">${y.name[0]}</a>`)).join('')}</div></section>`).join('\n')}
</div>`;
  const list = { '@type': 'Blog', '@id': 'https://www.byteraft.io' + href(k, 'blog') + '#blog', name: 'Byteraft Blog', inLanguage: k, publisher: { '@id': 'https://www.byteraft.io/#org' }, blogPost: posts.filter((p) => !p.soon).map((p) => ({ '@type': 'BlogPosting', headline: nobr(p.title), url: 'https://www.byteraft.io' + url(p) })) };
  return { title: t.title, description: t.description, paper: 'white', body, ld: [list], crumbs: [{ label: 'Byteraft', route: 'home' }, { label: 'Blog', route: 'blog' }] };
}
export const ready = ['zh-Hant', 'en', 'zh-Hans'];
