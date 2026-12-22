// What the build and the browser both print of a calculator.
export const calcRows = (rows) => rows.map(([a, b]) => `<tr><th scope="row">${a}</th><td class="d">${b}</td></tr>`).join('');
export const calcSay = (say) => say.join(' ').replace(/([。，；：]) /g, '$1');
