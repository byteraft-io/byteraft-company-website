// An enrolment form that asks for everything except the one thing that matters: which tool the class teaches.
import { D, pen, thin, thick, ring, sheet, END } from '../../art/kit.mjs';
import { br, esc } from '../../lib/html.mjs';
import { pen as hand, tick } from '../../lib/pen.mjs';
const C = {
  'zh-Hant': { title: '報名表', sample: '樣本', rows: ['課程', '人數', '時數', '工具'], v: ['AI 培訓', '30 人', '半日'], ask: '教哪一個?', says: '一張課程報名表樣本。課程是 AI 培訓，人數 30 人，時數半日，「工具」一欄空着，旁邊用紅筆寫着：教哪一個' },
  en: { title: 'Enrolment form', sample: 'Sample', rows: ['Course', 'People', 'Length', 'Tool'], v: ['AI training', '30', 'half a day'], ask: 'which one?', says: 'A sample enrolment form for a course. The course is AI training, for 30 people and half a day. The box for the tool is empty, and beside it is written in red: which one' },
};
export const cover = (t, k) => { const en = k === 'en'; const lab = en ? 48 : 58;
  return sheet('yellow', D(56, 108, en ? 78 : 84, t.title, { 'letter-spacing': en ? 0 : 26 }) + D(1144, 104, 44, t.sample, END) + thick('M0 144H1200') + thin('M0 306H1200M0 468H1200M252 144V630M600 306V468M812 306V468')
    + D(56, 244, lab, t.rows[0]) + D(56, 406, lab, t.rows[1]) + D(632, 406, lab, t.rows[2]) + D(56, 568, lab, t.rows[3])
    + pen(290, 262, 124, t.v[0]) + pen(290, 424, 118, t.v[1]) + pen(846, en ? 416 : 424, en ? 78 : 118, t.v[2]) + ring(22, 494, en ? 196 : 200, 112, 11) + pen(300, 592, en ? 132 : 138, t.ask, { cls: 'r' }), t.says); };

const F = {
  'zh-Hant': {
    notice: { title: '虛構的加價通知，|要核對的四處', tag: '虛構', head: '調整價格通知', to: '致各客戶：',
      rows: [['因紙漿及運輸成本上升，本公司將由 [2026 年 12 月 1 日起]調整下列貨品價格：', '哪一天起加價'],
        ['8 安士紙杯（每箱 1,000 隻）：[上調 6%]<br>12 安士紙杯（每箱 1,000 隻）：[上調 8%]<br>杯蓋：價格不變', '逐個再計一次'],
        ['凡於 {2026 年 11 月 30 日或之前確認，並於 2026 年 12 月 31 日或之前送貨}的訂單，仍按現價計算。', '兩項缺一不可'],
        ['另由同日起，每次落單[最少 10 箱]（現為 5 箱），未滿 10 箱的訂單每次[加收運費 HK$150]。', '我們只落 7 箱']],
      ask: '如有查詢，請聯絡營業部。', sign: ['甲乙紙品有限公司', '2026 年 11 月 6 日'],
      alt: '一封虛構的供應商加價通知，甲乙紙品有限公司於 2026 年 11 月 6 日發出。信上用紅筆標出四處，編號一至四：加價日期、兩個加幅、照舊價的兩個條件、最低落單量和運費' },
    answers: { title: '同一個指示做三次，|三個數目都不對', slips: [
      ['第一次', 'HK$339.60', [['3 箱 x (HK$402.80 - HK$380) = HK$128.40', '應是 HK$68.40']]], ['第二次', 'HK$284.4', [['原價 HK$380 + (6% * HK$380) = HK$400.8', '應是 HK$402.80']]],
      ['第三次', 'HK$285', [['新價 HK$400.8 (四捨五入後為 HK$401)', '應是 HK$402.80'], ['因為您目前的訂單是 5 箱（少於 10 箱）', '應是 7 箱']]]],
      ok: ['正確答案', 'HK$290.40', '貨價多 HK$140.40，|運費 HK$150'], cap: '2026 年 12 月 23 日，Gemma 3，同一個指示三次。算式照答案原文抄錄', crossed: '（紅筆劃去）',
      alt: '三張答案紙條，每月多付的數目分別是 HK$339.60、HK$284.4 和 HK$285，全部用紅筆劃掉。旁邊是正確答案 HK$290.40' },
  },
  en: {
    notice: { title: 'An invented price notice,|and four places to check', tag: 'Made up', head: 'Notice of price adjustment', to: 'To all customers:',
      rows: [['Because of rising pulp and transport costs, we will adjust the prices of the following goods [from 1 December 2026]:', 'which day it starts'],
        ['8 oz paper cups (1,000 a box): [up 6%]<br>12 oz paper cups (1,000 a box): [up 8%]<br>Lids: no change', 'work each out again'],
        ['Orders {confirmed on or before 30 November 2026 and delivered on or before 31 December 2026} will still be charged at current prices.', 'both are needed'],
        ['Also from the same date, [the minimum order is 10 boxes] (now 5 boxes), and an order of fewer than 10 boxes carries a delivery charge of [HK$150] each time.', 'we order only 7']],
      ask: 'For enquiries, please contact the sales department.', sign: ['AB Paper Products Limited', '6 November 2026'], cap: 'Translated from the Chinese notice used in the test',
      alt: 'An invented supplier’s notice of a price increase, sent by AB Paper Products Limited on 6 November 2026 and translated from Chinese. Four places are marked in red and numbered: the date of the increase, the two percentages, the two conditions for the old price, and the minimum order with its delivery charge' },
    answers: { title: 'One instruction given three times,|three wrong totals', slips: [
      ['First try', 'HK$339.60', [['3 boxes x (HK$402.80 - HK$380) = HK$128.40', 'should be HK$68.40']]], ['Second try', 'HK$284.4', [['Old price HK$380 + (6% * HK$380) = HK$400.8', 'should be HK$402.80']]],
      ['Third try', 'HK$285', [['New price HK$400.8 (HK$401 after rounding)', 'should be HK$402.80'], ['Because your current order is 5 boxes (fewer than 10)', 'it is 7 boxes']]]],
      ok: ['Right answer', 'HK$290.40', 'Goods HK$140.40 more,|delivery HK$150'], cap: '23 December 2026, Gemma 3, the same instruction three times. Lines translated from the Chinese answers', crossed: ' (crossed out in red)',
      alt: 'Three answer slips. The extra amount each month is given as HK$339.60, HK$284.4 and HK$285, each crossed out in red. Beside them is the right answer, HK$290.40' },
  },
};
const RING = '<svg viewBox="0 0 240 80" preserveAspectRatio="none" aria-hidden="true"><path class="rl" d="M176 9C120 -2 30 5 12 34C-2 60 62 77 134 74C206 71 236 52 224 30C212 9 150 1 84 7"/></svg>';
// round a phrase: flatter ends than round a figure, so that the first and the last letter stay whole
const LONG = '<svg viewBox="0 0 240 80" preserveAspectRatio="none" aria-hidden="true"><path class="rl" d="M196 8C140 0 40 1 14 9C2 14 0 62 9 69C36 78 206 79 230 70C240 62 240 18 229 11C196 3 130 3 78 8"/></svg>';
const OUT = '<svg viewBox="0 0 400 60" preserveAspectRatio="none" aria-hidden="true"><path class="rl" d="M4 44C80 22 150 40 214 28C286 14 330 26 396 10"/></svg>';
const marked = (s) => s.replace(/\[(.*?)\]/g, (_, x) => `<span class="rg1">${x}${LONG}</span>`).replace(/\{(.*?)\}/g, '<u>$1</u>');
const red = (s) => hand(s, { cls: 'r', copy: true });
export const figs = {
  notice: (t) => `<figure class="n18" role="group" aria-label="${esc(t.alt)}"><h3>${br(t.title)}</h3><div class="ltr"><p class="hd"><b>${t.head}</b><small class="d">${t.tag}</small></p><p>${t.to}</p>${t.rows.map(([p, note], i) => `<div class="rw"><p>${marked(p)}</p><p class="mk1"><span class="nb">${red(String(i + 1))}${RING}</span>${red(note)}</p></div>`).join('')}<p>${t.ask}</p><p class="sg">${t.sign.join('<br>')}</p></div>${t.cap ? `<figcaption>${t.cap}</figcaption>` : ''}</figure>`,
  answers: (t) => `<figure class="a18" role="group" aria-label="${esc(t.alt)}"><h3>${br(t.title)}</h3><div class="sl">${t.slips.map(([name, sum, lines]) => `<div><p class="d">${name}</p><p class="tot"><span class="d">${sum}${OUT}</span><span class="sr">${t.crossed}</span></p>${lines.map(([q, fix]) => `<p class="qt"><code>${q}</code>${red(fix)}</p>`).join('')}</div>`).join('')}</div>
<div class="rt"><p class="d">${t.ok[0]}</p><p class="tot on"><span class="d">${t.ok[1]}</span><span class="box">${tick()}</span></p><p>${br(t.ok[2])}</p></div><figcaption>${t.cap}</figcaption></figure>`,
};
// the handwriting font has no 训, 时, 开, 涨, 两, 们 or 应
export const words = { 'zh-Hant': { cover: C['zh-Hant'], figs: F['zh-Hant'] }, en: { cover: C.en, figs: F.en },
  'zh-Hans': { cover: { v: { 0: 'AI 工作坊', 2: '半天' }, ask: '教哪一种?', says: '一张课程报名表样本。课程是 AI 工作坊，人数 30 人，时数半天，“工具”一栏空着，旁边用红笔写着：教哪一种' }, figs: {
    notice: { rows: { 0: { 1: '从哪一天起' }, 1: { 1: '逐个再算一次' }, 2: { 1: '缺一不可' }, 3: { 1: '一共只有 7 箱' } } },
    answers: { slips: { 0: { 2: { 0: { 1: '正确是 HK$68.40' } } }, 1: { 2: { 0: { 1: '正确是 HK$402.80' } } }, 2: { 2: { 0: { 1: '正确是 HK$402.80' }, 1: { 1: '正确是 7 箱' } } } } } } } };
export const css = `.print pre{white-space:pre-wrap;overflow-wrap:anywhere}
.n18,.a18{max-width:none}.n18 h3,.a18 h3{margin:0!important;padding:.7em 0}.n18 h3+*,.a18 h3+*{margin-top:0!important}.n18{border-bottom:0!important}
.ltr{background:#fff;border:var(--rule) solid;padding:1.3em 1.8em 1.5em}.ltr p{max-width:none;margin:0;line-height:1.75}.ltr .hd{display:flex;justify-content:space-between;align-items:baseline;margin-bottom:.7em}.ltr .hd b{font-size:1.5em;letter-spacing:.04em}.ltr .hd small{font-size:1.1em;white-space:nowrap}
.ltr .rw{display:grid;grid-template-columns:1fr 14.5em;gap:0 1.6em;align-items:center;margin:.9em 0}.ltr .mk1{display:flex;align-items:center;gap:.65em}.ltr .mk1 .pen{font-size:2.05em;line-height:1}.ltr .sg{text-align:right;margin-top:.5em}
.ltr .rg1{position:relative;white-space:nowrap}.ltr .rg1 svg{position:absolute;left:-.42em;top:-.18em;width:calc(100% + .84em)!important;height:1.86em!important}.ltr .rg1 path{stroke-width:7}.ltr u{text-decoration-color:var(--red);text-decoration-thickness:.16em;text-underline-offset:.32em;text-decoration-skip-ink:none}
.nb{position:relative;flex:none;width:2.6em;height:2.6em;display:flex;align-items:center;justify-content:center}.nb svg{position:absolute;inset:0;width:100%!important;height:100%!important}.nb path{stroke-width:7}.nb .pen{font-size:1.75em!important}
.a18 .sl{display:grid;grid-template-columns:repeat(3,1fr);border-top:var(--rule) solid}.a18 .sl>div{padding:.8em 1.1em 1.1em;min-width:0}.a18 .sl>div:first-child{padding-left:0}.a18 .sl>div+div{border-left:var(--hair) solid}.a18 p{margin:0;max-width:none;line-height:1.5}.a18 .tot{font-size:2.35em;line-height:1.2;margin:.05em 0 .3em;white-space:nowrap}.a18 .sl .tot span:first-child{position:relative}.a18 .tot svg{position:absolute;left:-.1em;top:.1em;width:calc(100% + .2em)!important;height:1em!important}.a18 .sl .tot path{stroke-width:7}
.a18 .qt{border-top:var(--hair) solid;padding:.5em 0 .15em}.a18 code{font-size:.92em;overflow-wrap:anywhere;background:none;padding:0;line-height:1.55;display:block}.a18 .pen{font-size:1.85em;line-height:1.25;white-space:nowrap}
.a18 .rt{background:var(--yellow);border-top:var(--rule) solid;display:grid;grid-template-columns:auto auto 1fr;align-items:center;gap:0 1.6em;padding:.5em 1.1em .55em}.a18 .rt .tot{margin:0;display:flex;align-items:center;gap:.25em}.a18 .rt .box{border:0;background:none;font-size:1.2em;position:static}.a18 .rt .box svg{position:static;width:1em!important;height:1em!important}.a18 .rt p:last-child{justify-self:end}
@media(max-width:860px){.n18 h3,.a18 h3{padding:.6em var(--m)}.ltr{border-left:0;border-right:0;padding:1em var(--m) 1.2em}.ltr .rw{display:block;margin:.8em 0}.ltr .mk1{padding:.25em 0 .1em}.ltr .mk1 .pen{font-size:1.75em}.nb .pen{font-size:1.5em!important}.nb{width:2.2em;height:2.2em}
.a18 .sl{display:block}.a18 .sl>div,.a18 .sl>div:first-child{padding:.7em var(--m) .8em}.a18 .sl>div+div{border-left:0;border-top:var(--rule) solid}.a18 .rt{display:block;padding:.7em var(--m) .8em}.a18 .rt p:last-child{justify-self:start}.a18 .pen{font-size:1.7em}}`;
