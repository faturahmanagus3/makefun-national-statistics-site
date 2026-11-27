// Number and text formatting helpers, shared by every view.

export function fmtInt(n) {
  return Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',');
}

export function fmtFixed(n, digits) {
  return n.toFixed(digits);
}

export function fmtSigned(n, digits) {
  const v = n.toFixed(digits);
  return n > 0 ? '+' + v : v;
}

// Axis ticks: pick a "nice" step so charts get 4-6 readable gridlines.
export function niceTicks(min, max, count) {
  if (min === max) { max = min + 1; }
  const span = max - min;
  const rawStep = span / count;
  const mag = Math.pow(10, Math.floor(Math.log10(rawStep)));
  const norm = rawStep / mag;
  const step = (norm >= 5 ? 5 : norm >= 2 ? 2 : 1) * mag;
  const lo = Math.floor(min / step) * step;
  const hi = Math.ceil(max / step) * step;
  const ticks = [];
  for (let v = lo; v <= hi + step / 2; v += step) ticks.push(Math.round(v * 1000) / 1000);
  return { lo, hi, step, ticks };
}

export function esc(s) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}
