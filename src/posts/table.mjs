// A small comparison table for articles. On phones each row becomes a card (same styles as the site's comparison table).
const attr = (s) => String(s).replace(/<[^>]+>/g, '').replace(/&/g, '&amp;').replace(/"/g, '&quot;');
export const table = (caption, cols, rows) => `<div class="compare-wrap"><table class="compare">
<caption class="sr-only">${caption}</caption>
<thead><tr>${cols.map((c, i) => (i || c ? `<th scope="col">${c}</th>` : '<td></td>')).join('')}</tr></thead>
<tbody>${rows.map(([k, ...cells]) => `<tr><th scope="row">${k}</th>${cells.map((c, i) => `<td data-label="${attr(cols[i + 1])}">${c}</td>`).join('')}</tr>`).join('')}</tbody>
</table></div>`;
