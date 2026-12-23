// One enquiry on its way to a model and back: the name, the telephone and the order number never leave the company. Grey is the company, orange is outside.
const F = {
  'zh-Hant': {
    in: '公司內', out: 'Google Cloud 上的 Gemini', go: '送出', back: '送回', names: ['原文', '送出的文字', '摘要，代號已換回'],
    real: '我是{陳小姐}，電話 {9123 ××××}。訂單 {A-2071} 原定星期五送到觀塘，可否改為下星期一上午？',
    sent: '我是 {客人 1}，電話 {電話 1}。訂單 {訂單 1} 原定星期五送到觀塘，可否改為下星期一上午？',
    sum: '{陳小姐}想把訂單 {A-2071} 改為下星期一上午送到觀塘。',
    list: '對照表，不會送出', pairs: [['客人 1', '陳小姐'], ['電話 1', '9123 ××××'], ['訂單 1', 'A-2071']],
    keep: 'Google 保留', kept: ['快取：最多 <b>24 小時</b>', '懷疑違規的文字：最多 <b>90 日</b>', '未經准許，不用來訓練'],
    cap: '以 Google Cloud 上的 Gemini 為例，保留期限按 Google 2026 年 12 月 23 日的說明頁。客人和訂單是虛構的。',
  },
  en: {
    in: 'In the company', out: 'Gemini on Google Cloud', go: 'Sent', back: 'Comes back', names: ['Original', 'What is sent', 'Summary, real values put back'],
    real: 'This is {Ms Chan}, {9123 xxxx}. Order {A-2071} was due in Kwun Tong on Friday. Could it come next Monday morning?',
    sent: 'This is {customer 1}, {phone 1}. Order {order 1} was due in Kwun Tong on Friday. Could it come next Monday morning?',
    sum: '{Ms Chan} wants order {A-2071} moved to next Monday morning, Kwun Tong.',
    list: 'Matching list, never sent', pairs: [['customer 1', 'Ms Chan'], ['phone 1', '9123 xxxx'], ['order 1', 'A-2071']],
    keep: 'Google keeps', kept: ['Cache: up to <b>24 hours</b>', 'Text suspected of misuse: up to <b>90 days</b>', 'No training without permission'],
    cap: 'Gemini on Google Cloud as the example. Periods from Google’s own pages, read on 23 December 2026. The customer and the order are made up.',
  },
};
const mark = (s) => s.replace(/\{(.+?)\}/g, '<mark>$1</mark>'); const tape = (s) => s.replace(/\{(.+?)\}/g, '<b class="oe-t">$1</b>');
const paper = (name, html) => `<div class="oe-p"><p class="oe-n b">${name}</p><p>${html}</p></div>`;
export const figs = { 'one-enquiry': (t) => `<figure class="oe"><div class="oe-b"><p class="oe-h b">${t.in}</p><div class="oe-g">${paper(t.names[0], mark(t.real))}<div class="oe-s"><p class="oe-n b">${t.list}</p><ul class="oe-l">${t.pairs.map(([a, b]) => `<li><b class="oe-t">${a}</b><mark>${b}</mark></li>`).join('')}</ul></div></div><p class="oe-a b">${t.go}</p></div><div class="oe-b oe-o"><p class="oe-h b">${t.out}</p><div class="oe-g">${paper(t.names[1], tape(t.sent))}<div class="oe-k"><p class="oe-n b">${t.keep}</p><ul class="oe-l">${t.kept.map((x) => `<li>${x}</li>`).join('')}</ul></div></div><p class="oe-a b">${t.back}</p></div><div class="oe-b"><p class="oe-h b">${t.in}</p>${paper(t.names[2], mark(t.sum))}<figcaption>${t.cap}</figcaption></div></figure>` };
export const words = Object.fromEntries(['zh-Hant', 'en'].map((k) => [k, { figs: { 'one-enquiry': F[k] } }]));
export const css = `.oe{background:var(--sf);border-radius:18px;overflow:hidden}.txt .oe p{margin:0;max-width:none}.oe-b{position:relative;padding:28px 34px 50px}.oe-b+.oe-b{padding-top:42px}.oe-b:last-child{padding-bottom:28px}.oe-o{background:#ff5a36;color:#160804}.txt .oe .oe-h{font-size:21px;line-height:1.4;margin-bottom:16px}
.oe-g{display:grid;grid-template-columns:minmax(0,1.6fr) minmax(0,1fr);gap:26px;align-items:start}.oe-p,.oe-s{background:#fff;color:#12161e;border-radius:6px;padding:16px 20px 19px;font-size:17px;line-height:1.95}.oe-s{border:2px dashed #12161e;padding:14px 18px 15px}.txt .oe .oe-n{font-size:15px;line-height:1.5;margin-bottom:5px;color:var(--mu)}.txt .oe .oe-k .oe-n{color:inherit;font-size:17px;margin:14px 0 7px}
.oe mark{background:linear-gradient(transparent 58%,#ffc4b5 0);color:inherit}.oe-t{background:#12161e;color:#fff;border-radius:3px;padding:.12em .5em .16em;font-size:.92em;white-space:nowrap}.oe-l li{line-height:1.5}.oe-s li{display:flex;align-items:center;gap:12px;font-size:16px;padding:5px 0}.oe-k li{border-top:1.5px solid #160804;padding:9px 0 10px;font-size:16px}
.txt .oe .oe-a{position:absolute;z-index:1;left:54px;bottom:-19px;background:#12161e;color:#fff;border-radius:99px;padding:6px 18px 7px 42px;font-size:16px;line-height:1.5}.oe-a::before{content:"";position:absolute;left:21px;top:10px;height:11px;border-left:3px solid #ff5a36}.oe-a::after{content:"";position:absolute;left:16px;top:19px;border:6.5px solid transparent;border-top:9px solid #ff5a36;border-bottom:0}
@media(max-width:700px){.oe-b{padding:22px 16px 44px}.oe-b+.oe-b{padding-top:36px}.oe-b:last-child{padding-bottom:22px}.txt .oe .oe-h{font-size:19px;margin-bottom:12px}.oe-g{grid-template-columns:minmax(0,1fr);gap:14px}.oe-p{padding:13px 16px 15px;font-size:16.5px}.oe-s{padding:12px 15px}.txt .oe .oe-k .oe-n{margin-top:6px}.txt .oe .oe-a{left:30px}}`;
