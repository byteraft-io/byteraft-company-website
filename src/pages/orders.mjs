// Order management system. The form: one order on white, pink and yellow copies, the ink fading from sheet to sheet.
// Below it, the demo: a customer's message on one side, and the order and its three papers on the other.
import { PRICES, money, href, abs } from '../config.mjs';
import { br, esc, kp } from '../lib/html.mjs';
import { pen, tick } from '../lib/pen.mjs';
import { ask, faqLd, enquiry, cta } from '../parts.mjs';
import { top, strip, facts, reading, crumbs, serviceLd } from '../service.mjs';
import { read, work } from '../order/rules.mjs';
import { lines, papers, marked, when, openText } from '../order/view.mjs';

export const route = 'orders';
export const css = ['service', 'orders'];
export const js = ['demo'];

// Made-up goods, prices and stock. The same goods are on the paper forms of the other pages.
const GOODS = [
  { id: 'lemon', price: 78, stock: 24, low: 20, words: ['檸檬茶', '檸茶', '柠檬茶', 'lemon tea'] }, { id: 'noodle', price: 82, stock: 40, low: 12, words: ['即食麵', '公仔麵', '公仔面', '方便面', '即食面', 'instant noodle', 'noodle'] },
  { id: 'rice', price: 120, stock: 33, low: 10, words: ['白米', '大米', '米', 'rice'] }, { id: 'sugar', price: 14, stock: 50, low: 10, words: ['砂糖', '白糖', '糖', 'sugar'] },
  { id: 'milk', price: 12, stock: 27, low: 10, words: ['淡奶', '花奶', 'evaporated milk', 'milk'] }, { id: 'oil', price: 96, stock: 15, low: 10, words: ['食油', '油', 'cooking oil', 'oil'] },
];
const LAST = [['lemon', 8], ['noodle', 4], ['milk', 12]];

export const copy = {
  'zh-Hant': {
    title: '訂單管理系統｜為香港批發、貿易及零售公司訂造｜HK$68,000 起｜Byteraft',
    description: '按你公司的落單方法開發訂單管理系統：集中 WhatsApp、電郵和網店訂單，更新庫存，列印送貨單。HK$68,000 起，頁內有可以試用的示範。首次諮詢免費。',
    name: '訂單管理系統', line: '由落單到收款，|在一個地方跟進', size: [190, 60], doc: ['送貨單', 'DELIVERY NOTE'],
    lede: '訂單從 WhatsApp、電話、電郵和網店進來，最後由一位同事逐張抄到 Excel。我們按你公司的落單方法開發系統，銷售、倉務和會計看到的是同一份資料。',
    set: { w: ['白單', '銷售'], k: ['紅單', '會計'], y: ['黃單', '倉務'], line: ['檸檬茶', '6箱', '468'], q: '6？8？', aria: '樣本三聯單。同一行手寫的檸檬茶 6 箱 468 元，白單清楚，紅單變淡，黃單已經看不清是 6 還是 8。', sys: ['系統', '三方同看'], out: ['檸檬茶 250ml', '6 箱', 'HK$468'], small: ['已開單', '庫存餘 18 箱'], link: '在系統裏，同一行三方都看得清楚。試用示範' },
    facts: { price: { h: '價錢', key: 'system', p: '例子：有一個倉庫的批發公司，由 Excel 轉用系統。' }, rows: [
      ['你會收到', '落單及查單、庫存紀錄、送貨單和同事各自的登入帳戶，連同全部程式碼和使用說明。'],
      ['我們需要', '最近十張訂單（可先刪去客戶資料）、現在用的 Excel 和送貨單，以及誰負責落單、執貨和收款。不用寫規格書。'],
      ['時間取決於', '流程有多少步、要連接哪些軟件，以及舊資料有多少、是否整齊。書面報價會附上時間表。']] },
    demo: {
      h: '一個訊息，|三張單一次開好', p: '把訊息改成你自己客人的寫法，訂單、庫存和三張單會立即跟着改。貨品、價錢和存貨都是虛構的，你輸入的文字不會傳送或儲存。',
      label: '客人的訊息', edit: '可以直接修改', pick: '選一個例子', noscript: '示範需要開啟 JavaScript 才可以改動。以下是已經完成的例子。',
      key: ['系統讀到', '要問客人'], order: '訂單', to: '送貨', last: '上次', cols: ['訊息寫的', '貨品', '數量', '金額', '庫存'], total: '合計',
      note: '示範只用簡單規則，認得六種貨品的常見叫法。正式的系統用你的貨品表和客戶紀錄，看不明白的地方同樣交由同事確認。起步價是由同事輸入訂單；由系統先讀訊息，屬於另外加入的功能。',
      own: '換成你自己的貨品', ownP: '改了貨品名稱之後，在訊息內寫同一個名稱就可以。「其他叫法」用頓號分開。', ownCols: ['貨品', '其他叫法', '單位', '單價', '存貨', '補貨線'],
      samples: [
        { tab: '一般落單', no: '1043', who: '示範士多', text: '早晨，陳太呀。\n檸檬茶6箱，公仔麵十箱，\n米要5包，聽日下晝送。\n上次爭嘅砂糖記得帶埋' },
        { tab: '照舊再改', no: '1044', who: '樣本冰室', last: LAST, text: '照舊，不過檸檬茶改30箱，\n唔要淡奶住。\n星期五朝早送得唔得？' },
        { tab: '中英夾雜', no: '1045', who: '試用小廚', text: 'Hi，2箱檸檬茶，rice x8，\n同埋食油半打。\n送去新舖，唔該' },
      ],
      goods: { lemon: ['檸檬茶', '250ml 紙包', '箱'], noodle: ['即食麵', '每箱 30 包', '箱'], rice: ['白米', '每包 5 公斤', '包'], sugar: ['砂糖', '每包 1 公斤', '包'], milk: ['淡奶', '每罐 410 克', '罐'], oil: ['食油', '每罐 5 公升', '罐'] },
      w: {
        quote: ['「', '」'], gap: '', plural: false, more: '加一', less: '減一', qty: '數量', missing: '客人沒有寫數量', short: '存貨不足，差 {q}', usual: '按上次的數量', changed: '按訊息改動', last: '上次訂單', unread: '系統看不明白，|交由同事跟進', settled: '已問清',
        empty: '訊息內沒有認得的貨品。可以試試「檸檬茶6箱，白米5包」。', nothing: '未有貨品', noday: '未定', am: '上午', pm: '下午', days: ['今天', '明天', '後天', '大後天'], on: '', week: ['星期日', '星期一', '星期二', '星期三', '星期四', '星期五', '星期六'], plain: '{d}{p}', date: '{m} 月 {d} 日{w}{p}',
        total: '合計', bill: '單號', client: '客戶', paid: '已收', due: '尚欠', left: '餘', low: '要補貨', wait: '待問清', lack: '存貨不足', lacks: '{n} 項存貨不足，未能出貨', go: '可以出貨', sample: '樣本', count: '共 {n} 項', pieces: '{n} 件', papers: [['送貨單', '客戶'], ['應收帳', '會計'], ['執貨單', '倉務']],
        live: '訂單已更新：{n} 項貨品，合計 HK${t}，{q} 項要問客人。', openOne: '還有 {n} 項要問客人', openMany: '還有 {n} 項要問客人', clear: '全部問清，可以出貨',
      },
    },
    scope: {
      h: ['HK$68,000|已經包括', '按需要加入，|另外報價'],
      yes: [['落單及查單', '同事輸入訂單，按客戶或單號查詢。'], ['庫存', '落單和出貨時更新，出入都有紀錄。'], ['送貨單', '由訂單直接列印，不用重新輸入。'], ['登入帳戶', '每位同事用自己的帳戶登入。']],
      more: [['自動讀取訊息', '如上面的示範，同事確認後開單。'], ['客戶價及報價單', '按客戶級別或數量計算價錢。'], ['分批出貨及簽收', '每次送了多少，由誰簽收。'], ['發票及收款', '記錄訂金、尾數和過期未付款項。'], ['連接會計軟件或網店', '視乎對方是否提供接口。'], ['搬移大量舊資料', '先整理，再與你核對。'], ['寄存及保養', '備份、更新和日常支援，每月收費。']],
      more2: '看收費頁的完整說明',
    },
    ready: { h: '只有網店|一個落單渠道，|先用網店平台|本身的訂單功能', p: '有批發價、分批送貨，或者訂單同時從 WhatsApp、電話和網店進來，才值得考慮訂造。現成軟件和訂造系統用三年分別要多少錢，我們另外寫了一篇比較。', more: 'Odoo、Zoho 和訂造系統的三年開支' },
    faqH: '開發之前，|客戶會問', faqMore: '全部常見問題',
    faq: [
      ['客人仍然想用|WhatsApp 落單，可以嗎？', '可以。客人照常傳送訊息，由同事在系統開單。如果訂單格式固定，可以再加入自動讀取，但每張單仍然要由同事確認。'],
      ['舊訂單和客戶資料|可以搬到新系統嗎？', '可以由 Excel 或舊系統匯入。我們建議只搬客戶、貨品和未完成的訂單，較舊的紀錄留在原有檔案，有需要時再翻查。'],
      ['轉用系統期間，會影響生意嗎？', '開發期間照用原有做法。上線之前，我們會用真實訂單與舊方法一起試行，核對結果一致後才正式轉用。'],
      ['倉庫和送貨的同事|用手機可以嗎？', '可以。倉務和送貨同事通常用手機，管理和會計用電腦，兩邊的畫面會分開設計。'],
    ],
    read: '相關文章', who: '系統由哪些人開發、怎樣分階段進行，見', whoLink: '關於我們',
    form: { hint: '例如：批發食品，每日約 40 張單，由 WhatsApp 和電話落單，現在抄到 Excel。' },
  },
};

const set = (t, k) => {
  const s = t.set; const [a, b, n] = s.line; const cells = (copy) => [a, b, n + '\u2014'].map((x) => `<span class="c">${pen(x, { copy })}</span>`).join('');
  const one = (cls, [h, who], extra = '') => `<div class="cp ${cls}"><span class="who"><b>${h}</b>${who}</span>${cells(0)}${extra}</div>`;
  return `<svg width="0" height="0" style="position:absolute" aria-hidden="true"><filter id="c1" x="-3%" y="-3%" width="106%" height="106%"><feGaussianBlur in="SourceGraphic" stdDeviation=".5" result="b"/><feTurbulence type="fractalNoise" baseFrequency=".022 .05" numOctaves="2" seed="11"/><feColorMatrix values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 -3.4 2.5" result="m"/><feComposite in="b" in2="m" operator="in"/></filter><filter id="c2" x="-3%" y="-3%" width="106%" height="106%"><feGaussianBlur in="SourceGraphic" stdDeviation="1.1" result="b"/><feTurbulence type="fractalNoise" baseFrequency=".03 .07" numOctaves="3" seed="23"/><feColorMatrix values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 -6 3.25" result="m"/><feComposite in="b" in2="m" operator="in"/></filter></svg>
<div class="set"><div role="img" aria-label="${s.aria}">${one('w', s.w)}${one('k', s.k)}${one('y', s.y, pen(s.q, { cls: 'r which' }))}</div>
<a class="cp s sys" href="#demo"><span class="who"><b>${s.sys[0]}</b><small>${s.sys[1]}</small></span><b>${s.out[0]}</b><b>${s.out[1]}</b><b>${s.out[2]}</b><small class="st">${s.small[0]}<br>${s.small[1]}</small><span class="sr">${s.link}</span></a></div>`;
};

const demo = (d, k, sample) => {
  const goods = GOODS.map((g) => { const [name, pack, unit, units] = d.goods[g.id]; return { ...g, name, pack, unit, ...(units ? { units } : {}), words: [...new Set([name, ...g.words])] }; });
  const s = d.samples[0]; const o = work(read(s.text, goods, s.last)); const w = { ...d.w, unread: br(d.w.unread) };
  const data = { w, goods, samples: d.samples, order: d.order, last: d.last };
  return `<section class="demo" id="demo" data-demo='${JSON.stringify(data).replace(/&/g, '&amp;').replace(/'/g, '&#39;').replace(/</g, '\\u003c')}'>
<div class="dh"><h2>${br(d.h)}</h2><div><b class="smp">${sample}</b><p>${d.p}</p><noscript><p class="d">${d.noscript}</p></noscript></div></div>
<div class="dg"><div class="dm"><div class="mh"><label class="lab" for="d-msg">${d.label}<small class="t">${d.edit}</small></label><fieldset class="tabs"><legend class="sr">${d.pick}</legend>${d.samples.map((x, i) => `<label class="d"><input type="radio" name="d-sample" value="${i}"${i ? '' : ' checked'}><span class="box">${tick()}</span>${x.tab}</label>`).join('')}</fieldset></div>
<div class="pad"><div class="mir n" aria-hidden="true">${marked(s.text, o.marks)}</div><textarea id="d-msg" rows="5" spellcheck="false" autocomplete="off">${esc(s.text)}</textarea></div>
<p class="key" aria-hidden="true"><span><u class="ok"></u>${d.key[0]}</span><span><u class="q"></u>${d.key[1]}</span></p></div>
<div class="ord sys"><div class="oh"><b>${d.order} <span data-o="no">#${s.no}</span></b><span data-o="who">${s.who}</span><span><small>${d.to}</small><span data-o="day">${when(o, w)}</span></span><small class="was" data-o="was" hidden></small></div>
<p class="oc n" aria-hidden="true">${d.cols.map((x) => `<span>${x}</span>`).join('')}</p>
<ul class="ol">${lines(o, w, tick())}</ul>
<div class="ot"><span data-o="open">${openText(o, w)}</span><b><small>HK$</small><span data-o="total">${money(o.total)}</span></b></div></div></div>
<div class="prs">${papers(o, s, w, when(o, w))}</div>
<p class="sr" role="status" data-o="live"></p>
<div class="dn"><p>${d.note}</p>
<details class="mine"><summary>${d.own}</summary><p>${d.ownP}</p><div class="gt"><table><thead><tr>${d.ownCols.map((x) => `<th scope="col" class="d">${x}</th>`).join('')}</tr></thead><tbody>${goods.map((g, i) => `<tr data-g="${i}">${[['name', g.name], ['also', g.words.slice(1).join(k === 'en' ? ', ' : '、')], ['unit', g.unit], ['price', g.price], ['stock', g.stock], ['low', g.low]].map(([f, v], j) => `<td><input data-f="${f}" value="${esc(v)}"${j > 2 ? ' inputmode="numeric"' : ''} aria-label="${d.ownCols[j]}${k === 'en' ? ' ' : ''}${i + 1}"></td>`).join('')}</tr>`).join('')}</tbody></table></div></details></div>
<template class="d-box">${tick()}</template>
</section>`;
};
// characters the demo can print later, for the page's fonts
const later = (d) => { const w = d.w; const s = [...Object.values(w).flat(2).filter((x) => typeof x === 'string'), ...Object.values(d.goods).flat(), '0123456789,→–+#$?'].join('').replace(/\|/g, ''); const p = d.samples.map((x) => x.who + x.no).join(''); return `<p class="sys">${s}${p}</p><p>${s}${p}</p><p class="d">${w.wait}${w.lack}${w.go}${w.papers.flat().join('')}</p><p class="pen r">?</p>`; };

export function render(t, x) {
  const { k, c, F } = x; const trail = [['systems', c.svc.systems[0]]]; const s = t.scope; const f = F.form;
  const item = (on) => ([h, p]) => `<li${on ? ' class="on"' : ''}><span class="box">${on ? tick() : ''}</span><h3>${h}</h3><p>${p}</p></li>`;
  const body = `${top(x, { trail, name: t.name, line: t.line, size: t.size, doc: t.doc, no: '001043' })}
${strip(t.lede, c.ui.cta)}
${set(t, k)}
${facts(x, t.facts)}
${demo(t.demo, k, c.ui.demo)}
<section class="scope sec"><div><h2>${br(s.h[0])}</h2><ul>${s.yes.map(item(true)).join('')}</ul></div><div class="add"><h2>${br(s.h[1])}</h2><ul>${s.more.map(item(false)).join('')}</ul></div></section>
<section class="first1 sec"><h2>${br(t.ready.h)}</h2><div><p>${t.ready.p}</p><ul><li><a class="tx d" href="${href(k, 'blog')}odoo-zoho-custom-cost/">${t.ready.more}</a></li><li><a class="tx d" href="${href(k, 'pricing')}">${s.more2}</a></li></ul></div></section>
${ask(t.faqH, t.faq, t.faqMore, href(k, 'faq'))}
${reading(x, t.read, [2, 7, 8])}
${enquiry(k, { T: f, title: f.slip[0], titleEn: f.slip[1], names: c.svc, text: t.form, on: ['systems'], notes: `<p class="fnote">${t.who}<a class="tx" href="${href(k, 'about')}">${t.whoLink}</a>${k === 'en' ? '.' : '。'}</p>` })}`;
  return { title: t.title, description: t.description, paper: 'white', form: true, body, fonts: later(t.demo), crumbs: crumbs(x, trail, t.name),
    ld: [serviceLd(x, { name: t.name.replace('|', ''), description: t.description, type: 'Order management system development', key: 'system', url: abs(k, 'orders') }), faqLd(t.faq)] };
}
export const ready = ['zh-Hant'];
