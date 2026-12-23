// The blog: nine topics in the order of the index (their names are in copy/blog.mjs), and the articles. Each article has a
// folder posts/NN/ with its text in Chinese and English (zh-Hant.html, en.html; the Simplified text is generated) and, where
// it needs them, its figures (art.mjs) and a calculator (calc.mjs). Covers are in art/cover.mjs.
export const TOPICS = ['cost', 'shop', 'talk', 'site', 'office', 'made', 'apps', 'books', 'jobs'];
// no: our own planning number, also the name of the folder. n: the number a reader sees. It is given once, in the order the
// articles go live, and never changes: the next article to go live gets the next number.
// reader: owner (no technical words) or tech. who: a closer name for the reader, where there is one (copy/blog.mjs). services: pages the article leads to. more: articles to read next, by our number.
export const POSTS = [
  { no: 1, n: 1, slug: 'website-system-cost-hong-kong', topic: 'cost', reader: 'owner', services: ['web', 'pricing'], more: [13, 2, 25] },
  { no: 2, n: 2, slug: 'odoo-zoho-custom-cost', topic: 'cost', reader: 'owner', services: ['orders', 'pricing'], more: [31, 7, 3] },
  { no: 3, n: 3, slug: 'crm-or-custom-system', topic: 'cost', reader: 'owner', services: ['systems'], more: [9, 2, 11] },
  { no: 4, n: 17, slug: 'software-subcontract-questions', topic: 'jobs', reader: 'tech', who: 'job', services: ['partners'], more: [19, 32, 20] },
  { no: 5, n: 7, slug: 'shopify-or-shopline', topic: 'shop', reader: 'owner', services: ['web', 'orders'], more: [6, 8, 13] },
  { no: 6, n: 18, slug: 'online-payment-reconciliation', topic: 'shop', reader: 'owner', services: ['orders'], more: [5, 30, 29] },
  { no: 7, n: 13, slug: 'whatsapp-excel-orders', topic: 'shop', reader: 'owner', services: ['orders'], more: [8, 2, 30] },
  { no: 8, n: 19, slug: 'shop-online-stock-mismatch', topic: 'shop', reader: 'owner', services: ['orders'], more: [7, 5, 6] },
  { no: 9, n: 10, slug: 'whatsapp-crm-comparison', topic: 'talk', reader: 'owner', services: ['systems', 'ai'], more: [10, 3, 12] },
  { no: 10, n: 15, slug: 'whatsapp-auto-reply-cost', topic: 'talk', reader: 'owner', services: ['ai'], more: [9, 12, 7] },
  { no: 11, n: 11, slug: 'booking-system-comparison', topic: 'talk', reader: 'owner', services: ['web', 'systems'], more: [13, 10, 26] },
  { no: 12, n: 20, slug: 'ai-chat-handover', topic: 'talk', reader: 'owner', services: ['ai'], more: [10, 17, 18] },
  { no: 13, n: 8, slug: 'wix-wordpress-or-custom-website', topic: 'site', reader: 'owner', services: ['web'], more: [1, 15, 14] },
  { no: 14, n: 21, slug: 'website-maintenance-checklist', topic: 'site', reader: 'owner', services: ['support'], more: [15, 13, 1] },
  { no: 15, n: 22, slug: 'domain-hosting-email-ownership', topic: 'site', reader: 'owner', services: ['support'], more: [14, 13, 27] },
  { no: 16, n: 23, slug: 'hosting-vercel-cloudflare-aws', topic: 'site', reader: 'tech', services: ['support', 'aicode'], more: [24, 28, 32] },
  { no: 17, n: 9, slug: 'ai-tools-hong-kong-companies', topic: 'office', reader: 'owner', services: ['training'], more: [18, 12, 21] },
  { no: 18, n: 4, slug: 'choosing-ai-training', topic: 'office', reader: 'owner', services: ['training'], more: [17, 12, 21] },
  { no: 19, n: 24, slug: 'system-acceptance-checklist', topic: 'jobs', reader: 'tech', who: 'job', services: ['partners', 'support'], more: [4, 32, 16] },
  { no: 20, n: 25, slug: 'ai-api-cost-hong-kong', topic: 'office', reader: 'tech', services: ['ai'], more: [17, 23, 16] },
  { no: 21, n: 5, slug: 'check-ai-built-app-before-launch', topic: 'made', reader: 'owner', services: ['aicode'], more: [17, 27, 14] },
  { no: 22, n: 14, slug: 'lovable-bolt-v0-comparison', topic: 'made', reader: 'tech', who: 'built', services: ['aicode'], more: [23, 24, 21] },
  { no: 23, n: 6, slug: 'supabase-rls-guide', topic: 'made', reader: 'tech', services: ['aicode'], more: [22, 24, 21, 16] },
  { no: 24, n: 27, slug: 'move-ai-app-to-own-hosting', topic: 'made', reader: 'tech', who: 'built', services: ['aicode'], more: [22, 16, 23] },
  { no: 25, n: 12, slug: 'app-development-cost', topic: 'apps', reader: 'owner', services: ['apps'], more: [26, 27, 1] },
  { no: 26, n: 28, slug: 'app-or-website', topic: 'apps', reader: 'owner', services: ['apps', 'web'], more: [25, 27, 11] },
  { no: 27, n: 29, slug: 'app-store-publishing', topic: 'apps', reader: 'owner', services: ['apps'], more: [25, 26, 15] },
  { no: 28, n: 16, slug: 'website-speed-before-after', topic: 'site', reader: 'tech', services: ['speed'], more: [32, 16, 24] },
  { no: 29, n: 31, slug: 'accounting-software-comparison', topic: 'books', reader: 'owner', services: ['systems'], more: [30, 31, 6] },
  { no: 30, n: 26, slug: 'quotation-to-invoice', topic: 'books', reader: 'owner', services: ['orders'], more: [29, 7, 2] },
  { no: 31, n: 32, slug: 'sme-erp-comparison', topic: 'books', reader: 'owner', services: ['systems', 'orders'], more: [2, 29, 3] },
  { no: 32, n: 30, slug: 'website-redesign-seo-checklist', topic: 'site', reader: 'tech', who: 'web', services: ['web'], more: [28, 16, 19] },
];
// The top of the blog's front page: the first of these that is published stands with its cover, up to three more under it.
// Both lists always show the same number, so the page looks finished with two articles and with thirty-two.
/** Colour of the cover: articles that stand under each other in a topic never share one, whichever of them is published first. */
export const tone = (p) => (POSTS.filter((x) => x.topic === p.topic).findIndex((x) => x.no === p.no) + 2 * TOPICS.indexOf(p.topic)) % 3;
/** The number a reader sees. Planned articles, shown only in a preview, have none yet. */
export const number = (p) => (p.n ? String(p.n).padStart(2, '0') : '–');
{ const used = POSTS.map((p) => p.n).filter(Boolean).sort((a, b) => a - b); if (used.some((x, i) => x !== i + 1)) throw new Error('article numbers must run from 1 without gaps or repeats: ' + used.join(' ')); }
export const FIRST = { owner: [2, 1, 13, 7, 3, 18], tech: [23, 22, 16, 28] };
