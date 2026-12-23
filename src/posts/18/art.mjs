// An invented price notice with the four places to check, and three answers to the same instruction, all of them wrong.
import { br } from '../../lib/html.mjs';
const F = {
  'zh-Hant': {
    notice: { title: '虛構的加價通知，|要核對的四處', tag: '虛構', head: '調整價格通知', to: '致各客戶：',
      rows: [['因紙漿及運輸成本上升，本公司將由 [2026 年 12 月 1 日起]調整下列貨品價格：', '哪一天起加價'],
        ['8 安士紙杯（每箱 1,000 隻）：[上調 6%]<br>12 安士紙杯（每箱 1,000 隻）：[上調 8%]<br>杯蓋：價格不變', '逐個再計一次'],
        ['凡於 {2026 年 11 月 30 日或之前確認，並於 2026 年 12 月 31 日或之前送貨}的訂單，仍按現價計算。', '兩項缺一不可'],
        ['另由同日起，每次落單[最少 10 箱]（現為 5 箱），未滿 10 箱的訂單每次[加收運費 HK$150]。', '我們只落 7 箱']],
      ask: '如有查詢，請聯絡營業部。', sign: ['甲乙紙品有限公司', '2026 年 11 月 6 日'] },
    answers: { title: '同一個指示做三次，|三個數目都不對', slips: [
      ['第一次', 'HK$339.60', [['3 箱 x (HK$402.80 - HK$380) = HK$128.40', '應是 HK$68.40']]], ['第二次', 'HK$284.4', [['原價 HK$380 + (6% * HK$380) = HK$400.8', '應是 HK$402.80']]],
      ['第三次', 'HK$285', [['新價 HK$400.8 (四捨五入後為 HK$401)', '應是 HK$402.80'], ['因為您目前的訂單是 5 箱（少於 10 箱）', '應是 7 箱']]]],
      ok: ['正確答案', 'HK$290.40', '貨價多 HK$140.40，|運費 HK$150'], cap: '2026 年 12 月 23 日，Gemma 3，同一個指示三次。算式照答案原文抄錄' },
  },
  en: {
    notice: { title: 'An invented price notice,|and four places to check', tag: 'Made up', head: 'Notice of price adjustment', to: 'To all customers:',
      rows: [['Because of rising pulp and transport costs, we will adjust the prices of the following goods [from 1 December 2026]:', 'which day it starts'],
        ['8 oz paper cups (1,000 a box): [up 6%]<br>12 oz paper cups (1,000 a box): [up 8%]<br>Lids: no change', 'work each out again'],
        ['Orders {confirmed on or before 30 November 2026 and delivered on or before 31 December 2026} will still be charged at current prices.', 'both are needed'],
        ['Also from the same date, [the minimum order is 10 boxes] (now 5 boxes), and an order of fewer than 10 boxes carries a delivery charge of [HK$150] each time.', 'we order only 7']],
      ask: 'For enquiries, please contact the sales department.', sign: ['AB Paper Products Limited', '6 November 2026'], cap: 'Translated from the Chinese notice used in the test' },
    answers: { title: 'One instruction given three times,|three wrong totals', slips: [
      ['First try', 'HK$339.60', [['3 boxes x (HK$402.80 - HK$380) = HK$128.40', 'should be HK$68.40']]], ['Second try', 'HK$284.4', [['Old price HK$380 + (6% * HK$380) = HK$400.8', 'should be HK$402.80']]],
      ['Third try', 'HK$285', [['New price HK$400.8 (HK$401 after rounding)', 'should be HK$402.80'], ['Because your current order is 5 boxes (fewer than 10)', 'it is 7 boxes']]]],
      ok: ['Right answer', 'HK$290.40', 'Goods HK$140.40 more,|delivery HK$150'], cap: '23 December 2026, Gemma 3, the same instruction three times. Lines translated from the Chinese answers' },
  },
};

const marked = (s) => s.replace(/[[{](.*?)[\]}]/g, '<mark>$1</mark>');
export const figs = {
  notice: (t) => `<figure class="n18"><h3>${br(t.title)}</h3><div class="ltr"><p class="lh"><b>${t.head}</b><span class="tag">${t.tag}</span></p><p>${t.to}</p>${t.rows.map(([p, note], i) => `<div class="rw"><p>${marked(p)}</p><p class="mk b"><i>${i + 1}</i><span>${note}</span></p></div>`).join('')}<p>${t.ask}</p><p class="sg">${t.sign.join('<br>')}</p></div>${t.cap ? `<figcaption>${t.cap}</figcaption>` : ''}</figure>`,
  answers: (t) => `<figure class="a18"><h3>${br(t.title)}</h3><div class="sl">${t.slips.map(([name, sum, lines]) => `<div><p>${name}</p><p class="sum b"><del>${sum}</del></p>${lines.map(([q, fix]) => `<p class="qt"><code>${q}</code><strong>${fix}</strong></p>`).join('')}</div>`).join('')}</div>
<div class="rt"><p>${t.ok[0]}</p><p class="sum b">${t.ok[1]}</p><p>${br(t.ok[2])}</p></div><figcaption>${t.cap}</figcaption></figure>`,
};
export const words = { 'zh-Hant': { figs: F['zh-Hant'] }, en: { figs: F.en } };
export const css = `.print pre{white-space:pre-wrap;overflow-wrap:anywhere}.txt :is(.ltr,.a18) p{margin:0}
.ltr{border:1px solid #cfd4db;border-radius:18px;padding:32px 34px;font-size:16.5px;line-height:1.75;box-shadow:0 18px 40px -26px #12151b80}.ltr .lh{display:flex;justify-content:space-between;align-items:center;margin-bottom:12px!important}.ltr .lh b{font-size:24px;line-height:1.4}.ltr .rw{display:grid;grid-template-columns:1fr 11.5em;gap:24px;align-items:center;padding:12px 0}.ltr mark{background:#ffd9cd;color:inherit;border-radius:4px;padding:.12em .25em;margin:0 -.1em}.ltr .mk{display:flex;gap:12px;align-items:center;color:var(--ac);line-height:1.45}.ltr i{flex:none;width:32px;height:32px;border-radius:50%;background:var(--o);color:#140703;display:grid;place-items:center;font-size:17px;line-height:1}.ltr .sg{text-align:right;margin-top:8px!important}
.sl{display:grid;grid-template-columns:repeat(3,1fr);gap:12px}.sl>div{background:var(--sf);border-radius:16px;padding:20px 20px 22px;min-width:0}.a18 p{font-size:16px;line-height:1.6}.a18 .sum{font-size:29px;line-height:1.35;white-space:nowrap}.a18 del{color:#69707c;text-decoration-color:var(--o);text-decoration-thickness:3px}.sl .qt{border-top:1px solid #d3d7dd;margin-top:12px!important;padding-top:12px}.txt .sl code{background:none;padding:0;font-size:14.5px;display:block;line-height:1.55}.sl strong{color:var(--ac);display:block;margin-top:4px}
.rt{background:#12161e;color:#a3acba;border-radius:16px;margin-top:12px;padding:20px 24px;display:grid;grid-template-columns:auto 1fr auto;gap:4px 24px;align-items:center}.rt .sum{color:var(--o);font-size:36px}.rt p:last-child{color:#f4f5f7}
@media(max-width:700px){.ltr{padding:22px 18px}.ltr .rw{grid-template-columns:1fr;gap:8px;padding:10px 0}.sl{grid-template-columns:1fr}.rt{grid-template-columns:1fr;gap:0}}`;
