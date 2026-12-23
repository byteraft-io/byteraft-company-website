// The same money, counted in people: how many can log in for three years for the price of one full Business Central licence. One orange person at the top, thirty at the bottom.
import { br, esc } from '../../lib/html.mjs';

const F = {
  'zh-Hant': { h: '約 HK$22,500，|夠多少人登入三年', unit: ' 位',
    rows: [['Business Central|Essentials', '設定要報價'], ['Odoo Custom 計劃', '另加設定約 HK$50,000，|接駁要報價'], ['Odoo 標準計劃', '另加設定約 HK$50,000'], ['Business Central|Team Members', '只看資料、批核|和開報價單'], ['有訂單功能|的會計軟件', '公司自己設定，|貨和發票要一同送到']],
    foot: '幾套系統可以做的事並不相同。訂造的訂單系統不按人數收費，整套 HK$68,000 起，接駁、寄存和每月保養要報價。',
    alt: '同樣約 HK$22,500，三年可以給多少人登入，用站立的人數表示。Business Central Essentials 只有一位，用橙色；Odoo Custom 計劃兩位；Odoo 標準計劃五位；Business Central Team Members 十位，只可以看資料、批核和開報價單；有訂單功能的會計軟件三十位。設定費不包括在內。' },
  en: { h: 'About HK$22,500: |logins for three years', unit: '',
    rows: [['Business Central |Essentials', 'Set-up: to be quoted'], ['Odoo Custom', 'Plus set-up, about HK$50,000, |and a link to be quoted'], ['Odoo Standard', 'Plus set-up, about HK$50,000'], ['Business Central |Team Members', 'Only read, approve |and quote'], ['Accounting software |with orders', 'You set it up yourself; |goods and invoice go together']],
    foot: "These systems don't all do the same work. A custom order system isn't charged per person: from HK$68,000, with the link, hosting and monthly care to be quoted.",
    alt: 'How many people can log in for three years for the same amount, about HK$22,500, shown as rows of standing people. Business Central Essentials: one person, in orange. Odoo Custom: two. Odoo Standard: five. Business Central Team Members, who can only read, approve and write quotations: ten. Accounting software with orders: thirty. Set-up is not included.' },
};
// Three years, US dollars, prices of 23 December 2026: 80 x 36 = 2,880 for one; Odoo 12 x (25.50 + 2 x 32) and 12 x (13.50 + 2 x 16.90) each; 8 x 36 each; Zoho Books Premium 3 x (360 + 20 x 30) for thirty.
const LINES = [['c'], ['ab'], ['cabac'], ['bacabcacba'], ['acbacabcab', 'cabcbacbac', 'bcacabcbca']];
const HEAD = '<circle cx="15" cy="6.6" r="4.8"/>', TWO = 'M10 13H20Q25 13 25 18V29.6H21.9V19.4H20.6V46.6H15.9V31H14.1V46.6H9.4V19.4H8.1V29.6H5V18Q5 13 10 13Z', ONE = 'M10 13H20.6Q23 13 23.4 15.4L20.6 19.6V46.6H15.9V31H14.1V46.6H9.4V19.4H8.1V29.6H5V18Q5 13 10 13Z';
// A shape used again with <use> does not see rules that begin outside it, so the white things people hold carry their colours themselves.
const W = 'fill="#fff" stroke-width="1.5"', T = 'fill="none" stroke-width="1.5"';
const PEOPLE = `<defs><g id="ppl-a">${HEAD}<path d="${ONE}"/><path fill="none" stroke-width="3.4" d="M22 15.4l5 5-3.6-9.4"/><path ${W} d="m20.4 3.6 3.4-1 2.4 7.6-3.4 1z"/></g><g id="ppl-b">${HEAD}<path d="${TWO}"/><path ${W} d="M6.4 20.2h17.2v11.2H6.4z"/><path ${T} d="M15 20.2v4.6"/></g><g id="ppl-c">${HEAD}<path d="${TWO}"/><path ${W} d="M19.8 20.8h9v11.8h-9z"/><path ${T} d="M22.3 24.8h4M22.3 28h4"/></g></defs>`;
const line = (s, first) => `<svg viewBox="0 0 340 50" aria-hidden="true">${first ? PEOPLE : ''}<path class="f" d="M0 48.6h340"/>${[...s].map((c, i) => `<use href="#ppl-${c}" x="${i * 34 + 2}"/>`).join('')}</svg>`;
const users = (t) => `<figure class="ppl"><h3>${br(t.h)}</h3><div role="img" aria-label="${esc(t.alt)}">${t.rows.map(([name, small], i) => `<div class="ppl-r"><b class="ppl-n">${br(name)}</b><b class="ppl-c">${LINES[i].join('').length}${t.unit}</b><div class="ppl-p">${LINES[i].map((s) => line(s, !i)).join('')}</div><p>${br(small)}</p></div>`).join('')}</div><figcaption>${t.foot}</figcaption></figure>`;

export const figs = { users };
export const words = Object.fromEntries(['zh-Hant', 'en'].map((k) => [k, { figs: { users: F[k] } }]));
export const css = `.ppl{background:var(--sf);border-radius:18px;padding:30px 34px 28px}.ppl h3{margin:0 0 24px}.txt .ppl p{margin:0;max-width:none;font-size:15px;line-height:1.5;color:#4d5563}
.ppl-r{display:grid;grid-template:"n p c" 1fr "s p c" auto/250px 420px 1fr;column-gap:20px;color:#12161e}.ppl-r+.ppl-r{margin-top:26px}
.ppl-n{grid-area:n;align-self:end;font-size:18px;line-height:1.35}.ppl-c{grid-area:c;align-self:end;font-size:26px;line-height:1;white-space:nowrap}.ppl-p{grid-area:p;align-self:end;display:grid;gap:8px}.ppl-r p{grid-area:s}
.ppl svg{display:block;width:100%;height:auto;fill:#12161e;stroke:#12161e;stroke-width:1.2;stroke-linejoin:round;stroke-linecap:round;overflow:visible}.ppl .f{stroke-width:1.6}.ppl-r:first-child use{fill:var(--o)}
.ppl figcaption{margin-top:24px}
@media(min-width:1360px){.txt .ppl{margin-right:-140px}}
@media(min-width:761px) and (max-width:1359px){.ppl-r{grid-template-columns:216px minmax(0,1fr) 68px;column-gap:16px}}
@media(max-width:760px){.ppl{padding:24px 18px 22px}.ppl h3{margin-bottom:18px}.ppl-r{grid-template:"n c" auto "p p" auto "s s" auto/minmax(0,1fr) auto;gap:8px 12px}.ppl-r+.ppl-r{margin-top:22px}.ppl-n{font-size:16px}.ppl-c{font-size:20px}.txt .ppl p{font-size:14px}}`;
