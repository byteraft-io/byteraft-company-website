// Three years of subscription for four entry plans and a given number of people, in Hong Kong dollars.
// US dollar list prices paid yearly, as printed by the makers on 23 December 2026: change them here and in the article together.
const SEAT = { bigin: 7, zoho: 14, hubspot: 20, sales: 25, pro: 90 }; const SETUP = 1500; const MONTHS = 36, RATE = 7.8;
/** To the nearest hundred up to 10,000 and to the nearest thousand above it. */
const near = (hk) => { const step = hk <= 10000 ? 100 : 1000; return Math.round(hk / step) * step; };
export const fields = [{ id: 'n', min: 1, max: 30, value: 10 }, { id: 'wa', options: ['no', 'yes'], value: 'no' }];
export function sums({ n, wa }) {
  const plan = (seat, once = 0) => near((n * seat * MONTHS + once) * RATE);
  // WhatsApp inside HubSpot needs the Professional plan and its set-up service; Salesforce's two suites do not offer it at all
  return { bigin: plan(SEAT.bigin), zoho: plan(SEAT.zoho), hubspot: wa === 'yes' ? plan(SEAT.pro, SETUP) : plan(SEAT.hubspot), sales: plan(SEAT.sales) };
}
export function result(v, w) {
  const s = sums(v); const wa = v.wa === 'yes'; const money = (n) => 'HK$' + n.toLocaleString('en-US'); const about = (n) => `${w.about} ${money(n)}`;
  const fill = (t) => t.replace('{who}', v.n === 1 ? w.one : w.many.replace('{n}', v.n)).replace('{B}', money(s.bigin)).replace('{Z}', money(s.zoho)).replace('{H}', money(s.hubspot)).replace('{S}', money(s.sales));
  return {
    rows: [[w.rows.bigin, about(s.bigin)], [w.rows.zoho, about(s.zoho)], [wa ? w.rows.pro : w.rows.hubspot, about(s.hubspot)], [w.rows.sales, wa ? w.none : about(s.sales)]],
    say: [...(v.n <= 3 ? [w.free[v.n - 1]] : []), fill(wa ? w.say.yes : w.say.no)],
  };
}
