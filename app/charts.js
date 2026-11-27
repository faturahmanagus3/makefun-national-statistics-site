// Hand-drawn SVG charts: no library, no network, just geometry.
// Each builder returns an SVG string sized by viewBox so it scales to any
// column width while staying crisp in screenshots.

import { niceTicks, fmtFixed } from './format.js';

const INK = '#22304a';
const GRID = '#d9dee8';
const ACCENT = '#b91c2e';
const TEAL = '#0e6e6b';
const GOLD = '#c98a12';

function frame(width, height, padL, padR, padT, padB) {
  return { w: width, h: height, x0: padL, x1: width - padR, y0: padT, y1: height - padB };
}

function yGrid(f, ticks, fmt) {
  let s = '';
  for (const t of ticks.ticks) {
    const y = f.y1 - ((t - ticks.lo) / (ticks.hi - ticks.lo)) * (f.y1 - f.y0);
    s += `<line x1="${f.x0}" y1="${y}" x2="${f.x1}" y2="${y}" stroke="${GRID}" stroke-width="1"/>`;
    s += `<text x="${f.x0 - 8}" y="${y + 4}" text-anchor="end" font-size="12" fill="${INK}">${fmt(t)}</text>`;
  }
  return s;
}

// Vertical bar chart for a [{label, value}] series; bars may go negative.
export function barChart(points, opts = {}) {
  const w = 720, h = 300;
  const f = frame(w, h, 52, 12, 14, 34);
  const vals = points.map((p) => p.value);
  const ticks = niceTicks(Math.min(0, ...vals), Math.max(...vals), 4);
  const y = (v) => f.y1 - ((v - ticks.lo) / (ticks.hi - ticks.lo)) * (f.y1 - f.y0);
  const bw = (f.x1 - f.x0) / points.length;
  let s = `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${opts.title || 'bar chart'}">`;
  s += yGrid(f, ticks, (t) => fmtFixed(t, ticks.step < 1 ? 1 : 0));
  s += `<line x1="${f.x0}" y1="${y(0)}" x2="${f.x1}" y2="${y(0)}" stroke="${INK}" stroke-width="1.4"/>`;
  points.forEach((p, i) => {
    const cx = f.x0 + bw * i + bw / 2;
    const top = y(Math.max(0, p.value));
    const bottom = y(Math.min(0, p.value));
    const color = p.value < 0 ? GOLD : (opts.color || ACCENT);
    s += `<rect x="${cx - bw * 0.32}" y="${top}" width="${bw * 0.64}" height="${Math.max(2, bottom - top)}" rx="3" fill="${color}"/>`;
    s += `<text x="${cx}" y="${top - 6}" text-anchor="middle" font-size="12.5" font-weight="600" fill="${INK}">${fmtFixed(p.value, opts.digits ?? 1)}</text>`;
    s += `<text x="${cx}" y="${f.y1 + 20}" text-anchor="middle" font-size="12" fill="${INK}">${p.label}</text>`;
  });
  return s + '</svg>';
}

// Line chart for a [{year, value}] series with a soft area fill.
export function lineChart(points, opts = {}) {
  const w = 720, h = 300;
  const f = frame(w, h, 52, 16, 16, 34);
  const vals = points.map((p) => p.value);
  const pad = (Math.max(...vals) - Math.min(...vals)) * 0.12 || 1;
  const ticks = niceTicks(Math.min(...vals) - pad, Math.max(...vals) + pad, 4);
  const x = (i) => f.x0 + (i / (points.length - 1)) * (f.x1 - f.x0);
  const y = (v) => f.y1 - ((v - ticks.lo) / (ticks.hi - ticks.lo)) * (f.y1 - f.y0);
  const path = points.map((p, i) => `${i === 0 ? 'M' : 'L'}${x(i).toFixed(1)},${y(p.value).toFixed(1)}`).join(' ');
  const area = `${path} L${x(points.length - 1).toFixed(1)},${f.y1} L${x(0).toFixed(1)},${f.y1} Z`;
  let s = `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${opts.title || 'line chart'}">`;
  s += yGrid(f, ticks, (t) => fmtFixed(t, ticks.step < 1 ? 1 : 0));
  s += `<path d="${area}" fill="${opts.color || TEAL}" opacity="0.13"/>`;
  s += `<path d="${path}" fill="none" stroke="${opts.color || TEAL}" stroke-width="2.6" stroke-linejoin="round"/>`;
  points.forEach((p, i) => {
    if (i % (opts.every || 1) !== 0 && i !== points.length - 1) return;
    s += `<circle cx="${x(i)}" cy="${y(p.value)}" r="3.4" fill="${opts.color || TEAL}"/>`;
    s += `<text x="${x(i)}" y="${f.y1 + 20}" text-anchor="middle" font-size="12" fill="${INK}">${p.label ?? p.year}</text>`;
  });
  const last = points[points.length - 1];
  s += `<text x="${x(points.length - 1)}" y="${y(last.value) - 10}" text-anchor="end" font-size="13" font-weight="700" fill="${INK}">${fmtFixed(last.value, opts.digits ?? 1)}${opts.unit || ''}</text>`;
  return s + '</svg>';
}

// Horizontal bars for ranked categories, e.g. provinces by population.
export function hbarChart(points, opts = {}) {
  const rowH = 34;
  const w = 720, h = points.length * rowH + 30;
  const f = frame(w, h, 150, 56, 6, 24);
  const max = Math.max(...points.map((p) => p.value));
  let s = `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${opts.title || 'ranked bars'}">`;
  points.forEach((p, i) => {
    const y = f.y0 + i * rowH;
    const bw = (p.value / max) * (f.x1 - f.x0);
    s += `<text x="${f.x0 - 10}" y="${y + 19}" text-anchor="end" font-size="13" fill="${INK}">${p.label}</text>`;
    s += `<rect x="${f.x0}" y="${y + 4}" width="${Math.max(2, bw)}" height="20" rx="3" fill="${opts.color || ACCENT}"/>`;
    s += `<text x="${f.x0 + bw + 8}" y="${y + 19}" font-size="13" font-weight="600" fill="${INK}">${fmtFixed(p.value, opts.digits ?? 2)}${opts.unit || ''}</text>`;
  });
  return s + '</svg>';
}

// Donut for share-of-total data, with a legend rendered by the caller.
export function donutChart(parts, opts = {}) {
  const size = 300, cx = size / 2, cy = size / 2, r = 118, inner = 66;
  const colors = opts.colors || [ACCENT, TEAL, GOLD, '#3f6db3', '#7a4fa3', '#98a2b8'];
  let angle = -Math.PI / 2;
  let s = `<svg viewBox="0 0 ${size} ${size}" role="img" aria-label="${opts.title || 'donut chart'}">`;
  parts.forEach((p, i) => {
    const sweep = (p.share / 100) * Math.PI * 2;
    const a0 = angle, a1 = angle + sweep;
    angle = a1;
    const large = sweep > Math.PI ? 1 : 0;
    const x0 = cx + r * Math.cos(a0), y0 = cy + r * Math.sin(a0);
    const x1 = cx + r * Math.cos(a1), y1 = cy + r * Math.sin(a1);
    const xi1 = cx + inner * Math.cos(a1), yi1 = cy + inner * Math.sin(a1);
    const xi0 = cx + inner * Math.cos(a0), yi0 = cy + inner * Math.sin(a0);
    s += `<path d="M${x0.toFixed(1)},${y0.toFixed(1)} A${r},${r} 0 ${large} 1 ${x1.toFixed(1)},${y1.toFixed(1)} L${xi1.toFixed(1)},${yi1.toFixed(1)} A${inner},${inner} 0 ${large} 0 ${xi0.toFixed(1)},${yi0.toFixed(1)} Z" fill="${colors[i % colors.length]}"/>`;
  });
  s += `<text x="${cx}" y="${cy - 4}" text-anchor="middle" font-size="17" font-weight="700" fill="${INK}">${opts.centerTop || ''}</text>`;
  s += `<text x="${cx}" y="${cy + 18}" text-anchor="middle" font-size="12.5" fill="${INK}">${opts.centerBottom || ''}</text>`;
  return s + '</svg>';
}

export const DONUT_COLORS = [ACCENT, TEAL, GOLD, '#3f6db3', '#7a4fa3', '#98a2b8'];
