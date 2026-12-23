// One order of HK$400 as bars: what the payment company takes (dark) and what the platform takes on top (orange). And the
// words of the calculator; its sums are in calc.mjs.
import { br } from '../../lib/html.mjs';
import { calcHtml } from '../../calc/build.mjs';
import * as sums from './calc.mjs';

const F = {
  'zh-Hant': { h: '同一張 HK$400 的訂單，|店主付多少手續費', low: '較低', foot: '未計月費。收款公司以 Airwallex 為例。', groups: [
    { h: '客人用信用卡（香港發出的卡）', bars: [['Shopify Basic', [['收款手續費', 15.55]], 1], ['SHOPLINE 基本開店', [['收款手續費', 14.31], ['系統流量維護費', 3.2]]]] },
    { h: '客人用轉數快', bars: [['Shopify Basic，經收款公司', [['收款公司', 8], ['Shopify 另收', 8]]], ['SHOPLINE 基本開店', [['收款手續費', 6], ['系統流量維護費', 3.2]], 1], ['Shopify Basic，店主自己對數', [], 0, '每筆都要人手核對']] }] },
  en: { h: 'What the shop pays|on one HK$400 order', low: 'Lower', foot: 'Plan fees not included. The payment company here is Airwallex.', groups: [
    { h: 'The customer pays by card (issued in Hong Kong)', bars: [['Shopify Basic', [['Card fee', 15.55]], 1], ['SHOPLINE entry plan', [['Card fee', 14.31], ['0.8% of sales', 3.2]]]] },
    { h: 'The customer pays by FPS', bars: [['Shopify Basic, through a payment company', [['Payment company', 8], ['Shopify’s 2%', 8]]], ['SHOPLINE entry plan', [['Payment fee', 6], ['0.8% of sales', 3.2]], 1], ['Shopify Basic, matched by the owner', [], 0, 'Each transfer checked by hand']] }] },
};
const money = (n) => 'HK$' + n.toFixed(2);
const bar = (t) => ([name, parts, low, note]) => { const sum = parts.reduce((a, [, n]) => a + n, 0); return `<li><p class="b">${name}</p><p class="tot b">${sum ? money(sum) : 'HK$0'}${low ? ` <span class="bd ok">${t.low}</span>` : ''}</p>${parts.length ? `<span class="run" aria-hidden="true">${parts.map(([, n], i) => `<i${i ? ' class="xt"' : ''} style="width:${(n / 18 * 100).toFixed(1)}%"></i>`).join('')}</span>` : ''}<p class="its">${parts.length > 1 ? parts.map(([w, n], i) => `<span${i ? ' class="xt"' : ''}>${w} ${money(n)}</span>`).join('') : note || parts[0][0]}</p></li>`; };
export const figs = { order: (t) => `<figure class="ob"><h3>${br(t.h)}</h3>${t.groups.map((g) => `<div><h4 class="r">${g.h}</h4><ul>${g.bars.map(bar(t)).join('')}</ul></div>`).join('')}<figcaption>${t.foot}</figcaption></figure>` };

const W = {
  'zh-Hant': { name: '按生意額計每月開支', h: '按生意額計每月開支', cols: ['做法', '每月開支'],
    fields: { sales: { label: '每月生意額', small: '港元，每格 HK$10,000', less: '減少一萬元', more: '增加一萬元' }, order: { label: '平均每張單', small: '港元，每格 HK$50', less: '減少五十元', more: '增加五十元' },
      card: { label: '有多少生意用信用卡付款？', small: '其餘當作用轉數快。', options: { all: '全部', most: '八成', half: '一半', few: '兩成', none: '沒有' } } },
    note: '兩間都以香港價目頁的年繳價計算，2026 年 12 月 23 日查閱，各取該生意額最便宜的計劃。Shopify 的轉數快以 Airwallex 的收費計算。開支取至百位，HK$10,000 以上取至最近的 HK$500。',
    out: { about: '約', plans: ['<span class="s">基本開店</span>', '<span class="s">進階電商</span>'], rows: { paid: 'Shopify {p}，<span class="s">轉數快</span><span class="s">經收款公司</span>', hand: 'Shopify {p}，<span class="s">轉數快</span><span class="s">自己對數</span>' },
      say: { same: '每月做 {T} 生意，兩間的開支相若，都是約 {S}，可以改為比較付款方法、送貨和誰要登入。', shopify: '每月做 {T} 生意，Shopify 約 {S}，比 SHOPLINE 便宜約 {d}。', shopline: '每月做 {T} 生意，SHOPLINE 約 {L}，比 Shopify 便宜約 {d}。',
        hand: '其餘約 {n} 張單由店主自己對數的話，Shopify 降至約 {H}，但每一筆都要先查戶口才可以出貨。', basic: 'Shopify Basic 只有店主可以登入，要讓同事登入就要用 Grow，月費多 HK$420。', end: '未計運費、加裝程式的月費和新客戶優惠。' } } },
  en: { name: 'Monthly cost at your turnover', h: 'Monthly cost|at your turnover', cols: ['Route', 'A month'],
    fields: { sales: { label: 'Sales a month', small: 'In HK$, in steps of 10,000.', less: 'HK$10,000 less', more: 'HK$10,000 more' }, order: { label: 'Average order', small: 'In HK$, in steps of 50.', less: 'HK$50 less', more: 'HK$50 more' },
      card: { label: 'How much of it is paid by card?', small: 'The rest is counted as FPS.', options: { all: 'All', most: '80%', half: 'Half', few: '20%', none: 'None' } } },
    note: 'Yearly prices from both makers’ Hong Kong pages, read 23 December 2026, each on the plan that is cheapest at that turnover. FPS on Shopify is worked out at Airwallex’s fee. Rounded to the nearest HK$100, and to the nearest HK$500 from HK$10,000.',
    out: { about: 'about', plans: ['entry plan', 'second plan'], rows: { paid: 'Shopify {p}, FPS through a payment company', hand: 'Shopify {p}, FPS matched by hand' },
      say: { same: 'With {T} a month the two cost about the same, {S}. Compare payment methods, delivery and staff logins instead.', shopify: 'With {T} a month Shopify comes to about {S}, some {d} less than SHOPLINE.', shopline: 'With {T} a month SHOPLINE comes to about {L}, some {d} less than Shopify.',
        hand: 'If you match the other {n} or so orders yourself, Shopify falls to about {H}, but you have to find each transfer in the bank before you ship.', basic: 'On Shopify Basic only the owner can log in. Staff accounts need Grow, HK$420 a month more.', end: 'Delivery, paid apps and offers for new customers are left out.' } } },
};
export const calc = (t) => calcHtml(sums, t);
export const words = Object.fromEntries(['zh-Hant', 'en'].map((k) => [k, { figs: { order: F[k] }, calc: W[k] }]));
export const js = ['calc-05'];
export const css = `.ob{background:var(--sf);border-radius:18px;padding:30px 34px}.txt .ob h3{margin-bottom:6px}.ob h4{font-size:16px;color:var(--mu);margin:20px 0 4px}.txt .ob ul{list-style:none;padding:0;margin:0}.txt .ob li>.b{line-height:1.45}.txt .ob li{display:grid;grid-template-columns:1fr auto;gap:2px 20px;padding:14px 0 16px;margin:0;border-top:1px solid var(--ln)}.ob li::before{display:none}.ob .tot{font-size:21px;line-height:1.4;white-space:nowrap}.ob .tot .bd{margin-left:8px;vertical-align:3px}.ob .run{grid-column:1/-1;display:flex;height:16px;margin:4px 0 2px}.ob .run i{background:#2b313c}.ob .run i:first-child{border-radius:4px 0 0 4px}.ob .run i:last-child{border-radius:0 4px 4px 0}.ob .run i:only-child{border-radius:4px}.ob .run .xt{background:var(--o)}.txt .ob .its{grid-column:1/-1;display:flex;flex-wrap:wrap;gap:0 20px;font-size:15px;line-height:1.6;color:var(--mu)}.ob .its span::before{content:"";display:inline-block;width:10px;height:10px;border-radius:3px;background:#2b313c;margin-right:7px}.ob .its .xt::before{background:var(--o)}
@media(max-width:700px){.ob{padding:24px 20px}.ob .tot{font-size:18px}}`;
