// IT support. The form: a year of weekly backup ticks on the wall, one Wednesday without a tick.
import { href, abs } from '../config.mjs';
import { br } from '../lib/html.mjs';
import { pen, tick } from '../lib/pen.mjs';
import { ask, faqLd, enquiry } from '../parts.mjs';
import { facts, strip, reading, crumbs, serviceLd } from '../service.mjs';

export const route = 'support';
export const css = ['service', 'support'];

// a year that is over: 2025 has 53 Wednesdays
const YEAR = 2025, MISS = [11, 19];
const wednesdays = Array.from({ length: 12 }, (_, m) => { const l = []; for (let d = 1; d <= new Date(Date.UTC(YEAR, m + 1, 0)).getUTCDate(); d++) if (new Date(Date.UTC(YEAR, m, d)).getUTCDay() === 3) l.push(d); return l; });

export const copy = {
  'zh-Hant': {
    title: 'IT 支援及系統保養 香港｜中小企網站寄存、備份及更新｜Byteraft',
    description: '為沒有 IT 同事的香港中小企保養網站和系統：寄存、每晚備份、試還原、安全更新和監察，每月交一份紀錄。其他公司開發的系統也可以接手，費用按系統數量報價。',
    name: 'IT 支援|及保養', line: '備份、更新和監察，|有人負責，也有紀錄',
    lede: '人手填寫的表，漏了一次也沒有人知道。|我們接手後會自動備份，失敗便收到通知。',
    grid: { title: '每週備份紀錄', year: '2025 年', month: (m) => `${m} 月`, day: '逢星期三', missed: '漏了?', says: '2025 年每週備份紀錄樣本。五十三個星期三之中，只有 11 月 19 日沒有剔號。',
      out: ['昨晚 03:00', '自動備份完成'], small: '上次試還原：12 月 1 日，成功', link: '看每月交給你的紀錄' },
    facts: { price: { h: '價錢', how: '按系統數量每月報價', p: '視乎有幾個網站或系統、保養範圍，以及出事時要多快處理。範圍寫在協議內。' }, rows: [
      ['你會收到', '每月一份保養紀錄、出事時的通知和處理，以及一份以公司名義持有的帳戶清單。'],
      ['我們需要', '網站或系統的地址、現有供應商的資料，以及一位可以批准改動的同事。'],
      ['時間取決於', '帳戶是否齊全、能否取得程式碼，以及上一次備份放在哪裏。']] },
    month: { h: '十一月|做過甚麼', p: '每月交給你的紀錄就是這樣：甚麼做了、甚麼出過事、甚麼要你決定。', nights: '每晚 03:00 自動備份，30 晚全部完成', days: '11 月每晚備份', y: 2026, m: 11, len: 30,
      log: [[1, '試還原一次備份', '用 18 分鐘還原到測試環境，資料齊全。'], [8, '網站停了 12 分鐘', '寄存公司維修。14:05 收到警報，14:17 恢復，已電郵通知。'], [17, '安全更新 4 項', '先在測試環境試過，再更新正式網站。'], [24, '鎖頭標記續期', '網址旁的鎖頭，有效期延至 2 月 22 日。']],
      ask: '要你決定', askP: '網站所用的一個舊版程式已停止更新，建議升級，報價隨附。', yes: '同意升級', no: '下月再議' },
    keys: { h: '六個帳戶，|現在由誰保管？', p: '接手的第一步，是填好這張表。欠的逐項取回，全部轉到公司名下，日後換供應商也不受影響。', who: '保管人', how: '怎樣查', back: '要取回', rows: [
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
};

const RING = '<svg class="rg" viewBox="0 0 120 80" preserveAspectRatio="none" aria-hidden="true"><path class="rl" d="M88 8C60 -3 14 6 7 36C1 62 32 77 68 74C102 71 117 52 111 30C105 9 74 1 42 8"/></svg>';
export function render(t, x) {
  const { k, c, F } = x; const f = F.form; const g = t.grid; const m = t.month; const y = t.keys; const d = t.dev; const faqs = t.faq;
  const cell = (mo, day) => { const miss = mo === MISS[0] && day === MISS[1]; return day ? `<i class="${miss ? 'miss' : 'on'}"><b>${day}</b>${miss ? RING + pen(g.missed, { cls: 'r' }) : tick()}</i>` : '<i class="no2"></i>'; };
  const dayOf = (n) => new Date(Date.UTC(m.y, m.m - 1, n)).getUTCDay();
  const body = `<section class="top ytop"><nav class="crumb" aria-label="${c.ui.crumbs}"><ol><li><a href="${href(k, 'home')}">${c.ui.home}</a></li><li aria-current="page">${t.name.replace('|', '')}</li></ol><b class="smp">${c.ui.sample}</b></nav>
<h1 style="--d:141;--p:92">${br(t.name)}<small>${br(t.line)}</small></h1>
<div class="yr" role="img" aria-label="${g.says}"><p><span class="ttl">${g.title}</span><b>${g.day}</b><b>${g.year}</b></p><div class="wd">${wednesdays.map((l, i) => `<div class="mo${i > 8 ? ' late' : ''}"><b class="mh">${g.month(i + 1)}</b>${Array.from({ length: 5 }, (_, n) => cell(i + 1, l[n])).join('')}</div>`).join('')}</div></div></section>
<a class="res sys" href="#record"><small>${g.out[0]}</small><b>${g.out[1]}</b><small>${g.small}</small><span class="sr">${g.link}</span></a>
${strip(br(t.lede), c.ui.cta)}
${facts(x, t.facts)}
<section class="mon" id="record" style="--len:${m.len}"><div class="mo1"><h2>${br(m.h)}</h2><div><b class="smp">${c.ui.sample}</b><p>${m.p}</p></div></div>
<div class="nts"><p class="d">${m.nights}</p><ol style="--first:${dayOf(1) + 1}" aria-label="${m.days}">${Array.from({ length: m.len }, (_, i) => `<li${m.log.some(([n]) => n === i + 1) ? ' class="ev"' : ''}>${i + 1}</li>`).join('')}</ol></div>
<ol class="log">${m.log.map(([n, h, p]) => `<li style="--n:${n}"><b class="dy">${n}</b><h3>${h}</h3><p>${p}</p></li>`).join('')}</ol>
<div class="dec"><h3>${m.ask}</h3><p>${m.askP}</p><p class="ck"><span><span class="box"></span>${m.yes}</span><span><span class="box"></span>${m.no}</span></p></div></section>
<section class="keys"><div class="ky1"><h2>${br(y.h)}</h2><p>${y.p}</p></div><ul>${y.rows.map(([n, q, w, ok]) => `<li><h3>${n}</h3><p>${q}</p><div><span class="lab">${y.who}</span>${pen(w)}${ok ? '' : pen(y.back, { cls: 'r' })}</div></li>`).join('')}</ul></section>
<section class="dev"><h2>${br(d.h)}</h2><p>${d.p.replace('{partners}', href(k, 'partners'))}</p><dl>${d.list.map(([a, b]) => `<div><dt class="d">${a}</dt><dd>${b}</dd></div>`).join('')}</dl></section>
${ask(t.faqH, faqs, t.faqMore, href(k, 'faq'))}
${reading(x, t.read, [14, 15, 24])}
${enquiry(k, { T: f, title: f.slip[0], titleEn: f.slip[1], names: c.svc, text: t.form, on: ['support'] })}`;
  const name = t.name.replace('|', '');
  return { title: t.title, description: t.description, paper: 'yellow', form: true, body, crumbs: crumbs(x, [], name), ld: [serviceLd(x, { name, description: t.description, type: 'IT support', url: abs(k, 'support') }), faqLd(faqs)] };
}
export const ready = ['zh-Hant'];
