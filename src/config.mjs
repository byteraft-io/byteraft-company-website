// Addresses, languages, prices and the owner's own details. Every address the site publishes is made from this file.
export const ORIGIN = 'https://www.byteraft.io';
export const EMAIL = 'hello@byteraft.io';
export const COMPANY = 'Byteraft Limited';

/* Fill these in when you have them, then run the build. An empty field stays off the site and leaves no gap. */
export const OWNER = {
  whatsapp: '', // digits with the country code, e.g. '85291234567': adds the button to the header, contact area and phone bar
  formUrl: 'https://docs.google.com/forms/d/e/1FAIpQLScPHRqQqHtrP6vbDsDFCPj69uNRB9m8x53FAbUtlVjZDpcuQw/formResponse', // where the enquiry form sends: the Google Form 網站查詢 in the company's Google Workspace, in the way it9.uk uses. Empty: the visitor sends the finished enquiry from their own email
  formFields: { name: 'entry.1704124884', org: 'entry.1488138880', email: 'entry.1522379138', phone: 'entry.553043312', need: 'entry.743869629', message: 'entry.1463897155', page: 'entry.1828374182' }, // the boxes of that form: 姓名, 公司或機構, 電郵, 電話或 WhatsApp, 想了解的服務, 內容, 由哪一頁送出
  reply: { 'zh-Hant': '一個工作天', 'zh-Hans': '一个工作日', en: 'one working day', 'zh-TW': '1 個工作天' }, // how fast we promise to answer (the owner's answer of 24 December 2026): the enquiry forms and the contact page say so. Empty: they only say that we reply
  phone: '', // e.g. '+852 2123 4567'
  brNumber: '', // business registration number
  address: { 'zh-Hant': '', en: '' },
  people: [], // [{ name: { 'zh-Hant': '', en: '' }, role: { 'zh-Hant': '', en: '' }, photo: 'people/name.jpg' }]
};

/* Taiwan: registered details, printed on the Taiwan pages only. Copy them exactly as registered. */
export const COMPANY_ZH = ''; // the company's Chinese name, once it is registered
export const LEGAL = {
  twBranchName: '', // 台灣分公司登記名稱
  twTaxId: '', // 統一編號 (8 digits)
  twAddress: '', // 分公司登記地址
};
export const LINE_URL = ''; // LINE official account link (https://lin.ee/...)

/* The three public starting prices, in HK$. They are printed from here everywhere on the site. */
export const PRICES = { web: 18000, system: 68000, review: 4800 };
export const money = (n) => n.toLocaleString('en-US');

// Hong Kong Traditional Chinese is the main language and lives at the root. It also claims the general zh-Hant code,
// so readers of Traditional Chinese outside Taiwan land on it. Taiwan is a separate site with its own two services.
export const LANGS = [
  { key: 'zh-Hant', site: 'hk', prefix: '', html: 'zh-Hant-HK', hreflang: ['zh-HK', 'zh-Hant'], og: 'zh_HK', label: '繁', name: '繁體中文' },
  { key: 'en', site: 'hk', prefix: 'en/', html: 'en-HK', hreflang: ['en'], og: 'en_GB', label: 'EN', name: 'English' },
  { key: 'zh-Hans', site: 'hk', prefix: 'zh-hans/', html: 'zh-Hans', hreflang: ['zh-Hans'], og: 'zh_CN', label: '简', name: '简体中文' },
  { key: 'zh-TW', site: 'tw', prefix: 'tw/', html: 'zh-Hant-TW', hreflang: ['zh-TW'], og: 'zh_TW', label: '繁', name: '繁體中文（台灣）' },
];
export const lang = (key) => LANGS.find((l) => l.key === key);

// Page id -> address. The same in every language; the language is the prefix.
export const ROUTES = {
  home: '',
  services: 'services/',
  web: 'web-design/',
  systems: 'custom-systems/',
  orders: 'order-management-system/',
  crm: 'customer-management-system/',
  apps: 'app-development/',
  ai: 'ai-solutions/',
  training: 'ai-training/',
  aicode: 'ai-code-review/',
  speed: 'app-performance-optimization/',
  support: 'it-support/',
  pricing: 'pricing/',
  work: 'work/',
  alpha: 'work/alpha-air/',
  about: 'about/',
  partners: 'contractor-partners/',
  contact: 'contact/',
  faq: 'faq/',
  blog: 'blog/',
  privacy: 'privacy/',
  legal: 'legal/',
  // Taiwan only
  outsource: 'software-outsourcing/',
  startup: 'startup-development/',
};
const TW = ['home', 'outsource', 'startup', 'work', 'alpha', 'about', 'faq', 'contact', 'privacy', 'legal'];
const HK = Object.keys(ROUTES).filter((r) => !['outsource', 'startup'].includes(r));
export const hasRoute = (key, route) => (route in ROUTES) && (lang(key).site === 'tw' ? TW : HK).includes(route);
export const href = (key, route) => { const [r, hash] = route.split('#'); return '/' + lang(key).prefix + ROUTES[r] + (hash ? '#' + hash : ''); };
export const abs = (key, route) => ORIGIN + href(key, route);

// The services menu: what the visitor wants, the service, then the special case of that service.
export const MENU = [
  { id: 'new', items: [{ id: 'web', price: 'web' }, { id: 'systems', kids: [{ id: 'orders', price: 'system' }, { id: 'crm' }] }, { id: 'apps' }] },
  { id: 'use', items: [{ id: 'ai' }, { id: 'training' }] },
  { id: 'care', items: [{ id: 'aicode', price: 'review', kids: [{ id: 'hosting', to: 'aicode#hosting' }, { id: 'speed' }] }, { id: 'support' }] },
];
export const TW_SERVICES = ['outsource', 'startup'];
// Services a visitor can tick in the enquiry form.
export const FORM_SERVICES = ['web', 'systems', 'apps', 'ai', 'training', 'aicode', 'support'];
