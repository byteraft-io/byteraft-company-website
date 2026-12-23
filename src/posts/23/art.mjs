// A visitors' book at the front desk: everyone who signs can read everybody else. That is a table without row level security.
import { D, pen, thin, thick, ring, sheet, END } from '../../art/kit.mjs';
import { br } from '../../lib/html.mjs';
const C = {
  'zh-Hant': { title: '訪客登記冊', sample: '樣本', cols: ['日期', '姓名', '電話'], who: ['陳先生', '李小姐', '黃太'], red: '人人看到', says: '訪客登記冊樣本：每個登記的人都看到其他訪客的姓名和電話' },
  en: { title: 'Visitors’ book', sample: 'Sample', cols: ['Date', 'Name', 'Phone'], who: ['Mr Chan', 'Miss Lee', 'Mrs Wong'], red: 'all can read it', says: 'A sample visitors’ book: everyone who signs can read the names and phone numbers of all the others' },
};
export const cover = (t, k) => { const rows = [['21/12', '0000 1111'], ['21/12', '0000 2222'], ['22/12', '0000 3333']];
  return sheet('pink', D(56, 100, 72, t.title, { 'letter-spacing': k === 'en' ? 0 : 10 }) + D(1148, 98, 44, t.sample, END) + thick('M0 136H1200') + thin('M0 220H1200M0 345H1200M0 470H1200M0 595H1200M286 136V630M640 136V630')
    + D(56, 196, 48, t.cols[0]) + D(318, 196, 48, t.cols[1]) + D(672, 196, 48, t.cols[2])
    + rows.map(([d, n], i) => pen(40, 318 + i * 125, 92, d) + pen(312, 318 + i * 125, k === 'en' ? 84 : 98, t.who[i]) + pen(688, 316 + i * 125, 90, n)).join('')
    + ring(644, 224, 470, 392, 10) + pen(k === 'en' ? 610 : 760, 102, k === 'en' ? 62 : 74, t.red, { cls: 'r' }), t.says); };

const F = {
  'zh-Hant': {
    title: '同一個 bookings table，|三種請求各讀到哪幾列',
    a: '修正前：RLS 未啟用', b: '修正後：revoke、四條 policy、|比對 auth.uid()', who: [['未登入', '公開的 key', 'anon'], ['病人 B 登入', '公開的 key 加 B 的 JWT', 'authenticated'], ['伺服器端', 'service_role key', 'service_role']],
    rows: [['1', '陳大文', '膝部覆診', 'A'], ['2', '陳大文', '運動創傷', 'A'], ['3', '李美玲', '產後復康', 'B'], ['4', '李美玲', '肩頸痛症', 'B']], of: (x) => `${x} 的預約`, id: 'id', yes: '讀到', no: '讀不到', bad: '不應讀到',
    before: [['HTTP 200', '4 列'], ['HTTP 200', '4 列'], ['HTTP 200', '4 列']], after: [['HTTP 401', '42501'], ['HTTP 200', '2 列'], ['HTTP 200', '4 列']], got: '回應',
    cap: '粉紅色是不應該讀到的列。本機測試結果：supabase/postgres 17.6.1.136、PostgREST 14.18，測試用的是舊式 anon 和 service_role key。姓名和預約均為虛構。',
  },
  en: {
    title: 'One bookings table:|which rows each request can read',
    a: 'Before: RLS off', b: 'After: revoke, four policies,|auth.uid() compared', who: [['No login', 'public key only', 'anon'], ['Patient B', 'public key + B’s JWT', 'authenticated'], ['Server side', 'service_role key', 'service_role']],
    rows: [['1', '陳大文', 'A’s booking', 'A'], ['2', '陳大文', 'A’s booking', 'A'], ['3', '李美玲', 'B’s booking', 'B'], ['4', '李美玲', 'B’s booking', 'B']], of: (x) => `${x}’s booking`, id: 'id', yes: 'read', no: 'not readable', bad: 'should not be readable',
    before: [['HTTP 200', '4 rows'], ['HTTP 200', '4 rows'], ['HTTP 200', '4 rows']], after: [['HTTP 401', '42501'], ['HTTP 200', '2 rows'], ['HTTP 200', '4 rows']], got: 'Answer',
    cap: 'Pink marks rows that should not be readable. Local test: supabase/postgres 17.6.1.136 and PostgREST 14.18, with old-style anon and service_role keys. Names and bookings are invented.',
  },
};
const panel = (t, h, sees, ans) => `<table><caption>${br(h)}</caption><thead><tr><td></td>${t.who.map(([a, b, c]) => `<th scope="col">${a}<small>${b}<br>${c}</small></th>`).join('')}</tr></thead><tbody>${t.rows.map((r, i) => `<tr><th scope="row"><span>${t.id} ${r[0]}</span> ${r[1]}<small>${r[2]}</small></th>${sees.map((s) => (s[i] === 2 ? `<td class="bad">${t.yes}<span class="sr"> (${t.bad})</span></td>` : s[i] ? `<td>${t.yes}</td>` : `<td class="none"><span class="sr">${t.no}</span></td>`)).join('')}</tr>`).join('')}</tbody><tfoot><tr><th scope="row">${t.got}</th>${ans.map((a) => `<td>${a.join('<br>')}</td>`).join('')}</tr></tfoot></table>`;
export const figs = {
  'who-reads-what': (t) => `<figure class="reads"><h3>${br(t.title)}</h3><div>${panel(t, t.a, [[2, 2, 2, 2], [2, 2, 1, 1], [1, 1, 1, 1]], t.before)}${panel(t, t.b, [[0, 0, 0, 0], [0, 0, 1, 1], [1, 1, 1, 1]], t.after)}</div><figcaption>${t.cap}</figcaption></figure>`,
};
export const words = Object.fromEntries(['zh-Hant', 'en'].filter((k) => F[k]).map((k) => [k, { cover: C[k], figs: { 'who-reads-what': F[k] } }]));
words['zh-Hans'] = { cover: { who: ['王先生', '李小姐', '白太太'] } }; // the handwriting font has no 陈 or 黄
export const css = `.reads h3{margin:0;padding:.7em 0;border-bottom:var(--hair) solid}.reads>div{display:grid;grid-template-columns:1fr 1fr}.reads table{border-collapse:collapse;width:100%;table-layout:fixed;font-size:.82em;line-height:1.4}.reads table+table{border-left:var(--rule) solid}.reads caption{word-break:keep-all;text-align:left;font-weight:700;padding:.7em .8em;font-size:1.12em}.reads table:first-child caption{padding-left:0}.reads th,.reads td{border-top:var(--hair) solid;border-left:var(--hair) solid;padding:.55em .5em;text-align:center;font-weight:700;vertical-align:middle}.reads tr>:first-child{border-left:0;text-align:left;width:27%}.reads thead th{vertical-align:top}.reads small{display:block;font-weight:400;font-size:max(12.2px,.86em);line-height:1.45;overflow-wrap:anywhere}.reads tbody tr>:first-child span{font-weight:400}.reads .bad{background:var(--pink)}.reads .none{background:linear-gradient(to top right,transparent calc(50% - 1px),var(--ghost) calc(50% - .5px),var(--ghost) calc(50% + .5px),transparent calc(50% + 1px))}.reads tfoot>tr>*{font-weight:400;border-top-width:3px;font-size:.94em}
@media(max-width:860px){.reads h3{padding:.6em var(--m)}.reads>div{display:block}.reads table{font-size:14px}.reads table+table{border-left:0;border-top:var(--rule) solid}.reads caption,.reads table:first-child caption{padding:.7em var(--m)}.reads tr>:first-child{padding-left:var(--m);width:29%}.reads th,.reads td{padding:.6em .15em;overflow-wrap:anywhere}}
@media(max-width:380px){.reads tr>:first-child{width:25.5%}.reads thead small{font-size:12px;letter-spacing:-.025em}.reads tbody th{letter-spacing:-.03em;white-space:nowrap}.reads th,.reads td{padding-left:1px;padding-right:1px}}`;
