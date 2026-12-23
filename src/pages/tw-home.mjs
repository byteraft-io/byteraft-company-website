// Taiwan, home: two ways of working together, what we build, the finished work, signing and invoices in Taiwan.
import { TW_SERVICES, LEGAL, href } from '../config.mjs';
import { br } from '../lib/html.mjs';
import { cta, more, sh, src, set, cols, list, faq, faqLd, enquiry } from '../parts.mjs';
import { caseBand } from './home.mjs';

export const route = 'home';
export const css = ['tw'];

export const copy = {
  'zh-TW': {
    title: '軟體外包開發｜網站、APP、客製化系統｜新創月費制外包｜Byteraft',
    description: 'Byteraft 提供軟體外包開發與新創專用外包：網站、APP、客製化系統與 AI 導入。需求明確的專案依報價與里程碑交付；新創採月費制，不用先寫規格書、不用大筆訂金。台灣分公司簽約，開立統一發票。',
    h1: ['軟體外包開發，', '也有|新創月費方案'], pic: '深色背景前的筆記型電腦和手機，顯示每週進度看板和測試中的 APP', see: '兩種合作方式',
    lede: 'Byteraft 為台灣企業和新創開發網站、APP 與客製化系統。需求明確的專案，依書面報價和里程碑交付；產品方向還在變的新創，改用月費制。',
    two: {
      h: '兩種合作方式', p: '差別在於開始的時候，你是否已經清楚要做什麼。',
      out: { k: '需求已經明確', p: '你知道要做什麼，需要一個團隊把它做好。我們先提供書面報價，列明功能、時程和費用，再依里程碑設計、開發、測試和上線。', terms: [['報價', '依功能列出書面報價'], ['付款', '依合約里程碑分期'], ['範圍變更', '另提報價，你確認後才進行'], ['上線後', '可續約代管與維護']], more: '了解軟體外包開發' },
      sub: { k: '需求還在變', p: '產品方向每個月都可能調整，很難一開始就寫出完整規格。你只需要帶著目標來，我們每週交付可試用的版本，每月和你一起決定下一步。', terms: [['費用', '按月訂閱，沒有大筆訂金'], ['規格', '不需要先寫好規格書'], ['溝通', '每週進度會議，1 個工作天內回覆'], ['終止', '1 個月前通知即可']], more: '了解新創專用外包' },
    },
    build: {
      h: '我們開發|的項目', p: '兩種合作方式都由同一個團隊負責，從畫面、後端到雲端主機。', items: [
        ['網頁設計與形象網站', 'RWD 響應式公司官網、中英文版本、線上預約與洽詢表單，以及基本 SEO 設定。'], ['APP 開發', 'iOS 與 Android APP，連同管理後台、伺服器和上架一起負責。'],
        ['客製化系統', '預約系統、進銷存與訂單管理、CRM、簽核與報表，取代 Excel 和人工紀錄。'], ['AI 導入', 'LINE 官方帳號與網站 AI 客服、文件自動化，或在現有系統加入 AI 功能。'],
        ['系統串接', '串接金流、會計軟體、電商平台或既有資料庫，避免重複輸入。'], ['代管與維護', '主機、備份、安全性更新和監控，上線後由同一個團隊負責。']],
    },
    alpha: { k: '案例：Alpha AIR，英國 IT9 的公車報站系統', h: '沒有網路，|也照常報站。', p: ['Alpha AIR 讓公車依 GPS 自動報出下一站，沒有網路訊號也照常運作。', '車上設備的軟體、司機操作螢幕、乘客顯示螢幕和雲端後台，都由我們開發。'], a: '看 Alpha AIR', alt: ['Alpha AIR 的司機操作螢幕，列出路線上全部站點'] },
    sign: {
      h: '在台灣簽約，|開立統一發票', p: 'Byteraft Limited 是香港註冊的軟體公司，並在台灣設立分公司。台灣客戶直接與台灣分公司簽約、付款，取得統一發票，帳務處理和一般台灣廠商一樣。', more: '公司資訊與法律聲明',
      rows: [['簽約與收款', LEGAL.twBranchName || '台灣分公司'], ...(LEGAL.twTaxId ? [['統一編號', LEGAL.twTaxId]] : []), ['發票', '統一發票，可打統一編號'], ['溝通', '每週視訊會議，平常用 Slack、LINE 或 Email'], ['回覆時間', '1 個工作天內'], ['時差', '香港與台灣沒有時差']],
    },
    own: {
      h: '完成之後，|一切歸你所有', p: '以下四項都會交給你。日後想換廠商或自己接手，也可以順利交接。',
      items: [['程式碼', '專案完成或合作結束時，交付全部原始碼。'], ['資料', '客戶和業務資料屬於你，可以隨時匯出。'], ['帳號', '網域、App Store、Google Play 和雲端帳號，都以你公司名義申請。'], ['文件', '使用說明和系統文件，方便日後維護。']],
    },
    faqH: '開始之前，|客戶常會問', faqMore: '查看全部常見問題',
    faq: [
      ['軟體外包和新創專用外包，|我該選哪一個？', '如果你已經清楚要做什麼，例如把現有流程做成系統，選軟體外包開發，依報價和里程碑進行。如果產品還在驗證、需求每個月都可能改變，選新創專用外包，按月付費、邊做邊調整。'],
      ['可以開立統一發票嗎？', '可以。我們在台灣設有分公司，由台灣分公司簽約、收款，並開立統一發票，可打你的統一編號。'],
      ['費用怎麼計算？', '軟體外包依功能和範圍提供書面報價，列明每一項的時程和費用；新創專用外包依每月投入的開發量訂定月費。兩者都在免費諮詢後以書面提供。'],
      ['我們完全不懂技術，|可以合作嗎？', '可以。我們會用日常用語說明，你只需要告訴我們想解決什麼問題、使用者是誰。'],
    ],
  },
};

export function render(t, x) {
  const { k, c, F } = x; const way = (id, w) => `<div><h3>${c.svc[id][0]}</h3><p class="k b">${w.k}</p><p>${w.p}</p>${list(w.terms, 'df')}${more(w.more, href(k, id))}</div>`;
  const body = `<section class="hero"><div class="w"><h1>${br(t.h1[0])}<br>${br(t.h1[1])}</h1><p>${t.lede}</p><div class="bt">${cta(c.ui.cta, '#enquiry')}${cta(t.see, '#ways', 'g')}</div></div>
<picture><source media="(max-width:999px)" srcset="${src('twhome-m', k)}" width="1200" height="1010"><img class="hi" src="${src('twhome', k)}"${set('twhome', k, 2400, 1600)} sizes="(max-width:1900px) 100vw, 1900px" width="2400" height="1250" alt="${t.pic}" fetchpriority="high"></picture></section>
<p class="w dm mid">${c.ui.shown}</p>
<div class="wt"><section class="sc" id="ways"><div class="w">${sh(t.two.h, t.two.p)}<div class="duo ways2">${way('outsource', t.two.out)}${way('startup', t.two.sub)}</div></div></section></div>
<section class="sc"><div class="w">${sh(t.build.h, t.build.p)}${cols(t.build.items, 3)}</div></section>
${caseBand(k, t.alpha)}
<section class="sc"><div class="w sp"><div><h2>${br(t.sign.h)}</h2><p>${t.sign.p}</p>${more(t.sign.more, href(k, 'legal'))}<br>${more(c.nav.about, href(k, 'about'))}</div>${list(t.sign.rows, 'df')}</div></section>
<div class="wt"><section class="sc"><div class="w">${sh(t.own.h, t.own.p)}${cols(t.own.items, 4)}</div></section></div>
${faq(t.faqH, t.faq, t.faqMore, href(k, 'faq'))}
${enquiry(k, { T: F.form, names: c.svc, services: TW_SERVICES })}`;
  return { title: t.title, description: t.description, form: true, body, ld: [faqLd(t.faq)] };
}
export const ready = ['zh-TW'];
