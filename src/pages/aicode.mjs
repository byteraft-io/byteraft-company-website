// AI code review and hosting. The form: a printout of the visitor's own program, two mistakes ringed in red.
import { href, abs } from '../config.mjs';
import { br, esc } from '../lib/html.mjs';
import { pen, tick } from '../lib/pen.mjs';
import { ask, faqLd, enquiry } from '../parts.mjs';
import { facts, strip, reading, crumbs, serviceLd } from '../service.mjs';

export const route = 'aicode';
export const css = ['service', 'aicode'];

const KEY = '"sk_demo_81f0a2"', OPEN = 'res.json(db.find(req.params.id));';
const TOP = [[12, `const KEY = ${KEY};`, KEY, 0], [13, ''], [14, 'app.get("/bookings/:id", (req, res) => {'], [15, `  ${OPEN}`, OPEN, 1], [16, '});']];
const FIX = [
  ['app.get("/bookings/:id", login,', '  (req, res) => {', '  const b = db.find(req.params.id);', '  if (b?.userId !== req.user.id)', '    return res.sendStatus(404);', '  res.json(b);', '});'],
  ['const KEY = process.env.PAY_KEY;'],
  ['multer({', '  limits: { fileSize: 5_000_000 },', '  fileFilter: onlyImages', '})'],
];

export const copy = {
  'zh-Hant': {
    title: 'AI 程式碼審查及寄存 香港｜用 AI 寫的系統上線前檢查｜Byteraft',
    description: '用 AI 工具做好了網站或系統？公開之前由工程師閱讀程式碼和設定，指出資料外洩和保安風險，HK$4,800 起。審查後可以代為修正和寄存，也可以加設登入和用戶權限。',
    name: 'AI 程式碼審查及寄存', h1: 'AI 程式碼審查|及寄存', line: '用 AI 做好的系統，|公開之前先檢查',
    lede: '系統用得到，不等於客戶資料安全。|工程師會閱讀程式碼，也會實際操作主要功能。',
    file: 'server.js', red: ['不可寫在這裏', '誰都看得到?'], says: '程式碼列印樣本。第 12 行把付款密鑰寫在程式碼內，第 15 行不用登入就交出任何人的預約，兩處都用紅筆圈起。',
    out: ['審查結果', '高風險 2 項，中風險 1 項'], small: '高風險的先修正，再公開使用', link: '看報告樣本',
    facts: { price: { h: '價錢', key: 'review', p: '例子：用 AI 做好的預約系統，有登入功能和一個資料庫。<a class="tx" href="{pricing}">包括甚麼</a>' }, rows: [
      ['你會收到', '按風險排列的書面報告。每項寫明後果、位置和修正方法，可以交給工程師或 AI 工具跟進。'],
      ['我們需要', '可以匯出的程式碼，例如 GitHub 唯讀權限或壓縮檔。密碼和密鑰請不要用電郵傳送。'],
      ['時間取決於', '程式碼有多長、有幾種用戶，以及用了多少外部服務。書面報價會附上日期。']] },
    report: { h: '報告就是|這個樣子', p: '以下是一個美容院預約系統的審查報告，店名和程式碼均為虛構。', lv: { h: '高', m: '中' }, risk: '風險', where: '位置', what: '會怎樣', fix: '修正', after: '修正後的程式碼', rows: [
      ['h', '不用登入，就讀到任何人的預約', 'server.js 第 14 行', '只要改網址最後的號碼，就看到其他客人的姓名、電話和療程。', '先確認已登入，再核對預約是否屬於這位客人。'],
      ['h', '付款密鑰寫在程式碼內', 'server.js 第 12 行', '任何拿到程式碼的人，都可以用公司的付款帳戶退款。', '停用舊密鑰，換一條新的，放在伺服器的設定內。'],
      ['m', '上載相片沒有限制', 'upload.js 第 8 行', '有人上載超大的檔案，系統便會停頓，寄存費也會增加。', '只接受圖片，每張不超過 5 MB。']] },
    check: { h: '逐項檢查六件事', rows: [['密碼及密鑰', '有沒有寫在程式碼內，或在瀏覽器看得到'], ['資料權限', '客人能否看到別人的資料，不登入能否讀到資料庫'], ['登入及帳戶', '登入、重設密碼和登出是否妥當，管理功能有沒有保護'], ['輸入及上載', '表格、搜尋和檔案上載會否被利用'], ['第三方套件', '有沒有已知漏洞，或早已停止更新'], ['備份及錯誤訊息', '資料能否還原，錯誤訊息會否洩露內部資料']] },
    host: { h: '審查之後，|可以交給我們寄存', p: '寄存之前必須先完成審查，並修正高風險的問題。兩項都按用量和範圍報價。', cols: ['寄存', '寄存連登入權限'], rows: [['適合', '公開網站，或本身已有妥善登入功能的系統', '內部系統，或只限指定客戶使用的系統'], ['伺服器、域名及 HTTPS', 1, 1], ['備份、安全更新及監察', 1, 1], ['登入', '沿用系統原有的做法', '加設登入，可以用公司的 Google 或 Microsoft 帳戶'], ['各人看到甚麼', '沿用系統原有的設定', '按職位設定，員工離職即時停用'], ['收費', '每月收費，另行報價', '設定費，另加每月收費']], yes: '包括', cta: '查詢寄存' },
    slow: ['系統沒有錯，只是太慢？', '看 App 及網站效能優化'],
    faqH: '交出程式碼前，|客戶會問', faqMore: '全部常見問題',
    faq: [
      ['怎樣把程式碼交給你們？', '可以提供唯讀的 GitHub 權限，或傳送壓縮檔。請不要用電郵傳送密碼和金鑰。如有需要，可以先簽保密協議。'],
      ['審查後是否保證沒有漏洞？', '沒有任何審查可以保證系統完全沒有漏洞。我們會列明檢查了甚麼、沒有檢查甚麼，並找出已知的風險，讓你決定是否適合上線。'],
      ['這項服務等同|滲透測試或安全認證嗎？', '不同。這項服務是閱讀程式碼和設定，不包括滲透測試，也不會簽發認證。如果你的客戶或監管機構要求獨立的測試報告，請在查詢時告訴我們，我們會說明這項服務是否適合。'],
      ['日後想自己用 AI 修改系統，可以嗎？', '可以。你可以繼續修改，我們檢查改動後才更新到正式系統，這部分可以包括在每月安排內。'],
    ],
    read: '相關文章',
    form: { hint: '例如：我用 AI 工具做了一個預約系統，有登入和客戶資料，想在公開之前找人檢查。' },
  },
};

const RING = '<svg class="rg" viewBox="0 0 120 80" preserveAspectRatio="none" aria-hidden="true"><path class="rl" d="M88 8C60 -3 14 6 7 36C1 62 32 77 68 74C102 71 117 52 111 30C105 9 74 1 42 8"/></svg>';
const LINE = '<svg class="rg ln" viewBox="0 0 120 20" preserveAspectRatio="none" aria-hidden="true"><path class="rl" d="M2 12C22 4 40 16 60 9S96 6 118 11"/></svg>';
export function render(t, x) {
  const { k, c, F } = x; const f = F.form; const r = t.report; const h = t.host; const faqs = t.faq;
  const code = (s, bad, i) => (bad ? esc(s).replace(esc(bad), `<span class="bad">${esc(bad)}${i ? LINE : RING}</span>`) : esc(s)) || '&nbsp;';
  const body = `<section class="top ptop"><nav class="crumb" aria-label="${c.ui.crumbs}"><ol><li><a href="${href(k, 'home')}">${c.ui.home}</a></li><li aria-current="page">${t.name}</li></ol><b class="smp">${c.ui.sample}</b></nav>
<div class="prt" role="img" aria-label="${t.says}"><ol>${TOP.map(([n, s, bad, i]) => `<li class="mono"><b>${n}</b><span>${code(s, bad, i)}</span>${bad ? pen(t.red[i], { cls: 'r n' + i }) : ''}</li>`).join('')}</ol></div>
<h1 style="--d:132;--p:51"><span>${br(t.h1)}</span><small>${br(t.line)}</small></h1></section>
<a class="res sys" href="#report"><small>${t.out[0]}</small><b>${t.out[1]}</b><small>${t.small}</small><span class="sr">${t.link}</span></a>
${strip(br(t.lede), c.ui.cta)}
${facts(x, { ...t.facts, price: { ...t.facts.price, p: t.facts.price.p.replace('{pricing}', href(k, 'pricing')) } })}
<section class="rep" id="report"><div class="rp1"><h2>${br(r.h)}</h2><div><b class="smp">${c.ui.sample}</b><p>${r.p}</p></div></div>
<ol>${r.rows.map(([lv, n, where, what, fix], i) => `<li class="${lv}"><p class="lv"><b>${r.lv[lv]}</b><span>${r.risk}</span></p><div class="fd"><h3>${n}</h3><dl><dt class="d">${r.where}</dt><dd>${where}</dd><dt class="d">${r.what}</dt><dd>${what}</dd><dt class="d">${r.fix}</dt><dd>${fix}</dd></dl></div><div class="prt"><p class="lab">${r.after}</p><ol>${FIX[i].map((s) => `<li class="mono"><span>${esc(s)}</span></li>`).join('')}</ol></div></li>`).join('')}</ol></section>
<section class="six"><h2>${br(t.check.h)}</h2><ol>${t.check.rows.map(([a, b], i) => `<li><b class="mono">${i + 1}</b><h3>${a}</h3><p>${b}</p></li>`).join('')}</ol></section>
<section class="hst" id="hosting"><div class="hs1"><h2>${br(h.h)}</h2><p>${h.p}</p></div><table><thead><tr><td></td>${h.cols.map((y) => `<th scope="col" class="d">${y}</th>`).join('')}</tr></thead><tbody>${h.rows.map(([a, ...l]) => `<tr><th scope="row" class="d">${a}</th>${l.map((y, i) => `<td data-h="${h.cols[i]}">${y === 1 ? `<span class="on">${tick()}<span class="sr">${h.yes}</span></span>` : y}</td>`).join('')}</tr>`).join('')}</tbody></table>
<p class="slow"><b class="d">${t.slow[0]}</b><a class="tx" href="${href(k, 'speed')}">${t.slow[1]}</a></p></section>
${ask(t.faqH, faqs, t.faqMore, href(k, 'faq'))}
${reading(x, t.read, [21, 23, 22])}
${enquiry(k, { T: f, title: f.slip[0], titleEn: f.slip[1], names: c.svc, text: t.form, on: ['aicode'] })}`;
  return { title: t.title, description: t.description, paper: 'white', form: true, body, crumbs: crumbs(x, [], t.name), ld: [serviceLd(x, { name: t.name, description: t.description, type: 'AI-generated code review and hosting', key: 'review', url: abs(k, 'aicode') }), faqLd(faqs)] };
}
export const ready = ['zh-Hant'];
