// Page shell: <head> with SEO metadata, header with navigation, footer.
import { LANGS, ALL_LANGS, SITES, ORIGIN, EMAIL, COMPANY, COMPANY_ZH, LEGAL, SERVICE_ICON, href, hrefOr, abs, HIDDEN_CASES, isLive, langInfo, siteHome, servicesFor, hasRoute } from './config.mjs';
import { icon, mark } from './icons.mjs';

export const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const strip = (s) => String(s).replace(/<[^>]+>/g, '');

const ogImage = { 'zh-Hant': 'og-zh-hant.png', en: 'og-en.png', 'zh-Hans': 'og-zh-hans.png', 'zh-TW': 'og-zh-tw.png' };
const liveSites = Object.entries(SITES).filter(([, s]) => s.live).map(([, s]) => s);

function orgLd(t, lang) {
  return {
    '@type': ['Organization', 'ProfessionalService'],
    '@id': ORIGIN + '/#org',
    name: COMPANY,
    alternateName: langInfo(lang).site === 'tw' && COMPANY_ZH ? ['Byteraft', COMPANY_ZH] : 'Byteraft',
    url: ORIGIN + '/',
    logo: ORIGIN + '/assets/logo.png',
    image: ORIGIN + '/assets/' + ogImage[lang],
    email: EMAIL,
    description: t.org.description,
    address: { '@type': 'PostalAddress', addressRegion: 'Hong Kong', addressCountry: 'HK' },
    areaServed: liveSites.map((s) => ({ '@type': 'Country', name: s.countryName })),
    knowsLanguage: LANGS.map((l) => l.htmlLang),
    contactPoint: { '@type': 'ContactPoint', email: EMAIL, contactType: 'customer service', availableLanguage: ['Chinese', 'English'] },
    makesOffer: servicesFor(lang).map((id) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: t.services[id].name, url: abs(lang, id) } })),
    // The Taiwan branch, once its registered details are filled in (config.mjs LEGAL).
    ...(langInfo(lang).site === 'tw' && LEGAL.twBranchName ? { subOrganization: {
      '@type': 'Organization', name: LEGAL.twBranchName, parentOrganization: { '@id': ORIGIN + '/#org' },
      ...(LEGAL.twTaxId ? { taxID: LEGAL.twTaxId } : {}),
      address: { '@type': 'PostalAddress', addressCountry: 'TW', ...(LEGAL.twAddress ? { streetAddress: LEGAL.twAddress } : {}) },
    } } : {}),
  };
}

export function head(t, lang, route, page) {
  const L = langInfo(lang);
  const canonical = abs(lang, route);
  // Draft languages (an unlaunched site) are built for preview only: noindex and no hreflang links.
  // Alternates are the published languages that have this page; a page only one site has gets none.
  const draft = !isLive(lang);
  const altLangs = draft ? [] : LANGS.filter((l) => hasRoute(l.key, route));
  const alts = altLangs.length < 2 ? [] : altLangs.flatMap((l) => l.hreflang.map((h) => `<link rel="alternate" hreflang="${h}" href="${abs(l.key, route)}">`));
  if (alts.length && hasRoute('zh-Hant', route)) alts.push(`<link rel="alternate" hreflang="x-default" href="${abs('zh-Hant', route)}">`);
  const graph = [orgLd(t, lang), { '@type': 'WebSite', '@id': ORIGIN + '/#website', url: ORIGIN + '/', name: 'Byteraft', publisher: { '@id': ORIGIN + '/#org' }, inLanguage: L.htmlLang }];
  if (page.crumbs) {
    graph.push({
      '@type': 'BreadcrumbList',
      itemListElement: page.crumbs.map((c, i) => ({ '@type': 'ListItem', position: i + 1, name: strip(c.label), item: abs(lang, c.route) })),
    });
  }
  if (page.ld) graph.push(...page.ld);
  const ld = JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }).replace(/</g, '\\u003c');
  const redirect = route === 'home' && lang === 'zh-Hant'
    ? `<script>(function(){var m=/[?&]lang=([^&]+)/.exec(location.search);if(!m)return;var v=decodeURIComponent(m[1]).toLowerCase();if(v==='en')location.replace('/en/'+location.hash);else if(v==='zh-hans')location.replace('/zh-hans/'+location.hash);})();</script>`
    : '';
  return `<!DOCTYPE html>
<html lang="${L.htmlLang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(page.title)}</title>
<meta name="description" content="${esc(page.description)}">
${draft ? '<meta name="robots" content="noindex, nofollow">\n' : ''}<link rel="canonical" href="${canonical}">
${alts.join('\n')}
<meta name="theme-color" content="#0d3b34">
<meta property="og:type" content="${page.article ? 'article' : 'website'}">${page.article ? `\n<meta property="article:published_time" content="${page.article.date}">\n<meta property="article:modified_time" content="${page.article.updated}">` : ''}
<meta property="og:site_name" content="Byteraft">
<meta property="og:url" content="${canonical}">
<meta property="og:title" content="${esc(page.ogTitle || page.title)}">
<meta property="og:description" content="${esc(page.description)}">
<meta property="og:image" content="${ORIGIN}/assets/${ogImage[lang]}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:locale" content="${L.og}">
${altLangs.filter((l) => l.key !== lang).map((l) => `<meta property="og:locale:alternate" content="${l.og}">`).join('\n')}
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="icon" href="/favicon-32.png" sizes="32x32" type="image/png">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
<link rel="preload" href="/assets/fonts/display-latin.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/assets/site.css?v=${page.version}">
<script type="application/ld+json">${ld}</script>
${redirect}
</head>`;
}

export function header(t, lang, route) {
  const cur = (r) => (r === route ? ' aria-current="page"' : '');
  const services = servicesFor(lang);
  const svc = services.map((id) => `<a href="${href(lang, id)}"${cur(id)}><span class="ic">${icon(SERVICE_ICON[id])}</span><span><b>${t.services[id].name}</b><span>${t.services[id].short}</span></span></a>`).join('');
  const L = langInfo(lang);
  const siteLangs = ALL_LANGS.filter((l) => l.site === L.site && (isLive(l.key) || l.key === lang));
  const langSwitch = (extra = '') => siteLangs.length < 2 ? '' : `<nav class="lang" aria-label="${t.ui.language}"${extra}>${siteLangs.map((l) => `<a href="${href(l.key, route)}" hreflang="${l.htmlLang}" lang="${l.htmlLang}"${l.key === lang ? ' aria-current="true"' : ''} title="${l.name}">${l.label}</a>`).join('')}</nav>`;
  // Region switch: every launched site (plus this one, if it is a draft), always in the same order. Links go to the
  // same page on the other site, or to its home page when that site does not have the page.
  const sites = Object.entries(SITES).filter(([id, s]) => s.live || id === L.site);
  const regionSwitch = sites.length < 2 ? '' : `<nav class="lang rsw" aria-label="${t.footer.region}"><span class="rsw-ic" aria-hidden="true">${icon('pin')}</span>${sites.map(([id]) => {
    const name = t.footer.sites[id];
    const label = (t.ui.regions && t.ui.regions[id]) || name;
    const aria = label === name ? '' : ` aria-label="${name}"`;
    if (id === L.site) return `<a href="${href(lang, route)}" aria-current="true" title="${name}"${aria}>${label}</a>`;
    const r = siteHome(id);
    return `<a href="${hrefOr(r.key, route)}" hreflang="${r.htmlLang}" title="${name}"${aria}>${label}</a>`;
  }).join('')}</nav>`;
  const mItems = services.map((id) => `<a href="${href(lang, id)}">${t.services[id].name}${icon('arrow')}</a>`).join('');
  // Two services fit in the bar as plain links; six go in a menu, with AI training also on the bar.
  const isWork = route === 'work' || route === 'alpha' || route === 'gtmap';
  const navLinks = services.length <= 2
    ? `${services.map((id) => `<a href="${href(lang, id)}"${cur(id)}>${t.services[id].navName || t.services[id].name}</a>`).join('')}
      <a href="${href(lang, 'work')}"${isWork ? ' aria-current="page"' : ''}>${t.nav.work}</a>`
    : `<div class="dd"><button type="button" aria-expanded="false" aria-controls="dd-services">${t.nav.services}${icon('chevron')}</button><div class="dd-panel" id="dd-services">${svc}</div></div>
      <a href="${href(lang, 'work')}"${isWork ? ' aria-current="page"' : ''}>${t.nav.work}</a>
      <a href="${href(lang, 'training')}"${cur('training')}>${t.nav.training}</a>`;
  return `<a class="skip" href="#main">${t.ui.skip}</a>
<header class="site-head" id="top">
  <div class="wrap head-in">
    <a class="brand" href="${href(lang, 'home')}" aria-label="Byteraft ${t.ui.home}"><span class="mark">${mark}</span><span class="word">Byteraft</span></a>
    <nav class="nav" aria-label="${t.ui.mainNav}">
      ${navLinks}
      <a href="${href(lang, 'about')}"${cur('about')}>${t.nav.about}</a>${hasRoute(lang, 'blog') ? `
      <a href="${href(lang, 'blog')}"${cur('blog')}>${t.nav.blog}</a>` : ''}
    </nav>
    <div class="head-tools">
      ${regionSwitch}${langSwitch()}
      <a class="btn btn-primary btn-sm" href="${href(lang, 'contact')}">${t.ui.cta}</a>
    </div>
    <details class="mnav">
      <summary aria-label="${t.ui.menu}"><span class="i-open">${icon('menu')}</span><span class="i-close">${icon('close')}</span></summary>
      <div class="mnav-panel">
        <h2>${t.nav.services}</h2>
        ${mItems}
        <h2>Byteraft</h2>
        <a href="${href(lang, 'work')}">${t.nav.work}${icon('arrow')}</a>
        <a href="${href(lang, 'about')}">${t.nav.about}${icon('arrow')}</a>
        ${hasRoute(lang, 'blog') ? `<a href="${href(lang, 'blog')}">${t.nav.blog}${icon('arrow')}</a>` : ''}
        <a href="${href(lang, 'contact')}">${t.nav.contact}${icon('arrow')}</a>
        <a class="btn btn-primary" href="${href(lang, 'contact')}">${t.ui.cta}</a>
        ${regionSwitch || siteLangs.length > 1 ? `<div class="mnav-tools">${regionSwitch}${langSwitch()}</div>` : ''}
      </div>
    </details>
  </div>
</header>`;
}

export function footer(t, lang, route) {
  const year = 2026;
  const L = langInfo(lang);
  const siteLangs = ALL_LANGS.filter((l) => l.site === L.site && (isLive(l.key) || l.key === lang));
  // Region links: other launched sites (and, on a draft page, the way back to the live site).
  const regions = Object.entries(SITES).filter(([id, s]) => id !== L.site && (s.live || !isLive(lang))).map(([id]) => siteHome(id));
  const regionLinks = regions.length ? `<span class="region">${t.footer.region}${lang === 'en' ? ': ' : '：'}<a href="${href(L.key, route)}" aria-current="true">${t.footer.sites[L.site]}</a>${regions.map((r) => ` · <a href="${hrefOr(r.key, route)}" hreflang="${r.htmlLang}" lang="${r.htmlLang}">${t.footer.sites[r.site]}</a>`).join('')}</span>` : '';
  // Taiwan: the branch's registered name, tax ID and address, as far as they are filled in (config.mjs LEGAL).
  const legalLine = L.site === 'tw' ? [LEGAL.twBranchName, LEGAL.twTaxId && `${t.legal.taxId} ${LEGAL.twTaxId}`, LEGAL.twAddress].filter(Boolean).join(' · ') : '';
  const list = (items) => `<ul>${items.map(([r, label]) => `<li><a href="${href(lang, r)}">${label}</a></li>`).join('')}</ul>`;
  return `<footer class="site-foot">
  <div class="wrap foot-grid">
    <div class="foot-about">
      <a class="brand" href="${href(lang, 'home')}"><span class="mark">${mark}</span><span class="word">Byteraft</span></a>
      <p>${t.footer.about}</p>
      <p><a href="mailto:${EMAIL}">${EMAIL}</a></p>
    </div>
    <div><h2>${t.nav.services}</h2>${list(servicesFor(lang).map((id) => [id, t.services[id].name]))}</div>
    <div><h2>${t.nav.work}</h2>${list([['alpha', 'Alpha AIR'], ['gtmap', t.cases.gtmap.name], ['work', t.footer.allWork]].filter(([r]) => !HIDDEN_CASES.has(r)))}</div>
    <div><h2>Byteraft</h2>${list([['about', t.nav.about], ['pricing', t.pages.pricing.navLabel], ['blog', t.nav.blog], ['partners', t.pages.partners.navLabel], ['faq', t.pages.faq.navLabel], ['contact', t.nav.contact], ['privacy', t.footer.privacy], ['legal', t.footer.legal]].filter(([r]) => hasRoute(lang, r)))}</div>
  </div>
  <div class="wrap foot-bottom">
    <span>© ${year} ${t.footer.owner || `${COMPANY}. ${t.footer.place}`}${legalLine ? `<br>${legalLine}` : ''}</span>
    <span class="foot-links">${siteLangs.length > 1 ? `<span>${siteLangs.map((l) => `<a href="${href(l.key, route)}" lang="${l.htmlLang}">${l.name}</a>`).join(' · ')}</span>` : ''}${regionLinks}</span>
  </div>
</footer>`;
}

export function shell(t, lang, route, page, body) {
  return `${head(t, lang, route, page)}
<body>
${header(t, lang, route)}
<main id="main">
${body}
</main>
${footer(t, lang, route)}
<script src="/assets/site.js?v=${page.version}" defer></script>
</body>
</html>
`;
}
