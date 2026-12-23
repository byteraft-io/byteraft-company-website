// What becomes of a company's WhatsApp number: three ways, the same four questions. And the words of the calculator (sums in calc.mjs).
import { br } from '../../lib/html.mjs';
import { calcHtml } from '../../calc/build.mjs';
import * as sums from './calc.mjs';

const KEPT = [[1, 1, 1, 1], [0, 0, 0, 1], [1, 1, 1, 0]];
const F = {
  'zh-Hant': { h: '號碼的三種安排', rows: ['手機 App', '舊對話', '群組', '客人'], yes: '保留', no: '失去', cards: [['手機和平台共用', '共存模式', ['照用', '留在手機', '只留在手機', '不用改存號碼']], ['整個交給平台', '', ['帳戶要刪除', '全部失去', '不能再用', '不用改存號碼']], ['平台另開新號碼', '', ['舊號碼照用', '留在手機', '留在手機', '要存新號碼']]] },
  en: { h: 'Three ways|to arrange the number', rows: ['Phone app', 'Old chats', 'Groups', 'Customers'], yes: 'kept', no: 'lost', cards: [['Phone and platform share it', 'Coexistence', ['Still works', 'Stay on the phone', 'On the phone only', 'Nothing to change']], ['Handed to the platform', '', ['Account deleted', 'All lost', 'No longer usable', 'Nothing to change']], ['A new number for the platform', '', ['Old number still works', 'Stay on the phone', 'Stay on the phone', 'Must save a new number']]] },
};
export const figs = { number: (t) => `<figure class="wa"><h3>${br(t.h)}</h3><div class="wa-g">${t.cards.map(([name, tag, cells], i) => `<div class="wa-c${i ? '' : ' wa-1'}"><p class="wa-n b">${name}</p>${tag ? `<p class="wa-t">${tag}</p>` : ''}<dl>${cells.map((x, j) => `<div class="${KEPT[i][j] ? 'wa-y' : 'wa-x'}"><dt>${t.rows[j]}</dt><dd><span class="sr">${KEPT[i][j] ? t.yes : t.no} </span>${x}</dd></div>`).join('')}</dl></div>`).join('')}</div></figure>` };

const W = {
  'zh-Hant': { name: '按人數和用量計每月帳單', h: '按人數和用量|計每月帳單', cols: ['平台', '每月合計'],
    fields: { people: { label: '回覆客人的同事', less: '減少一位', more: '增加一位' }, chats: { label: '每月新對話', small: '每日約 30 個，即每月約 800 個', less: '減少 100 個', more: '增加 100 個' }, promo: { label: '每月推廣訊息', small: '沒有就選 0', less: '減少 100 則', more: '增加 100 則' } },
    note: '每個對話以回覆五則計，每位客人只計一個對話，月費以年繳計，訊息費按各平台自己的收費表。SleekFlow Pro 可以加購用戶，但沒有公開單價，四位同事起按 Premium 計算。Omnichat 沒有公開價，不在表內。各官網 2026 年 12 月 23 日查閱，WATI 為向新加坡顯示的價錢；US$1 = HK$7.8，S$1 = HK$6。',
    out: { about: '約 {x}', open: '約 {x} 起', split: '月費{F}，<span class="s">訊息費{G}</span>', one: '', many: '', promo: '和 {m} 則推廣', none: '、不發推廣', say: {
      low: '{p} 位同事、每月 {c} 個對話{promo}，有公開價的三間以 {A} 最低，每月約 {T}。', two: '{p} 位同事、每月 {c} 個對話{promo}，有公開價的三間以 {A} 和 {B} 最低，每月同樣約 {T}。',
      parts: '當中月費約 {F}，訊息費約 {G}。', fee: '全部是月費，回覆仍在每月 1,000 則的免費額之內。', reply: '回覆佔約 {R}，號碼由手機和平台共用的話，改在手機 App 打字就不用付。',
      free: '五個人以內又不群發，免費 App 已經可以一起回覆，應該先用免費 App。', meta: '六至七位同事又不群發，先看 App 內 Meta One 的進階計劃開放了沒有，香港月費由 HK$279 起。', more: 'SleekFlow 的 Premium 包 5 位同事和每月 1,000 位客人，超出的要加購，價目頁沒有列出單價。' } } },
  en: { name: 'Your monthly bill, by people and volume', h: 'Your monthly bill,|by people and volume', cols: ['Platform', 'Total a month'],
    fields: { people: { label: 'People answering customers', less: 'One person fewer', more: 'One person more' }, chats: { label: 'New conversations a month', small: 'About 30 a day makes 800 a month.', less: '100 fewer', more: '100 more' }, promo: { label: 'Promotional messages a month', small: 'Set it to 0 if you send none.', less: '100 fewer', more: '100 more' } },
    note: 'Counts five replies to a conversation and one conversation per customer, with fees paid yearly and messages at each platform’s own rates. SleekFlow Pro can be extended at a price the page doesn’t give, so from four people on this uses Premium. Omnichat publishes no price, so it isn’t in the table. Read on each maker’s page on 23 December 2026; WATI’s is its Singapore price. US$1 = HK$7.8, S$1 = HK$6.',
    out: { about: 'about {x}', open: 'from {x}', bare: 1, split: 'Fee {F}, messages {G}', one: 'one person', many: '{p} people', promo: ' and {m} promotional messages', none: '', say: {
      low: 'For {people}, {c} conversations{promo} a month, {A} is the lowest of the three with a published price, at about {T} a month.', two: 'For {people}, {c} conversations{promo} a month, {A} and {B} are equally low, at about {T} a month.',
      parts: 'About {F} of that is the fee and {G} is messages.', fee: 'All of it is the fee, because your replies stay within the free 1,000 a month.', reply: 'Replies make up about {R}. If the phone and the platform share the number, replies typed in the phone app are free.',
      free: 'With five people or fewer and no promotions, the free app already lets everyone answer, so start there.', meta: 'With six or seven people and no promotions, first see whether Meta One’s Advanced plan is open in your app, from HK$279 a month in Hong Kong.', more: 'SleekFlow’s Premium plan includes five people and 1,000 customers a month. More of either costs extra, and the page gives no price.' } } },
};
export const calc = (t) => calcHtml(sums, t);
export const words = Object.fromEntries(['zh-Hant', 'en'].map((k) => [k, { figs: { number: F[k] }, calc: W[k] }]));
export const js = ['calc-09'];
export const css = `.wa{background:var(--sf);border-radius:18px;padding:30px 30px 32px}.wa-g{display:grid;grid-template-columns:repeat(3,1fr);gap:14px;align-items:stretch}.wa-c{background:#fff;border-radius:12px;padding:16px 16px 8px;border-top:4px solid #cfd4db}.wa-1{border-color:var(--o)}.txt .wa .wa-n{font-size:18px;line-height:1.45}.txt .wa .wa-t{font-size:14px;color:var(--mu);line-height:1.5}.wa dl{margin:10px 0 0}.wa dl>div{border-top:1px solid var(--ln);padding:9px 0 10px 26px;position:relative}.wa dt{font-size:14px;line-height:1.5;color:var(--mu)}.wa dd{margin:0;font-size:16px;line-height:1.5}.wa-y::before,.wa-x::before,.wa-x::after{content:"";position:absolute;left:3px;top:19px}.wa-y::before{width:12px;height:6px;border:solid #0c6b41;border-width:0 0 2.5px 2.5px;transform:rotate(-45deg)}.wa-x::before,.wa-x::after{top:22px;width:14px;height:2.5px;background:#b3261e;transform:rotate(45deg)}.wa-x::after{transform:rotate(-45deg)}.wa-x dd{color:#b3261e}
@media(max-width:700px){.wa{padding:24px 18px}.wa-g{grid-template-columns:1fr}}`;
