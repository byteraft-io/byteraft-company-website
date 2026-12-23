// The same nine answers seen twice: a strip of nine letters that all arrived, then the wall of letterboxes they arrived in. Orange marks the seven that fail and nothing else.
import { br, esc } from '../../lib/html.mjs';

const F = {
  'zh-Hant': { h: '九封信全部送到，|五個信箱卻是空的', p: '每封信是一個舊網址，|每個信箱是新網站的一頁', q1: '只問「打得開嗎」', a1: '九個都是 200', q2: '再問「去對了地方嗎」', a2: '合格的只有兩個', tmp: '臨時',
    b: [['首頁', 'xxxx', '四封，|全部送錯'], ['產品總表', 'oxx', '三封，|兩封送錯'], ['關於我們', 't', '送對了，|但用 302'], ['聯絡我們', 'o', '送對了'], ['保溫瓶', '', '沒有信'], ['咖啡杯', '', '沒有信'], ['英文版|關於我們', '', '沒有信'], ['最新消息', '', '沒有信'], ['中秋節|送貨安排', '', '沒有信']],
    foot: '首頁的四封之中，三封屬於空着的信箱，另一封的網頁已經刪去，應該退回（410）。產品總表多出的兩封，屬於保溫瓶和咖啡杯。',
    alt: '九封信代表九個舊網址。只問打不打得開，九個都是 200。再看信箱：首頁收到四封，全部送錯；產品總表收到三封，兩封送錯；關於我們的一封用了臨時轉址；聯絡我們的一封正確；保溫瓶、咖啡杯、英文版關於我們、最新消息和中秋節送貨安排的信箱是空的。合格的只有兩個。' },
  en: { h: 'All nine letters delivered, |five letterboxes still empty', p: 'Each letter is an old address, |each box a page of the new site', q1: 'Asking only "does it open?"', a1: 'All nine answer 200', q2: 'Asking "is it the right page?"', a2: 'Only two pass', tmp: 'Temp',
    b: [['Home page', 'xxxx', '4 letters, |all wrong'], ['Product list', 'oxx', '3 letters, |2 wrong'], ['About us', 't', 'Right box, |but a 302'], ['Contact us', 'o', 'Right box'], ['Thermos', '', 'No letter'], ['Coffee cup', '', 'No letter'], ['About us |(English)', '', 'No letter'], ['Latest news', '', 'No letter'], ['Mid-Autumn |delivery', '', 'No letter']],
    foot: 'Three of the four letters in the home page box belong in empty ones. The fourth was for a page that no longer exists and should have been returned (410). The two extra letters at Product list were for Thermos and Coffee cup.',
    alt: 'Nine letters stand for nine old addresses. A check that only asks whether they open gets 200 nine times. The letterboxes show more: the home page holds four letters, all wrong; the product list holds three, two of them wrong; About us has one, sent by a temporary redirect; Contact us has the right one; Thermos, Coffee cup, the English About us, Latest news and Mid-Autumn delivery are empty. Only two pass.' },
};
const envelope = '<svg viewBox="0 0 48 34" aria-hidden="true"><path d="M1.5 1.5h45v31h-45z" fill="#fff"/><path d="M1.5 2.5 24 19 46.5 2.5"/><path class="ml-v" d="m31 25.5 4 4 8-9.5"/></svg>';
const box = ([name, post, line], t) => `<li class="${post ? 'on' : ''}${post.length > 3 ? ' full' : ''}"><div class="ml-b"><b>${br(name)}</b><div class="ml-s">${[...post].map((c) => `<i class="${c}">${c === 't' ? `<u>${t.tmp}</u>` : ''}</i>`).join('')}</div></div><p>${br(line)}</p></li>`;
const letterboxes = (t, k) => `<figure class="ml${k === 'en' ? ' e' : ''}"><h3>${br(t.h)}</h3><p class="ml-p">${br(t.p)}</p><div role="img" aria-label="${esc(t.alt)}"><div class="ml-q"><span>${esc(t.q1)}</span><b>${t.a1}</b></div><div class="ml-r">${envelope.repeat(9)}</div><div class="ml-q"><span>${esc(t.q2)}</span><b>${t.a2}</b></div><ul class="ml-w">${t.b.map((x) => box(x, t)).join('')}</ul></div><figcaption>${t.foot}</figcaption></figure>`;

export const figs = { letterboxes };
export const words = Object.fromEntries(['zh-Hant', 'en'].map((k) => [k, { figs: { letterboxes: F[k] } }]));
export const css = `.ml{background:var(--sf);border-radius:18px;padding:30px 34px 28px}.ml h3{margin:0 0 6px}.txt .ml p{margin:0;max-width:none}.txt .ml .ml-p{font-size:16px;line-height:1.6;color:#4d5563}
.ml-q{display:flex;flex-wrap:wrap;justify-content:space-between;align-items:baseline;gap:0 18px;margin:22px 0 10px;font-size:17px;line-height:1.5;color:#12161e}.ml-q b{font-size:20px}
.ml-r{display:grid;grid-template-columns:repeat(9,minmax(0,54px));justify-content:space-between}.ml-r svg{display:block;width:100%;height:auto;fill:none;stroke:#12161e;stroke-width:2.2;stroke-linejoin:round}.ml-r .ml-v{stroke-width:3.4;stroke-linecap:round}
.txt .ml-w{list-style:none;margin:0;padding:16px 16px 14px;display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:14px 12px;background:#12161e;border-radius:10px}.txt .ml-w li{margin:0;padding:0;display:flex;flex-direction:column}.txt .ml-w li:before{content:none}
.ml-b{position:relative;flex:1;display:flex;flex-direction:column;background:linear-gradient(#dde2e8,#c3cad3);border-radius:4px;padding:12px 12px 0;min-height:120px;box-sizing:border-box;box-shadow:inset 0 0 0 1.5px #eef1f4}
.ml-b:after{content:"";position:absolute;right:12px;bottom:11px;width:13px;height:13px;border-radius:50%;background:linear-gradient(90deg,transparent 5.5px,#12161e 5.5px 7.5px,transparent 7.5px) center/13px 7px no-repeat,#f4f6f8;box-shadow:0 0 0 1.5px #5d6673}
.ml-b b{align-self:flex-start;background:#fff;border-radius:2px;padding:3px 9px;margin-bottom:12px;font-size:15px;line-height:1.45;color:#12161e;box-shadow:0 0 0 1px #8b94a1}.ml-b .s{white-space:nowrap}
.ml-s{position:relative;margin:auto 0 60px;height:9px;border-radius:2px;background:#12161e;display:flex;justify-content:center;align-items:flex-start}
.ml-s i{position:relative;flex:none;width:46px;height:44px;margin:4px -3px 0;background:linear-gradient(#12161e,#12161e) 8px 24px/22px 2px no-repeat,linear-gradient(#12161e,#12161e) 8px 31px/15px 2px no-repeat,#fff;border:1.5px solid #12161e;border-top:0;border-radius:0 0 3px 3px;box-sizing:border-box}
.ml-s .x{background-color:var(--o)}.ml-s i:nth-child(even){height:50px}.ml-s i:nth-child(3){height:41px}.ml-s i+i{margin-left:-3px}
.full .ml-s:before{content:"";position:absolute;left:0;right:0;bottom:100%;height:9px;background:#f4f6f8;clip-path:polygon(0 100%,2.5% 0,97.5% 0,100% 100%)}
.ml-s u{position:absolute;left:50%;top:17px;transform:translateX(-50%) rotate(-9deg);background:var(--o);color:#12161e;font-size:14px;line-height:1.35;font-weight:600;text-decoration:none;padding:1px 5px;white-space:nowrap;box-shadow:0 0 0 1.5px #12161e}
.txt .ml-w p{margin-top:7px;font-size:15px;line-height:1.45;color:#b7bfca}.txt .ml-w .on p{color:#fff}
.ml figcaption{margin-top:16px}
@media(min-width:1360px){.txt .ml{margin-right:-140px}}
@media(max-width:760px){.ml{padding:24px 18px 22px}.ml-q{margin:16px 0 8px;font-size:16px}.ml-q b{font-size:17px}.ml-r{gap:5px;grid-template-columns:repeat(9,minmax(0,1fr))}.txt .ml .ml-p{font-size:15px}
.txt .ml-w{margin:0 -11px;padding:9px 8px 9px;gap:10px 7px}.ml-b{padding:7px 6px 0;min-height:88px}.ml-b b{margin-bottom:9px}.ml.e .ml-b b{font-size:13px;padding:3px 5px}.ml-b b{font-size:14px;line-height:1.35;padding:2px 6px}.ml-b:after{right:7px;bottom:7px;transform:scale(.8)}
.ml-s{margin-bottom:42px;height:8px}.ml-s i{width:29px;height:32px;background-size:14px 1.5px,9px 1.5px,auto;background-position:5px 17px,5px 22px,0 0}.ml-s i:nth-child(even){height:37px}.ml-s i:nth-child(3){height:29px}.full .ml-s:before{height:6px}.ml-s u{font-size:13px;padding:0 3px;top:11px}
.txt .ml-w p{margin-top:4px;font-size:13px;line-height:1.4}.txt .ml:not(.e) .ml-w p{margin-right:-7px}}
@media(max-width:360px){.ml-s i{width:24px}.ml-b .s{white-space:normal}}`;
