// Site-wide constants. Every URL the site publishes is derived from here.
export const ORIGIN = 'https://www.byteraft.io';
export const EMAIL = 'hello@byteraft.io';
export const COMPANY = 'Byteraft Limited';

// Traditional Chinese is the primary language and lives at the root.
export const LANGS = [
  { key: 'zh-Hant', prefix: '', htmlLang: 'zh-Hant-HK', hreflang: ['zh-HK', 'zh-Hant'], og: 'zh_HK', label: '繁', name: '繁體中文' },
  { key: 'en', prefix: 'en/', htmlLang: 'en', hreflang: ['en'], og: 'en_GB', label: 'EN', name: 'English' },
  { key: 'zh-Hans', prefix: 'zh-hans/', htmlLang: 'zh-Hans', hreflang: ['zh-Hans'], og: 'zh_CN', label: '简', name: '简体中文' },
];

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

export const href = (lang, route) => '/' + LANGS.find((l) => l.key === lang).prefix + ROUTES[route];
export const abs = (lang, route) => ORIGIN + href(lang, route);
