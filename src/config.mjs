// Site-wide constants. Every URL the site publishes is derived from here.
export const ORIGIN = 'https://www.byteraft.io';
export const EMAIL = 'hello@byteraft.io';
export const COMPANY = 'Byteraft Limited';

// One site per market. Hong Kong is the main site at the root (x-default). Taiwan is prepared under /tw/:
// while `live` is false it is built for local preview only (noindex, gitignored, not in the sitemap or hreflang).
// To launch it: set live: true, delete the /tw/ line in .gitignore, run the build and commit.
export const SITES = {
  hk: { live: true, country: 'HK', countryName: 'Hong Kong' },
  tw: { live: false, country: 'TW', countryName: 'Taiwan' },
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
  work: 'work/',
  alpha: 'work/alpha-air/',
  gtmap: 'work/gt-map/',
  about: 'about/',
  contact: 'contact/',
  privacy: 'privacy/',
};
// Case studies kept out of the built site for now (pages, links, sitemap, artwork). Remove an id to publish it again.
export const HIDDEN_CASES = new Set(['gtmap']);
export const CASES = ['alpha', 'gtmap'].filter((id) => !HIDDEN_CASES.has(id));
export const SERVICES = ['web', 'apps', 'systems', 'ai', 'training', 'support'];
export const SERVICE_ICON = { web: 'globe', apps: 'phone', systems: 'layout', ai: 'spark', training: 'teach', support: 'shield' };

export const href = (lang, route) => '/' + langInfo(lang).prefix + ROUTES[route];
export const abs = (lang, route) => ORIGIN + href(lang, route);
