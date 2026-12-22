// What the service pages have in common: the top, the facts under it, the articles about the service. Everything between
// those parts belongs to the page itself: no two service pages are built the same way.
import { PRICES, money, href } from './config.mjs';
import { br, titled, nobr, lines } from './lib/html.mjs';
import { cta, serial } from './parts.mjs';
import { number } from './posts/index.mjs';

/** Where you are, the name as large as one line allows (size: units on a desktop and on a phone), and what it is for. */
export const top = ({ k, c }, { trail, name, line, size: [d, p], doc, no, sample = c.ui.sample, cls = '', two }) => `<section class="top${cls ? ' ' + cls : ''}"><nav class="crumb" aria-label="${c.ui.crumbs}"><ol>${[['home', c.ui.home], ...trail].map(([r, n]) => `<li><a href="${href(k, r)}">${n}</a></li>`).join('')}<li aria-current="page">${nobr(name)}</li></ol>${sample ? `<b class="smp">${sample}</b>` : ''}</nav>
<h1 style="--d:${d};--p:${p}">${br(name)} <small>${two ? lines(line) : br(line)}</small></h1>${doc ? `<div class="doc" aria-hidden="true"><p class="ttl">${doc[0]}${doc[1] ? `<em>${doc[1]}</em>` : ''}</p>${no ? serial(no) : ''}</div>` : ''}</section>`;
export const strip = (text, label, to = '#enquiry') => `<div class="strip"><p>${text}</p>${cta(label, to, 'first')}</div>`;
/** Price or what decides it, what you receive, what we need, what the time depends on. */
export const facts = ({ k, c }, { price, rows }) => `<dl class="facts"><div class="pay"><dt class="d">${price.h}</dt><dd>${price.key ? `<span class="amt"><small>${k === 'en' ? c.ui.from + ' ' : ''}HK$</small>${money(PRICES[price.key])}${k === 'en' ? '' : `<small>${c.ui.from}</small>`}</span>` : `<b class="how">${br(price.how)}</b>`}<p>${price.p}</p></dd></div>${rows.map(([h, p]) => `<div><dt class="d">${h}</dt><dd>${p}</dd></div>`).join('')}</dl>`;
/** Two or three articles about this service. Nothing is printed until at least one of them is written. */
export const reading = ({ k, posts, cover }, h, list) => { const own = list.map((n) => posts.find((x) => x.no === n)).filter((x) => x && !x.soon).slice(0, 3); return own.length ? `<section class="anext n${own.length}"><h2>${br(h)}</h2><ul>${own.map((x) => `<li>${cover(x.no)}<a href="${href(k, 'blog')}${x.slug}/"><b class="no">${number(x)}</b><h3>${titled(x.title)}</h3></a></li>`).join('')}</ul></section>` : ''; };
export const crumbs = ({ c }, trail, name) => [{ label: 'Byteraft', route: 'home' }, ...trail.map(([route, label]) => ({ label, route })), { label: nobr(name) }];
export const serviceLd = ({ k }, { route, name, description, type, key, url }) => ({ '@type': 'Service', '@id': url + '#service', name, serviceType: type, description, url, provider: { '@id': 'https://www.byteraft.io/#org' }, areaServed: { '@type': 'Country', name: 'Hong Kong' }, ...(key ? { offers: { '@type': 'Offer', priceCurrency: 'HKD', url, priceSpecification: { '@type': 'PriceSpecification', minPrice: PRICES[key], priceCurrency: 'HKD' } } } : {}) });
