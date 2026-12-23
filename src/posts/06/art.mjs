// Two payments of the same amount: the one with an order number finds its order, the one without fits two. And the words of the calculator.
import { br } from '../../lib/html.mjs';
import { calcHtml } from '../../calc/build.mjs';
import * as sums from './calc.mjs';

const F = {
  'zh-Hant': { h: '先看編號，再看銀碼', got: '{x} 收到', order: '未付款的訂單', signs: { y: '相符', n: '不符', q: '未能確定' }, foot: '虛構例子，三張訂單都是 HK$400。', cards: [
    { name: '自動配對', time: '19:42', ref: '編號 1042', orders: [['1042', '19:40 落單']], checks: [['y', '編號：1042'], ['y', '銀碼：HK$400'], ['y', '時間：落單後 2 分鐘']], end: '標記為已付款' },
    { name: '交給同事', time: '21:05', ref: '沒有編號', orders: [['1043', '20:58 落單'], ['1045', '21:01 落單']], checks: [['n', '編號：空白'], ['q', '銀碼：兩張單都相符'], ['q', '時間：兩張單都說得通']], end: '先問客人，再標記' }] },
  en: { h: 'Number first, then amount', got: 'Received {x}', order: 'Unpaid order', signs: { y: 'matches', n: 'no match', q: 'unclear' }, foot: 'Invented example. All three orders are for HK$400.', cards: [
    { name: 'Matches by itself', time: '19:42', ref: 'Reference 1042', orders: [['1042', 'placed 19:40']], checks: [['y', 'Number: 1042'], ['y', 'Amount: HK$400'], ['y', 'Time: 2 minutes after the order']], end: 'Marked as paid' },
    { name: 'Goes to a person', time: '21:05', ref: 'No reference', orders: [['1043', 'placed 20:58'], ['1045', 'placed 21:01']], checks: [['n', 'Number: blank'], ['q', 'Amount: fits both orders'], ['q', 'Time: fits both orders']], end: 'Ask the customer, then mark' }] },
};
const card = (t, c, i) => `<div class="po-c po-${i}"><h4>${c.name}</h4><div class="po-p"><small>${t.got.replace('{x}', c.time)}</small><span class="po-a b">HK$400</span><span class="po-t b">${c.ref}</span></div><div class="po-j"></div><div class="po-o">${c.orders.map(([no, when]) => `<div><small>${t.order}</small><span class="po-t b">${no}</span><span>HK$400</span><span>${when}</span></div>`).join('')}</div><ul class="po-k">${c.checks.map(([s, x]) => `<li class="po-${s}"><span class="sr">${t.signs[s]} </span>${x}</li>`).join('')}</ul><p class="po-e b">${c.end}</p></div>`;
export const figs = { match: (t) => `<figure class="po"><h3>${br(t.h)}</h3><div class="po-g">${t.cards.map((c, i) => card(t, c, i + 1)).join('')}</div><figcaption>${t.foot}</figcaption></figure>` };

const W = {
  'zh-Hant': { name: '每月對數的時間和代價', h: '每月對數的|時間和代價', cols: ['付款方法', '宗數', '手續費', '對數時間'],
    fields: { orders: { label: '每月訂單', less: '減少 50 張', more: '增加 50 張' }, amount: { label: '平均每張單（港元）', less: '減少 HK$50', more: '增加 HK$50' }, card: { label: '每十位客人，有幾位用信用卡？', less: '減少一位', more: '增加一位' }, payme: { label: '每十位客人，有幾位用 PayMe？', small: '其餘當作用轉數快', less: '減少一位', more: '增加一位' }, minutes: { label: '核對一筆要幾分鐘？', less: '減少一分鐘', more: '增加一分鐘' } },
    note: '手續費為約數。轉數快按直接過數到公司戶口計，PayMe 按手機應用程式的 1.2%，信用卡按 Stripe 本地卡的 3.4% 另加 HK$2.35，收款服務按 Airwallex 的 1.5% 另加 HK$2；租用 SHOPLINE 年繳計劃的店不用付這 HK$2。未計平台月費、退款和拒付。最低工資為每小時 HK$43.1，時薪中位數為 HK$85.7。各官網 2026 年 12 月 23 日查閱。',
    out: { rows: ['轉數快', 'PayMe', '信用卡', '合計'], about: '{x}', hours: '{h} 小時', hour: '{h} 小時', say: {
      work: '每月有 {N} 宗要人手核對，約需 {H}。', service: '全部改由收款服務自動確認，每月多付約 HK${X}，即每省回一小時付約 HK${R}。',
      low: '這個價錢不到最低工資，交給服務較划算。', between: '負責對數的同事時薪低過 HK${R}，就自己對；高過的話，交給服務較划算。', high: '這個價錢高過時薪中位數，自己對數較划算。',
      none: '客人全部用信用卡，毋須人手對數，每月手續費約 HK${F}。' } } },
  en: { name: 'What matching costs you a month', h: 'What matching|costs you a month', cols: ['Method', 'Orders', 'Fees', 'Checking'],
    fields: { orders: { label: 'Orders a month', less: '50 fewer', more: '50 more' }, amount: { label: 'Average order (HK$)', less: 'HK$50 less', more: 'HK$50 more' }, card: { label: 'Out of ten customers, how many pay by card?', less: 'One fewer', more: 'One more' }, payme: { label: 'Out of ten customers, how many pay by PayMe?', small: 'The rest are counted as FPS.', less: 'One fewer', more: 'One more' }, minutes: { label: 'Minutes to check one payment', less: 'One minute less', more: 'One minute more' } },
    note: 'Fees are rounded. FPS is counted as paid straight into a company account, PayMe at the phone app’s 1.2%, cards at Stripe’s local rate of 3.4% plus HK$2.35, and a confirming service at Airwallex’s 1.5% plus HK$2, which shops on a yearly SHOPLINE plan pay without the HK$2. Platform fees, refunds and disputes are left out. The minimum wage is HK$43.1 an hour and the median hourly wage HK$85.7. Read on each official page on 23 December 2026.',
    out: { rows: ['FPS', 'PayMe', 'Card', 'Total'], about: '{x}', hours: '{h} hours', hour: '{h} hour', say: {
      work: '{N} payments a month need checking by hand, which takes about {H}.', service: 'Having a service confirm them all adds about HK${X} a month, or about HK${R} for each hour saved.',
      low: 'That is below the minimum wage, so the service is cheaper.', between: 'If the person checking costs you less than HK${R} an hour, do it by hand. If more, the service is cheaper.', high: 'That is above the median hourly wage, so checking by hand is cheaper.',
      none: 'With every customer paying by card there is nothing to match by hand. Fees come to about HK${F} a month.' } } },
};
export const calc = (t) => calcHtml(sums, t);
export const words = Object.fromEntries(['zh-Hant', 'en'].map((k) => [k, { figs: { match: F[k] }, calc: W[k] }]));
export const js = ['calc-06'];
export const css = `.po{background:var(--sf);border-radius:18px;padding:30px 34px 28px}.po h3{margin-bottom:20px!important}.po-g{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:16px}.po-c{background:#fff;border-radius:14px;padding:18px 18px 20px;display:flex;flex-direction:column;box-shadow:inset 0 0 0 1.5px #d3d7dd}.po h4{font-size:19px;line-height:1.35;margin:0 0 12px}.txt .po small{display:block;font-size:14px;line-height:1.5;color:var(--mu)}
.po-p{border-radius:10px;padding:10px 14px 12px;background:#12161e;color:#fff;display:flex;flex-wrap:wrap;align-items:center;gap:4px 12px;font-size:16px;line-height:1.5}.txt .po .po-p small{flex:0 0 100%;color:#a3acba}.po-a{font-size:22px}.po-t{border-radius:6px;padding:1px 9px;line-height:1.6;background:#ff5a36;color:#140703}.po-p .po-t{margin-left:auto}.po-2 .po-t{background:#e7eaee;color:#12161e}.po-2 .po-p .po-t{background:none;color:#fff;outline:1.5px dashed #a3acba;outline-offset:-1px}
.po-j{height:26px;position:relative;width:50%;margin:0 auto}.po-1 .po-j::before,.po-2 .po-j::before{content:"";position:absolute;left:50%;margin-left:-1px;top:0;height:26px;border-left:2px solid #12161e}.po-2 .po-j::before{height:12px;border-left-style:dashed;border-color:#6b7280}.po-2 .po-j::after{content:"";position:absolute;left:0;right:0;top:12px;height:14px;box-sizing:border-box;border:2px dashed #6b7280;border-bottom:0;border-radius:6px 6px 0 0}
.po-o{display:flex;justify-content:center;gap:12px}.po-o>div{flex:0 1 calc(50% - 6px);min-width:0;border-radius:10px;padding:9px 12px 11px;box-shadow:inset 0 0 0 1.5px #b9bfc8;font-size:16px;line-height:1.5}.po-1 .po-o>div{box-shadow:inset 0 0 0 2px #12161e}.po-o span{display:block}.po-o .po-t{width:max-content;margin:3px 0 5px}
.txt .po ul{list-style:none;margin:18px 0 16px;padding:0;flex:1}.txt .po li{margin:0;padding:8px 0 8px 30px;position:relative;font-size:16px;line-height:1.5;border-top:1px solid var(--ln)}.txt .po li::before{content:"";position:absolute;background:none;border-radius:0}.txt .po .po-y::before{left:4px;top:14px;width:13px;height:7px;border:solid #0c6b41;border-width:0 0 2.5px 2.5px;transform:rotate(-45deg)}.txt .po li.po-n::before,.po li.po-n::after{content:"";position:absolute;left:3px;top:19px;width:16px;height:2.5px;background:#b3261e;transform:rotate(45deg)}.po li.po-n::after{transform:rotate(-45deg)}.txt .po li.po-q::before{content:"?";left:0;top:9px;width:21px;height:21px;border-radius:50%;background:#e7eaee;color:#12161e;font:600 15px/21px var(--fb);text-align:center}
.txt .po .po-e{margin:0;border-radius:10px;padding:10px 14px;font-size:17px;line-height:1.5;text-align:center;box-shadow:inset 0 0 0 2px #12161e}.txt .po .po-1 .po-e{background:#0c6b41;color:#fff;box-shadow:none}
@media(max-width:700px){.po{padding:24px 14px 22px}.po-g{grid-template-columns:1fr}.po-c{padding:16px 14px 18px}}@media(max-width:360px){.po-o>div{padding:8px 9px 10px;font-size:14.5px}.po-o{gap:8px}}`;
