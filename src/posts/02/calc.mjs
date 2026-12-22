// Three years of Odoo and of Zoho for a given number of people, in Hong Kong dollars to the nearest thousand.
// US dollar prices as printed by Odoo and Zoho on 23 December 2026: change them here and in the article together.
const hk = (usd) => Math.round(usd * 7.8); const near = (n) => Math.round(n / 1000) * 1000;
export const fields = [{ id: 'n', min: 2, max: 30, value: 10 }, { id: 'orders', options: ['s', 'm', 'l'], value: 'm' }, { id: 'change', options: ['no', 'yes'], value: 'no' }];
export function sums({ n, orders, change }) {
  const custom = change === 'yes'; const seats = 7.5 * Math.max(0, n - 2); const hours = custom || n >= 20 ? 100 : 50;
  const odoo = hk(n * 12 * (custom ? 25.5 + 2 * 32 : 13.5 + 2 * 16.9)) + hk(hours === 100 ? 6375 : 3570); // first year at the introductory price, then two at list price
  const zoho = hk(36 * (custom ? 129 + seats + 10 : 79 + seats + 10 + (orders === 'l' ? 30 : 0))) + hk(999); // Inventory, Books, more than 3,000 orders
  return { hours, odoo: near(odoo), zoho: near(zoho) };
}
export function result(v, w) {
  const s = sums(v); const money = (n) => 'HK$' + n.toLocaleString('en-US'); const O = money(s.odoo), Z = money(s.zoho); const custom = v.change === 'yes';
  const fill = (t) => t.replace('{n}', v.n).replace('{h}', s.hours).replace('{O}', O).replace('{Z}', Z).replace('{less}', w.less[s.zoho < s.odoo ? 0 : s.odoo < s.zoho ? 1 : 2]);
  const odoo = [fill(custom ? w.rows.odoo2 : w.rows.odoo), `${w.about} ${O}`], zoho = [custom ? w.rows.zoho2 : w.rows.zoho, `${w.about} ${Z}`];
  return {
    rows: [...(custom ? [zoho, odoo] : [odoo, zoho]), [w.rows.own, w.own]],
    say: [...(v.orders === 's' ? [w.say.few] : []), fill(custom ? w.say.yes : w.say.no), ...(v.orders === 'l' ? [custom ? w.say.manyYes : w.say.many] : []), custom ? w.say.endYes : w.say.end],
  };
}
