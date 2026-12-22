import { POSTS } from './posts/index.mjs';

// Site-wide constants. Every URL the site publishes is derived from here.
export const ORIGIN = 'https://www.byteraft.io';
export const EMAIL = 'hello@byteraft.io';
export const COMPANY = 'Byteraft Limited';
// The company's Chinese name, printed on the Taiwan site beside Byteraft Limited. Empty keeps it off the site:
// fill it in only once it is registered in Taiwan (planned: 拜特羅浮科技有限公司, not registered as of 2026-12-20).
export const COMPANY_ZH = '';

// Registered details printed on the Taiwan site (footer, about, legal and privacy pages, structured data).
// Leave a field empty to keep it off the site; fill it in and rebuild to publish it. Copy them exactly as registered.
export const LEGAL = {
  twBranchName: '', // 台灣分公司登記名稱, e.g. 香港商○○有限公司台灣分公司
  twTaxId: '', // 統一編號 (8 digits)
  twAddress: '', // 分公司登記地址
};
// LINE official account link (https://lin.ee/...). Empty: the site offers email and the enquiry form only.
export const LINE_URL = '';

// One site per market. Hong Kong is the main site at the root (x-default); Taiwan is under /tw/.
// A site with `live: false` is built for local preview only (noindex, not in the sitemap or hreflang); add its folder
// to .gitignore while it is a draft. Each site lists the services it sells: Hong Kong sells six kinds of work,
// Taiwan sells two ways of working (project outsourcing, and a monthly subscription for startups).
export const SITES = {
  hk: { live: true, country: 'HK', countryName: 'Hong Kong', services: ['web', 'apps', 'systems', 'ai', 'training', 'support', 'aicode'], extra: ['orders', 'speed', 'pricing', 'partners', 'legal', 'blog', ...POSTS.map((p) => p.id)] },
  tw: { live: true, country: 'TW', countryName: 'Taiwan', services: ['outsource', 'startup'], extra: ['legal'] },
};

// Hong Kong Traditional Chinese is the primary language and lives at the root. It also claims the generic
// zh-Hant code, so Traditional Chinese readers outside Taiwan (e.g. Macau) land on it.
export const ALL_LANGS = [
  { key: 'zh-Hant', site: 'hk', prefix: '', htmlLang: 'zh-Hant-HK', hreflang: ['zh-HK', 'zh-Hant'], og: 'zh_HK', label: '繁', name: '繁體中文' },
  { key: 'en', site: 'hk', prefix: 'en/', htmlLang: 'en-HK', hreflang: ['en'], og: 'en_GB', label: 'EN', name: 'English' },
  { key: 'zh-Hans', site: 'hk', prefix: 'zh-hans/', htmlLang: 'zh-Hans', hreflang: ['zh-Hans'], og: 'zh_CN', label: '简', name: '简体中文' },
  { key: 'zh-TW', site: 'tw', prefix: 'tw/', htmlLang: 'zh-Hant-TW', hreflang: ['zh-TW'], og: 'zh_TW', label: '繁', name: '繁體中文（台灣）' },
];
// Published languages: the only ones that appear in hreflang, the sitemap, switches and structured data.
export const LANGS = ALL_LANGS.filter((l) => SITES[l.site].live);
export const isLive = (lang) => LANGS.some((l) => l.key === lang);
export const langInfo = (lang) => ALL_LANGS.find((l) => l.key === lang);
// The same page on each published site, in that site's first language (for the region links).
export const siteHome = (site) => ALL_LANGS.find((l) => l.site === site);

// Route ids -> slug (same slug in every language; the language is the prefix).
export const ROUTES = {
  home: '',
  web: 'web-design/',
  apps: 'app-development/',
  systems: 'custom-systems/',
  ai: 'ai-solutions/',
  training: 'ai-training/',
  support: 'it-support/',
  aicode: 'ai-code-review/',
  work: 'work/',
  alpha: 'work/alpha-air/',
  gtmap: 'work/gt-map/',
  about: 'about/',
  contact: 'contact/',
  privacy: 'privacy/',
  legal: 'legal/',
  faq: 'faq/',
  pricing: 'pricing/',
  // Hong Kong only: subcontract work for IT contractors
  partners: 'contractor-partners/',
  orders: 'order-management-system/',
  speed: 'app-performance-optimization/',
  blog: 'blog/',
  ...Object.fromEntries(POSTS.map((p) => [p.id, `blog/${p.slug}/`])),
  // Taiwan only
  outsource: 'software-outsourcing/',
  startup: 'startup-development/',
};
// Case studies kept out of the built site for now (pages, links, sitemap, artwork). Remove an id to publish it again.
export const HIDDEN_CASES = new Set(['gtmap']);
export const CASES = ['alpha', 'gtmap'].filter((id) => !HIDDEN_CASES.has(id));
export const SERVICES = [...new Set(Object.values(SITES).flatMap((s) => s.services))];
export const SERVICE_ICON = { web: 'globe', apps: 'phone', systems: 'layout', ai: 'spark', training: 'teach', support: 'shield', aicode: 'code', outsource: 'code', startup: 'refresh' };
// Pages about one part of a service: page id -> the service it belongs to (breadcrumb and enquiry form).
export const SUBPAGES = { orders: 'systems', speed: 'aicode' };
// Services sold on a language's site, and the routes that site publishes.
export const servicesFor = (lang) => SITES[langInfo(lang).site].services;
const SHARED_ROUTES = ['home', 'work', ...['alpha', 'gtmap'].filter((id) => !HIDDEN_CASES.has(id)), 'about', 'faq', 'contact', 'privacy'];
export const routesFor = (lang) => { const s = SITES[langInfo(lang).site]; return [...SHARED_ROUTES, ...s.services, ...(s.extra || [])]; };
export const hasRoute = (lang, route) => routesFor(lang).includes(route);

export const href = (lang, route) => '/' + langInfo(lang).prefix + ROUTES[route];
export const abs = (lang, route) => ORIGIN + href(lang, route);
// The same page in another language, or that language's home page when its site does not have the page.
export const hrefOr = (lang, route) => href(lang, hasRoute(lang, route) ? route : 'home');
