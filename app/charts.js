// Small SVG chart builders. Every chart is drawn from the data arrays in
// data.js, so the picture always matches the figures on the page. No
// library: plain SVG strings, one function per chart type.

const PALETTE = ['#0b3b39', '#e8a020', '#3f7d78', '#c96f2e', '#7fae9f', '#8a6d3b'];

function esc(text) {
  return String(text).replace(/&/g, '&amp;').replace(/</g, '&lt;');
}

function fmt(value, decimals = 1) {
  return Number(value).toFixed(decimals);
}

// Vertical bar chart. `points` is [{label, value}]; `unit` is the axis
// suffix. Negative values draw below the zero line.
export function barChart(points, { width = 560, height = 260, unit = '', title = '' } = {}) {
  const padLeft = 44;
  const padBottom = 30;
  const padTop = 14;
  const innerW = width - padLeft - 12;
  const innerH = height - padTop - padBottom;
  const values = points.map((p) => p.value);
  const max = Math.max(0, ...values);
  const min = Math.min(0, ...values);
  const span = max - min || 1;
  const zeroY = padTop + (max / span) * innerH;
  const slot = innerW / points.length;
  const barW = Math.min(46, slot * 0.55);
  let bars = '';
  points.forEach((p, i) => {
    const h = (Math.abs(p.value) / span) * innerH;
    const x = padLeft + i * slot + (slot - barW) / 2;
    const y = p.value >= 0 ? zeroY - h : zeroY;
    const color = p.value < 0 ? '#b23a2e' : PALETTE[i % PALETTE.length];
    bars += `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${barW}" height="${Math.max(h, 1).toFixed(1)}" fill="${color}" rx="3"/>`;
    // A negative bar's value sits inside the bar near its foot, in white,
    // so it can never collide with the year label underneath the axis.
    const labelInside = p.value < 0 && h >= 20;
    const labelY = p.value >= 0 ? y - 6 : labelInside ? y + h - 7 : y + h + 16;
    const labelFill = labelInside ? '#ffffff' : '#1c2420';
    bars += `<text x="${(x + barW / 2).toFixed(1)}" y="${labelY.toFixed(1)}" text-anchor="middle" font-size="12" fill="${labelFill}">${fmt(p.value, Math.abs(p.value) < 10 ? 2 : 1)}${unit}</text>`;
    bars += `<text x="${(x + barW / 2).toFixed(1)}" y="${height - 8}" text-anchor="middle" font-size="12" fill="#5a655f">${esc(p.label)}</text>`;
  });
  return `<svg viewBox="0 0 ${width} ${height}" role="img" aria-label="${esc(title)}" class="chart">`
    + `<line x1="${padLeft}" y1="${zeroY}" x2="${width - 12}" y2="${zeroY}" stroke="#c9cfc9" stroke-width="1"/>`
    + bars + '</svg>';
}

// Line chart with dots and value labels.
export function lineChart(points, { width = 560, height = 260, unit = '', title = '' } = {}) {
  const padLeft = 44;
  const padBottom = 30;
  const padTop = 18;
  const innerW = width - padLeft - 12;
  const innerH = height - padTop - padBottom;
  const values = points.map((p) => p.value);
  const max = Math.max(...values);
  const min = Math.min(...values);
  const span = max - min || 1;
  const step = points.length > 1 ? innerW / (points.length - 1) : innerW;
  const coords = points.map((p, i) => {
    const x = padLeft + i * step;
    const y = padTop + ((max - p.value) / span) * innerH;
    return [x, y];
  });
  const path = coords.map(([x, y], i) => `${i === 0 ? 'M' : 'L'}${x.toFixed(1)},${y.toFixed(1)}`).join(' ');
  let dots = '';
  coords.forEach(([x, y], i) => {
    dots += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="4.5" fill="#0b3b39" stroke="#faf6ef" stroke-width="2"/>`;
    dots += `<text x="${x.toFixed(1)}" y="${(y - 10).toFixed(1)}" text-anchor="middle" font-size="12" fill="#1c2420">${fmt(points[i].value, 2)}${unit}</text>`;
    dots += `<text x="${x.toFixed(1)}" y="${height - 8}" text-anchor="middle" font-size="12" fill="#5a655f">${esc(points[i].label)}</text>`;
  });
  return `<svg viewBox="0 0 ${width} ${height}" role="img" aria-label="${esc(title)}" class="chart">`
    + `<path d="${path}" fill="none" stroke="#0b3b39" stroke-width="2.5" stroke-linejoin="round"/>`
    + dots + '</svg>';
}

// Donut chart with a centre label and a legend list.
export function donutChart(slices, { size = 230, centre = '', title = '' } = {}) {
  const radius = 84;
  const cx = size / 2;
  const cy = size / 2;
  const circumference = 2 * Math.PI * radius;
  const total = slices.reduce((sum, s) => sum + s.share, 0) || 1;
  let offset = 0;
  let rings = '';
  slices.forEach((s, i) => {
    const frac = s.share / total;
    rings += `<circle cx="${cx}" cy="${cy}" r="${radius}" fill="none" stroke="${PALETTE[i % PALETTE.length]}" stroke-width="26" stroke-dasharray="${(frac * circumference).toFixed(1)} ${(circumference - frac * circumference).toFixed(1)}" stroke-dashoffset="${(-offset * circumference).toFixed(1)}" transform="rotate(-90 ${cx} ${cy})"/>`;
    offset += frac;
  });
  let legend = '';
  slices.forEach((s, i) => {
    legend += `<li><span class="swatch" style="background:${PALETTE[i % PALETTE.length]}"></span>${esc(s.label)} <strong>${s.share}%</strong></li>`;
  });
  return `<div class="donut-wrap"><svg viewBox="0 0 ${size} ${size}" role="img" aria-label="${esc(title)}" class="donut">`
    + rings
    + `<text x="${cx}" y="${cy - 4}" text-anchor="middle" font-size="21" font-weight="700" fill="#1c2420">${esc(centre)}</text>`
    + `<text x="${cx}" y="${cy + 18}" text-anchor="middle" font-size="12" fill="#5a655f">of total</text>`
    + `</svg><ul class="legend">${legend}</ul></div>`;
}

// Horizontal bar chart for ranked lists.
export function hbarChart(rows, { width = 560, unit = '', title = '' } = {}) {
  const rowH = 34;
  const labelW = 118;
  const height = rows.length * rowH + 12;
  const max = Math.max(...rows.map((r) => r.value));
  const innerW = width - labelW - 58;
  let body = '';
  rows.forEach((r, i) => {
    const y = 6 + i * rowH;
    const w = (r.value / max) * innerW;
    body += `<text x="0" y="${y + 17}" font-size="13" fill="#1c2420">${esc(r.label)}</text>`;
    body += `<rect x="${labelW}" y="${y + 4}" width="${Math.max(w, 2).toFixed(1)}" height="20" fill="${PALETTE[i % PALETTE.length]}" rx="3"/>`;
    body += `<text x="${(labelW + w + 8).toFixed(1)}" y="${y + 19}" font-size="12" fill="#1c2420">${fmt(r.value, 1)}${unit}</text>`;
  });
  return `<svg viewBox="0 0 ${width} ${height}" role="img" aria-label="${esc(title)}" class="chart">${body}</svg>`;
}
