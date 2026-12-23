// Two quotations for one app on one sheet: the cheap one ends after line 3, the shop cannot open without lines 4 to 6,
// lines 7 to 10 can wait. Everything on it is invented and marked as a sample.
const F = {
  'zh-Hant': { title: '報價單', sample: '樣本', head: [['客戶', '上門收送的洗衣店（虛構）'], ['項目', '客人落單 App']],
    blocks: [['客人手上的 App', '97,000', '便宜的報價到此為止', [['設計：客人 12 個畫面，修改 2 次', '28,000'], ['客人用的 App：iPhone 和 Android', '60,000'], ['測試，在兩間商店上架', '9,000']]],
      ['店裏要用的', '50,000', '沒有這三行，開不了業', [['管理畫面：訂單、時間、價目', '36,000'], ['推送通知、登入短訊', '8,000'], ['伺服器：設定連首年費用', '6,000']]],
      ['可以等的', '61,000', '先寫定價錢，一年內加做', [['司機用的 App：只做 Android', '22,000'], ['接駁會計軟件', '16,000'], ['信用卡收款', '14,000'], ['英文版', '9,000']]]],
    last: ['上架後 60 天修正錯漏', '已包括'], total: '合計', sum: '208,000', first: '第一期先做頭兩組：HK$147,000' },
  en: { title: 'Quotation', sample: 'Sample', head: [['Client', 'A laundry that collects and delivers (made up)'], ['Job', 'An app for customers’ orders']],
    blocks: [['What customers see', '97,000', 'The cheap quotation ends here', [['Design: 12 customer screens, 2 rounds of changes', '28,000'], ['Customer app: iPhone and Android', '60,000'], ['Testing, and listing in both stores', '9,000']]],
      ['What the shop needs', '50,000', 'Without these you can’t open', [['Shop’s screen: orders, times, prices', '36,000'], ['Notifications and login texts', '8,000'], ['Server: set-up and first year', '6,000']]],
      ['What can wait', '61,000', 'Fix the price now, add within a year', [['Driver’s app: Android only', '22,000'], ['Link to the accounting software', '16,000'], ['Card payment', '14,000'], ['English version', '9,000']]]],
    last: ['Fixing faults for 60 days after launch', 'included'], total: 'Total', sum: '208,000', first: 'First phase, two blocks: HK$147,000' },
};
export const figs = { quote: (t) => { let n = 0; const line = ([what, sum]) => `<li><span class="q25-n">${++n}</span><span>${what}</span><span>${sum}</span></li>`;
  return `<figure class="q25"><div class="q25-h"><p class="b">${t.title}</p><span class="tag">${t.sample}</span></div><dl>${t.head.map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join('')}</dl>
${t.blocks.map(([name, sum, note, lines], i) => `<section class="q25-b q25-${i + 1}"><div class="q25-t"><p class="b">${name}</p><p class="b">HK$${sum}</p><p>${note}</p></div><ol>${lines.map(line).join('')}</ol></section>`).join('\n')}
<ol class="q25-l">${line(t.last)}</ol><div class="q25-s"><p class="b">${t.total}</p><p class="b">HK$${t.sum}</p><p>${t.first}</p></div></figure>`; } };
export const words = Object.fromEntries(['zh-Hant', 'en'].map((k) => [k, { figs: { quote: F[k] } }]));
export const css = `.q25{background:var(--sf);border-radius:18px;padding:30px 34px 28px;font-size:16px;line-height:1.6}.q25-h{display:flex;justify-content:space-between;align-items:center}.txt .q25 .q25-h p{font-size:28px;line-height:1.3}.q25 dl{margin:12px 0 22px}.q25 dl div{display:flex;gap:16px}.q25 dt{color:var(--mu);flex:none;min-width:2.8em}.q25 dd{margin:0}
.q25-b{display:grid;grid-template-columns:196px 1fr;gap:0 26px;padding:16px 18px 14px;background:#fff;border-radius:12px;margin-bottom:10px}.txt .q25 .q25-t p{line-height:1.5}.txt .q25 .q25-t p:nth-child(2){font-size:22px}.txt .q25 .q25-t p:nth-child(3){font-size:15px;color:var(--mu)}.txt .q25 ol{list-style:none;margin:0;padding:0}.txt .q25 li{display:grid;grid-template-columns:22px 1fr auto;gap:0 8px;margin:0;padding:7px 0;border-top:1px solid #e2e5ea}.txt .q25 li::before{display:none}.txt .q25-b li:first-child{border-top:0}.q25-n{color:var(--mu)}
.q25-1{border-bottom:4px solid #ff5a36}.txt .q25 .q25-1 .q25-t p:nth-child(3){color:var(--ac)}.q25-2{background:#12161e;color:#fff}.txt .q25 .q25-2 .q25-t p:nth-child(2){color:#ff5a36}.txt .q25 .q25-2 .q25-t p:nth-child(3),.q25-2 .q25-n{color:#aab3c0}.txt .q25 .q25-2 li{border-color:#2b323e}.q25-3{background:none;box-shadow:inset 0 0 0 1.5px #cfd4db}
.txt .q25 .q25-l{padding:4px 18px 10px 240px}.txt .q25 .q25-l li{border:0}.q25-s{display:grid;grid-template-columns:1fr auto;gap:2px 20px;border-top:2px solid var(--l2);padding:14px 18px 0}.txt .q25 .q25-s .b{font-size:24px;line-height:1.4}.q25-s p:nth-child(3){grid-column:1/-1;color:var(--mu)}
@media(max-width:700px){.q25{padding:22px 14px 20px;border-radius:14px}.q25-h,.q25 dl{padding:0 4px}.q25-b{grid-template-columns:1fr;padding:14px 14px 8px}.q25-t{display:grid;grid-template-columns:1fr auto;gap:0 14px;align-items:baseline;padding-bottom:8px}.txt .q25 .q25-t p:nth-child(2){font-size:19px}.q25-t p:nth-child(3){grid-column:1/-1}.txt .q25-b li:first-child{border-top:1px solid #e2e5ea}.txt .q25-2 li:first-child{border-top:1px solid #2b323e}.txt .q25 .q25-l{padding:2px 14px 8px}.q25-s{padding:12px 14px 0}}`;
