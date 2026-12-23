// The seven service forms, small. Each is drawn twice: `wide` for the desktop wall and `phone`, drawn again with fewer
// and larger marks. Every one shows the problem its service solves. Words come in per language (see `words`).
import { penSvg as p } from '../lib/pen.mjs';

export const words = {
  'zh-Hant': {
    web: { title: '預約簿', note: '26/12 星期六', rows: [['10:00', '陳太 剪髮'], ['10:30', '黃生', '改2點'], ['11:00', '李小姐', '張生']], q: '?' },
    systems: { title: '存貨卡', note: '淡奶（罐）', cols: ['日期', '入', '出', '結存'], short: '少15' },
    apps: { title: '印花卡', note: '集齊 10 個送一杯', mark: '印', add: '補', memo: '上次沒帶卡', memo2: '補兩個' },
    ai: { title: '電話留言', note: '今日問過', rows: [['幾點開門', '正正正'], ['有冇車位', '正正下'], ['幾多錢', '正正正一']] },
    training: { title: '工作紙', note: '請 AI 寫通告', bad: '寫停課通告', why: '太短', good: ['給家長，20/1', '一百字之內'] },
    support: { title: '保養紀錄', cols: ['日期', '備份', '簽名'], rows: ['2/12', '9/12', '16/12'] },
    aicode: { title: '程式碼', note: 'main.js 第 1 頁', a: '不可寫在這裏', b: '誰都看得到？' },
  },
  // English: a count is a number and is drawn as tally gates of five; `bal` is the short column label on the phone
  en: {
    web: { title: 'Bookings', note: 'Sat 26/12', rows: [['10:00', 'Chan, cut'], ['10:30', 'Wong', 'now 2pm'], ['11:00', 'Ms Lee', '+ Yip']], q: '?' },
    systems: { title: 'Stock card', note: 'Evap. milk', cols: ['Date', 'In', 'Out', 'Balance'], bal: 'Bal', short: 'short 15' },
    apps: { title: 'Stamps', note: '10 for a free drink', mark: 'TEA', add: '+1', memo: 'forgot card', memo2: '+2' },
    ai: { title: 'Messages', note: 'asked today', rows: [['open when?', 15], ['parking?', 13], ['how much?', 16]] },
    training: { title: 'Worksheet', note: 'notice by AI', bad: 'write notice', why: 'short', good: ['to parents, 20/1', 'in 100 words'] },
    support: { title: 'Upkeep log', cols: ['Date', 'Backup', 'Signed'], rows: ['2/12', '9/12', '16/12'] },
    aicode: { title: 'Code', note: 'main.js page 1', a: 'not in the code', b: 'open to all?' },
  },
  // Simplified is written by hand here, in words the handwriting font can write (it has no 陈 发 张 补 带 开 门 车 钱 课 给 长 这 谁)
  'zh-Hans': {
    web: { title: '预约簿', note: '26/12 星期六', rows: [['10:00', '王太 洗剪'], ['10:30', '黄生', '改2点'], ['11:00', '李小姐', '何生']], q: '?' },
    systems: { title: '存货卡', note: '淡奶（罐）', cols: ['日期', '入', '出', '结存'], short: '少15' },
    apps: { title: '印花卡', note: '集齐 10 个送一杯', mark: '印', add: '加', memo: '上次忘了卡', memo2: '加二个' },
    ai: { title: '电话留言', note: '今日问过', rows: [['几点有人', '正正正'], ['有地方停', '正正下'], ['收多少', '正正正一']] },
    training: { title: '工作纸', note: '请 AI 写通告', bad: '写学校通告', why: '太短', good: ['告知父母，20/1', '一百字之内'] },
    support: { title: '保养记录', cols: ['日期', '备份', '签名'], rows: ['2/12', '9/12', '16/12'] },
    aicode: { title: '代码', note: 'main.js 第 1 页', a: '不可写在此', b: '人人看得到？' },
  },
};
// A count in tally gates: four strokes and a fifth across them
const tally = (x, y, n, h) => { const w = h * .17; let s = `<g style="stroke-width:${(h * .085).toFixed(1)}">`; for (let i = 0; i < n; i++) { const gx = x + Math.floor(i / 5) * w * 5.7; const j = i % 5; s += j < 4 ? `<path class="bl" d="M${gx + j * w + (j % 2)} ${y}L${gx + j * w - 1} ${y + h}"/>` : `<path class="bl" d="M${gx - w * .7} ${y + h * .82}L${gx + w * 3.7} ${y + h * .2}"/>`; } return s + '</g>'; };
const D = (x, y, size, s, extra = '') => `<text class="d" x="${x}" y="${y}" font-size="${size}"${extra}>${s}</text>`;
const T = (x, y, size, s, extra = '') => `<text x="${x}" y="${y}" font-size="${size}"${extra}>${s}</text>`;
const END = ' text-anchor="end"'; const MID = ' text-anchor="middle"';
const svg = (cls, w, h, body) => `<svg class="${cls}" viewBox="0 0 ${w} ${h}" preserveAspectRatio="xMidYMin slice" aria-hidden="true">${body}</svg>`;
const wide = (w, body) => svg('wide', w, 312, body); const phone = (body, w = 195) => svg('phone', w, 150, body);
const sign = (x, y, k = 1) => `<path class="bl" style="stroke-width:${3 / k}" transform="translate(${x} ${y})scale(${k})" d="M0 26C12 -10 20 -4 16 16C14 30 28 6 34 8C40 10 30 28 42 22C52 16 56 10 72 14"/>`;
const tk = (x, y, k = 1, c = 'bl', w = 4) => `<path class="${c}" style="stroke-width:${w / k}" transform="translate(${x} ${y})scale(${k})" d="M0 24L14 40L42 0"/>`;

export const wall = {
  web(t) {
    const [a, b, c] = t.rows;
    return wide(372, D(18, 37, 24, t.title, ' letter-spacing="5"') + D(354, 36, 20, t.note, END)
      + '<path class="L" d="M0 54H372"/><path class="l" d="M0 139H372M0 224H372M0 310H372M108 54V312M113 54V312"/>'
      + D(16, 108, 32, a[0]) + D(16, 193, 32, b[0]) + D(16, 278, 32, c[0])
      + p(127, 120, 64, a[1]) + p(127, 205, 64, b[1]) + '<path class="bl" d="M121 184C160 176 200 190 246 178"/>' + p(252, 203, 43, b[2])
      + p(124, 285, 52, c[1]) + p(252, 284, 46, c[2]) + '<path class="rl" d="M126 298C200 291 260 302 334 294"/>' + p(338, 288, 54, t.q, { cls: 'r' }))
      + phone(D(18, 24, 17, t.title, ' letter-spacing="3"') + D(372, 24, 15, t.note, END)
        + '<path class="L" d="M0 36H390"/><path class="l" d="M0 93H390M0 150H390M96 36V150M100 36V150"/>' + D(18, 74, 27, b[0]) + D(18, 131, 27, c[0])
        + p(112, 81, 48, b[1]) + '<path class="bl" d="M108 66C140 60 168 71 200 62"/>' + p(214, 81, 44, b[2]) + p(112, 138, 46, c[1]) + p(236, 138, 44, c[2]) + '<path class="rl" style="stroke-width:3.2" d="M114 144C180 139 240 147 318 141"/>' + p(338, 138, 46, t.q, { cls: 'r' }), 390);
  },
  systems(t) {
    return wide(354, D(18, 37, 24, t.title, ' letter-spacing="5"') + D(338, 36, 20, t.note, END)
      + '<path class="L" d="M0 54H354"/><path class="l" d="M0 92H354M0 166H354M0 240H354M108 54V312M176 54V312M244 54V312"/>'
      + `<g text-anchor="middle">${D(54, 81, 21, t.cols[0])}${D(142, 81, 21, t.cols[1])}${D(210, 81, 21, t.cols[2])}${D(299, 81, 21, t.cols[3])}</g>`
      + p(14, 150, 56, '3/12') + p(114, 150, 56, '48') + p(268, 150, 56, '60') + p(14, 224, 56, '5/12') + p(196, 224, 56, '6') + p(268, 224, 56, '54') + p(14, 298, 56, '9/12') + p(182, 298, 56, '12') + p(256, 298, 56, '27')
      + '<path class="rl" d="M314 262C288 246 246 252 244 280C242 306 314 312 322 284C326 262 298 250 272 254"/>' + p(327, 298, 54, '?', { cls: 'r' }))
      + phone(D(14, 24, 17, t.title, ' letter-spacing="3"') + '<path class="L" d="M0 36H195"/><path class="l" d="M0 93H195M98 36V150"/>' + D(14, 72, t.bal ? 13 : 20, t.cols[2]) + p(50, 80, 46, '6') + D(108, 72, t.bal ? 13 : 20, t.bal || t.cols[3].slice(-1)) + p(136, 80, 46, '54')
        + D(14, 129, t.bal ? 13 : 20, t.cols[2]) + p(46, 137, 46, '12') + D(t.bal ? 100 : 103, 129, t.bal ? 13 : 20, t.bal || t.cols[3].slice(-1)) + p(130, 137, 43, '27') + '<path class="rl" style="stroke-width:3.2" d="M171 108C156 97 126 101 125 121C124 142 171 147 176 125C178 108 162 100 144 103"/>' + p(178, 138, 42, '?', { cls: 'r' }));
  },
  apps(t) {
    const stamp = (x, y, r) => `<circle class="l" cx="${x}" cy="${y}" r="${r}"/><circle cx="${x + 2}" cy="${y - 2}" r="${r * .88}" fill="#cf0a1e"/><text class="d inv" x="${x + 2}" y="${y - 2 + r * (t.mark.length > 1 ? .2 : .4)}" font-size="${r * (t.mark.length > 1 ? .56 : 1.12)}"${MID}>${t.mark}</text>`;
    const empty = (x, y, r) => `<circle class="l" cx="${x}" cy="${y}" r="${r}"/>`;
    return wide(308, D(18, 37, 24, t.title, ' letter-spacing="5"') + D(292, 35, 17, t.note, END) + '<path class="L" d="M0 54H308"/>'
      + stamp(58, 106, 42) + stamp(154, 106, 42) + stamp(250, 106, 42) + empty(58, 202, 42) + empty(154, 202, 42) + empty(250, 202, 42) + p(30, 224, 60, t.add) + p(126, 224, 60, t.add)
      + p(18, 296, 45, t.memo) + p(262, 298, 58, '?', { cls: 'r' }) + '<path class="rl" d="M20 304C80 299 150 307 212 301"/>')
      + phone(D(14, 24, 17, t.title, ' letter-spacing="3"') + '<path class="L" d="M0 36H195"/>' + stamp(38, 70, 26) + empty(97, 70, 26) + empty(156, 70, 26) + p(80, 84, 37, t.add) + p(139, 84, 37, t.add) + p(12, 136, 33, t.memo) + p(160, 138, 42, '?', { cls: 'r' }));
  },
  ai(t) {
    const r = t.rows; const p0 = p;
    const c = (x, y, size, v) => (typeof v === 'number' ? tally(x + size * .16, y - size * .82, v, size * .85) : p0(x, y, size, v));
    return wide(320, D(20, 37, 24, t.title, ' letter-spacing="5"') + D(304, 36, 20, t.note, END) + '<path class="L" d="M0 54H320"/><path class="l" d="M0 139H320M0 224H320M0 310H320M178 54V312"/>'
      + p(14, 113, 43, r[0][0]) + p(14, 198, 43, r[1][0]) + p(14, 283, 43, r[2][0]) + c(188, 114, 44, r[0][1]) + c(188, 199, 44, r[1][1]) + c(188, 284, 40, r[2][1]))
      + phone(D(14, 24, 17, t.title, ' letter-spacing="3"') + '<path class="L" d="M0 36H195"/><path class="l" d="M0 93H195M108 36V150"/>' + p(9, 75, 27, r[0][0]) + p(9, 132, 27, r[1][0]) + c(114, 77, 29, r[0][1]) + c(114, 134, 29, r[1][1]));
  },
  training(t) {
    return wide(316, D(18, 37, 24, t.title, ' letter-spacing="5"') + D(300, 36, 20, t.note, END) + '<path class="L" d="M0 54H316"/><path class="l" d="M0 139H316M0 224H316M0 310H316"/>'
      + p(16, 115, 45, t.bad) + '<path class="rl" d="M16 127C78 121 148 133 204 125"/>' + p(226, 111, 40, t.why, { cls: 'r' }) + p(18, 203, 50, t.good[0]) + p(18, 288, 50, t.good[1]) + tk(236, 236, 1.5, 'rl', 7))
      + phone(D(14, 24, 17, t.title, ' letter-spacing="3"') + '<path class="L" d="M0 36H195"/><path class="l" d="M0 93H195"/>' + p(9, 75, 27, t.bad) + '<path class="rl" style="stroke-width:3" d="M9 84C44 80 90 87 118 82"/>' + p(136, 73, 27, t.why, { cls: 'r' }) + p(10, 134, 34, t.good[1]) + tk(152, 102, .86, 'rl', 5));
  },
  support(t) {
    return wide(260, D(18, 37, 24, t.title, ' letter-spacing="5"') + '<path class="L" d="M0 54H260"/><path class="l" d="M0 92H260M0 166H260M0 240H260M102 54V312M180 54V312"/>'
      + `<g text-anchor="middle">${D(51, 81, 21, t.cols[0])}${D(141, 81, 21, t.cols[1])}${D(220, 81, 21, t.cols[2])}</g>`
      + p(14, 148, 52, t.rows[0]) + p(14, 222, 52, t.rows[1]) + p(10, 296, 52, t.rows[2]) + tk(121, 110) + tk(121, 184) + sign(186, 114, .92) + sign(186, 188, .92) + p(130, 298, 58, '?', { cls: 'r' }) + '<path class="rl" d="M188 282C206 277 230 285 248 279"/>')
      + phone(D(14, 24, 17, t.title, ' letter-spacing="3"') + '<path class="L" d="M0 36H195"/><path class="l" d="M0 93H195M84 36V150M134 36V150"/>' + p(12, 79, 40, t.rows[1]) + p(8, 136, 40, t.rows[2]) + tk(95, 50, .7) + sign(140, 56, .66) + p(100, 138, 44, '?', { cls: 'r' }) + '<path class="rl" style="stroke-width:3" d="M144 126C158 122 172 128 186 123"/>');
  },
  aicode(t) {
    const M = (x, y, s, size = 21) => `<text class="mono" x="${x}" y="${y}" font-size="${size}">${s}</text>`;
    const hole = [27, 75, 118, 161, 204, 247, 290].map((y) => `<circle cx="20" cy="${y}" r="8"/>`).join('');
    return wide(392, '<g fill="#ffd9e1"><rect y="54" width="392" height="43"/><rect y="140" width="392" height="43"/><rect y="226" width="392" height="43"/></g>'
      + `<g fill="#18131a">${hole}</g><path class="l" stroke-dasharray="6 5" d="M42 0V312"/><path class="L" d="M42 54H392"/>` + D(56, 37, 24, t.title, ' letter-spacing="5"') + D(376, 36, 19, t.note, END)
      + M(56, 83, 'const KEY = "sk-81f0a…"') + M(56, 169, 'app.get("/orders/:id",') + M(56, 212, '  (q, r) =&gt; r.send(all))')
      + '<path class="rl" d="M206 92C256 97 308 90 344 94"/>' + p(142, 133, 41, t.a, { cls: 'r' }) + '<path class="rl" d="M374 191C318 180 206 183 197 205C195 227 366 231 380 210C384 192 344 186 298 188"/>' + p(124, 284, 50, t.b, { cls: 'r' }))
      + phone('<g fill="#ffd9e1"><rect y="36" width="195" height="29"/><rect y="94" width="195" height="28"/></g><g fill="#18131a"><circle cx="11" cy="18" r="4.5"/><circle cx="11" cy="51" r="4.5"/><circle cx="11" cy="80" r="4.5"/><circle cx="11" cy="108" r="4.5"/><circle cx="11" cy="136" r="4.5"/></g><path class="l" stroke-dasharray="4 3.4" d="M22 0V150"/><path class="L" d="M22 36H195"/>'
        + D(32, 24, 17, t.title, ' letter-spacing="3"') + M(32, 57, 'r.send(all)', 19) + '<path class="rl" style="stroke-width:3" d="M160 40C122 32 28 34 26 51C25 68 154 71 166 55C169 42 138 37 104 39"/>' + p(32, 98, 33, t.b, { cls: 'r' }) + M(32, 139, '"sk-81f0a…"', 17) + '<path class="rl" style="stroke-width:3" d="M34 146C70 143 110 149 152 145"/>');
  },
};
export const PAPER = { web: 'yellow', systems: 'white', apps: 'pink', ai: 'pink', training: 'white', aicode: 'white', support: 'yellow' };
