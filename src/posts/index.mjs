// The blog: eight topics in the order of the index, and the articles. Each article has a folder posts/NN/ with one file
// per hand-written language (zh-Hant.html, en.html), its cover and its drawings (art.mjs).
export const TOPICS = [
  { id: 'cost', 'zh-Hant': ['價錢', '買現成，還是訂造'], en: ['Prices', 'Buy it or have it built'] },
  { id: 'shop', 'zh-Hant': ['網店', '網上生意和存貨'], en: ['Shop', 'Selling online and stock'] },
  { id: 'talk', 'zh-Hant': ['客戶', '客戶和訊息'], en: ['Customers', 'Customers and messages'] },
  { id: 'site', 'zh-Hant': ['網站', '公司網站'], en: ['Website', 'The company website'] },
  { id: 'office', 'zh-Hant': ['用 AI', '在公司用 AI'], en: ['Using AI', 'AI in the office'] },
  { id: 'made', 'zh-Hant': ['AI 寫', '用 AI 寫的系統'], en: ['AI-built', 'Systems written with AI'] },
  { id: 'apps', 'zh-Hant': ['App', 'App 和速度'], en: ['Apps', 'Apps and speed'] },
  { id: 'books', 'zh-Hant': ['會計', '會計、ERP 和搜尋排名'], en: ['Accounts', 'Accounts, ERP and being found'] },
];
// reader: owner (no technical words) or tech. services: pages the article leads to. more: articles to read next, by number.
export const POSTS = [
  { no: 1, slug: 'website-system-cost-hong-kong', topic: 'cost', reader: 'owner', services: ['web', 'pricing'], more: [13, 2, 25] },
  { no: 2, slug: 'odoo-zoho-custom-cost', topic: 'cost', reader: 'owner', services: ['orders', 'pricing'], more: [31, 7, 3] },
  { no: 3, slug: 'crm-or-custom-system', topic: 'cost', reader: 'owner', services: ['systems'], more: [9, 2, 11] },
  { no: 4, slug: 'software-subcontract-questions', topic: 'cost', reader: 'tech', services: ['partners'], more: [19, 32, 20] },
  { no: 5, slug: 'shopify-or-shopline', topic: 'shop', reader: 'owner', services: ['web', 'orders'], more: [6, 8, 13] },
  { no: 6, slug: 'online-payment-reconciliation', topic: 'shop', reader: 'owner', services: ['orders'], more: [5, 30, 29] },
  { no: 7, slug: 'whatsapp-excel-orders', topic: 'shop', reader: 'owner', services: ['orders'], more: [8, 2, 30] },
  { no: 8, slug: 'shop-online-stock-mismatch', topic: 'shop', reader: 'owner', services: ['orders'], more: [7, 5, 6] },
  { no: 9, slug: 'whatsapp-crm-comparison', topic: 'talk', reader: 'owner', services: ['systems', 'ai'], more: [10, 3, 12] },
  { no: 10, slug: 'whatsapp-auto-reply-cost', topic: 'talk', reader: 'owner', services: ['ai'], more: [9, 12, 7] },
  { no: 11, slug: 'booking-system-comparison', topic: 'talk', reader: 'owner', services: ['web', 'systems'], more: [13, 10, 26] },
  { no: 12, slug: 'ai-chat-handover', topic: 'talk', reader: 'owner', services: ['ai'], more: [10, 17, 18] },
  { no: 13, slug: 'wix-wordpress-or-custom-website', topic: 'site', reader: 'owner', services: ['web'], more: [1, 15, 14] },
  { no: 14, slug: 'website-maintenance-checklist', topic: 'site', reader: 'owner', services: ['support'], more: [15, 13, 1] },
  { no: 15, slug: 'domain-hosting-email-ownership', topic: 'site', reader: 'owner', services: ['support'], more: [14, 13, 27] },
  { no: 16, slug: 'hosting-vercel-cloudflare-aws', topic: 'site', reader: 'tech', services: ['support', 'aicode'], more: [24, 28, 32] },
  { no: 17, slug: 'ai-tools-hong-kong-companies', topic: 'office', reader: 'owner', services: ['training'], more: [18, 12, 21] },
  { no: 18, slug: 'choosing-ai-training', topic: 'office', reader: 'owner', services: ['training'], more: [17, 12, 21] },
  { no: 19, slug: 'system-acceptance-checklist', topic: 'office', reader: 'tech', services: ['partners', 'support'], more: [4, 32, 16] },
  { no: 20, slug: 'ai-api-cost-hong-kong', topic: 'office', reader: 'tech', services: ['ai'], more: [17, 23, 16] },
  { no: 21, slug: 'check-ai-built-app-before-launch', topic: 'made', reader: 'owner', services: ['aicode'], more: [17, 27, 14] },
  { no: 22, slug: 'lovable-bolt-v0-comparison', topic: 'made', reader: 'tech', services: ['aicode'], more: [23, 24, 21] },
  { no: 23, slug: 'supabase-rls-guide', topic: 'made', reader: 'tech', services: ['aicode'], more: [22, 24, 16] },
  { no: 24, slug: 'move-ai-app-to-own-hosting', topic: 'made', reader: 'tech', services: ['aicode'], more: [22, 16, 23] },
  { no: 25, slug: 'app-development-cost', topic: 'apps', reader: 'owner', services: ['apps'], more: [26, 27, 1] },
  { no: 26, slug: 'app-or-website', topic: 'apps', reader: 'owner', services: ['apps', 'web'], more: [25, 27, 11] },
  { no: 27, slug: 'app-store-publishing', topic: 'apps', reader: 'owner', services: ['apps'], more: [25, 26, 15] },
  { no: 28, slug: 'website-speed-before-after', topic: 'apps', reader: 'tech', services: ['speed'], more: [32, 16, 24] },
  { no: 29, slug: 'accounting-software-comparison', topic: 'books', reader: 'owner', services: ['systems'], more: [30, 31, 6] },
  { no: 30, slug: 'quotation-to-invoice', topic: 'books', reader: 'owner', services: ['orders'], more: [29, 7, 2] },
  { no: 31, slug: 'sme-erp-comparison', topic: 'books', reader: 'owner', services: ['systems', 'orders'], more: [2, 29, 3] },
  { no: 32, slug: 'website-redesign-seo-checklist', topic: 'books', reader: 'tech', services: ['web'], more: [28, 16, 19] },
];
// The covers at the top of the blog's front page: one for owners, one for technical readers, with three more titles each.
export const FIRST = { owner: [2, 1, 13, 7], tech: [23, 22, 16, 28] };
