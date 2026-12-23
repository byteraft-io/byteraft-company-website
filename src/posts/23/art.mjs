// One table, three kinds of request, before and after: which rows each of them can read.
import { br } from '../../lib/html.mjs';
const F = {
  'zh-Hant': {
    title: '同一個 bookings table，|三種請求各讀到哪幾列',
    a: '修正前：RLS 未啟用', b: '修正後：revoke、四條 policy、|比對 auth.uid()', who: [['未登入', '公開的 key', 'anon'], ['病人 B 登入', '公開的 key 加 B 的 JWT', 'authenticated'], ['伺服器端', 'service_role key', 'service_role']],
    rows: [['1', '陳大文', '膝部覆診', 'A'], ['2', '陳大文', '運動創傷', 'A'], ['3', '李美玲', '產後復康', 'B'], ['4', '李美玲', '肩頸痛症', 'B']], of: (x) => `${x} 的預約`, id: 'id', yes: '讀到', no: '讀不到', bad: '不應讀到',
    before: [['HTTP 200', '4 列'], ['HTTP 200', '4 列'], ['HTTP 200', '4 列']], after: [['HTTP 401', '42501'], ['HTTP 200', '2 列'], ['HTTP 200', '4 列']], got: '回應',
    cap: '紅色是不應該讀到的列。本機測試結果：supabase/postgres 17.6.1.136、PostgREST 14.18，測試用的是舊式 anon 和 service_role key。姓名和預約均為虛構。',
  },
  en: {
    title: 'One bookings table:|which rows each request can read',
    a: 'Before: RLS off', b: 'After: revoke, four policies,|auth.uid() compared', who: [['No login', 'public key only', 'anon'], ['Patient B', 'public key + B’s JWT', 'authenticated'], ['Server side', 'service_role key', 'service_role']],
    rows: [['1', '陳大文', 'A’s booking', 'A'], ['2', '陳大文', 'A’s booking', 'A'], ['3', '李美玲', 'B’s booking', 'B'], ['4', '李美玲', 'B’s booking', 'B']], of: (x) => `${x}’s booking`, id: 'id', yes: 'read', no: 'blocked', bad: 'should not be readable',
    before: [['HTTP 200', '4 rows'], ['HTTP 200', '4 rows'], ['HTTP 200', '4 rows']], after: [['HTTP 401', '42501'], ['HTTP 200', '2 rows'], ['HTTP 200', '4 rows']], got: 'Answer',
    cap: 'Red marks rows that should not be readable. Local test: supabase/postgres 17.6.1.136 and PostgREST 14.18, with old-style anon and service_role keys. Names and bookings are invented.',
  },
};

const cell = (t, s) => (s === 2 ? `<td class="bad b">${t.yes}<span class="sr"> (${t.bad})</span></td>` : s ? `<td class="yes b">${t.yes}</td>` : `<td class="none">${t.no}</td>`);
const panel = (t, h, sees, ans) => `<table><caption class="b">${br(h)}</caption><thead><tr><td></td>${t.who.map(([a, b, c]) => `<th scope="col">${a}<small class="r">${b}<br>${c}</small></th>`).join('')}</tr></thead><tbody>${t.rows.map((r, i) => `<tr><th scope="row">${r[1]}<small class="r">${t.id} ${r[0]}，<span class="s">${r[2]}</span></small></th>${sees.map((s) => cell(t, s[i])).join('')}</tr>`).join('')}</tbody><tfoot><tr><th scope="row">${t.got}</th>${ans.map((a) => `<td>${a.join('<br>')}</td>`).join('')}</tr></tfoot></table>`;
export const figs = {
  'who-reads-what': (t, k) => { const own = k === 'en' ? { ...t, rows: t.rows } : t; const html = panel(own, t.a, [[2, 2, 2, 2], [2, 2, 1, 1], [1, 1, 1, 1]], t.before) + panel(own, t.b, [[0, 0, 0, 0], [0, 0, 1, 1], [1, 1, 1, 1]], t.after); return `<figure class="reads"><h3>${br(t.title)}</h3>${k === 'en' ? html.replace(/，/g, ', ') : html}<figcaption>${t.cap}</figcaption></figure>`; },
};
export const words = Object.fromEntries(['zh-Hant', 'en'].map((k) => [k, { figs: { 'who-reads-what': F[k] } }]));
export const css = `.reads table{table-layout:fixed;font-size:16px;line-height:1.5;border-collapse:separate;border-spacing:4px;margin:0 -4px}.reads table+table{margin-top:34px}.reads caption{text-align:left;font-size:19px;padding:0 4px 8px}.reads :is(th,td){padding:10px 12px;vertical-align:middle;border-radius:8px}.reads tr>:first-child{padding-left:0;width:27%}.reads thead th{vertical-align:bottom}.reads small{font-size:14px!important;line-height:1.5!important;overflow-wrap:anywhere}.reads .bad{background:var(--nob);color:var(--no)}.reads .yes{background:var(--okb);color:var(--ok)}.reads .none{background:var(--sf);color:var(--mu)}.reads tfoot td{color:var(--mu);vertical-align:top}.reads tfoot th{vertical-align:top}
@media(max-width:700px){.reads table{font-size:14.5px;border-spacing:2px;margin:0 -2px}.reads :is(th,td){padding:9px 4px}.reads small{font-size:12.5px!important}.reads thead th{padding:9px 2px 9px 3px}.reads thead small{letter-spacing:-.05em}.reads tr>:first-child{width:20%}}`;
