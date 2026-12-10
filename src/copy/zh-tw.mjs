// Taiwan site (/tw/): copy that is rewritten rather than converted from the Hong Kong text.
// Everything else is generated from zh-hant.mjs by OpenCC + TW_WORDS in build.mjs (see zh-tw.generated.json).
// Values replace the generated ones; a function receives the generated value and returns the new one.
// Facts to keep true: the team is in Hong Kong and works with Taiwan clients remotely; no Taiwan office or address.
// Titles and descriptions follow the Taiwan keyword research of 2026-12-11 (網頁設計／形象網站, APP 開發, 客製化系統開發,
// AI 導入, 企業 AI 課程／內訓, 網站代管與系統維護, IT 委外).

const replaceFaq = (q, a) => (faq) => faq.map((item) => (item[0].startsWith(q) ? [item[0], a] : item));

export default {
  org: {
    description: 'Byteraft 是來自香港的軟體團隊，為台灣中小企業、社會企業及非營利組織提供網頁設計、APP 與系統開發、AI 導入、AI 課程和 IT 維護。',
  },

  services: {
    web: { page: {
      title: '網頁設計與形象網站架設｜RWD 響應式公司官網、中英文網站｜Byteraft',
      description: '為中小企業設計與架設形象網站：RWD 響應式版面、中英文版本、線上預約與洽詢表單、基本 SEO 設定，上線後可代管與維護，依需求提供書面報價。',
    } },
    apps: { page: {
      title: 'APP 開發與設計｜iOS、Android 客製化 APP 外包開發｜Byteraft',
      description: '為中小企業與組織開發 iOS、Android APP：會員、預約、訂購與內部作業 APP，連同管理後台、上架與後續維護一起負責。原始碼歸你所有。',
    } },
    systems: { page: {
      title: '客製化系統開發｜預約系統、進銷存、CRM 與後台管理系統｜Byteraft',
      description: '依照你的作業流程開發客製化系統：線上預約、進銷存與訂單管理、CRM 客戶管理、簽核與報表，取代 Excel 與人工紀錄；可串接既有系統、分階段開發。',
      h1: '客製化系統開發：依照你的工作方式設計',
    } },
    ai: { page: {
      title: '中小企業 AI 導入｜LINE AI 客服、文件自動化與系統串接｜Byteraft',
      description: '協助台灣中小企業導入實用的 AI：LINE 官方帳號與網站 AI 客服、單據與文件自動化、內部知識庫查詢，以及在現有系統加入 AI 功能。先小規模試行，再決定是否擴大。',
    } },
    training: { page: {
      title: '企業 AI 課程與內訓工作坊｜中小企業、社會企業與 NPO｜Byteraft',
      description: '為中小企業、社會企業與非營利組織規劃 AI 教育訓練：以組織自己的工作為例，帶同仁安全、有效地使用生成式 AI 工具，課後留下提示詞範本與使用守則。',
    } },
    support: { page: {
      title: '網站代管與系統維護｜IT 委外：備份、安全更新與監控｜Byteraft',
      description: '給沒有資訊人員的中小企業：網站與系統代管、定期備份、安全性更新、主機監控與問題處理，全程遠端進行；維護範圍寫進合約。',
    } },
  },

  home: {
    title: '網頁設計、APP 與系統開發｜中小企業 AI 導入與網站維護｜Byteraft',
    description: '來自香港的軟體團隊，以線上協作服務台灣中小企業、社會企業與非營利組織：網頁設計、APP 開發、客製化系統、AI 導入、AI 課程與網站代管維護，由同一團隊負責到底。',
    lede: 'Byteraft 為台灣中小企業和社會企業提供網頁設計、APP 與系統開發、AI 導入和 IT 維護。從了解需求、設計、開發到上線後的維護，都由同一個團隊負責。',
    faq: replaceFaq('你們在哪裡', '我們的團隊在香港，與台灣客戶主要透過視訊會議和 Email 合作。香港和台灣沒有時差，溝通時間和本地團隊一樣。'),
  },

  footer: {
    about: 'Byteraft 是來自香港的軟體團隊，為台灣中小企業、社會企業及非營利組織提供網頁設計、APP 與系統開發、AI 導入、AI 課程和 IT 維護。',
  },

  // Applied by build.mjs while GT Map is hidden (they replace the work-page text there).
  gtmapHidden: {
    workDescription: 'Byteraft 的網站、APP 與客製化系統開發案例：為英國 IT9 開發的公車自動報站系統 Alpha AIR，包括車上設備、司機操作螢幕、乘客顯示螢幕和雲端後台。',
  },

  pages: {
    work: {
      title: '開發案例｜網頁設計、APP 與客製化系統作品實績｜Byteraft',
    },
    about: {
      title: '關於我們｜來自香港的軟體開發團隊，遠端服務台灣客戶｜Byteraft',
      description: 'Byteraft 是來自香港的小型軟體團隊，涵蓋前端、後端、APP 與 DevOps，透過視訊會議與線上協作服務台灣客戶，從設計、開發到上線維護由同一團隊負責。',
      lede: 'Byteraft 是來自香港的小型軟體團隊，透過線上方式與台灣客戶合作。我們刻意保持小規模：你接觸到的人，就是實際負責你專案的人。',
      facts: (facts) => facts.map(([k, v]) => (k === '所在地' ? ['團隊所在地', '香港（與台灣客戶線上合作）'] : [k, v])),
    },
    contact: {
      title: '聯絡我們｜網站、APP、系統開發與 AI 導入專案洽詢｜Byteraft',
      description: '填寫線上洽詢表單或來信 hello@byteraft.io，簡單說明需求。我們會以 Email 回覆，並安排線上會議討論細節。首次諮詢免費。',
      next: (next) => next.map(([h, p]) => (h === '免費諮詢' ? [h, '以視訊會議或電話了解你的業務和需求，給你初步建議。'] : [h, p])),
    },
    privacy: {
      title: '隱私政策與個資告知｜Byteraft',
      description: 'Byteraft 網站的隱私政策與個人資料蒐集告知：不使用追蹤工具、分析工具或 Cookie；洽詢表單只會開啟你自己的電子郵件程式。',
      h1: '隱私政策',
      body: (body) => body.replace(/<h2>洽詢<\/h2>/, `<h2>個人資料蒐集告知</h2><p>依《個人資料保護法》第 8 條，當你來信或透過洽詢表單寫信給我們時，我們告知以下事項：</p><ul><li><b>蒐集者：</b>Byteraft Limited（香港公司）。</li><li><b>目的：</b>回覆你的洽詢、提供報價，以及在合作時提供服務。</li><li><b>個人資料類別：</b>你在信中提供的姓名、Email、公司或組織名稱，以及需求內容。</li><li><b>利用期間、地區、對象及方式：</b>在回覆洽詢及履行服務所需期間內保存；資料於香港處理，並儲存在我們使用的電子郵件服務；只由 Byteraft 團隊以電子方式使用，不會出售或提供給第三方。</li><li><b>你的權利：</b>你可以來信要求查詢、閱覽、製給複製本、補充或更正、停止蒐集處理或利用，以及刪除你的個人資料。</li><li><b>不提供的影響：</b>如果你不提供聯絡方式，我們將無法回覆你的洽詢。</li></ul><h2>洽詢</h2>`),
    },
  },
};
