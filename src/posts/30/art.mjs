// The three papers of one job side by side. Orange is typed for this paper, grey is carried over by the file, plain black is worked out by it.
import { br } from '../../lib/html.mjs';

// `nums`, `band` and `under`: [label, value, typed for this paper]. Without a value the whole line is typed.
const F = {
  'zh-Hant': {
    h: '發票新打三格，|收據新打四格', key: ['新打的資料', '由檔案帶過來'],
    cust: ['示範公司', '地址、聯絡人、電話', '員工活動拍攝及剪接'], items: [['攝影師，半日', '3,200'], ['第二部相機', '800'], ['三分鐘短片剪接', '4,500'], ['中英文字幕', '900'], ['折扣', '400']],
    papers: [
      { name: '報價單', nums: [['編號', 'Q-1023', 1], ['日期', '2026年12月2日', 1], ['有效日數', '30', 1], ['工作日期', '2026年12月16日', 1]], band: ['總額', 'HK$9,000'], under: [['訂金 50%，尾數 50%', '', 1], ['條款兩行', '', 1]], n: ['32', '格要打', ''] },
      { name: '發票', nums: [['編號', 'INV-1023-1', 1], ['日期', '2026年12月5日', 1], ['到期日', '2026年12月12日', 1], ['報價單', 'Q-1023'], ['交易日期', '2026年12月16日']], total: ['總額', 'HK$9,000'], band: ['應付訂金', 'HK$4,500'], fold: '帶過來：客戶、工作、交易日期、項目、折扣、分期、報價單編號', n: ['3', '格新打', '26 格帶過來'] },
      { name: '收據', nums: [['編號', 'R-1023-1', 1], ['日期', '2026年12月10日', 1], ['發票', 'INV-1023-1'], ['報價單', 'Q-1023']], band: ['已收訂金', 'HK$4,500', 1], under: [['收款方法', '轉數快', 1], ['全部工作尚欠', 'HK$4,500']], fold: '帶過來：客戶、工作、收甚麼、發票和報價單編號', n: ['4', '格新打', '8 格帶過來'] },
    ],
    cap: '取自可下載的範本，示範公司和銀碼均為虛構。自己公司的抬頭只填一次，沒有計算在內。',
  },
  en: {
    h: 'Three new on the invoice,|four on the receipt', key: ['Typed for this paper', 'Carried over by the file'],
    cust: ['Sample Company', 'Address, contact, phone', 'Filming and editing a staff event'], items: [['Camera operator, half day', '3,200'], ['Second camera', '800'], ['Editing a three-minute film', '4,500'], ['Subtitles in two languages', '900'], ['Discount', '400']],
    papers: [
      { name: 'Quotation', nums: [['No.', 'Q-1023', 1], ['Date', '2 Dec 2026', 1], ['Valid for', '30 days', 1], ['Work date', '16 Dec 2026', 1]], band: ['Total', 'HK$9,000'], under: [['Deposit 50%, balance 50%', '', 1], ['Two lines of terms', '', 1]], n: ['32', 'to type', ''] },
      { name: 'Invoice', nums: [['No.', 'INV-1023-1', 1], ['Date', '5 Dec 2026', 1], ['Due date', '12 Dec 2026', 1], ['Quotation', 'Q-1023'], ['Transaction date', '16 Dec 2026']], total: ['Total', 'HK$9,000'], band: ['Deposit due', 'HK$4,500'], fold: 'Carried over: customer, job, transaction date, items, discount, payment terms, quotation number', n: ['3', 'to type', '26 carried over'] },
      { name: 'Receipt', nums: [['No.', 'R-1023-1', 1], ['Date', '10 Dec 2026', 1], ['Invoice', 'INV-1023-1'], ['Quotation', 'Q-1023']], band: ['Deposit paid', 'HK$4,500', 1], under: [['Paid by', 'FPS', 1], ['Still owed for the job', 'HK$4,500']], fold: 'Carried over: customer, job, what it’s for, invoice and quotation numbers', n: ['4', 'to type', '8 carried over'] },
    ],
    cap: 'From the template you can download. The company and the amounts are invented. Your own letterhead is typed once and isn’t counted.',
  },
};
const row = ([a, v, typed], c = '') => (v ? `<li class="qi-r${c}"><span>${a}</span>${typed ? `<mark>${v}</mark>` : `<span>${v}</span>`}</li>` : `<li class="qi-y">${a}</li>`);
const list = (rows, c = '') => (rows.length ? `<ul class="qi-l${c}">${rows.join('')}</ul>` : `<div class="qi-l${c}"></div>`);
const sheet = (t, p, i) => { const k = i ? 'qi-g' : 'qi-y'; const old = i ? ' qi-c' : '';
  return `<li class="qi-s"><h4 class="qi-h">${p.name}</h4>${list(p.nums.map((n) => row(n, n[2] ? '' : ' qi-g qi-c')))}${list(t.cust.map((x) => `<li class="${k}">${x}</li>`), old)}${list(i === 2 ? [] : t.items.map(([a, v]) => `<li class="qi-r ${k}"><span>${a}</span><span>${v}</span></li>`), old)}${
    p.fold ? `<p class="qi-f">${p.fold}</p>` : ''}<div class="qi-b">${p.total ? `<p class="qi-r qi-o"><span>${p.total[0]}</span><span>${p.total[1]}</span></p>` : ''}<p class="qi-r qi-m b"><span>${p.band[0]}</span>${p.band[2] ? `<mark>${p.band[1]}</mark>` : `<span>${p.band[1]}</span>`}</p></div>${list((p.under || []).map((x) => row(x)), ' qi-u')}<p class="qi-n"><b>${p.n[0]}</b><span class="b">${p.n[1]}</span>${p.n[2] ? `<span class="qi-g">${p.n[2]}</span>` : ''}</p></li>`; };
export const figs = { papers: (t) => `<figure class="qi"><h3>${br(t.h)}</h3><p class="qi-k"><span><mark></mark>${t.key[0]}</span><span class="qi-g"><i></i>${t.key[1]}</span></p><ol class="qi-w">${t.papers.map((p, i) => sheet(t, p, i)).join('')}</ol><figcaption>${t.cap}</figcaption></figure>` };
export const words = Object.fromEntries(['zh-Hant', 'en'].map((k) => [k, { figs: { papers: F[k] } }]));
export const css = `.qi{background:var(--sf);border-radius:18px;padding:30px 34px 28px}.txt .qi p{margin:0;max-width:none}.txt .qi h3{margin-bottom:10px}.txt .qi .qi-k{display:flex;flex-wrap:wrap;gap:4px 24px;font-size:15px;line-height:1.6;margin-bottom:20px}.qi-k span{display:flex;align-items:center;gap:9px}.qi-k mark{width:26px;height:16px;padding:0}.qi-k i{width:26px;border-top:3px solid #9aa1ad}
.qi mark{background:#ffc9bb;color:#12161e;border-radius:3px;padding:.06em .4em .1em;box-decoration-break:clone;-webkit-box-decoration-break:clone}.qi-g{color:#5b6472}.qi .qi-y{background:#ffc9bb;color:#12161e;border-radius:3px;margin:0 -6px 3px;padding:1.5px 6px 2.5px}
.qi-w{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:0 16px}.qi-s{display:grid;grid-row:1/span 7;grid-template-rows:subgrid;align-content:start;background:#fff;border-radius:6px;padding:16px 15px 14px;box-shadow:0 0 0 1px #d5dae2;font-size:14px;line-height:1.5}
.txt .qi .qi-h{font-size:22px;line-height:1.4;margin:0 0 9px}.qi-l{padding-bottom:13px}.qi-l li{padding:2.5px 0}.qi-r{display:flex;justify-content:space-between;align-items:baseline;gap:0 8px}.qi-r>:last-child{flex:none}.qi-s>.qi-l+.qi-l{border-top:1px solid #d5dae2;padding-top:10px}.txt .qi .qi-f{display:none}
.qi-b{align-self:end}.txt .qi .qi-o{padding:0 0 6px}.txt .qi .qi-m{margin:0 -15px;padding:9px 15px 10px;background:#12161e;color:#fff;font-size:15px;line-height:1.45}.qi-m>:last-child{font-size:19px}.qi-u{padding:12px 0 14px}.txt .qi .qi-n{border-top:1px solid #d5dae2;padding-top:9px;display:flex;flex-wrap:wrap;align-items:baseline;gap:0 8px;font-size:15px;line-height:1.5}.qi-n>b{font-size:42px;line-height:1.15;letter-spacing:-.02em}.qi-n>.qi-g{flex-basis:100%}
@media(min-width:1360px){.txt .qi{margin-right:-140px}}
@media(max-width:700px){.qi{padding:22px 14px}.txt .qi .qi-k{margin-bottom:16px}.qi-w{display:block}.qi-s{display:block;position:relative;font-size:15.5px;padding:14px 18px 34px;box-shadow:0 -1px 0 1px #d5dae2,0 -5px 14px rgba(18,22,30,.09)}.qi-s+.qi-s{margin-top:-20px}.qi-s:last-child{padding-bottom:14px;box-shadow:0 0 0 1px #d5dae2,0 -5px 14px rgba(18,22,30,.09)}.qi-c{display:none}.txt .qi .qi-f{display:block;color:#5b6472;font-size:15px;line-height:1.6;border-top:1px solid #d5dae2;padding:9px 0 12px}.txt .qi .qi-m{margin:0 -18px;padding:9px 18px 10px;font-size:16px}.qi-n>.qi-g{flex-basis:auto;margin-left:auto}.qi-u{padding:10px 0 11px}.qi-u:empty{display:none}.qi-u:empty+.qi-n{margin-top:10px!important}.qi-n>b{font-size:36px}}`;
