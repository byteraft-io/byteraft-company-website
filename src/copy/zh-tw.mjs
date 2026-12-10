// Taiwan site (/tw/): copy that is rewritten rather than converted from the Hong Kong text.
// Everything else is generated from zh-hant.mjs by OpenCC + TW_WORDS in build.mjs (see zh-tw.generated.json).
// Values replace the generated ones; a function receives the generated value and returns the new one.
// Facts to keep true: the team is in Hong Kong and works with Taiwan clients remotely; no Taiwan office or address.

const replaceFaq = (q, a) => (faq) => faq.map((item) => (item[0].startsWith(q) ? [item[0], a] : item));

export default {
  org: {
    description: 'Byteraft 是來自香港的軟體團隊，為台灣中小企業、社會企業及非營利組織提供網站設計、App 與系統開發、AI 導入、AI 教育訓練和 IT 維護。',
  },

  services: {
    web: { page: {
      title: '網站設計公司｜中小企業形象網站設計與架設、RWD 響應式網站｜Byteraft',
      description: 'Byteraft 為台灣中小企業與社會企業設計形象網站：RWD 手機版清楚易用、中英文版本、線上預約與洽詢表單、基本 SEO 設定，上線後提供網站代管與維護。首次諮詢免費，提供書面報價。',
    } },
    apps: { page: {
      title: 'APP 開發｜iOS 與 Android 手機 App 客製化開發｜Byteraft',
      description: '為台灣中小企業與組織開發 iOS 與 Android App：會員、預約、訂購與內部作業 App，包括管理後台、上架和維護。程式碼歸你所有。首次諮詢免費。',
    } },
    systems: { page: {
      title: '客製化系統開發｜預約、庫存、CRM 與後台管理系統｜Byteraft',
      description: '依照台灣中小企業的作業流程客製化系統：線上預約系統、庫存與訂單管理、CRM 客戶管理、內部簽核與報表，取代 Excel 和人工記錄。首次諮詢免費。',
    } },
    ai: { page: {
      title: '中小企業 AI 導入｜LINE AI 客服、文件自動化與 AI 系統整合｜Byteraft',
      description: '協助台灣中小企業導入實用的 AI：LINE 與網站 AI 客服、單據和文件自動處理、內部知識搜尋，以及在現有系統加入 AI 功能。先小規模試行，再決定是否全面使用。',
    } },
    training: { page: {
      title: 'AI 教育訓練與企業內訓工作坊｜中小企業、社會企業與 NPO｜Byteraft',
      description: 'Byteraft 為台灣中小企業、社會企業與非營利組織規劃 AI 教育訓練：用組織自己的工作例子，教同仁安全、有效地使用 ChatGPT 等生成式 AI 工具，並留下可重複使用的提示詞範本和使用指引。',
    } },
    support: { page: {
      title: 'IT 委外與系統維護｜中小企業網站代管、備份與雲端管理｜Byteraft',
      description: '為沒有 IT 人員的台灣中小企業提供 IT 維護：網站與系統代管、定期備份、安全更新、監控、雲端設定與問題處理，也提供 DevOps 服務。維護範圍清楚寫在合約內。',
    } },
  },

  home: {
    title: '網站設計、APP 與系統開發｜中小企業 AI 導入與 IT 維護｜Byteraft',
    description: 'Byteraft 為台灣中小企業與社會企業提供網站設計、App 與系統開發、AI 導入、AI 教育訓練和 IT 維護。從需求分析、設計、開發到上線後的維護，由同一個團隊負責。首次諮詢免費。',
    lede: 'Byteraft 為台灣中小企業和社會企業提供網站設計、App 與系統開發、AI 導入和 IT 維護。從了解需求、設計、開發到上線後的維護，都由同一個團隊負責。',
    faq: replaceFaq('你們在哪裡', '我們的團隊在香港，與台灣客戶主要透過視訊會議和電子郵件合作。香港和台灣沒有時差，溝通時間和本地團隊一樣。'),
  },

  footer: {
    about: 'Byteraft 是來自香港的軟體團隊，為台灣中小企業、社會企業及非營利組織提供網站設計、App 與系統開發、AI 導入、AI 教育訓練和 IT 維護。',
    place: '香港',
  },

  pages: {
    work: {
      title: '開發案例｜網站、App 與系統開發專案｜Byteraft',
    },
    about: {
      title: '關於我們｜Byteraft｜來自香港的軟體開發團隊',
      description: 'Byteraft 是來自香港的小型軟體團隊，負責 DevOps、前端、後端及手機 App 開發，從設計、開發到上線後的伺服器管理都由同一個團隊完成，透過線上方式與台灣客戶合作。',
      lede: 'Byteraft 是來自香港的小型軟體團隊，透過線上方式與台灣客戶合作。我們刻意保持小規模：你接觸到的人，就是實際負責你專案的人。',
      facts: (facts) => facts.map(([k, v]) => (k === '所在地' ? ['團隊所在地', '香港（與台灣客戶線上合作）'] : [k, v])),
    },
    contact: {
      title: '聯絡我們｜免費諮詢｜Byteraft',
      description: '聯絡 Byteraft 安排免費諮詢：網站設計、App 與系統開發、AI 導入、AI 教育訓練及 IT 維護。電子郵件 hello@byteraft.io。',
      next: (next) => next.map(([h, p]) => (h === '免費諮詢' ? [h, '以視訊會議或電話了解你的業務和需求，給你初步建議。'] : [h, p])),
    },
  },
};
