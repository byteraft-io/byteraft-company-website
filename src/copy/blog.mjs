// Words around the articles. The articles themselves are in src/posts/.
export default {
  'zh-Hant': {
    title: 'Blog｜網站、系統和 AI 的收費比較及檢查清單｜Byteraft',
    description: '寫給香港公司的比較、收費和檢查清單：網站、訂單系統、CRM、WhatsApp、AI 工具和手機 App，價錢附官方來源和核對日期。',
    h1: 'Blog', sub: '收費比較、選購指南和檢查清單',
    lede: '每篇文章只寫給一類讀者。老闆和經理看的，不用技術詞語；IT 同事和開發者看的，附程式碼和測試結果。',
    first: { owner: '老闆和經理，|由這裏看起', tech: 'IT 同事和開發者，|由這裏看起' },
    who: { owner: '老闆、經理', tech: 'IT、開發' },
    topics: { cost: ['價錢', '買現成，還是訂造'], shop: ['網店', '網上生意和存貨'], talk: ['客服', 'WhatsApp、預約和自動回覆'], site: ['網站', '建站、保養和搬遷'], office: ['用 AI', '在公司用 AI'], made: ['安全', '用 AI 寫好的系統，|公開之前'], apps: ['App', 'App 開發和網站速度'], books: ['會計', '會計、單據和 ERP'] },
    index: '目錄', indexEn: 'INDEX', cols: ['編號', '題目', '內容', '讀者'], tabs: '按類別', soon: '準備中',
    by: '撰文', published: '發布', checked: '資料核對', reader: '讀者', topic: '類別', toc: '內容', sources: '資料來源', count: '{n} 項', next: '接着看', service: '相關服務', table: '表', code: '程式碼',
    ask: { owner: ['不肯定公司適合哪一種？', '用幾句話說明你的情況，我們會先建議，再談報價。'], tech: ['想有人再看一次？', '說明系統用甚麼寫成、放在哪裏，我們會先告訴你可以檢查甚麼。'] },
  },
  en: {
    title: 'Blog | Prices, comparisons and checklists for Hong Kong companies | Byteraft',
    description: 'Comparisons, costs and checklists for Hong Kong companies: websites, order systems, CRM, WhatsApp, AI tools and apps, with official sources and the date we checked them.',
    h1: 'Blog', sub: 'Comparisons, costs and checklists',
    lede: 'Each article is written for one reader. Owners and managers get no technical words. IT people and developers get the code and the test results.',
    first: { owner: 'Owners and managers:|start here', tech: 'IT people and developers:|start here' },
    who: { owner: 'Owners', tech: 'Technical' },
    topics: { cost: ['Prices', 'Buy it or have it built'], shop: ['Selling', 'Online shops and stock'], talk: ['Replies', 'WhatsApp, bookings and automatic answers'], site: ['Websites', 'Building, moving and looking after one'], office: ['Using AI', 'AI in the office'], made: ['Safety', 'Before an AI-built system goes live'], apps: ['Apps', 'Building apps, and speed'], books: ['Accounting', 'Accounts, paperwork and ERP'] },
    index: 'Index', indexEn: '', cols: ['No.', 'Title', 'What it settles', 'For'], tabs: 'By topic', soon: 'Coming',
    by: 'Written by', published: 'Published', checked: 'Facts checked', reader: 'For', topic: 'Topic', toc: 'Contents', sources: 'Sources', count: '{n} in all', next: 'Read next', service: 'Related service', table: 'Table', code: 'Code',
    ask: { owner: ['Not sure which one suits your company?', 'Describe your situation in a few sentences. We give advice first and a price second.'], tech: ['Want a second pair of eyes?', 'Tell us what it is built with and where it runs, and we will say what we can check.'] },
  },
};
export const day = (iso, key) => { const [y, m, d] = iso.split('-').map(Number); return key === 'en' ? `${d} ${['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'][m - 1]} ${y}` : `${y} 年 ${m} 月 ${d} 日`; };
