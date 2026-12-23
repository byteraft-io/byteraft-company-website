// Taiwan: a team by the month, for a product that is still changing.
import { TW_SERVICES, href, abs } from '../config.mjs';
import { br } from '../lib/html.mjs';
import { cta, more, sh, cols, table, faq, faqLd, enquiry } from '../parts.mjs';
import { top, facts, crumbs, serviceLd } from '../service.mjs';
import { steps } from './home.mjs';

export const route = 'startup';
export const css = ['twsvc'];

export const copy = {
  'zh-TW': {
    title: '新創專用外包｜月費制 MVP 開發，不用大筆訂金｜Byteraft',
    description: '給新創的月費制軟體外包：不用先寫完整規格書，也不用先付一大筆訂金。每週進度會議與可試用版本，每月一起排定優先順序，1 個月前通知即可終止。台灣分公司開立統一發票。',
    name: '新創專用外包', line: '月費制，|邊做邊調整',
    see: '看一個月怎麼進行', alt: '筆記型電腦上的每週進度看板，和手機上測試中的 APP',
    lede: '新創的方向每個月都可能改變，所以我們改用月費：你帶著目標來，我們每週交付可試用的版本，每月和你一起決定下一步。',
    price: { h: '費用', how: '每月固定費用，|沒有大筆訂金', p: '月費依每月投入的開發量決定。首次諮詢後，我們會提供書面方案，列明月費、每月的工作方式和合約條件。' },
    rows: [
      ['你會得到', '每週一個可試用的版本。程式碼、帳號和資料都在你公司名下，隨時可以交接給自己的團隊。'],
      ['你要提供', '產品目標和初步想法，不用先寫好規格書。每週一次會議的時間。'],
      ['終止方式', '1 個月前通知，即可隨時終止。台灣分公司每月開立統一發票，可打你的統一編號。'],
    ],
    vs: {
      h: '和一般外包|有什麼不同', p: '一般外包適合需求明確的專案。新創的需求還在變，用同一套做法，常常在上線前就把預算用完。', cap: '一般外包與新創專用外包的比較', cols: ['', '一般外包', '新創專用外包'],
      rows: [
        ['開始之前', '先寫好完整規格書，才能報價', '帶著目標和初步想法就能開始'], ['付款', '簽約先付一大筆訂金，上線前付清全部費用', '按月付費，沒有大筆訂金'],
        ['需求改變', '超出範圍要追加報價、重新議約', '每月重新排定優先順序，不用重新報價'], ['交付', '依階段交付，最後才完整驗收', '每週交付可試用的版本'],
        ['溝通', '依專案時程安排', '每週進度會議，文字訊息 1 個工作天內回覆'], ['結束合作', '依合約約定，通常以整個專案為單位', '1 個月前通知，即可終止']],
      other: ['需求已經很明確？', '看軟體外包開發'],
    },
    month: {
      h: '一個月怎麼進行', weeks: ['第一週', '第二週', '第三週', '第四週'], each: ['視訊會議', '測試版本'], end: ['月底', '一起排定下個月'],
      list: [
        ['每週進度會議', '每週一次視訊會議，展示做好的部分，一起決定接下來的優先順序。'], ['可試用的版本', '每週更新測試版本，你和早期使用者可以直接試用、回饋意見。'], ['每月規劃', '每月檢視使用者回饋和數據，一起排定下個月要做的功能。'],
        ['文字訊息隨時聯絡', 'Slack、LINE 或 Email 都可以，我們在 1 個工作天內回覆。'], ['完整的開發團隊', '前端、後端、APP 和 DevOps 都由同一個團隊負責，不用自己招募和管理工程師。'], ['程式碼歸你', '程式碼、帳號和資料都在你公司名下。終止時，我們會交付最新的原始碼和文件。']],
    },
    fit: { h: '適合這樣的|新創', items: ['還沒有技術合夥人，需要一個團隊把產品做出來', '產品還在驗證，需求每個月都可能改變', '想先推出 MVP（最小可行產品）測試市場', '不想在產品上線前，就付清整筆開發費用'] },
    steps: {
      h: '從第一次諮詢|到產品上線',
      rows: [['免費諮詢', '了解你的產品想法、目標使用者，以及最想先驗證的事。', '建議的第一步'], ['書面方案', '列明月費、每月的工作方式和合約條件，你確認後才開始。', '月費方案與合約'], ['第一個月', '先做出最核心的功能，讓你盡早拿給使用者試用。', '第一個可試用版本'], ['每週交付', '每週會議展示成果，每月依使用者回饋重新排定優先順序。', '持續更新的產品'], ['上線與成長', '上架、正式上線之後繼續改進。不再需要時，1 個月前通知即可結束。', '原始碼與交接文件']],
    },
    faqH: '按月合作，|新創常會問', faqMore: '查看全部常見問題',
    faq: [
      ['沒有規格書，|你們怎麼知道要做什麼？', '我們從你的目標開始：要解決誰的什麼問題、想先驗證哪一件事。第一次會議後，我們會整理出第一個月的優先項目，之後每週一起調整。'],
      ['可以隨時終止嗎？', '可以。只要 1 個月前通知，就能終止合約，不會有一大筆已付款項卡在還沒完成的專案上。'],
      ['終止之後，程式碼怎麼辦？', '程式碼、帳號和資料本來就在你公司名下。終止時，我們會交付最新的原始碼和文件，讓你的團隊或其他廠商可以接手。'],
      ['和自己請一位工程師相比，|有什麼不同？', '月費方案由涵蓋前端、後端、APP 和 DevOps 的團隊支援，不用自己招募和管理，也不用擔心唯一的工程師離職。等你準備好組建自己的技術團隊，我們可以協助交接。'],
    ],
  },
};

export function render(t, x) {
  const { k, c, F } = x; const v = t.vs; const m = t.month;
  const body = `${top(x, { name: t.name, line: t.line, lede: t.lede, acts: cta(c.ui.cta, '#enquiry') + cta(t.see, '#month', 'g'), pic: 'startup', alt: t.alt })}
<div class="wt">${facts(x, { price: t.price, rows: t.rows })}</div>
<section class="sc"><div class="w">${sh(v.h, v.p)}${table(v.cols, v.rows, { up: 2, label: v.cap, cls: 'vs' })}<p class="pn"><span>${v.other[0]}</span>${more(v.other[1], href(k, 'outsource'))}</p></div></section>
<div class="wt"><section class="sc" id="month"><div class="w">${sh(m.h)}<ol class="weeks" aria-hidden="true">${m.weeks.map((w) => `<li><b>${w}</b>${m.each.map((e) => `<span>${e}</span>`).join('')}</li>`).join('')}<li class="end"><b>${m.end[0]}</b><span>${m.end[1]}</span></li></ol>${cols(m.list, 3)}</div></section></div>
<section class="sc"><div class="w sp"><h2>${br(t.fit.h)}</h2><ul class="ck fit">${t.fit.items.map((q) => `<li>${q}</li>`).join('')}</ul></div></section>
<section class="sc"><div class="w">${sh(t.steps.h)}${steps(t.steps.rows.map(([a, b, d]) => [a, b, '', d]))}</div></section>
${faq(t.faqH, t.faq, t.faqMore, href(k, 'faq'))}
${enquiry(k, { T: F.form, names: c.svc, services: TW_SERVICES, on: 'startup' })}`;
  const url = abs(k, 'startup'); const ld = serviceLd(x, { name: t.name, description: t.description, type: 'Monthly software development subscription for startups', url }); ld.areaServed = { '@type': 'Country', name: 'Taiwan' };
  return { title: t.title, description: t.description, form: true, body, crumbs: crumbs(x, [], t.name), ld: [ld, faqLd(t.faq)] };
}
export const ready = ['zh-TW'];
