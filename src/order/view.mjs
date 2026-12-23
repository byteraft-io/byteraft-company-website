// What the order demo prints. The build and the browser use the same functions, so the finished example that shows without
// JavaScript and the live one cannot drift apart. `w` = the words of the language, `o` = the result of work() in rules.mjs.
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const num = (n) => n.toLocaleString('en-US'); const put = (s, o) => s.replace(/\{(\w+)\}/g, (_, k) => o[k]);
const qty = (n, p, w) => (w.plural ? `${num(n)} ${n === 1 ? p.unit : p.units || p.unit}` : `${num(n)} ${p.unit}`);

/** The message with a line under every piece the system has read, and another colour under what it has to ask. */
export const marked = (text, marks) => { let out = '', i = 0; for (const [a, b, kind] of marks) { if (a < i) continue; out += esc(text.slice(i, a)) + `<u class="${kind === 'ask' ? 'q' : 'ok'}">${esc(text.slice(a, b))}</u>`; i = b; } return out + esc(text.slice(i)) + '\n'; };

/** The delivery day in words. In the printed example there is no real date, only the word the customer used. */
export function when(o, w, date) {
  if (!o.day && !o.part) return w.noday; const part = o.part ? w[o.part] : '';
  if (date) return put(w.date, { d: date.getDate(), m: w.months ? w.months[date.getMonth()] : date.getMonth() + 1, w: w.week[date.getDay()], p: part }).trim().replace(/,$/, '');
  return put(w.plain, { d: o.day && 'add' in o.day ? w.days[o.day.add] : o.day && 'week' in o.day ? w.on + w.week[o.day.week] : '', p: part }).trim();
}

const step = (r, d, w) => `<button type="button" data-step="${d}" aria-label="${esc(r.p.name)}${w.gap}${d > 0 ? w.more : w.less}">${d > 0 ? '+' : '\u2212'}</button>`;
/** One line of the order. It is lit while a person still has to ask, and red when there is not enough stock. */
export function row(r, w) {
  const open = r.n === null; const short = r.left < 0;
  const note = open ? w.missing : short ? put(w.short, { q: qty(-r.left, r.p, w) }) : r.how === 'usual' ? w.usual : r.how === 'changed' ? w.changed : '';
  return `<li data-id="${r.p.id}" class="${open ? 'open' : short ? 'short' : ''}"><span class="src">${r.from ? w.quote[0] + esc(r.from) + w.quote[1] : w.last}</span><b class="nm">${esc(r.p.name)}<small class="r">${note || esc(r.p.pack || '')}</small></b><span class="qt">${step(r, -1, w)}<input type="text" inputmode="numeric" maxlength="4" value="${r.n === null ? '' : r.n}" aria-label="${esc(r.p.name)}${w.gap}${w.qty}">${step(r, 1, w)}<i>${esc(w.plural && r.n !== 1 ? r.p.units || r.p.unit : r.p.unit)}</i></span><b class="amt">${open ? '?' : num(r.sum)}</b><span class="stk">${open ? num(r.p.stock) : `${num(r.p.stock)} → <b>${num(Math.max(0, r.left))}</b>`}</span></li>`;
}
/** A piece of the message that is not in the product list: it stays in sight until somebody ticks it off. */
export const asked = (a, w) => `<li class="open unk${a.done ? ' done' : ''}"><span class="src">${w.quote[0]}${esc(a.text)}${w.quote[1]}</span><b class="nm">${w.unread}</b><label><input type="checkbox" value="${esc(a.text)}"${a.done ? ' checked' : ''}>${w.settled}</label></li>`;
export const lines = (o, w) => o.rows.map((r) => row(r, w)).join('') + o.asks.map((a) => asked(a, w)).join('') || `<li class="none">${w.empty}</li>`;

/** The three papers one order prints. All three carry the same figures; each shows what that department needs. */
export function papers(o, s, w, day) {
  const ok = o.rows.filter((r) => r.n); const no = o.open || o.lack || !ok.length; const state = `<span class="bd ${no ? (o.lack && !o.open ? 'no' : 'wa') : 'ok'}">${no ? (o.lack && !o.open ? w.lack : w.wait) : w.go}</span>`;
  const head = ([name, who]) => `<header><h4>${name}</h4><span>${who}</span></header>`; const pieces = ok.reduce((a, r) => a + r.n, 0);
  const none = `<p class="nil">${w.nothing}</p>`;
  return `<section class="doc">${head(w.papers[0])}<p class="to"><span>${esc(s.who)}</span><span>${day}</span></p>${ok.length ? `<table><tbody>${ok.map((r) => `<tr><td>${esc(r.p.name)}</td><td>${qty(r.n, r.p, w)}</td><td>${num(r.sum)}</td></tr>`).join('')}</tbody><tfoot><tr><td colspan="2"><b>${w.total}</b></td><td><b>${num(o.total)}</b></td></tr></tfoot></table>` : none}${state}</section>
<section class="doc">${head(w.papers[1])}<dl><div><dt>${w.bill}</dt><dd>#${s.no}</dd></div><div><dt>${w.client}</dt><dd>${esc(s.who)}</dd></div><div><dt>${w.paid}</dt><dd>0</dd></div><div class="due"><dt>${w.due}</dt><dd class="b"><small>HK$</small>${num(o.total)}</dd></div></dl></section>
<section class="doc">${head(w.papers[2])}${ok.length ? `<table><tbody>${ok.map((r) => `<tr><td>${esc(r.p.name)}</td><td><b>${qty(r.n, r.p, w)}</b></td><td${r.left < r.p.low ? ' class="low"' : ''}>${r.left < 0 ? put(w.short, { q: qty(-r.left, r.p, w) }) : r.left < r.p.low ? w.low : `${w.left} ${num(r.left)}`}</td></tr>`).join('')}</tbody></table><p class="cnt"><span>${put(w.count, { n: ok.length })}</span><b>${put(pieces === 1 ? w.pieceOne || w.pieces : w.pieces, { n: num(pieces) })}</b></p>` : none}</section>`;
}
export const summary = (o, w) => put(w.live, { n: o.rows.filter((r) => r.n).length, t: num(o.total), q: o.open });
export const openText = (o, w) => (o.open ? put(o.open === 1 ? w.openOne : w.openMany, { n: o.open }) : o.lack ? put(w.lacks, { n: o.lack }) : w.clear);
