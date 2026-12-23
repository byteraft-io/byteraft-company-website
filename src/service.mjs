// What the inner pages have in common: the top, the band with the price, the articles about a service.
import { PRICES, money, href } from './config.mjs';
import { br, nobr } from './lib/html.mjs';
import { cta, img, rows, list, sh } from './parts.mjs';

/** Where you are, the name of the page in large type, what it is for, and a picture that fades into the page. */
export const top = ({ k, c }, { trail = [], name, line, lede, acts = '', pic, alt, note, size = [1760, 1320] }) => `<section class="top${pic ? ' pic' : ''}"><div class="w"><div class="tt"><nav class="crumb" aria-label="${c.ui.crumbs}"><ol>${[['home', c.ui.home], ...trail].map(([r, n]) => `<li><a href="${href(k, r)}">${n}</a></li>`).join('')}<li aria-current="page">${nobr(name)}</li></ol></nav>
<h1>${br(name)}</h1>${line ? `<p class="ln b">${br(line)}</p>` : ''}${lede ? `<p class="ld">${lede}</p>` : ''}${acts ? `<div class="bt">${acts}</div>` : ''}${pic && note !== '' ? `<p class="dm">${note || c.ui.shown}</p>` : ''}</div></div>${pic ? img(pic, k, alt, ...size, 'class="pc" fetchpriority="high"') : ''}</section>`;
/** Price or what decides it, what you receive, what we need, what the time depends on. */
export const facts = ({ k, c }, { price, rows: r }) => `<section class="sc"><div class="w fx"><div class="pay"><h2 class="r">${price.h}</h2>${price.key ? `<p class="am"><small>${k === 'en' ? c.ui.from + ' ' : ''}HK$</small>${money(PRICES[price.key])}${k === 'en' ? '' : `<small> ${c.ui.from}</small>`}</p>` : `<p class="how b">${br(price.how)}</p>`}<p>${price.p}</p></div>${list(r, 'df')}</div></section>`;
/** Articles about this service. Nothing is printed until at least one of them is published. */
export const reading = (x, h, nos) => { const own = rows(x, nos, 3); return own ? `<section class="sc"><div class="w">${sh(h)}${own}</div></section>` : ''; };
/** The way to a service page: home, all services, this one. */
export const under = (c) => [['services', c.nav.services]];
export const crumbs = ({ c }, trail, name) => [{ label: 'Byteraft', route: 'home' }, ...trail.map(([route, label]) => ({ label, route })), { label: nobr(name) }];
export const serviceLd = ({ k }, { name, description, type, key, url }) => ({ '@type': 'Service', '@id': url + '#service', name, serviceType: type, description, url, provider: { '@id': 'https://www.byteraft.io/#org' }, areaServed: { '@type': 'Country', name: 'Hong Kong' }, ...(key ? { offers: { '@type': 'Offer', priceCurrency: 'HKD', url, priceSpecification: { '@type': 'PriceSpecification', minPrice: PRICES[key], priceCurrency: 'HKD' } } } : {}) });
export { cta };
