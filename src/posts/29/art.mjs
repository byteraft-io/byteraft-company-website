// A small industrial building cut open: accounts, orders and warehouse one above the other. What passes by itself rides in the lift (orange), what needs somebody goes by the stairs.
import { br, esc } from '../../lib/html.mjs';

const F = {
  'zh-Hant': { h: '四項坐升降機，|三項行樓梯', lift: '自動傳送', stairs: '由人拿', rooms: [['二樓', '會計'], ['一樓', '訂單'], ['地下', '貨倉']],
    crates: [[['u', '客戶和|發票銀碼'], ['d', '已收款']], [['d', '貨品和|件數'], ['u', '餘下存貨']]],
    walk: [[['d', '認不出的入數：|問落單同事'], ['u', '退貨、減價：|主管決定']], [['u', '盤點差額：|倉務員查']]],
    foot: '每項資料只由一層樓改，另外兩層只可以看。',
    alt: '一座三層工廠大廈的剖面，二樓是會計，一樓是訂單，地下是貨倉。升降機自動送四項資料：客戶和發票銀碼由訂單送上會計，已收款由會計送回訂單，貨品和件數由訂單送到貨倉，餘下存貨由貨倉送回訂單。樓梯上有三個人各拿一張紙：退貨和減價由主管決定，認不出的入數要問落單的同事，盤點差額由倉務員去查。' },
  en: { h: 'Four take the lift, |three take the stairs', lift: 'By itself', stairs: 'By hand', rooms: [['2/F', 'Accounts'], ['1/F', 'Orders'], ['G/F', 'Warehouse']],
    crates: [[['u', 'Customer and |invoice amount'], ['d', 'Paid']], [['d', 'Items and |quantity'], ['u', 'Stock left']]],
    walk: [[['d', 'Unknown payment: |ask the order desk'], ['u', 'Return, discount: |manager decides']], [['u', 'Count is off: |warehouse checks']]],
    foot: 'Each fact is changed on one floor only. The other two can read it.',
    alt: 'A section through a three-storey building with accounts on the top floor, orders in the middle and the warehouse at the bottom. A lift carries four facts by itself: customer and invoice amount go up from orders to accounts, paid comes back down from accounts to orders, items and quantity go down from orders to the warehouse, and stock left comes back up. Three people walk on the stairs, each with a paper: a manager decides on returns and discounts, an unknown payment is checked with the order desk, and the warehouse looks into differences found in a stock count.' },
};
const ICON = [
  '<path d="M2 58h104M12 58V47h50v11M12 47l5-6h50l-5 6M62 47l5-6v11l-5 6M20 52h32"/><path d="M82 58h18M91 58l6-20-13-18"/><path d="m86.4 23.2-8.6 15.2-13.2-17.6 17-4z"/>',
  '<path d="M4 58V38h100v20M4 38l6-6h88l6 6M22 38v20M86 38v20"/><path d="m40 32 4-13h20l4 13z"/><path d="M34 17q20-15 40 0v6H63v-5q-9-4-18 0v5H34z"/><circle cx="54" cy="25" r="3.4"/>',
  '<path d="M4 58V4M104 58V4M4 31h100M4 58h100"/><path d="M11 13h26v18H11zM42 9h22v22H42zM70 15h27v16H70zM10 40h32v18H10zM48 43h20v15H48zM74 38h24v20H74zM24 13v7M53 9v7M83 15v6M26 40v7M58 43v5M86 38v7"/>',
];
const MAN = '<svg class="gl-m" viewBox="0 0 44 66" aria-hidden="true"><path d="m15 41-3 12-7 9M22 41l9 7-1 11h6"/><circle cx="19" cy="9" r="6.6"/><path d="M12 21q7-5 14 0l1 21H11z"/><path d="m22 24 9 9"/><path d="M29 20h12v16H29zM32 25h6M32 29h6"/></svg>';
const STEPS = `<svg class="gl-k" viewBox="0 0 90 90" preserveAspectRatio="none" aria-hidden="true"><path d="M0 90V85${Array.from({ length: 8 }, (_, i) => `H${(i + 1) * 10}V${80 - i * 5}`).join('')}H90V90z"/></svg>`;
const room = ([fl, name], i) => `<div class="gl-r"><div><i>${fl}</i><b>${name}</b></div><svg viewBox="0 0 108 60" aria-hidden="true">${ICON[i]}</svg></div>`;
const between = (t, i) => `<div class="gl-l">${t.crates[i].map(([d, w]) => `<div class="gl-c"><i class="${d}"></i><span>${br(w)}</span></div>`).join('')}</div><div class="gl-s">${STEPS}${t.walk[i].map(([d, w]) => `<div class="gl-w ${d}">${MAN}<p>${br(w)}</p></div>`).join('')}</div>`;
// Mainland floors are counted from one.
const floors = (t, k) => t.rooms.map(([fl, name], i) => [k === 'zh-Hans' ? ['三楼', '二楼', '一楼'][i] : fl, name]);
const lift = (t, k, r = floors(t, k)) => `<figure class="gl${k === 'en' ? ' e' : ''}"><h3>${br(t.h)}</h3><div role="img" aria-label="${esc(t.alt)}"><div class="gl-h"><b>${t.lift}</b><b>${t.stairs}</b></div><div class="gl-b">${room(r[0], 0)}${between(t, 0)}${room(r[1], 1)}${between(t, 1)}${room(r[2], 2)}</div></div><figcaption>${t.foot}</figcaption></figure>`;

export const figs = { lift };
export const words = Object.fromEntries(['zh-Hant', 'en'].map((k) => [k, { figs: { lift: F[k] } }]));
export const css = `.gl{--w:216px;background:var(--sf);border-radius:18px;padding:30px 34px 28px}.gl h3{margin:0 0 14px}.txt .gl p{margin:0;max-width:none}
.gl-h{display:grid;grid-template-columns:var(--w) minmax(0,1fr);padding:0 3px;margin-bottom:8px}.gl-h b{font-size:17px;line-height:1.5;color:#12161e}.gl-h b+b{padding-left:20px}
.gl-b{position:relative;display:grid;grid-template-columns:var(--w) minmax(0,1fr);border:3px solid #12161e;border-top-width:9px;background:linear-gradient(#5d6673,#5d6673) calc(var(--w)/2 - 1px) 0/2px 100% no-repeat,linear-gradient(#12161e,#12161e) 0 0/var(--w) 100% no-repeat,#fff}
.gl-b:before{content:"";position:absolute;left:calc(var(--w)/2 - 15px);top:14px;width:30px;height:30px;box-sizing:border-box;border:2px solid #8b94a1;border-radius:50%;background:radial-gradient(#8b94a1 3px,#12161e 3.6px)}
.gl-b:after{content:"";position:absolute;left:-16px;right:-16px;bottom:-6px;height:3px;background:#12161e}
.gl svg{fill:none;stroke:#12161e;stroke-width:2;stroke-linejoin:round;stroke-linecap:round}
.gl-r{grid-column:2;display:flex;align-items:flex-end;justify-content:space-between;gap:12px;height:86px;padding:0 20px;box-sizing:border-box}.gl-r>div{align-self:center;display:flex;align-items:baseline;gap:10px}.gl-r i{font-style:normal;font-size:15px;color:#4d5563}.gl-r b{font-size:20px;line-height:1.3;color:#12161e}.gl-r svg{width:124px;height:auto;flex:0 1 auto;min-width:0;fill:#fff;display:block}
.gl-l{display:flex;flex-direction:column;justify-content:center;gap:16px;padding:18px 20px 18px 26px}
.gl-c{position:relative;background:var(--o);border-radius:4px;min-height:58px;display:flex;align-items:center;justify-content:center;text-align:center;padding:6px 10px;font-size:16px;line-height:1.35;font-weight:600;color:#12161e;box-shadow:inset 0 5px 0 #ff8a6f}.gl-c i{position:absolute;left:-13px;top:-9px;width:28px;height:28px;border-radius:50%;background:#12161e;box-shadow:inset 0 0 0 2px var(--o)}.gl-c i:before{content:"";position:absolute;left:8px;top:8px;width:12px;height:11px;background:var(--o);clip-path:polygon(50% 0,100% 100%,0 100%)}.gl-c .d:before{clip-path:polygon(0 0,100% 0,50% 100%);top:10px}
.gl-s{position:relative;display:flex;flex-direction:column;justify-content:space-between;gap:10px;padding:12px 20px 0;border:solid #12161e;border-width:3px 0;overflow:hidden}.gl-k{position:absolute;inset:0;width:100%;height:100%}.gl .gl-k{fill:#dde2e8;stroke:none}
.gl-w{position:relative;display:flex;align-items:center;gap:12px}.gl-m{width:46px;height:69px;flex:none;fill:#fff}.gl .gl-m{fill:#fff}.gl-w:only-of-type{margin-top:auto}.gl-w.d{flex-direction:row-reverse}.gl-w.d .gl-m{transform:scaleX(-1)}.txt .gl-w p{font-size:16px;line-height:1.45;color:#12161e}
.gl figcaption{margin-top:18px}
@media(min-width:1360px){.txt .gl{margin-right:-140px}.gl{--w:236px}}
@media(min-width:761px){.gl-s{min-height:164px;box-sizing:border-box}.gl-w:only-of-type{margin:auto 0 24px 25%}}
@media(max-width:760px){.gl{--w:122px;padding:24px 18px 22px}.gl [role=img]{margin:0 -9px}.gl-h b{font-size:15px}.gl-h b+b{padding-left:12px}.gl-r{height:64px;padding:0 12px}.gl-r>div{gap:7px}.gl-r i{font-size:14px}.gl-r b{font-size:17px}.gl-r svg{width:84px}
.gl-l{gap:14px;padding:16px 8px 14px 14px}.gl-c{min-height:50px;font-size:14px;padding:7px 4px 5px}.gl-c i{width:24px;height:24px;left:-10px;top:-9px}.gl-c i:before{left:7px;top:7px;width:10px;height:9px}.gl-c .d:before{top:8.5px}.gl.e{--w:134px}.gl.e .gl-c{font-size:13px;padding:7px 2px 5px}.gl.e .gl-r>div{flex-direction:column;gap:0}.gl.e .gl-r i{line-height:1.3}.gl.e .gl-r svg{width:66px;flex:none}.gl-b:before{width:22px;height:22px;left:calc(var(--w)/2 - 11px);top:11px}
.gl-s{padding:9px 10px 0;gap:6px}.gl-m{width:38px;height:57px}.gl-w{gap:8px}.gl.e .gl-w{gap:5px}.txt .gl-w p{font-size:14px;line-height:1.4}.gl-b:after{left:-7px;right:-7px}}
@media(max-width:360px){.gl,.gl.e{--w:104px}.gl-r svg{width:62px}.gl.e .gl-r svg{display:none}.gl-r>div{flex-direction:column;gap:0}.txt .gl-w p{font-size:13px}.gl-m{width:32px;height:48px}}`;
