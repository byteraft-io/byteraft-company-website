// Prices that other Hong Kong companies print on their own pages. This list appears on /pricing/ and nowhere else.
// Every figure was read on the company's page on READ. Read them all again before changing that date.
// [name, legal name, lowest price, highest price or 0, "from" or not, address, what it covers]
// Apps: we publish no price, so we are not in that list; the page says how we quote instead.
export const READ = '2026-12-23';
export const FIRMS = {
  web: { max: 80000, step: 1000, start: 40000, rows: [
    ['HKINT', '', 3800, 0, false, 'https://www.hkint.com.hk/web-design/', { 'zh-Hant': '單語，建議 1 至 5 頁，包首年域名及寄存。雙語 HK$6,800，原創設計連三語 HK$11,800', en: 'One language, about 1 to 5 pages, first-year domain and hosting included. Two languages HK$6,800, original design in three languages HK$11,800' }],
    ['B2A.HK', { 'zh-Hant': '數碼方案有限公司', en: '數碼方案有限公司' }, 4800, 0, false, 'https://www.b2a.hk/chi/website-design-fee', { 'zh-Hant': '三種語言，套用模版，有查詢表格，包首年寄存，其後每月 HK$128', en: 'Three languages on a template, with an enquiry form and first-year hosting, then HK$128 a month' }],
    ['ADWire', '', 8000, 0, true, 'https://adwire.com.hk/services/web/', { 'zh-Hant': '形象或內容網站，5 至 8 頁，域名及寄存另計。中英雙語約 HK$10,000 起', en: 'Company or content site of 5 to 8 pages, domain and hosting extra. Two languages from about HK$10,000' }],
    ['Digital Nova', { 'zh-Hant': 'NovaCore Digital Ltd', en: 'NovaCore Digital Ltd' }, 15000, 0, true, { 'zh-Hant': 'https://www.digitalnovacore.com/zh/services/web-design-hong-kong', en: 'https://www.digitalnovacore.com/services/web-design-hong-kong' }, { 'zh-Hant': '套用範本，4 頁起。專屬設計 HK$30,000 起，多語言 HK$45,000 起', en: 'Template design, 4 pages or more. Custom design from HK$30,000, multilingual from HK$45,000' }],
    ['us', '', 18000],
    ['eMedia Group Limited', '', 80000, 0, true, { 'zh-Hant': 'https://emedia.hk/cn/services/web-development.html', en: 'https://emedia.hk/services/web-development.html' }, { 'zh-Hant': '企業網站，連後台、培訓及 30 天保養。頁數沒有列明', en: 'Corporate site with an admin panel, training and a 30-day warranty. Number of pages not stated' }],
  ] },
  system: { max: 150000, step: 5000, start: 75000, rows: [
    ['Grow IT Solutions Limited', '', 16800, 0, true, 'https://www.growitsolutions.hk/', { 'zh-Hant': '度身訂造的網上系統，包登入、資料庫及管理後台', en: 'Custom web application with login, database and admin panel' }],
    ['ADWire', '', 50000, 0, true, 'https://adwire.com.hk/services/system/', { 'zh-Hant': '系統項目的一般起步價，按功能清單報價，寄存等費用另計', en: 'General starting price for systems, quoted by feature list. Hosting and similar costs extra' }],
    ['So Marketing', '', 60000, 0, true, 'https://somarketing.com.hk/web-design-quote-calculator', { 'zh-Hant': '大型自訂系統的起步價，給有特殊業務流程的企業', en: 'Starting price for a large custom system, for companies with special workflows' }],
    ['us', '', 68000],
    ['Frasertec Limited', '', 80000, 150000, true, { 'zh-Hant': 'https://frasertec.com/zh/services/custom-software-development-hong-kong', en: 'https://frasertec.com/en/services/custom-software-development-hong-kong' }, { 'zh-Hant': '中小企系統的一般起步價，視乎複雜程度', en: 'Typical starting price for an SME system, depending on complexity' }],
  ] },
  app: { max: 300000, step: 10000, start: 100000, rows: [
    ['iGears', { 'zh-Hant': '科擎科技有限公司', en: 'iGears Technology Limited' }, 40000, 100000, false, 'https://www.igears.com.hk/services/mobile-app-development/', { 'zh-Hant': '新 App 的一般價錢，視乎功能、平台及系統整合。保養每年 HK$9,600 起', en: 'Usual price of a new app, by features, platforms and links to other systems. Yearly care from HK$9,600' }],
    ['ADWire', '', 50000, 0, true, 'https://adwire.com.hk/services/system/', { 'zh-Hant': '系統及 App 項目的一般起步價，按功能清單報價', en: 'General starting price for systems and apps, quoted by feature list' }],
    ['Intellipro', { 'zh-Hant': 'Intellipro Solution Limited', en: 'Intellipro Solution Limited' }, 60000, 300000, false, 'https://www.intellipro.hk/mobile-app/', { 'zh-Hant': '手機 App 的一般費用，視乎項目的複雜程度', en: 'Usual cost of a mobile app, depending on complexity' }],
    ['Tectom Limited', '', 100000, 200000, false, 'https://www.tectom.com.hk/about-us/', { 'zh-Hant': '該公司對香港市場的估算，基本 App。複雜的 App 估算為 HK$300,000 至 HK$800,000 以上', en: 'The company’s estimate of the Hong Kong market for a basic app. For complex apps it estimates HK$300,000 to over HK$800,000' }],
    ['Digital Nova', { 'zh-Hant': 'NovaCore Digital Ltd', en: 'NovaCore Digital Ltd' }, 180000, 0, true, { 'zh-Hant': 'https://www.digitalnovacore.com/zh/services/mobile-app-development-in-hong-kong', en: 'https://www.digitalnovacore.com/services/mobile-app-development-in-hong-kong' }, { 'zh-Hant': 'iPhone 和 Android，最多 30 個畫面，連會員登入、推送通知及上架。加上收款、管理後台、中英文及接駁系統，HK$350,000 起', en: 'iPhone and Android, up to 30 screens, with accounts, notifications and store listing. With payments, an admin dashboard, two languages and links to your systems, from HK$350,000' }],
  ] },
};
