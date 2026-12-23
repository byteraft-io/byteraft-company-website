// IT support: the record a client gets each month, and who holds the accounts.
import { href, abs } from '../config.mjs';
import { br } from '../lib/html.mjs';
import { faq, faqLd, enquiry, cta, sh, cols, table } from '../parts.mjs';
import { top, facts, reading, crumbs, serviceLd, under } from '../service.mjs';

export const route = 'support';
export const css = ['support'];

export const copy = {
  'zh-Hant': {
    title: 'IT 支援及系統保養 香港｜中小企網站寄存、備份及更新｜Byteraft',
    description: '為沒有 IT 同事的香港中小企保養網站和系統：寄存、每晚備份、試還原、安全更新和監察，每月交一份紀錄。其他公司開發的系統也可以接手，費用按系統數量報價。',
    name: 'IT 支援及保養', line: '備份、更新和監察，|有人負責，也有紀錄',
    lede: '人手填寫的表，漏了一次也沒有人知道。我們接手後會自動備份，失敗便收到通知。',
    open: '看每月紀錄', alt: '手提電腦上的十一月保養紀錄，手機上的系統狀況：全部正常',
    facts: { price: { h: '價錢', how: '按系統數量|每月報價', p: '視乎有幾個網站或系統、保養範圍，以及出事時要多快處理。範圍寫在協議內。' }, rows: [
      ['你會收到', '每月一份保養紀錄、出事時的通知和處理，以及一份以公司名義持有的帳戶清單。'],
      ['我們需要', '網站或系統的地址、現有供應商的資料，以及一位可以批准改動的同事。'],
      ['時間取決於', '帳戶是否齊全、能否取得程式碼，以及上一次備份放在哪裏。']] },
    month: { h: '十一月|做過甚麼', name: '十一月保養紀錄', wd: ['一', '二', '三', '四', '五', '六', '日'], day: ' 日', p: '每月交給你的紀錄就是這樣：甚麼做了、甚麼出過事、甚麼要你決定。', nights: '每晚 03:00 自動備份，30 晚全部完成', days: '11 月每晚備份', y: 2026, m: 11, len: 30,
      log: [[1, '試還原一次備份', '用 18 分鐘還原到測試環境，資料齊全。'], [8, '網站停了 12 分鐘', '寄存公司維修。14:05 收到警報，14:17 恢復，已電郵通知。'], [17, '安全更新 4 項', '先在測試環境試過，再更新正式網站。'], [24, '鎖頭標記續期', '網址旁的鎖頭，有效期延至 2 月 22 日。']],
      ask: '要你決定', askP: '網站所用的一個舊版程式已停止更新，建議升級，報價隨附。', yes: '同意升級', no: '下月再議' },
    keys: { h: '六個帳戶，|現在由誰保管？', cols: ['帳戶', '怎樣查', '現在的保管人'], p: '接手的第一步，是弄清楚這六項。欠的逐項取回，全部轉到公司名下，日後換供應商也不受影響。', who: '保管人', how: '怎樣查', back: '要取回', rows: [
      ['域名', '在註冊商的網站查登記人和到期日', '公司', 1], ['網站寄存', '看每月是誰收到寄存帳單', '舊供應商', 0], ['公司電郵', '看誰可以新增和刪除戶口', '公司', 1],
      ['程式碼', '問有沒有一份放在公司的帳戶', '沒有人知道', 0], ['資料庫及備份', '問上一次備份放在哪裏', '阿Ken，已離職', 0], ['付款平台', '看款項存入哪個戶口', '公司', 1]] },
    dev: { h: '公司有開發人員？', p: '我們也提供 DevOps 服務，或以分判形式支援其他 IT 公司，見<a class="tx" href="{partners}">承辦商合作</a>。', list: [['自動化部署', '用 CI/CD 測試和上線，減少人手出錯。'], ['容器化', '把服務整理成可以重複部署的環境。'], ['監察及記錄', '出事時找得到原因和時間。'], ['雲端成本', '檢查用量，停用沒有人用的資源。']] },
    faqH: '開始保養之前，|客戶會問', faqMore: '全部常見問題',
    faq: [
      ['可以保養不是你們開發的系統嗎？', '可以。我們會先檢查程式碼、伺服器和帳戶，寫下現況，再提供保養方案。'],
      ['出問題時多快處理？', '按系統的重要程度訂明在保養協議內，例如網站停頓和改一張圖片，處理時間並不相同。'],
      ['搬到你們的伺服器會停機嗎？', '新伺服器會先完成設定和測試，然後才切換域名，盡量縮短停機時間。'],
      ['日後想自己管理，可以嗎？', '可以。程式碼、資料和帳戶本來就屬於你，我們會按協議協助交接。'],
    ],
    read: '相關文章',
    form: { hint: '例如：公司網站三年前由另一間公司開發，現在沒有人更新，也不知道有沒有備份。' },
  },
  en: {
    title: 'IT Support Hong Kong | Website Backups and Updates | Byteraft',
    description: 'Website and system upkeep for Hong Kong SMEs with no IT staff: hosting, nightly backups, restore tests, security updates, a monthly record. Quoted by system.',
    name: 'IT support', line: 'Backups, updates and monitoring,|someone in charge, and a record',
    lede: 'A sheet filled in by hand can miss a week and nobody knows. Once we take over, backups run automatically and a failure sends an alert.',
    open: 'See a monthly record', alt: 'The November upkeep record on a laptop, and a phone showing that all systems are running',
    facts: { price: { h: 'Price', how: 'Quoted monthly,|by system', p: 'It depends on how many websites or systems there are, what the upkeep covers, and how quickly a fault must be handled. The scope is written into the agreement.' }, rows: [
      ['You get', 'A maintenance record every month, notice and handling when something goes wrong, and a list of the accounts held in your company’s name.'],
      ['We need', 'The addresses of the websites or systems, details of your current suppliers, and one colleague who can approve changes.'],
      ['Time', 'Depends on whether the accounts are all there, whether the code can be obtained, and where the last backup is kept.']] },
    month: { h: 'What was done|in November', name: 'November upkeep', wd: ['M', 'T', 'W', 'T', 'F', 'S', 'S'], day: '', p: 'The record you get each month looks like this: what was done, what went wrong, and what needs your decision.', nights: 'Automatic backup at 03:00 every night. All 30 nights completed', days: 'Nightly backups in November', y: 2026, m: 11, len: 30,
      log: [[1, 'One restore tested', 'A backup was restored to the test environment in 18 minutes, with all the data present.'], [8, 'Website down for 12&nbsp;minutes', 'Maintenance at the hosting company. Alert received at 14:05, back up at 14:17, and you were told by email.'], [17, '4 security updates', 'Tried in the test environment first, then applied to the live website.'], [24, 'Padlock renewed', 'The padlock beside the web address is now valid until 22 February.']],
      ask: 'Your decision', askP: 'An old version of one program the website uses is no longer updated. We recommend upgrading. The quote is attached.', yes: 'Agree to upgrade', no: 'Discuss next month' },
    keys: { h: 'Six accounts.|Who holds them now?', cols: ['Account', 'How to check', 'Held by now'], p: 'The first step in taking over is to settle these six. Whatever is missing is recovered item by item and moved into the company’s name, so that changing supplier later does not affect you.', who: 'Held by', how: 'How to check', back: 'get back', rows: [
      ['Domain name', 'Look up the registrant and the expiry date on the registrar’s website', 'Company', 1], ['Web hosting', 'See who receives the hosting bill each month', 'Old supplier', 0], ['Company email', 'See who can add and delete mailboxes', 'Company', 1],
      ['Source code', 'Ask whether a copy sits in an account that belongs to the company', 'Nobody knows', 0], ['Data and backups', 'Ask where the last backup is kept', 'Ken, has left', 0], ['Payment platform', 'See which bank account the money goes into', 'Company', 1]] },
    dev: { h: 'Developers on your&nbsp;staff?', p: 'We also provide DevOps services, or support other IT companies as a subcontractor. See <a class="tx" href="{partners}">For contractors</a>.', list: [['Automated deployment', 'Testing and release through CI/CD, with fewer manual mistakes.'], ['Containers', 'Services arranged into environments that can be deployed again and again.'], ['Monitoring and logs', 'When something goes wrong, the cause and the time can be found.'], ['Cloud costs', 'Usage is checked, and resources nobody uses are switched off.']] },
    faqH: 'Before we start,|clients ask', faqMore: 'All questions',
    faq: [
      ['Can you maintain a system you did not&nbsp;build?', 'Yes. We first check the code, the server and the accounts, write down the current state, then propose a maintenance plan.'],
      ['How quickly are problems&nbsp;handled?', 'It is set out in the maintenance agreement, by how important the system is. A website that is down and a picture that needs changing do not get the same handling time.'],
      ['Will moving to your server mean&nbsp;downtime?', 'The new server is set up and tested first, and only then is the domain switched over, to keep downtime as short as possible.'],
      ['Can we manage it ourselves later&nbsp;on?', 'Yes. The code, the data and the accounts are yours in any case, and we help with the handover as the agreement says.'],
    ],
    read: 'Related articles',
    form: { hint: 'For example: our website was built by another company three years ago. Nobody updates it now, and we do not know whether there is a backup.' },
  },
};

export function render(t, x) {
  const { k, c, F } = x; const m = t.month; const y = t.keys; const faqs = t.faq; const blank = (new Date(Date.UTC(m.y, m.m - 1, 1)).getUTCDay() + 6) % 7;
  const body = `${top(x, { trail: under(c), name: t.name, line: t.line, lede: t.lede, acts: cta(c.ui.cta, '#enquiry') + cta(t.open, '#record', 'g'), pic: 'support', alt: t.alt })}
<div class="wt">${facts(x, t.facts)}
<section class="sc"><div class="w">${sh(y.h, y.p)}${table(y.cols, y.rows.map(([n, how, who, ok]) => [n, how, `<span class="bd ${ok ? 'ok' : 'no'}">${who}</span>${ok ? '' : `<span class="bk">${y.back}</span>`}`]), { cls: 'key' })}</div></section></div>
<section class="sc" id="record"><div class="w">${sh(m.h, m.p)}<div class="pan"><div class="sm"><h3>${m.name}</h3><span class="tag">${c.ui.sample}</span></div><div class="mon">
<div><h4>${m.days}</h4><p>${m.nights}</p><ol class="cal" aria-label="${m.days}">${m.wd.map((d) => `<li class="wd" aria-hidden="true">${d}</li>`).join('')}${'<li class="e0" aria-hidden="true"></li>'.repeat(blank)}${Array.from({ length: m.len }, (_, i) => `<li${m.log.some(([n]) => n === i + 1) ? ' class="ev"' : ''}>${i + 1}</li>`).join('')}</ol></div>
<div><ol class="log">${m.log.map(([n, h, p]) => `<li><b>${n}${m.day}</b><div><h4>${h}</h4><p>${p}</p></div></li>`).join('')}</ol><div class="dec"><h4>${m.ask}</h4><p>${m.askP}</p><p><span class="b">${m.yes}</span><span class="b">${m.no}</span></p></div></div></div></div></div></section>
<section class="sc"><div class="w">${sh(t.dev.h, t.dev.p.replace('{partners}', href(k, 'partners')))}${cols(t.dev.list, 4)}</div></section>
${faq(t.faqH, faqs, t.faqMore, href(k, 'faq'))}
${reading(x, t.read, [15, 14, 24, 16])}
${enquiry(k, { T: F.form, names: c.svc, text: t.form, on: 'support' })}`;
  return { title: t.title, description: t.description, form: true, body, crumbs: crumbs(x, under(c), t.name), ld: [serviceLd(x, { name: t.name, description: t.description, type: 'IT support', url: abs(k, 'support') }), faqLd(faqs)] };
}
export const ready = ['zh-Hant', 'en', 'zh-Hans'];
