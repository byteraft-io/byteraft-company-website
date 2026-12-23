// Three years of Zoho Books and of Odoo for a given number of people, in Hong Kong dollars to the nearest thousand.
// US dollar prices as printed by Odoo and Zoho on 23 December 2026: change them here and in the article together.
const hk = (usd) => Math.round(usd * 7.8); const near = (n) => Math.round(n / 1000) * 1000;
export const fields = [{ id: 'n', min: 2, max: 30, value: 10 }, { id: 'parts', options: ['no', 'one', 'both'], value: 'no' }, { id: 'goods', options: ['one', 'more'], value: 'one' }, { id: 'change', options: ['no', 'yes'], value: 'no' }];
const EXTRA = { no: 0, one: 1, both: 2 };
export function sums({ n, parts, goods, change }) {
  // Odoo's own estimator: 1.5 points for sales, 2 each for logistics, accounts, shop and production, 1.25 for every full ten users. Up to 10 points it says 100 hours, above that 200.
  // With the accounts included it never says fewer than 100.
  const custom = change === 'yes'; const hours = 5.5 + 2 * EXTRA[parts] + 1.25 * Math.floor(n / 10) > 10 ? 200 : 100;
  const odoo = hk(n * 12 * (custom ? 25.5 + 2 * 32 : 13.5 + 2 * 16.9)) + hk(hours === 200 ? 12750 : 6375); // first year at the introductory price, then two at list price
  const zoho = hk(36 * ((goods === 'more' ? 100 : 30) + 2.5 * Math.max(0, n - 10))) + hk(490); // Elite or Premium, ten users included; one year of support
  return { hours, odoo: near(odoo), zoho: near(zoho) };
}
export function result(v, w) {
  const s = sums(v); const money = (n) => 'HK$' + n.toLocaleString('en-US'); const O = money(s.odoo), Z = money(s.zoho); const custom = v.change === 'yes', big = v.parts !== 'no';
  const fill = (t) => t.replace('{n}', v.n).replace('{h}', s.hours).replace('{O}', O).replace('{Z}', Z).replace('{P}', v.goods === 'more' ? 'Elite' : 'Premium');
  return {
    rows: [[fill(big ? w.rows.zoho2 : w.rows.zoho), `${w.about} ${Z}`], [fill(custom ? w.rows.odoo2 : w.rows.odoo), `${w.about} ${O}`], [big ? w.rows.own2 : w.rows.own, w.own]],
    say: big ? [fill(custom ? w.say.bigYes : w.say.big), w.say.endBig] : [fill(custom ? w.say.yes : w.say.no), ...(v.goods === 'more' ? [w.say.more] : []), custom ? w.say.endYes : w.say.end],
  };
}
