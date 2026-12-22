/* The five pages. Each takes the words of its language (c). */
import { esc, lines, url, price, button, opening, run, call } from './parts.mjs';
import { map } from './art/heroes.mjs';
import { machines } from './art/objects.mjs';
import { unitWide, unitTall, filter, rooms, measure, year, step } from './art/figures.mjs';

const para = (list) => list.map((t) => `<p>${esc(t)}</p>`).join('');

export function home(c) {
  const t = c.home, s = t.services, a = t.area, en = c.lang === 'en-HK';
  return { ...t, body: `${opening('home', { h1: t.h1, lead: t.lead, more: `${button(c, 'cold')} <span class="r7 tel">${c.phone} <span class="num">${c.tel}</span></span>` })}
<section class="menu"><div class="first">${button(c)}<p class="lead r7">${lines(t.lead)}</p></div>
<h2>${lines(s.h)}</h2>
<ul role="list">${s.rows.map(([id, name, text, per, amount, from]) => `<li><a href="${url(c, 'services', `#${id}`)}"><h3>${name}</h3><p>${esc(text)}</p>${price(c, [per, amount, from])}</a></li>`).join('')}</ul></section>
${run(c, `<section class="unit">${unitWide(t.inside.alt)}<div class="words"><h2>${lines(t.inside.h)}</h2><p>${esc(t.inside.p)}</p></div>${unitTall(t.inside.alt)}
<ol role="list">${t.inside.parts.map(([h, p], i) => `<li><span class="no num" aria-hidden="true">${i + 1}</span><h3>${h}</h3><p>${esc(p)}</p></li>`).join('')}</ol></section>
`)}
<section class="area">${map('wide', a.alt, a.names)}<div class="words"><h2>${lines(a.h)}</h2>${map('tall', a.alt, a.names)}
<dl>${a.groups.map(([h, list]) => `<div><dt class="r9">${h}</dt><dd>${list.map((d) => `<span class="nb">${d}</span>`).join(en ? ', ' : '、')}</dd></div>`).join('')}</dl><p>${esc(a.p)}</p>
<div class="need"><p class="r7">${lines(a.ask)}</p>${button(c, 'cold')}<p class="r7 tel">${c.phone} <span class="num">${c.tel}</span></p></div></div></section>` };
}

export function services(c) {
  const t = c.services; const head = (x) => `<header><h2>${x.h}</h2>${price(c, x.price)}</header>`;
  const mark = { cold: '<svg viewBox="0 0 84 84" aria-hidden="true"><path d="M14 78C-2 58 30 42 14 22S14 6 14 6M42 78C26 58 58 42 42 22S42 6 42 6M70 78C54 58 86 42 70 22S70 6 70 6"/></svg>', drip: '<i></i><i></i><i></i>' };
  return { ...t, body: `${opening('services', { h1: t.h1, lead: t.lead, more: `<ul class="jump r9" role="list">${t.links.map(([id, n]) => `<li><a href="#${id}">${n}</a></li>`).join('')}</ul>` })}
${run(c, `<section id="clean" class="clean">${head(t.clean)}<div class="words">${para(t.clean.p)}<dl>${t.clean.facts.map(([h, p]) => `<div><dt class="r9">${h}</dt><dd>${esc(p)}</dd></div>`).join('')}</dl></div>
<figure>${filter(t.clean.alt)}<figcaption class="r7"><span>${t.clean.cap[0]}</span><span>${t.clean.cap[1]}</span></figcaption></figure></section>
<section id="repair" class="repair">${head(t.repair)}<p class="intro">${esc(t.repair.p)}</p>
<ul role="list">${t.repair.faults.map(([k, h, p]) => `<li class="f-${k}"><h3><span>${h}</span>${mark[k] || ''}</h3><p>${esc(p)}</p></li>`).join('')}</ul></section>
<section id="install" class="install">${head(t.install)}<div class="words">${para(t.install.p)}${measure(t.install.dims, t.install.dimsAlt)}</div>
<figure>${rooms(t.install.rooms, t.install.ft, t.install.alt)}<figcaption><b class="r9">${t.install.fig}</b> ${esc(t.install.note)}</figcaption></figure></section>
<section id="plan" class="plan">${head(t.plan)}<div class="words">${para(t.plan.p)}</div>
<figure>${year(t.plan, false)}${year(t.plan, true)}<figcaption>${lines(t.plan.cap)} <small>${esc(t.plan.src)}</small></figcaption></figure></section>
`)}
${call(c)}` };
}

export function prices(c) {
  const t = c.prices; const kinds = Object.values(c.units);
  // the roles keep it a table for screen readers when the phone layout turns rows into blocks
  return { ...t, body: `${opening('prices', { h1: t.h1, lead: t.lead })}
${run(c, `<section class="list"><h2 class="sr">${t.table}</h2>
<table role="table"><thead role="rowgroup"><tr role="row"><td role="cell"></td>${kinds.map((k) => `<th role="columnheader" scope="col" class="r9">${k}</th>`).join('')}</tr></thead>
<tbody role="rowgroup">${t.rows.map(([h, v]) => `<tr role="row"><th role="rowheader" scope="row" class="r9">${h}</th>${v.map((x) => `<td role="cell"><span class="num">$${x}</span></td>`).join('')}</tr>`).join('')}</tbody></table>
<ul class="notes">${t.notes.map((n) => `<li>${esc(n)}</li>`).join('')}</ul></section>
<section class="fix"><div class="words"><h2>${t.repair.h}</h2><p>${esc(t.repair.p)}</p></div><dl>${t.repair.rows.map(([h, a, f]) => `<div><dt class="r9">${h}</dt><dd>${price(c, ['', a, f])}</dd></div>`).join('')}</dl></section>
<section class="extra"><h2>${lines(t.extra.h)}</h2><ul>${t.extra.rows.map((x) => `<li>${esc(x)}</li>`).join('')}</ul></section>
`)}
${call(c)}` };
}

export function about(c) {
  const t = c.about; const k = t.check; const big = (s) => lines(s).replace(/(\d+)(°?)/g, '<span class="num">$1$2</span>');
  return { ...t, body: `${opening('about', { h1: t.h1, lead: t.lead })}
${run(c, `<section class="story"><p class="big r9">${big(t.line)}</p><div class="words">${para(t.p)}</div></section>
<section class="check"><div class="words"><h2>${lines(k.h)}</h2><p>${esc(k.p)}</p></div>
<ol role="list">${k.steps.map(([h, p], i) => `<li>${step(i)}<h3>${h}</h3><p>${esc(p)}</p></li>`).join('')}</ol><p class="after r9">${lines(k.after)}</p></section>
`)}
${call(c)}` };
}

export function contact(c) {
  const t = c.contact, f = t.form; const groups = c.home.area.groups; const kinds = Object.values(c.units), pictures = machines();
  const field = (id, label, hint, control, help = '') => `<div class="field" data-field="${id}"><label class="r7" for="${id}">${label}${hint && ` <span class="opt">${hint}</span>`}</label>${control}${help}<p class="err" id="${id}-err" hidden></p></div>`;
  const kind = (k, i) => `<label${k === f.unsure ? ' class="unsure"' : ''}><input type="radio" name="unit" value="${k}" required>${pictures[i]}<span class="r7">${k}</span></label>`;
  return { ...t, script: 'form.js', body: `${opening('contact', { h1: t.h1, lead: t.lead, more: `<p class="r7 when">${c.foot.hours}</p><p class="sr">${c.phone} ${c.tel}</p>` })}
<section class="ask"><form method="dialog" data-words="${esc(JSON.stringify({ err: f.err, left: f.left }))}">
${field('name', f.name, '', '<input id="name" name="name" autocomplete="name" required>')}
${field('phone', f.phone, f.phoneHelp, '<input id="phone" name="phone" type="tel" inputmode="tel" autocomplete="tel-national" required>')}
<fieldset class="field pick" data-field="unit" role="radiogroup"><legend class="r7">${f.unit}</legend><div class="kinds">${[...kinds, f.unsure].map(kind).join('')}</div><p class="err" id="unit-err" hidden></p></fieldset>
${field('area', f.area, '', `<select id="area" name="area" required><option value="">${f.choose}</option>${groups.map(([g, l]) => `<optgroup label="${g}">${l.map((d) => `<option>${d}</option>`).join('')}</optgroup>`).join('')}</select>`)}
${field('msg', f.msg, f.optional, '<textarea id="msg" name="msg" rows="3" aria-describedby="msg-help"></textarea>', `<p class="help" id="msg-help">${f.msgHelp}</p>`)}
<div class="send"><p class="sum" role="alert"></p><button class="btn r9">${f.send}</button><p class="note">${f.note}</p></div></form>
<div class="done" tabindex="-1" hidden><h2>${lines(f.done.h)}</h2><p>${esc(f.done.p)}</p><p class="r7">${esc(f.done.p2)}</p><dl></dl><button type="button" class="btn r9">${f.done.again}</button></div></section>` };
}
export const PAGES = { home, services, prices, about, contact };
