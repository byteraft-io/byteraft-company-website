// Three service counters in one row each: what you bring lies left of the counter's edge, what you get right of it. The orange ticket is collected at the first and handed in at the other two.
import { br, esc } from '../../lib/html.mjs';

const F = {
  'zh-Hant': { h: '一號櫃位取的編碼，|二號、三號都要交', bring: '帶去', get: '取回', tk: '鄧白氏編碼',
    c: [['鄧白氏', ['公司註冊|名稱', '公司地址', '公司註冊|文件'], '鄧白氏香港：|30 個工作日'], ['Apple', ['有權簽約的|負責人', '公司網站|和電郵', '每年|US$99'], 'App 管理|權限'], ['Google', ['註冊文件和|身份證明', '公開的|電話和電郵', '一次過|US$25'], '發佈版本|權限']],
    acc: '公司的|帳戶', keep: '公司保留', dev: '給開發公司', last: '最後，|兩邊都交', lp: ['App', '截圖', '私隱|政策', '測試|帳戶'], live: '審核後上架',
    alt: '三個服務櫃位。在一號櫃位鄧白氏，交公司註冊名稱、公司地址和註冊文件，取回鄧白氏編碼，鄧白氏香港寫明需時 30 個工作日。在二號櫃位 Apple，交出這個編碼，由有權簽約的負責人登記，備有公司網站和電郵，每年付 US$99；取回由公司保留的帳戶，以及給開發公司的「App 管理」權限。在三號櫃位 Google，交出同一個編碼、註冊文件和身份證明、公開的電話和電郵，一次過付 US$25；取回由公司保留的帳戶，以及給開發公司的發佈版本權限。最後向兩間商店提交 App、截圖、私隱政策和測試帳戶，審核後上架。' },
  en: { h: 'You collect the number at 1 |and hand it in at 2 and 3', bring: 'Bring', get: 'Get', tk: 'D-U-N-S |number',
    c: [['D&B', ['Registered name', 'Company address', 'Registration papers'], 'D&B Hong Kong: |30 working days'], ['Apple', ['Somebody who |can sign', 'Website and |company email', 'US$99 a year'], 'App Manager |role'], ['Google', ['Registration |papers and ID', 'Public phone |and email', 'US$25 once'], 'Release |permission']],
    acc: 'Company |account', keep: 'you keep it', dev: 'for the developer', last: 'Then, to |both stores', lp: ['App', 'Screenshots', 'Privacy |policy', 'Test |account'], live: 'Reviewed, then live',
    alt: 'Three service counters. At counter 1, Dun & Bradstreet, you hand in the registered name, the company address and registration papers, and get the D-U-N-S number; D&B Hong Kong says this takes 30 working days. At counter 2, Apple, you hand in that number, bring somebody who can sign, have a website and company email, and pay US$99 a year. You get a company account, which you keep, and the App Manager role for the developer. At counter 3, Google, you hand in the same number, registration papers and ID, a public phone number and email, and pay US$25 once. You get a company account, which you keep, and the release permission for the developer. Last, both stores receive the app, screenshots, privacy policy and test account, and after review the app goes live.' },
};
const ticket = (t) => `<div class="kt-t"><b>${br(t.tk)}</b><span>00 000 0000</span></div>`;
const row = (sign, bring, get, t, c = '') => `<div class="kt-c${c}"><div class="kt-s">${sign}</div><div class="kt-in"><i>${t.bring}</i><div class="kt-p">${bring}</div></div><div class="kt-out"><i>${t.get}</i><div class="kt-g">${get}</div></div></div>`;
const slips = (l) => l.map((x) => `<div class="kt-l"><div>${br(x)}</div></div>`).join('');
const counters = (t, k) => `<figure class="kt${k === 'en' ? ' e' : ''}"><h3>${br(t.h)}</h3><div role="img" aria-label="${esc(t.alt)}">${
  t.c.map(([s, p, r], i) => row(`<b>${i + 1}</b><span>${s.replace('&', '&amp;')}</span>`, (i ? ticket(t) : '') + slips(p), i ? `<div class="kt-a"><b>${br(t.acc)}</b><span>${br(t.keep)}</span></div><div class="kt-r"><b>${br(r)}</b><span>${br(t.dev)}</span></div>` : `${ticket(t)}<p>${br(r).replace('D&B', 'D&amp;B')}</p>`, t, i ? '' : ' a')).join('')
}${row(`<span>${br(t.last)}</span>`, slips(t.lp), `<b class="kt-z">${br(t.live)}</b>`, t, ' z')}</div></figure>`;

export const figs = { counters };
export const words = Object.fromEntries(['zh-Hant', 'en'].map((k) => [k, { figs: { counters: F[k] } }]));
export const css = `.kt{background:var(--sf);border-radius:18px;padding:30px 34px 32px}.kt h3{margin:0 0 20px}
.kt-c{display:grid;grid-template-columns:104px minmax(0,1fr) 252px}.kt-c+.kt-c{margin-top:-1px}.kt-c+.kt-c .kt-s{margin-top:13px}
.kt i{display:block;font-style:normal;font-size:15px;line-height:1.5;color:#4d5563;margin-bottom:6px}.kt-c+.kt-c i{display:none}
.kt-s{background:#12161e;color:#fff;border-radius:8px;display:flex;flex-direction:column;justify-content:center;padding:10px 14px;line-height:1.35;font-size:16px}.kt-s b{font-size:30px;line-height:1.15}.kt .a .kt-s{margin-top:28px}
.kt-in{padding:0 18px}.kt-out{border-left:5px solid #12161e;padding-left:18px;display:flex;flex-direction:column}.kt-g{flex:1}.kt-c+.kt-c .kt-in,.kt-c+.kt-c .kt-out{padding-top:13px}
.kt-p{display:grid;grid-template-columns:1.32fr 1fr 1fr 1fr;gap:8px}.kt .a .kt-p,.kt .z .kt-p{grid-template-columns:none;grid-auto-flow:column;grid-auto-columns:minmax(0,1fr)}.kt-g{display:grid;grid-template-columns:1fr 1fr;gap:8px}
.kt-l,.kt-t,.kt-a,.kt-r{min-height:88px;display:flex;padding:8px 9px;font-size:14.5px;line-height:1.4;border-radius:3px;box-sizing:border-box}.kt-t,.kt-a,.kt-r{flex-direction:column;justify-content:center}.kt-l{align-items:center;padding:8px 7px 8px 9px;background:#fff;box-shadow:0 1px 3px rgba(18,22,30,.2)}
.kt-t{background:radial-gradient(circle at 100% 50%,var(--sf) 4px,transparent 4.6px) right/8px 13px repeat-y,var(--o);color:#12161e;padding-right:14px}.kt-t span{font-variant-numeric:tabular-nums;white-space:nowrap}
.kt-a{background:#12161e;color:#fff;border-radius:10px;padding:8px 12px}.kt-r{position:relative;background:#fff;border:1.5px solid #12161e;border-radius:10px;padding:20px 8px 8px 9px}.kt-r:before{content:"";position:absolute;top:8px;left:50%;width:26px;height:6px;margin-left:-13px;border-radius:3px;background:var(--sf);border:1.5px solid #12161e;box-sizing:border-box}
.txt .kt-g p{margin:0;max-width:none;font-size:15px;line-height:1.45;align-self:center;color:#12161e}.kt-z{grid-column:1/3;align-self:center;font-size:18px}.kt .z .kt-l{min-height:58px}.kt .z .kt-g{min-height:58px}
.kt.e .kt-p{grid-template-columns:1fr 1fr}.kt.e .kt-l,.kt.e .kt-t{min-height:62px}.kt.e .a .kt-l{min-height:88px}.kt.e .z .kt-p{grid-auto-columns:auto}
@media(min-width:1360px){.txt .kt{margin-right:-140px}}
@media(max-width:1359px){.kt-c{grid-template-columns:92px minmax(0,1fr) 258px}.kt-s{padding:10px 12px}.kt.e .kt-c{grid-template-columns:92px minmax(0,1fr) 244px}.kt.e .a .kt-l{padding:8px 5px 8px 7px}.kt.e .z .kt-p{grid-auto-flow:row;grid-template-columns:1fr 1fr}.kt.e .z .kt-l{min-height:48px}.kt-p{grid-template-columns:1fr 1fr}.kt-l,.kt-t{min-height:58px}.kt .a .kt-l,.kt .a .kt-t{min-height:76px}}
@media(max-width:760px){.kt{padding:24px 18px 24px}.kt-c{display:block}.kt .kt-c+.kt-c{margin-top:22px}.kt .kt-c .kt-s{margin:0;flex-direction:row;justify-content:flex-start;align-items:baseline;gap:10px;padding:6px 14px;font-size:17px}.kt-s b{font-size:22px}.kt .kt-c .kt-in{padding:10px 0 12px}.kt .kt-c .kt-out{border-left:0;border-top:5px solid #12161e;padding:12px 0 0}.kt .z .kt-p{grid-auto-flow:row;grid-template-columns:1fr 1fr}
.kt .kt-l,.kt.e .kt-l{min-height:44px;padding:6px 9px}.kt .a .kt-l{min-height:58px;padding:6px 7px}.kt .kt-t,.kt .a .kt-t,.kt.e .kt-t{min-height:56px}.kt-a,.kt-r{min-height:78px}.kt .z .kt-g{min-height:0}}
@media(max-width:360px){.kt .a .kt-p{grid-auto-flow:row;grid-template-columns:1fr 1fr}}`;
