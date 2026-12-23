// Three tests of a demo system that anybody can do in a browser. Each one shows two screens with their address.
import { br, esc } from '../../lib/html.mjs';
const F = {
  'zh-Hant': {
    list: { foot: '畫面來自裝在我們電腦內的測試系統，店名、客人和電話全屬虛構。', title: '同一個網址，|在無痕視窗打開', tag: '無痕視窗，未登入', a: ['修正前', '不合格', '沒有登入，名單照樣顯示'], b: ['修正後', '合格', '網址自動變成登入頁'],
      altA: '未登入的無痕視窗，仍然顯示全部預約：陳先生、李小姐、黃太和張先生四人的姓名、電話和時段', altB: '同一個網址跳回店員登入頁，只有帳戶和密碼兩欄' },
    number: { title: '網址尾段由 5 改成 4，|看到另一位客人', a: ['自己的預約', '', ''], b: ['別人的預約', '不合格', ''],
      altA: '預約編號 5：何小姐，電話 0000 5555，12 月 31 日 17:00，剪指甲', altB: '預約編號 4：張先生，電話 0000 4444，12 月 30 日 15:30，剪指甲' },
    tags: { title: '姓名欄輸入角括號，|店員名單怎樣顯示', field: '姓名', a: ['修正前', '不合格', '括號消失，字變大'], b: ['修正後', '合格', '連括號原樣顯示'],
      altA: '店員名單的一格預約，「測試」兩個字變成特大標題，角括號不見了', altB: '店員名單的一格預約，整串 <h1>測試</h1> 原樣顯示' },
  },
  en: {
    list: { foot: 'Screens from a test system on our own computer. The shop, the customers and the phone numbers are invented.', title: 'The same address,|opened in a private window', tag: 'Private window, not logged in', a: ['Before', 'Fail', 'No login, and the list still shows'], b: ['After', 'Pass', 'The address changes to the login page'],
      altA: 'A private window with no login still shows every booking: names, phone numbers and times of four customers. The screens are in Chinese', altB: 'The same address now leads to the staff login page, with two boxes for account and password' },
    number: { title: 'Change the 5 to a 4|and see another customer', a: ['Your own booking', '', ''], b: ['Somebody else’s booking', 'Fail', ''],
      altA: 'Booking number 5: Miss Ho, phone 0000 5555, 31 December at 17:00, nail trim', altB: 'Booking number 4: Mr Cheung, phone 0000 4444, 30 December at 15:30, nail trim' },
    tags: { title: 'Angle brackets in the name box,|and what the staff list shows', field: 'Name', a: ['Before', 'Fail', 'The brackets vanish and the word grows'], b: ['After', 'Pass', 'Shown exactly as typed'],
      altA: 'One booking in the staff list: the word 測試 has become a very large heading and the brackets are gone', altB: 'One booking in the staff list: the whole string <h1>測試</h1> is shown as typed' },
  },
};

/** One screen: the address (the part that matters stands out), the picture, the verdict. */
const screen = ([when, verdict, note], addr, img, [w, h], alt, tag, bad) => `<div class="win"><p class="adr"><span>127.0.0.1:18210</span><b>${addr}</b></p><img src="/assets/blog/${img}.webp" width="${w}" height="${h}" alt="${esc(alt)}" loading="lazy"><div class="vd"><p><b>${when}</b>${verdict ? `<span class="bd ${bad ? 'no' : 'ok'} b">${verdict}</span>` : ''}</p>${tag || note ? `<p>${note || tag}</p>` : ''}</div></div>`;
export const figs = {
  'private-window': (t) => `<figure class="scs"><h3>${br(t.title)}</h3><p class="typed">${t.tag}</p><div>${screen(t.a, '/admin', '21-list-open', [780, 1262], t.altA, '', true)}${screen(t.b, '/login', '21-list-login', [780, 1262], t.altB)}</div><figcaption>${t.foot}</figcaption></figure>`,
  'changed-number': (t) => `<figure class="scs"><h3>${br(t.title)}</h3><div>${screen(t.a, '/booking/<mark>5</mark>', '21-booking-5', [780, 944], t.altA)}${screen(t.b, '/booking/<mark>4</mark>', '21-booking-4', [780, 944], t.altB, '', true)}</div></figure>`,
  'angle-brackets': (t) => `<figure class="scs"><h3>${br(t.title)}</h3><p class="typed">${t.field}　<code>&lt;h1&gt;測試&lt;/h1&gt;</code></p><div>${screen(t.a, '/admin', '21-tag-large', [780, 364], t.altA, '', true)}${screen(t.b, '/admin', '21-tag-plain', [780, 364], t.altB)}</div></figure>`,
};
const pick = (f) => ({ 'private-window': f.list, 'changed-number': f.number, 'angle-brackets': f.tags });
export const words = { 'zh-Hant': { figs: pick(F['zh-Hant']) }, en: { figs: pick(F.en) } };
export const css = `.scs>div{display:grid;grid-template-columns:1fr 1fr;gap:16px;align-items:start}.txt .typed{margin:-8px 0 16px;color:var(--mu);font-size:16.5px}.win{border:1px solid #cfd4db;border-radius:14px;overflow:hidden}.txt .win p{margin:0}.win .adr{background:#12161e;color:#a3acba;padding:11px 16px;font-size:15px;line-height:1.6;white-space:nowrap;overflow:hidden}.win .adr b{color:#fff;font-size:17px}.win .adr mark{background:var(--o);color:#140703;border-radius:5px;padding:.1em .38em;margin-left:.12em}.win img{width:100%}.win .vd{border-top:1px solid #cfd4db;padding:12px 16px 14px;font-size:16px;line-height:1.6}.win .vd p:first-child{display:flex;justify-content:space-between;align-items:center;gap:12px;min-height:32px}.win .vd p+p{color:var(--mu)}
@media(max-width:700px){.scs>div{gap:10px}.win .adr{padding:9px 12px;font-size:0}.win .adr b{font-size:15px}.win .vd{padding:10px 12px;font-size:15px}.scs:has([src*=tag])>div{grid-template-columns:1fr}}
@media(max-width:360px){.scs>div{grid-template-columns:1fr}}`;
