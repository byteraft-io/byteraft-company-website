// Privacy and terms: the back of the form. Clean text on white, no art; numbered clauses, the numbers hanging in the margin.
import { EMAIL, href } from './config.mjs';
import { br, nobr } from './lib/html.mjs';
import { crumbs } from './service.mjs';

/** t: name, lede, updated, facts [[label, value]], sum {cols, rows} (a short table before the clauses), clauses [[heading, html]]. */
export function plainPage(t, x) {
  const { k, c } = x;
  const fill = (s) => s.replace(/\{([a-z#]+)\}/g, (_, r) => (r === 'email' ? `<a class="tx" href="mailto:${EMAIL}">${EMAIL}</a>` : href(k, r)));
  const sum = t.sum ? `<table class="ps"><thead><tr>${t.sum.cols.map((h) => `<th class="d" scope="col">${h}</th>`).join('')}</tr></thead><tbody>${t.sum.rows.map(([a, b]) => `<tr><th class="t" scope="row">${br(a)}</th><td class="d">${br(b)}</td></tr>`).join('')}</tbody></table>` : '';
  const body = `<div class="pl"><div class="pa"><div><nav class="crumb" aria-label="${c.ui.crumbs}"><ol><li><a href="${href(k, 'home')}">${c.ui.home}</a></li><li aria-current="page">${nobr(t.name)}</li></ol></nav>
<h1>${br(t.h1 || t.name)}</h1><p class="lede">${fill(t.lede)}</p>${t.facts ? `<dl>${t.facts.map(([a, b]) => `<div><dt class="d">${a}</dt><dd>${fill(b)}</dd></div>`).join('')}</dl>` : ''}<p class="upd">${t.updated}</p>
<ol class="pc">${t.clauses.map(([h], i) => `<li><a href="#c${i + 1}"><span>${i + 1}</span><span>${nobr(h)}</span></a></li>`).join('')}</ol></div></div>
<div class="pb">${sum}<ol class="cl">${t.clauses.map(([h, html], i) => `<li id="c${i + 1}"><b class="cn" aria-hidden="true">${i + 1}</b><h2>${br(h)}</h2>${fill(html.startsWith('<') ? html : `<p>${html}</p>`)}</li>`).join('')}</ol></div></div>`;
  return { title: t.title, description: t.description, paper: 'white', body, crumbs: crumbs(x, [], t.name) };
}
