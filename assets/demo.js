(() => {
'use strict';
// The rules behind the order demo: a customer's message in, an order out. Plain pattern rules, no AI, no network.
// The build runs them once to print the finished example; the browser runs the same file while the visitor types.
// Two principles: nothing in a message is dropped in silence, and nothing is guessed. What the rules cannot read is
// handed to a person as a question.

const DIGIT = { 零: 0, 〇: 0, 一: 1, 二: 2, 兩: 2, 两: 2, 三: 3, 四: 4, 五: 5, 六: 6, 七: 7, 八: 8, 九: 9 }; const HAN = '零〇一二兩两三四五六七八九十廿卅百';
const EN = { one: 1, two: 2, three: 3, four: 4, five: 5, six: 6, seven: 7, eight: 8, nine: 9, ten: 10, twelve: 12, twenty: 20, thirty: 30 };
/** 十二 -> 12, 廿四 -> 24, 一百二十 -> 120 */
function hanNumber(s) {
  let sum = 0, n = 0;
  for (const c of s) { if (c in DIGIT) { n = DIGIT[c]; continue; } if (c === '廿') sum += 20; else if (c === '卅') sum += 30; else sum += (n || 1) * (c === '百' ? 100 : 10); n = 0; }
  return sum + n;
}

// 250ml, 5kg, 10點, 25號 and $78 are not quantities
const NOT_QTY = /^\s*(?:kg|g\b|ml|l\b|公斤|克|毫升|升|點|点|:|號|号|月|日|\/|am\b|pm\b|蚊|元|%|歲|樓|楼)/i;
const UNIT = /^\s*(?:箱|包|罐|樽|支|盒|袋|件|個|个|瓶|排|條|条|隻|只|卷|桶|板|$|[，,。;；])/;
/** Every quantity in a piece of text, in order: 6箱, x 6, 十二箱, 半打, two dozen. */
function quantities(s) {
  const out = []; const re = new RegExp(`(半|half a|[${HAN}]+|\\d+|${Object.keys(EN).join('|')})?\\s*(?:打|dozen|doz\\b)|(?:hk)?\\$\\s*\\d+|\\d+(?:\\.\\d+)?|[${HAN}]+|\\b(?:${Object.keys(EN).join('|')})\\b`, 'gi');
  const value = (w) => (/^\d+$/.test(w) ? +w : EN[w.toLowerCase()] || hanNumber(w));
  for (let m; (m = re.exec(s));) {
    const [t, many] = m; const end = m.index + t.length; const after = s.slice(end); const add = (n) => out.push({ n, at: m.index, end });
    if (/^(?:hk)?\$/i.test(t)) continue;
    if (/(?:打|dozen|doz)$/i.test(t)) { add(!many ? 12 : /半|half/i.test(many) ? 6 : 12 * value(many)); continue; }
    const no = NOT_QTY.exec(after); if (no) { re.lastIndex = end + no[0].length; continue; }
    // a Chinese number counts only beside a unit or at the end: 一齊 and 第一 are not quantities
    if (/^\d+$/.test(t) || EN[t.toLowerCase()]) add(value(t)); else if (!t.includes('.') && UNIT.test(after) && s[m.index - 1] !== '第') add(value(t));
  }
  return out;
}

const HELLO = /^\s*(?:hi|hello|hey)?[\s,!，！]*(?:good\s+)?(?:morning|afternoon)\b(?=[\s,.!，。！]|$)|早晨|早上好|早安/i;
const DAY = [[/大後日|大后天|大後天/, 3], [/後日|后天|後天/, 2], [/聽日|听日|明天|明日|\btomorrow\b|\btmr\b/i, 1], [/今日|今天|\btoday\b/i, 0]];
const WEEK = /(下)?(?:星期|禮拜|礼拜|週|周)([一二三四五六日天])/; const WEEK_EN = /\b(next\s+)?(mon|tue|wed|thu|fri|sat|sun)[a-z]*\b/i; const DATE = /(?:(\d{1,2})\s*月\s*)?(\d{1,2})\s*(?:號|号|日)/;
const PART = [[/朝早|上晝|上昼|早上|上午|\bmorning\b|\bam\b/i, 'am'], [/下晝|下昼|下午|晏晝|晏昼|\bafternoon\b|\bpm\b/i, 'pm']];
const USUAL = /照舊|照旧|老樣|老样|照上次|跟上次|same as (?:last time|usual|before)|as usual|the usual|usual order|\blast (?:time|order)\b/gi;
const DROP = /唔要|不要|取消|毋須|不用|cancel|\bno\b|\bskip\b|\bwithout\b/i; const CHANGE = /改|轉做|转做|變|变|應該|应该|instead|make (?:it|that)|change/i;
const UNSURE = /至|到|或|定|還是|还是|\bor\b|\bto\b|-|~/i;
const PLAIN = /^(?:hi+|hello|hey|dear|good|你好|您好|哈囉|唔該晒?|多謝晒?|麻煩晒?|麻烦了?|謝謝|谢谢|thanks?(?: you)?|thx|please|pls|ok|唔係|不是|no|好|係|是|呀|啊|送|送貨|送货|deliver(?:y|ed)?|落單|落单|下單|下单|order|得唔得|可以嗎|可以吗|能不能|能|吗|嗎|要|想要|我要|again|to|on|the|and|by|也|都|啦|吧|㗎|嘅|的|不過|不过|但係|但是|但|but|\s|[!！?？~～.,;；:：()（）-])+$/i;
// 陳太呀, 何生士多, This is Mrs Chan: who is writing, nothing to ask about
const NAME = /^\s*(?:我係|我是|this is|it's|here is)?\s*(?:(?:mr|mrs|miss|ms)\.?\s+[a-z]+(?: here| from [a-z' ]+)?|[\u4e00-\u9fff]{1,5}(?:太|生|先生|太太|小姐|姐|哥|姨|伯)(?:呀|啊|士多|小廚|茶餐廳)?)\s*$/i;
// characters that may touch a one-character product name without making it another product: 米要5包, but not 米粉 or 豉油
const BEFORE = '箱包罐樽支盒袋件個个瓶排條条打要加同和及與与跟啲的嘅欠爭埋再係是送入叫有'; const AFTER = `${HAN}半要加係是都又同和及與与跟改記记住送唔不多少再先呢啦有冇點点爭得`;
const joined = (c, ok) => !!c && c >= '\u4e00' && c <= '\u9fff' && !ok.includes(c);

const half = (s) => s.replace(/[\uff01-\uff5e]/g, (c) => String.fromCharCode(c.charCodeAt(0) - 0xfee0)).replace(/\u3000/g, ' ');
const blank = (s, re) => s.replace(re, (m) => ' '.repeat(m.length)); // positions in the message stay true

function find(s, products) { // product names in a piece of text, longest name first
  const low = s.toLowerCase(); const out = [];
  for (const [w, p] of products.flatMap((x) => x.words.filter(Boolean).map((y) => [y.toLowerCase(), x])).sort((a, b) => b[0].length - a[0].length)) {
    for (let i = low.indexOf(w); i >= 0; i = low.indexOf(w, i + 1)) {
      const end = i + w.length; const l = low[i - 1] || '', r = low[end] || '';
      if (/[a-z]$/.test(w) && (/[a-z]/.test(l) || (/[a-z]/.test(r) && !/^(?:s|es)\b/.test(low.slice(end))))) continue;
      if (w.length === 1 && w > '\u4e00' && (joined(l, BEFORE) || joined(r, AFTER))) continue;
      if (!out.some((x) => i < x.end && end > x.at)) out.push({ p, at: i, end });
    }
  }
  return out.sort((a, b) => a.at - b.at);
}

/** One message -> { lines: [{ p, n, how, from }], asks: [text], day, part, marks: [[start, end, 'ok' | 'ask']] } */
function read(message, products, last = []) {
  const text = blank(half(String(message)), HELLO); const lines = new Map(); const asks = []; const marks = []; let day = null, part = null, before = null;
  const put = (p, n, how, a, b) => { lines.delete(p.id); lines.set(p.id, { p, n, how, from: b ? message.slice(a, b) : '' }); before = p; if (b) marks.push([a, b, n === null ? 'ask' : 'ok']); };
  if (text.search(USUAL) >= 0) for (const [id, n] of last) { const p = products.find((x) => x.id === id); if (p) put(p, n, 'usual', 0, 0); }

  const cut = /[\n，,。;；!！?？]+|\.(?!\d)|同埋|另外|仲有|還有|还有|然後|然后|\s(?:and|plus|then)(?=\s)/gi; const parts = []; let from = 0;
  for (let m; (m = cut.exec(text));) { parts.push([from, m.index]); from = m.index + m[0].length; } parts.push([from, text.length]);
  for (const [a0, b0] of parts) {
    let s = text.slice(a0, b0); if (!s.trim()) continue;
    const a = a0 + s.search(/\S/), b = a0 + s.trimEnd().length; const whole = message.slice(a, b); const ask = () => { asks.push(whole); marks.push([a, b, 'ask']); };
    const usual = s.search(USUAL) >= 0; if (usual) s = blank(s, USUAL);
    // when to deliver
    const had = day !== null || part !== null; const take = (re) => { s = blank(s, re); };
    for (const [re, n] of DAY) if (day === null && re.test(s)) { day = { add: n }; take(re); }
    if (day === null) { let m = WEEK.exec(s); if (m) { day = { week: '日一二三四五六'.indexOf(m[2].replace('天', '日')), next: !!m[1] }; take(WEEK); } else if ((m = WEEK_EN.exec(s))) { day = { week: ['sun', 'mon', 'tue', 'wed', 'thu', 'fri', 'sat'].indexOf(m[2].toLowerCase()), next: !!m[1] }; take(WEEK_EN); } else if ((m = DATE.exec(s))) { day = { date: +m[2], month: m[1] ? +m[1] : 0 }; take(DATE); } }
    for (const [re, v] of PART) if (part === null && re.test(s)) { part = v; take(re); }
    const when = !had && (day !== null || part !== null);

    const goods = find(s, products); const nums = quantities(s);
    if (!goods.length) {
      if (nums.length && before && (CHANGE.test(s) || /^\s*(?:係|是|即係|actually|i mean)/i.test(s))) put(before, nums[nums.length - 1].n, 'changed', a, b); // 唔係6箱，係8箱
      else if (PLAIN.test(s) || !s.trim()) { if (when || usual) marks.push([a, b, 'ok']); } else if (!NAME.test(s)) ask();
    } else if (goods.length === 1) {
      const p = goods[0].p; const old = lines.get(p.id);
      if (DROP.test(s) && !nums.length) { if (old) { lines.delete(p.id); before = p; marks.push([a, b, 'ok']); } else ask(); }
      else if (!nums.length || (nums.length > 1 && !CHANGE.test(s) && UNSURE.test(s.slice(nums[0].end, nums[1].at)))) put(p, null, 'ask', a, b);
      else put(p, nums[nums.length - 1].n, CHANGE.test(s) || (old && old.how === 'usual') ? 'changed' : '', a, b);
    } else { // several products in one breath: the numbers come either before every name or after it
      const lead = nums.length && nums[0].at < goods[0].at;
      goods.forEach((g, i) => { const lo = lead ? (i ? goods[i - 1].end : 0) : g.end, hi = lead ? g.at : (goods[i + 1] ? goods[i + 1].at : s.length); const q = nums.filter((x) => x.at >= lo && x.end <= hi).pop();
        put(g.p, q ? q.n : null, q ? '' : 'ask', a0 + (q && lead ? q.at : g.at), a0 + (q && !lead ? q.end + (UNIT.test(s.slice(q.end, q.end + 1)) && s[q.end] > '\u4e00' ? 1 : 0) : g.end)); });
    }
  }
  return { lines: [...lines.values()], asks, day, part, marks: marks.sort((x, y) => x[0] - y[0]) };
}

/** The delivery day as a date, counted from `now`. */
function delivery(day, now = new Date()) {
  if (!day) return null; const d = new Date(now.getFullYear(), now.getMonth(), now.getDate()); const today = d.getTime();
  if ('add' in day) d.setDate(d.getDate() + day.add);
  else if ('week' in day) d.setDate(d.getDate() + ((day.week - d.getDay() + 7) % 7 || 7) + (day.next && (day.week || 7) > (d.getDay() || 7) ? 7 : 0));
  else { d.setMonth(day.month ? day.month - 1 : d.getMonth(), day.date); if (d.getTime() < today) { if (day.month) d.setFullYear(d.getFullYear() + 1); else d.setMonth(d.getMonth() + 1); } }
  return d;
}

/** Adds money and stock. What a person has typed over the message wins; `done` holds the questions already settled. */
function work(order, hand = {}, done = {}) {
  const rows = order.lines.map((l) => { const n = l.p.id in hand ? hand[l.p.id] : l.n; return { ...l, n, sum: n ? n * l.p.price : 0, left: l.p.stock - (n || 0) }; });
  const asks = order.asks.map((text) => ({ text, done: !!done[text] }));
  return { ...order, rows, asks, total: rows.reduce((a, r) => a + r.sum, 0), open: rows.filter((r) => r.n === null).length + asks.filter((x) => !x.done).length, lack: rows.filter((r) => r.left < 0).length };
}

// What the order demo prints. The build and the browser use the same functions, so the finished example that shows without
// JavaScript and the live one cannot drift apart. `w` = the words of the language, `o` = the result of work() in rules.mjs.
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const num = (n) => n.toLocaleString('en-US'); const put = (s, o) => s.replace(/\{(\w+)\}/g, (_, k) => o[k]);
const qty = (n, p, w) => (w.plural ? `${num(n)} ${n === 1 ? p.unit : p.units || p.unit}` : `${num(n)} ${p.unit}`);

/** The message with a pen line under every piece the system has read, and a red one under what it has to ask. */
const marked = (text, marks) => { let out = '', i = 0; for (const [a, b, kind] of marks) { if (a < i) continue; out += esc(text.slice(i, a)) + `<u class="${kind === 'ask' ? 'q' : 'ok'}">${esc(text.slice(a, b))}</u>`; i = b; } return out + esc(text.slice(i)) + '\n'; };

/** The delivery day in words. In the printed example there is no real date, only the word the customer used. */
function when(o, w, date) {
  if (!o.day && !o.part) return w.noday; const part = o.part ? w[o.part] : '';
  if (date) return put(w.date, { d: date.getDate(), m: w.months ? w.months[date.getMonth()] : date.getMonth() + 1, w: w.week[date.getDay()], p: part }).trim().replace(/,$/, '');
  return put(w.plain, { d: o.day && 'add' in o.day ? w.days[o.day.add] : o.day && 'week' in o.day ? w.on + w.week[o.day.week] : '', p: part }).trim();
}

const step = (r, d, w) => `<button type="button" class="n" data-step="${d}" aria-label="${esc(r.p.name)}${w.gap}${d > 0 ? w.more : w.less}">${d > 0 ? '+' : '\u2212'}</button>`;
/** One line of the order. White with a red mark while a person still has to ask; black once it is settled. */
function row(r, w) {
  const open = r.n === null; const short = r.left < 0;
  const note = open ? w.missing : short ? put(w.short, { q: qty(-r.left, r.p, w) }) : r.how === 'usual' ? w.usual : r.how === 'changed' ? w.changed : '';
  return `<li data-id="${r.p.id}" class="${open ? 'open' : short ? 'short' : ''}"><span class="src n">${r.from ? w.quote[0] + esc(r.from) + w.quote[1] : w.last}</span><b class="nm">${esc(r.p.name)}<small>${note || esc(r.p.pack || '')}</small></b><span class="qt">${step(r, -1, w)}<input type="text" inputmode="numeric" maxlength="4" value="${r.n === null ? '' : r.n}" aria-label="${esc(r.p.name)}${w.gap}${w.qty}">${step(r, 1, w)}<i>${esc(w.plural && r.n !== 1 ? r.p.units || r.p.unit : r.p.unit)}</i></span><b class="sum">${open ? '?' : num(r.sum)}</b><span class="stk">${open ? num(r.p.stock) : `${num(r.p.stock)} → <b>${num(Math.max(0, r.left))}</b>`}</span></li>`;
}
/** A piece of the message that is not in the product list: it stays in sight until somebody ticks it off. */
const asked = (a, w, box) => `<li class="open unk${a.done ? ' done' : ''}"><span class="src n">${w.quote[0]}${esc(a.text)}${w.quote[1]}</span><b class="nm">${w.unread}</b><label class="ok">${`<input type="checkbox" value="${esc(a.text)}"${a.done ? ' checked' : ''}>`}<span class="box">${box}</span>${w.settled}</label></li>`;
const lines = (o, w, box) => o.rows.map((r) => row(r, w)).join('') + o.asks.map((a) => asked(a, w, box)).join('') || `<li class="none">${w.empty}</li>`;

/** The three papers one order prints. All three carry the same figures; each shows what that department needs. */
function papers(o, s, w, day) {
  const ok = o.rows.filter((r) => r.n); const stamp = o.open || o.lack || !ok.length ? `<span class="stp no">${o.lack && !o.open ? w.lack : w.wait}</span>` : `<span class="stp d">${w.go}</span>`;
  const head = ([name, who], extra) => `<div class="ph"><p class="ttl">${name}</p><span class="who d">${who}</span>${extra}</div>`; const smp = `<span class="smp">${w.sample}</span>`; const pieces = ok.reduce((a, r) => a + r.n, 0);
  const none = `<p class="nil">${w.nothing}</p>`;
  return `<section class="sp a">${head(w.papers[0], stamp)}<p class="to"><span>${esc(s.who)}</span><span>${day}</span></p>${ok.length ? `<table><tbody>${ok.map((r) => `<tr><th scope="row">${esc(r.p.name)}</th><td>${qty(r.n, r.p, w)}</td><td>${num(r.sum)}</td></tr>`).join('')}</tbody><tfoot><tr><th scope="row" colspan="2">${w.total}</th><td><small>HK$</small>${num(o.total)}</td></tr></tfoot></table>` : none}</section>
<section class="sp b">${head(w.papers[1], smp)}<dl><div><dt>${w.bill}</dt><dd>#${s.no}</dd></div><div><dt>${w.client}</dt><dd>${esc(s.who)}</dd></div><div><dt>${w.paid}</dt><dd>0</dd></div><div class="due"><dt>${w.due}</dt><dd><small>HK$</small>${num(o.total)}</dd></div></dl></section>
<section class="sp c">${head(w.papers[2], smp)}${ok.length ? `<table><tbody>${ok.map((r) => `<tr${r.left < r.p.low ? ' class="low"' : ''}><th scope="row">${esc(r.p.name)}</th><td class="big d">${qty(r.n, r.p, w)}</td><td>${r.left < 0 ? put(w.short, { q: qty(-r.left, r.p, w) }) : `${w.left} ${num(r.left)}${r.left < r.p.low ? `<em>${w.low}</em>` : ''}`}</td></tr>`).join('')}</tbody></table><p class="cnt"><span>${put(w.count, { n: ok.length })}</span><b>${put(pieces === 1 ? w.pieceOne || w.pieces : w.pieces, { n: num(pieces) })}</b></p>` : none}</section>`;
}
const summary = (o, w) => put(w.live, { n: o.rows.filter((r) => r.n).length, t: num(o.total), q: o.open });
const openText = (o, w) => (o.open ? put(o.open === 1 ? w.openOne : w.openMany, { n: o.open }) : o.lack ? put(w.lacks, { n: o.lack }) : w.clear);

// The order demo in the browser: reads the message as it is typed and prints the order and its papers again.
// Everything stays in this page. Nothing is sent or stored.

const root = document.querySelector('[data-demo]');
if (root) {
  const D = JSON.parse(root.dataset.demo); const at = (q) => root.querySelector(q); const o$ = (n) => at(`[data-o="${n}"]`);
  const box = at('.d-box').innerHTML; const area = at('textarea'); const mirror = at('.mir'); const list = at('.ol'); const goods = D.goods;
  let sample = D.samples[0]; let order; let hand = {}; let done = {}; let timer;
  const show = () => { // everything except the lines themselves, so a quantity box keeps the cursor
    const o = work(order, hand, done); const day = when(o, D.w, delivery(o.day)); const count = o.rows.length + o.asks.length;
    mirror.innerHTML = marked(area.value, o.marks); area.style.height = 'auto'; area.style.height = `${Math.max(area.scrollHeight, mirror.scrollHeight)}px`;
    o$('no').textContent = `#${sample.no}`; o$('who').textContent = sample.who; o$('day').textContent = day; o$('total').textContent = o.total.toLocaleString('en-US'); o$('open').textContent = count ? openText(o, D.w) : '';
    const was = (sample.last || []).map(([id, n]) => { const g = goods.find((x) => x.id === id); return `${g.name} ${n} ${D.w.plural && n !== 1 ? g.units || g.unit : g.unit}`; }); o$('was').hidden = !was.length; o$('was').textContent = `${D.last}${D.w.plural ? ': ' : '：'}${was.join(D.w.plural ? ', ' : '、')}`;
    at('.prs').innerHTML = papers(o, sample, D.w, day); clearTimeout(timer); timer = setTimeout(() => { o$('live').textContent = summary(o, D.w); }, 900); return o;
  };
  const fresh = () => { order = read(area.value, goods, sample.last); hand = {}; done = {}; const o = show(); list.innerHTML = lines(o, D.w, box); };
  const patch = (id) => { // one line after its quantity changed by hand
    const o = show(); const li = list.querySelector(`[data-id="${id}"]`); const next = document.createElement('ul'); next.innerHTML = row(o.rows.find((r) => r.p.id === id), D.w); const to = next.firstChild; li.className = to.className;
    Array.from(to.children).forEach((cell, i) => { if (!cell.classList.contains('qt')) li.children[i].innerHTML = cell.innerHTML; else li.children[i].querySelector('i').textContent = cell.querySelector('i').textContent; });
  };
  area.addEventListener('input', fresh);
  root.addEventListener('change', (e) => { const t = e.target; if (t.name === 'd-sample') { sample = D.samples[t.value]; area.value = sample.text; fresh(); } else if (t.type === 'checkbox') { done[t.value] = t.checked; t.closest('li').classList.toggle('done', t.checked); show(); } });
  list.addEventListener('click', (e) => { const b = e.target.closest('[data-step]'); if (!b) return; const id = b.closest('li').dataset.id; const input = b.parentNode.querySelector('input'); const n = Math.min(9999, Math.max(0, (parseInt(input.value, 10) || 0) + +b.dataset.step)); input.value = n; hand[id] = n; patch(id); });
  list.addEventListener('input', (e) => { const t = e.target; const li = t.closest('[data-id]'); if (!li || t.type === 'checkbox') return; t.value = t.value.replace(/\D/g, ''); hand[li.dataset.id] = t.value === '' ? null : +t.value; patch(li.dataset.id); });
  at('.mine').addEventListener('input', (e) => { const f = e.target.dataset.f; const tr = e.target.closest('tr'); const g = goods[tr.dataset.g]; const v = (n) => tr.querySelector(`[data-f="${n}"]`).value.trim();
    if (f === 'name' || f === 'also') { g.name = v('name'); g.words = [g.name, ...v('also').split(/[、,，]/).map((x) => x.trim())].filter(Boolean); if (f === 'name') g.pack = ''; } else if (f === 'unit') { g.unit = v('unit'); g.units = ''; } else g[f] = Math.max(0, parseInt(v(f), 10) || 0); fresh(); });
  root.classList.add('live'); fresh(); addEventListener('resize', show);
}
})();
