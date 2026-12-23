// Privacy and terms: the title on black, the clauses on white with the contents beside them.
import { EMAIL, href } from './config.mjs';
import { br, nobr } from './lib/html.mjs';
import { table, list } from './parts.mjs';
import { top, crumbs } from './service.mjs';

/** t: name, h1 (when it is longer than the name), lede, updated, facts [[label, value]], sum {cols, rows} (a short table before
    the clauses), clauses [[heading, html]]. */
export function plainPage(t, x) {
  const { k } = x; const name = t.h1 || t.name;
  const fill = (s) => s.replace(/\{([a-z#]+)\}/g, (_, r) => (r === 'email' ? `<a class="tx" href="mailto:${EMAIL}">${EMAIL}</a>` : href(k, r)));
  const body = `${top(x, { name, lede: fill(t.lede) }).replace('</div></div></section>', `<p class="dm">${t.updated}</p></div></div></section>`)}
<div class="wt t0 pl"><div class="w ag"><nav class="toc" aria-label="${nobr(name)}"><div><ol>${t.clauses.map(([h], i) => `<li><a href="#c${i + 1}">${br(h)}</a></li>`).join('')}</ol></div></nav>
<div class="txt">${t.facts ? list(t.facts.map(([a, b]) => [a, fill(b)]), 'df') : ''}${t.sum ? table(t.sum.cols, t.sum.rows.map(([a, b]) => [a, br(b)]), { cls: 'sum' }) : ''}
${t.clauses.map(([h, html], i) => `<section id="c${i + 1}"><h2>${br(h)}</h2>${fill(html.startsWith('<') ? html : `<p>${html}</p>`)}</section>`).join('\n')}</div></div></div>`;
  return { title: t.title, description: t.description, body, crumbs: crumbs(x, [], name) };
}
