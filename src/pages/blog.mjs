// Blog: two articles to begin with, one for each kind of reader, then every article under its topic.
import { href } from '../config.mjs';
import { br, nobr } from '../lib/html.mjs';
import copy from '../copy/blog.mjs';
import { ar } from '../parts.mjs';
import { fileArt } from '../art/files.mjs';
import { top } from '../service.mjs';
import { TOPICS, FIRST } from '../posts/index.mjs';

export const route = 'blog';
export const css = ['blog'];
export { copy };

export function render(t, x) {
  const { k, posts, cover } = x; const have = new Map(posts.map((p) => [p.no, p])); const url = (p) => href(k, 'blog') + p.slug + '/';
  const link = (p, inner) => (p.soon ? `<span>${inner}</span>` : `<a href="${url(p)}">${inner}</a>`);
  const topics = TOPICS.map((id) => ({ id, name: t.topics[id], list: posts.filter((p) => p.topic === id) })).filter((y) => y.list.length);
  // the free Excel files, each through the article that explains it
  const files = t.files.list.filter((f) => have.has(f.no) && !have.get(f.no).soon);
  const free = files.length < 2 ? '' : `<section class="tp" id="files"><div><h2>${t.files.name}</h2><p>${br(t.files.line)}</p></div><ul>${files.map((f) => `<li><a href="${url(have.get(f.no))}"><div class="cv fi">${fileArt[f.art]}</div><div><h3>${br(f.title)}</h3><p>${f.line}</p><p class="who">${f.who}</p></div></a></li>`).join('')}</ul></section>\n`;
  // both readers get the same number of articles, so the top looks finished with two articles and with thirty-two
  const first = (who) => FIRST[who].map((n) => have.get(n)).filter(Boolean); const show = Math.min(4, Math.max(1, Math.min(first('owner').length, first('tech').length)));
  const way = (who) => { const [p, ...rest] = first(who).slice(0, show); if (!p) return '';
    return `<section><h2>${br(t.first[who])}</h2><div class="lead">${link(p, `${cover(p)}<h3>${br(p.title)}</h3><p>${p.short}</p>`)}</div>${rest.length ? `<ul>${rest.map((y) => `<li>${link(y, `<b>${br(y.title)}</b>${ar}`)}</li>`).join('')}</ul>` : ''}</section>`; };
  const body = `${top(x, { name: t.h1, line: t.sub, lede: t.lede, acts: (free ? `<a class="btn g" href="#files">${t.files.name}</a>` : '') + topics.map((y) => `<a class="btn g" href="#${y.id}">${y.name[0]}</a>`).join('') })}
<div class="w duo first">${way('owner')}${way('tech')}</div>
<div class="wt idx"><div class="w">${free}${topics.map((y) => `<section class="tp" id="${y.id}"><div><h2>${y.name[0]}</h2><p>${br(y.name[1])}</p></div><ul>${y.list.map((p) => `<li>${link(p, `${cover(p)}<div><h3>${br(p.title)}</h3><p>${p.short}</p><p class="who">${t.who[p.who || p.reader]}</p></div>`)}</li>`).join('')}</ul></section>`).join('\n')}</div></div>`;
  const list = { '@type': 'Blog', '@id': 'https://www.byteraft.io' + href(k, 'blog') + '#blog', name: 'Byteraft Blog', inLanguage: k, publisher: { '@id': 'https://www.byteraft.io/#org' }, blogPost: posts.filter((p) => !p.soon).map((p) => ({ '@type': 'BlogPosting', headline: nobr(p.title), url: 'https://www.byteraft.io' + url(p) })) };
  return { title: t.title, description: t.description, body, ld: [list], crumbs: [{ label: 'Byteraft', route: 'home' }, { label: 'Blog', route: 'blog' }] };
}
export const ready = ['zh-Hant', 'en', 'zh-Hans'];
