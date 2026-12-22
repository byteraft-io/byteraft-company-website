/* The five pages. Each takes the words of its language (c). */
import { esc, lines, url, price, button, opening, run, call } from './parts.mjs';
import { map } from './art/heroes.mjs';
import { unitWide, unitTall, filter, rooms, year, step } from './art/figures.mjs';

const para = (list) => list.map((t) => `<p>${esc(t)}</p>`).join('');

export function home(c) {
  const t = c.home, s = t.services, a = t.area, en = c.lang === 'en-HK';
  return { ...t, body: `${opening('home', { h1: t.h1, lead: t.lead, more: button(c, 'cold') })}
${run(c, `<section class="menu"><div class="first">${button(c)}<p class="lead r7">${lines(t.lead)}</p></div>
<h2>${lines(s.h)}</h2>
<ul role="list">${s.rows.map(([id, name, text, per, amount, from]) => `<li><a href="${url(c, 'services', `#${id}`)}"><h3>${name}</h3><p>${esc(text)}</p>${price(c, [per, amount, from])}</a></li>`).join('')}</ul></section>
<section class="unit">${unitWide(t.inside.alt)}<div class="words"><h2>${lines(t.inside.h)}</h2><p>${esc(t.inside.p)}</p></div>${unitTall(t.inside.alt)}
<ol role="list">${t.inside.parts.map(([h, p], i) => `<li><span class="no num" aria-hidden="true">${i + 1}</span><h3>${h}</h3><p>${esc(p)}</p></li>`).join('')}</ol></section>
`)}
<section class="area">${map('wide', a.alt, a.names)}<div class="words"><h2>${lines(a.h)}</h2>${map('tall', a.alt, a.names)}
<dl>${a.groups.map(([h, list]) => `<div><dt class="r9">${h}</dt><dd>${list.join(en ? ', ' : '、')}</dd></div>`).join('')}</dl><p>${esc(a.p)}</p>
<div class="need"><p class="r7">${lines(a.ask)}</p>${button(c, 'cold')}</div></div></section>` };
}

export function services(c) {
  const t = c.services; const head = (x) => `<header><h2>${x.h}</h2>${price(c, x.price)}</header>`;
  const mark = { cold: '<svg viewBox="0 0 90 26" aria-hidden="true"><path d="M8 24C2 16 14 10 8 2M34 24C28 16 40 10 34 2M60 24C54 16 66 10 60 2"/></svg>', drip: '<i></i><i></i><i></i>' };
  return { ...t, body: `${opening('services', { h1: t.h1, lead: t.lead, more: `<ul class="jump r9" role="list">${t.links.map(([id, n]) => `<li><a href="#${id}">${n}</a></li>`).join('')}</ul>` })}
${run(c, `<section id="clean" class="clean">${head(t.clean)}<div class="words">${para(t.clean.p)}<dl>${t.clean.facts.map(([h, p]) => `<div><dt class="r9">${h}</dt><dd>${esc(p)}</dd></div>`).join('')}</dl></div>
<figure>${filter(t.clean.alt)}<figcaption class="r7"><span>${t.clean.cap[0]}</span><span>${t.clean.cap[1]}</span></figcaption></figure></section>
<section id="repair" class="repair">${head(t.repair)}<p class="intro">${esc(t.repair.p)}</p>
<ul role="list">${t.repair.faults.map(([k, h, p]) => `<li class="f-${k}"><h3><span>${h}</span>${mark[k] || ''}</h3><p>${esc(p)}</p></li>`).join('')}</ul></section>
<section id="install" class="install">${head(t.install)}<div class="words">${para(t.install.p)}</div>
<figure>${rooms(t.install.rooms, t.install.ft, t.install.alt)}<figcaption><b class="r9">${t.install.fig}</b> ${esc(t.install.note)}</figcaption></figure></section>
<section id="plan" class="plan">${head(t.plan)}<div class="words">${para(t.plan.p)}</div>
<figure>${year(t.plan, false)}${year(t.plan, true)}<figcaption>${esc(t.plan.cap)} <small>${esc(t.plan.src)}</small></figcaption></figure></section>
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
<ol role="list">${k.steps.map(([h, p], i) => `<li>${step(i)}<h3>${h}</h3><p>${esc(p)}</p></li>`).join('')}</ol><p class="after r9">${esc(k.after)}</p></section>
`)}
${call(c)}` };
}

export function contact(c) {
  const t = c.contact, f = t.form; const groups = c.home.area.groups;
  const field = (id, label, control, extra = '') => `<div class="field" data-field="${id}"><label class="r7" for="${id}">${label}</label>${extra}${control}<p class="err" id="${id}-err" hidden></p></div>`;
  const words = { err: f.err, left: f.left };
  return { ...t, script: 'form.js', body: `${opening('contact', { h1: t.h1, lead: t.lead })}
<section class="ask"><form method="dialog" data-words="${esc(JSON.stringify(words))}">
${field('name', f.name, '<input id="name" name="name" autocomplete="name" required>')}
${field('phone', f.phone, '<input id="phone" name="phone" type="tel" inputmode="tel" autocomplete="tel-national" required aria-describedby="phone-help">', `<p class="help" id="phone-help">${f.phoneHelp}</p>`)}
${field('unit', f.unit, `<select id="unit" name="unit" required><option value="">${f.choose}</option>${Object.values(c.units).map((u) => `<option>${u}</option>`).join('')}<option>${f.unsure}</option></select>`)}
${field('area', f.area, `<select id="area" name="area" required><option value="">${f.choose}</option>${groups.map(([g, l]) => `<optgroup label="${g}">${l.map((d) => `<option>${d}</option>`).join('')}</optgroup>`).join('')}</select>`)}
${field('msg', `${f.msg} <span class="opt">${f.optional}</span>`, '<textarea id="msg" name="msg" rows="4" aria-describedby="msg-help"></textarea>', `<p class="help" id="msg-help">${f.msgHelp}</p>`)}
<p class="sum" role="alert"></p><button class="btn r9">${f.send}</button><p class="note">${f.note}</p></form>
<div class="done" tabindex="-1" hidden><h2>${lines(f.done.h)}</h2><p>${esc(f.done.p)}</p><p class="r7">${esc(f.done.p2)}</p><dl></dl><button type="button" class="btn r9">${f.done.again}</button></div>
<div class="side"><h2>${t.side.h}</h2><p class="num">${c.tel}</p><p>${t.side.hours.join('<br>')}</p><h3>${t.side.addr}</h3><p>${c.foot.address}</p></div></section>` };
}
export const PAGES = { home, services, prices, about, contact };
