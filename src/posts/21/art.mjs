// A marked exam paper: the system sat the test before it went live, and every answer is wrong.
import { D, pen, thin, thick, red, ring, sheet, END } from '../../art/kit.mjs';
import { br, esc } from '../../lib/html.mjs';
const C = {
  'zh-Hant': { title: '上線前測驗', sample: '示範系統', q: ['未登入，看到客人名單嗎？', '改一個號碼，看到別人嗎？', '過去的日期可以預約嗎？'], a: ['看到', '看到', '可以'], says: '一張批改過的測驗卷。三條問題：未登入看到客人名單嗎，改一個號碼看到別人嗎，過去的日期可以預約嗎。答案全部打了交叉，得分是六分之零' },
  en: { title: 'Pre-launch test', sample: 'Demo system', q: ['Customer list open to all?', 'Next customer’s details?', 'Can you book a past date?'], a: ['yes', 'yes', 'yes'], says: 'A marked exam paper. Three questions: is the customer list open to all, can you see the next customer’s details, can you book a past date. Every answer is crossed out and the mark is nought out of six' },
};
const cross = (x, y, s) => red(`M${x} ${y}C${x + s * .3} ${y + s * .34} ${x + s * .7} ${y + s * .7} ${x + s} ${y + s * 1.02}`, 10) + red(`M${x + s * 1.02} ${y - s * .04}C${x + s * .72} ${y + s * .3} ${x + s * .3} ${y + s * .74} ${x - s * .04} ${y + s * .98}`, 10);
export const cover = (t, k) => { const en = k === 'en';
  return sheet('white', D(56, 104, en ? 68 : 76, t.title, { 'letter-spacing': en ? 0 : 8 }) + D(56, 182, 42, t.sample) + pen(872, 158, 160, '0/6', { cls: 'r' }) + ring(836, 32, 326, 164, 11)
    + thick('M0 214H1200') + thin('M0 352H1200M0 490H1200M130 214V630M880 214V630')
    + t.q.map((q, i) => { const y = 214 + i * 138; return D(64, y + 94, 72, i + 1) + D(160, y + 88, en ? 50 : 54, q) + pen(en ? 920 : 912, y + 98, en ? 84 : 80, t.a[i]) + cross(1088, y + 36, 66); }).join(''), t.says); };

const F = {
  'zh-Hant': {
    list: { title: '同一個網址，|在無痕視窗打開', tag: '無痕視窗，未登入', a: ['修正前', '不合格', '沒有登入，名單照樣顯示'], b: ['修正後', '合格', '網址自動變成登入頁'],
      altA: '未登入的無痕視窗，仍然顯示全部預約：陳先生、李小姐、黃太和張先生四人的姓名、電話和時段', altB: '同一個網址跳回店員登入頁，只有帳戶和密碼兩欄' },
    number: { title: '網址尾段由 5 改成 4，|看到另一位客人', a: ['自己的預約', '', ''], b: ['別人的預約', '不合格', ''], step: '把 5 改成 4',
      altA: '預約編號 5：何小姐，電話 0000 5555，12 月 31 日 17:00，剪指甲', altB: '預約編號 4：張先生，電話 0000 4444，12 月 30 日 15:30，剪指甲' },
    tags: { title: '姓名欄輸入角括號，|店員名單怎樣顯示', field: '姓名', a: ['修正前', '不合格', '括號消失，字變大'], b: ['修正後', '合格', '連括號原樣顯示'],
      altA: '店員名單的一格預約，「測試」兩個字變成特大標題，角括號不見了', altB: '店員名單的一格預約，整串 <h1>測試</h1> 原樣顯示' },
  },
  en: {
    list: { title: 'The same address,|opened in a private window', tag: 'Private window, not logged in', a: ['Before', 'Fail', 'No login, and the list still shows'], b: ['After', 'Pass', 'The address changes to the login page'],
      altA: 'A private window with no login still shows every booking: names, phone numbers and times of four customers. The screens are in Chinese', altB: 'The same address now leads to the staff login page, with two boxes for account and password' },
    number: { title: 'Change the 5 to a 4|and see another customer', a: ['Your own booking', '', ''], b: ['Somebody else’s booking', 'Fail', ''], step: 'Change 5 to 4',
      altA: 'Booking number 5: Miss Ho, phone 0000 5555, 31 December at 17:00, nail trim', altB: 'Booking number 4: Mr Cheung, phone 0000 4444, 30 December at 15:30, nail trim' },
    tags: { title: 'Angle brackets in the name box,|and what the staff list shows', field: 'Name', a: ['Before', 'Fail', 'The brackets vanish and the word grows'], b: ['After', 'Pass', 'Shown exactly as typed'],
      altA: 'One booking in the staff list: the word 測試 has become a very large heading and the brackets are gone', altB: 'One booking in the staff list: the whole string <h1>測試</h1> is shown as typed' },
  },
};
const RING = '<svg viewBox="0 0 120 80" preserveAspectRatio="none" aria-hidden="true"><path class="rl" d="M88 8C60 -3 14 6 7 36C1 62 32 77 68 74C102 71 117 52 111 30C105 9 74 1 42 8"/></svg>';
/** One screen: the verdict, the address as text (the part that matters large), the picture. */
const screen = ([when, verdict, note], addr, img, [w, h], alt, tag, bad) => `<div class="sc${bad ? ' bad' : ''}"><p class="vd"><b>${when}</b>${verdict ? `<strong>${verdict}</strong>` : ''}</p><p class="adr"><span>127.0.0.1:18210</span><b>${addr}</b>${tag ? `<small>${tag}</small>` : ''}</p><img src="/assets/blog/${img}.webp" width="${w}" height="${h}" alt="${esc(alt)}" loading="lazy">${note ? `<p class="nt">${note}</p>` : ''}</div>`;
const ringed = (path, n) => `${path}<i>${n}${RING}</i>`;
export const figs = {
  'private-window': (t) => `<figure class="scs"><h3>${br(t.title)}</h3><div>${screen(t.a, '/admin', '21-list-open', [780, 1262], t.altA, t.tag, true)}${screen(t.b, '/login', '21-list-login', [780, 1262], t.altB, t.tag)}</div></figure>`,
  'changed-number': (t) => `<figure class="scs to"><h3>${br(t.title)}</h3><div>${screen(t.a, ringed('/booking/', 5), '21-booking-5', [780, 944], t.altA)}<p class="step"><b>${t.step}</b><svg viewBox="0 0 60 24" aria-hidden="true"><path class="L" d="M0 12H56M45 2L57 12L45 22"/></svg></p>${screen(t.b, ringed('/booking/', 4), '21-booking-4', [780, 944], t.altB, '', true)}</div></figure>`,
  'angle-brackets': (t) => `<figure class="scs"><h3>${br(t.title)}</h3><p class="typed"><b>${t.field}</b><span>&lt;h1&gt;測試&lt;/h1&gt;</span></p><div>${screen(t.a, '/admin', '21-tag-large', [780, 364], t.altA, '', true)}${screen(t.b, '/admin', '21-tag-plain', [780, 364], t.altB)}</div></figure>`,
};
const pick = (f) => ({ 'private-window': f.list, 'changed-number': f.number, 'angle-brackets': f.tags });
export const words = { 'zh-Hant': { cover: C['zh-Hant'], figs: pick(F['zh-Hant']) }, en: { cover: C.en, figs: pick(F.en) }, 'zh-Hans': { cover: { a: ['看到', '看到', '可以'] } } };
export const css = `.owner .txt code{white-space:nowrap}.scs h3+*{margin-top:0!important}.scs h3{margin:0!important;padding:.7em 0;border-bottom:var(--hair) solid}.scs>div{display:grid;grid-template-columns:1fr 1fr}.scs .sc{display:flex;flex-direction:column;min-width:0}.scs .sc+.sc,.scs .step+.sc{border-left:var(--rule) solid}
.scs .vd{display:flex;justify-content:space-between;align-items:baseline;padding:.45em 1em;font-size:.92em;line-height:1.5}.scs .sc:first-child .vd,.scs .sc:first-child .adr,.scs .sc:first-child .nt{padding-left:0}.scs .vd strong{font-weight:700}.scs .bad .vd strong{color:var(--red)}
.scs .adr{display:flex;flex-wrap:wrap;align-items:baseline;border-top:var(--hair) solid;border-bottom:var(--hair) solid;padding:.35em 1em;font-size:1em;line-height:1.5}.scs .adr span{color:var(--ghost);font-size:.82em}.scs .adr b{font-size:1.24em}.scs .adr small{margin-left:auto;font-size:max(13px,.76em)}.scs .adr i{position:relative;font-style:normal;padding:0 .12em}.scs .adr i svg{position:absolute;left:-.34em;top:-.06em;width:1.42em;height:1.56em}.scs .adr i path{stroke-width:7}
.scs img{width:100%;height:auto;display:block}.scs .nt{margin:auto 0 0;border-top:var(--hair) solid;padding:.5em 1em .6em;font-size:.9em;line-height:1.5}
.scs.to>div{grid-template-columns:1fr 6.6em 1fr}.scs .step{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:.5em;border-left:var(--rule) solid;font-size:.92em;text-align:center}.scs .step svg{width:3.4em!important}.scs .step path{fill:none;stroke-width:5}
.scs .typed{display:grid;grid-template-columns:7em 1fr;max-width:none;border-bottom:var(--rule) solid;line-height:1.5}.scs .typed b{padding:.6em 0}.scs .typed span{border-left:var(--hair) solid;padding:.6em 1em}
@media(max-width:860px){.scs h3{padding:.6em var(--m)}.scs>div,.scs.to>div{display:block}.scs .sc+.sc,.scs .step+.sc{border-left:0;border-top:var(--rule) solid}.scs.to .step+.sc{border-top:var(--hair) solid}.scs .vd,.scs .adr,.scs .nt,.scs .sc:first-child .vd,.scs .sc:first-child .adr,.scs .sc:first-child .nt{padding-left:var(--m);padding-right:var(--m)}.scs .step{flex-direction:row;border-left:0;border-top:var(--hair) solid;padding:.7em 0;gap:.9em}.scs .step svg{transform:rotate(90deg);width:2.6em!important}.scs .typed{grid-template-columns:5em 1fr}.scs .typed b{padding-left:var(--m)}.scs img[src*=login]{aspect-ratio:780/890;object-fit:cover;object-position:0 0}}`;
