// Three years of subscription for four entry plans and a given number of people, in Hong Kong dollars.
// US dollar list prices paid yearly, as printed by the makers on 23 December 2026: change them here and in the article together.
const SEAT = { bigin: 7, zoho: 14, hubspot: 20, sales: 25, pro: 90 }; const SETUP = 1500; const MONTHS = 36, RATE = 7.8;
/** To the nearest hundred up to 10,000 and to the nearest thousand above it. */
const near = (hk) => { const step = hk <= 10000 ? 100 : 1000; return Math.round(hk / step) * step; };
export const fields = [{ id: 'n', min: 1, max: 30, value: 10 }, { id: 'look', min: 0, max: 40, value: 0 }, { id: 'wa', options: ['no', 'yes'], value: 'no' }];
export function sums({ n, look, wa }) {
  const plan = (people, seat, once = 0) => near((people * seat * MONTHS + once) * RATE);
  // HubSpot's paid plans let any number of people view for nothing; the other three charge for everybody who logs in.
  // WhatsApp inside HubSpot needs the Professional plan and its set-up service; Salesforce's two suites do not offer it at all
  return { bigin: plan(n + look, SEAT.bigin), zoho: plan(n + look, SEAT.zoho), hubspot: wa === 'yes' ? plan(n, SEAT.pro, SETUP) : plan(n, SEAT.hubspot), sales: plan(n + look, SEAT.sales) };
}
export function result(v, w) {
  const s = sums(v); const wa = v.wa === 'yes'; const money = (n) => 'HK$' + n.toLocaleString('en-US'); const about = (n) => `${w.about} ${money(n)}`;
  const order = Object.keys(s).sort((a, b) => s[a] - s[b]); const low = order[0], high = order[3];
  const who = (v.n === 1 ? w.one : w.many.replace('{n}', v.n)) + (v.look ? (v.look === 1 ? w.look1 : w.look).replace('{look}', v.look) : '');
  const fill = (t) => t.replace('{who}', who).replace('{B}', money(s.bigin)).replace('{Z}', money(s.zoho)).replace('{H}', money(s.hubspot)).replace('{low}', w.rows[low]).replace('{l}', money(s[low])).replace('{high}', w.rows[high]).replace('{h}', money(s[high]));
  return {
    rows: [[w.rows.bigin, about(s.bigin)], [w.rows.zoho, about(s.zoho)], [wa ? w.rows.pro : w.rows.hubspot, about(s.hubspot)], [w.rows.sales, wa ? w.none : about(s.sales)]],
    say: [...(v.n + v.look <= 3 ? [w.free[v.n + v.look - 1]] : []), fill(wa ? w.say.yes : w.say.no), ...(v.look ? [w.view] : [])],
  };
}
