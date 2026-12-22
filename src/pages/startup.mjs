// Taiwan: a team by the month, for a product that is still changing. The form: the revision log at the front of a
// specification. Seven weeks, four versions, and nobody has written a line of the product yet.
import { TW_SERVICES, href, abs } from '../config.mjs';
import { br } from '../lib/html.mjs';
import { pen, tick } from '../lib/pen.mjs';
import { ask, faqLd, enquiry } from '../parts.mjs';
import { top, strip, facts, crumbs, serviceLd } from '../service.mjs';

export const route = 'startup';
export const css = ['service', 'startup'];

export const copy = {
  'zh-TW': {
    title: '新創專用外包｜月費制 MVP 開發，不用大筆訂金｜Byteraft',
    description: '給新創的月費制軟體外包：不用先寫完整規格書，也不用先付一大筆訂金。每週進度會議與可試用版本，每月一起排定優先順序，1 個月前通知即可終止。台灣分公司開立統一發票。',
    name: '新創專用外包', line: '月費制，|邊做邊調整',
    log: { title: '規格書　修訂紀錄', titleEn: 'REVISIONS', cols: ['版本', '日期', '修改內容'], rows: [['1.0', '9/1', '初版'], ['1.1', '9/15', '加上會員登入'], ['2.0', '9/29', '拿掉會員登入'], ['2.1', '10/13', '會員登入又加回來']], ask: '程式還沒開始寫',
      says: '樣本：一份規格書的修訂紀錄，手寫四個版本。9 月 1 日初版；9 月 15 日加上會員登入；9 月 29 日拿掉會員登入；10 月 13 日會員登入又加回來。紅筆寫著：程式還沒開始寫' },
    out: ['第一個月，就有可以試用的版本', '每月重新排定，不用重新報價', '看一個月怎麼進行'],
    lede: '新創的方向每個月都可能改變，所以我們改用月費：你帶著目標來，我們每週交付可試用的版本，每月和你一起決定下一步。',
    price: { h: '費用', how: '每月固定費用，|沒有大筆訂金', p: '月費依每月投入的開發量決定。首次諮詢後，我們會提供書面方案，列明月費、每月的工作方式和合約條件。' },
    rows: [
      ['你會得到', '每週一個可試用的版本。程式碼、帳號和資料都在你公司名下，隨時可以交接給自己的團隊。'],
      ['你要提供', '產品目標和初步想法，不用先寫好規格書。每週一次會議的時間。'],
      ['終止與發票', '1 個月前通知，即可隨時終止。台灣分公司每月開立統一發票，可打你的統一編號。'],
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
      h: '從第一次諮詢|到產品上線', get: '你會得到',
      rows: [['免費諮詢', '了解你的產品想法、目標使用者，以及最想先驗證的事。', '建議的第一步'], ['書面方案', '列明月費、每月的工作方式和合約條件，你確認後才開始。', '月費方案與合約'], ['第一個月', '先做出最核心的功能，讓你盡早拿給使用者試用。', '第一個可試用版本'], ['每週交付', '每週會議展示成果，每月依使用者回饋重新排定優先順序。', '持續更新的產品'], ['上線與成長', '上架、正式上線之後繼續改進。不再需要時，1 個月前通知即可結束。', '原始碼與交接文件']],
    },
    faqH: '按月合作，|新創常會問', faqMore: '查看全部常見問題',
    faq: [
      ['沒有規格書，|你們怎麼知道要做什麼？', '我們從你的目標開始：要解決誰的什麼問題、想先驗證哪一件事。第一次會議後，我們會整理出第一個月的優先項目，之後每週一起調整。'],
      ['可以隨時終止嗎？', '可以。只要 1 個月前通知，就能終止合約，不會有一大筆已付款項卡在還沒完成的專案上。'],
      ['終止之後，程式碼怎麼辦？', '程式碼、帳號和資料本來就在你公司名下。終止時，我們會交付最新的原始碼和文件，讓你的團隊或其他廠商可以接手。'],
      ['和自己請一位工程師相比，|有什麼不同？', '月費方案由涵蓋前端、後端、APP 和 DevOps 的團隊支援，不用自己招募和管理，也不用擔心唯一的工程師離職。等你準備好組建自己的技術團隊，我們可以協助交接。'],
    ],
    rel: '也可以看', relTo: [['outsource', '軟體外包開發'], ['work', '案例與示範'], ['about', '關於我們']],
  },
};

export function render(t, x) {
  const { k, c, F } = x; const f = F.form; const g = t.log; const v = t.vs; const m = t.month; const s = t.steps;
  const body = `${top(x, { trail: [], name: t.name, line: t.line, size: [190, 58], cls: 'sutop' })}
<div class="rev" role="img" aria-label="${g.says}"><div class="rh0"><p class="ttl">${g.title}<em>${g.titleEn}</em></p>${pen(g.ask, { cls: 'r' })}</div>
<div class="rc">${g.cols.map((h) => `<span class="lab">${h}</span>`).join('')}</div>${g.rows.map(([a, b, d]) => `<div class="rr">${pen(a)}${pen(b)}${pen(d)}</div>`).join('')}</div>
<a class="res sys" href="#month"><b>${t.out[0]}</b><b>${t.out[1]}</b><small>${t.out[2]} ↓</small></a>
${strip(t.lede, c.ui.cta)}
${facts(x, { price: t.price, rows: t.rows })}
<section class="vs"><div><h2>${br(v.h)}</h2><p>${v.p}</p><p class="alt1">${v.other[0]}<a class="tx d" href="${href(k, 'outsource')}">${v.other[1]}</a></p></div>
<table><caption class="sr">${v.cap}</caption><thead><tr>${v.cols.map((h) => (h ? `<th class="d" scope="col">${h}</th>` : '<td></td>')).join('')}</tr></thead><tbody>${v.rows.map(([a, b, d]) => `<tr><th class="d" scope="row">${a}</th><td data-h="${v.cols[1]}">${b}</td><td class="d" data-h="${v.cols[2]}">${d}</td></tr>`).join('')}</tbody></table></section>
<section class="mon" id="month"><h2>${m.h}</h2><ol aria-hidden="true">${m.weeks.map((w) => `<li><b class="d">${w}</b>${m.each.map((e) => `<span class="on"><span class="box">${tick()}</span>${e}</span>`).join('')}</li>`).join('')}<li class="me"><b class="d">${m.end[0]}</b><span class="d">${m.end[1]}</span></li></ol>
<dl>${m.list.map(([a, b]) => `<div><dt class="d">${a}</dt><dd>${b}</dd></div>`).join('')}</dl></section>
<section class="su4"><h2>${br(t.fit.h)}</h2><ul>${t.fit.items.map((q) => `<li>${q}</li>`).join('')}</ul></section>
<section class="s5"><h2>${br(s.h)}</h2><ol>${s.rows.map(([h, p, get], i) => `<li id="step-${i + 1}"><b class="nn" aria-hidden="true">${i + 1}</b><h3>${h}</h3><p>${p}</p><p class="gt"><small>${s.get}</small><b>${get}</b></p></li>`).join('')}</ol></section>
${ask(t.faqH, t.faq, t.faqMore, href(k, 'faq'))}
<p class="twrel"><b>${t.rel}</b>${t.relTo.map(([r, n]) => `<a class="tx d" href="${href(k, r)}">${n}</a>`).join('')}</p>
${enquiry(k, { T: f, title: f.slip[0], titleEn: f.slip[1], names: c.svc, services: TW_SERVICES, on: ['startup'] })}`;
  const url = abs(k, 'startup'); const ld = serviceLd(x, { name: t.name, description: t.description, type: 'Monthly software development subscription for startups', url }); ld.areaServed = { '@type': 'Country', name: 'Taiwan' };
  return { title: t.title, description: t.description, paper: 'white', form: true, body, crumbs: crumbs(x, [], t.name), ld: [ld, faqLd(t.faq)] };
}
export const ready = ['zh-TW'];
