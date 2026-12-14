// Unified SVG Coordinate Graph Renderer (Mods 1–4)

export function buildParabolaSVG(opts) {
  const {
    a = 1, b = 0, c = 0,
    size = 185,
    range = 6,
    dashed = false,
    shade = null,
    points = [],
    secant = null,
    showAxis = false,
    secondCurve = null,
    interactiveId = null,
    userPoints = [],
    drawUserCurve = false
  } = opts;

  const pad = 16;
  const plotW = size - 2 * pad;
  const toPx = (x) => pad + ((x + range) / (2 * range)) * plotW;
  const toPy = (y) => pad + ((range - y) / (2 * range)) * plotW;
  const clipId = 'clip_' + Math.random().toString(36).slice(2, 9);

  let gridLines = '';
  for (let v = -range; v <= range; v++) {
    const px = toPx(v).toFixed(1);
    const py = toPy(v).toFixed(1);
    const isZero = v === 0;
    gridLines += `<line x1="${px}" y1="${pad}" x2="${px}" y2="${size - pad}" stroke="${isZero ? '#0F172A' : '#E2E8F0'}" stroke-width="${isZero ? 1.5 : 1}"/>`;
    gridLines += `<line x1="${pad}" y1="${py}" x2="${size - pad}" y2="${py}" stroke="${isZero ? '#0F172A' : '#E2E8F0'}" stroke-width="${isZero ? 1.5 : 1}"/>`;
  }

  let axisLabels = '';
  if (size >= 140) {
    const tickFont = size < 200 ? 7.5 : 9;
    const tickYOff = size < 200 ? 10 : 12;
    const tickXOff = size < 200 ? 4 : 6;
    for (let v = -range; v <= range; v++) {
      if (v === 0 || v % 2 !== 0) continue;
      axisLabels += `<text x="${toPx(v)}" y="${toPy(0) + tickYOff}" font-size="${tickFont}" fill="#64748B" text-anchor="middle">${v}</text>`;
      axisLabels += `<text x="${toPx(0) - tickXOff}" y="${toPy(v) + 3}" font-size="${tickFont}" fill="#64748B" text-anchor="end">${v}</text>`;
    }
  }
  axisLabels += `<text x="${toPx(0) - 5}" y="${toPy(0) + 11}" font-size="9" font-weight="700" fill="#334155" text-anchor="end">0</text>`;

  const fn = (x) => a * x * x + b * x + c;
  let pathD = '';
  const step = 0.15;
  for (let x = -range - 2; x <= range + 2 + 1e-6; x += step) {
    const y = fn(x);
    const px = toPx(x).toFixed(1);
    const py = toPy(y).toFixed(1);
    pathD += (pathD === '' ? `M ${px} ${py}` : ` L ${px} ${py}`);
  }

  let shadeEl = '';
  if (shade) {
    let shadePathD = '';
    let shadeA = a;
    if (interactiveId) {
      const uniquePts = [];
      const seenX = new Set();
      (userPoints || []).forEach(pt => {
        if (!seenX.has(pt.x)) {
          seenX.add(pt.x);
          uniquePts.push(pt);
        }
      });
      if (uniquePts.length >= 3) {
        const [p1, p2, p3] = uniquePts;
        const x1 = p1.x, y1 = p1.y, x2 = p2.x, y2 = p2.y, x3 = p3.x, y3 = p3.y;
        const denom = (x1 - x2) * (x1 - x3) * (x2 - x3);
        if (Math.abs(denom) > 1e-6) {
          const fa = (x3 * (y2 - y1) + x2 * (y1 - y3) + x1 * (y3 - y2)) / denom;
          const fb = (x3 * x3 * (y1 - y2) + x2 * x2 * (y3 - y1) + x1 * x1 * (y2 - y3)) / denom;
          const fc = (x2 * x3 * (x2 - x3) * y1 + x3 * x1 * (x3 - x1) * y2 + x1 * x2 * (x1 - x2) * y3) / denom;
          if (Math.abs(fa) > 1e-6) {
            shadeA = fa;
            for (let x = -range - 2; x <= range + 2 + 1e-6; x += step) {
              const y = fa * x * x + fb * x + fc;
              const px = toPx(x).toFixed(1), py = toPy(y).toFixed(1);
              shadePathD += (shadePathD === '' ? `M ${px} ${py}` : ` L ${px} ${py}`);
            }
          }
        }
      }
    } else {
      shadePathD = pathD;
    }
    if (shadePathD) {
      let geom = shade;
      if (shade === 'inside') geom = shadeA > 0 ? 'above' : 'below';
      if (shade === 'outside') geom = shadeA > 0 ? 'below' : 'above';
      const bigTop = toPy(range + 15).toFixed(1);
      const bigBot = toPy(-range - 15).toFixed(1);
      const xLeft = toPx(-range - 2).toFixed(1);
      const xRight = toPx(range + 2).toFixed(1);
      const areaPath = geom === 'above'
        ? `${shadePathD} L ${xRight} ${bigTop} L ${xLeft} ${bigTop} Z`
        : `${shadePathD} L ${xRight} ${bigBot} L ${xLeft} ${bigBot} Z`;
      shadeEl = `<path d="${areaPath}" fill="rgba(79, 70, 229, 0.22)" stroke="none"/>`;
    }
  }

  let axisLine = '';
  if (showAxis && a !== 0) {
    const h = -b / (2 * a);
    if (h >= -range && h <= range) {
      const hx = toPx(h).toFixed(1);
      axisLine = `<line x1="${hx}" y1="${pad}" x2="${hx}" y2="${size - pad}" stroke="#0D9488" stroke-width="1.5" stroke-dasharray="4 3"/>`;
    }
  }

  let secantEl = '';
  if (secant) {
    const x1p = toPx(secant.x1), y1p = toPy(secant.y1);
    const x2p = toPx(secant.x2), y2p = toPy(secant.y2);
    secantEl = `
      <line x1="${x1p}" y1="${y1p}" x2="${x2p}" y2="${y2p}" stroke="#D97706" stroke-width="2.5"/>
      <circle cx="${x1p}" cy="${y1p}" r="4.5" fill="#D97706" stroke="#fff" stroke-width="1.5"/>
      <circle cx="${x2p}" cy="${y2p}" r="4.5" fill="#D97706" stroke="#fff" stroke-width="1.5"/>
    `;
  }

  let ptsEl = '';
  points.forEach(p => {
    ptsEl += `<circle cx="${toPx(p.x).toFixed(1)}" cy="${toPy(p.y).toFixed(1)}" r="4.5" fill="${p.color || '#0D9488'}" stroke="#fff" stroke-width="1.5"/>`;
  });

  let userEl = '';
  let userCurveEl = '';
  if (userPoints && userPoints.length) {
    userPoints.forEach(p => {
      userEl += `<circle cx="${toPx(p.x).toFixed(1)}" cy="${toPy(p.y).toFixed(1)}" r="5" fill="#4F46E5" stroke="#fff" stroke-width="1.5"/>`;
    });
    if (drawUserCurve && userPoints.length >= 3) {
      const sorted = [...userPoints].sort((p, q) => p.x - q.x);
      let d = '';
      sorted.forEach((p, idx) => {
        d += (idx === 0 ? `M ${toPx(p.x).toFixed(1)} ${toPy(p.y).toFixed(1)}` : ` L ${toPx(p.x).toFixed(1)} ${toPy(p.y).toFixed(1)}`);
      });
      userCurveEl = `<path d="${d}" fill="none" stroke="#4F46E5" stroke-width="2" ${dashed ? 'stroke-dasharray="6 4"' : ''} opacity="0.65"/>`;
    }
  }

  const showModelCurve = !interactiveId;
  const curveEl = showModelCurve
    ? `<path d="${pathD}" fill="none" stroke="#1E1B4B" stroke-width="2.4" ${dashed ? 'stroke-dasharray="6 4"' : ''}/>`
    : '';

  let secondCurveEl = '';
  if (secondCurve) {
    let d2 = '';
    for (let x = -range - 2; x <= range + 2 + 1e-6; x += step) {
      const y2 = secondCurve.a * x * x + secondCurve.b * x + secondCurve.c;
      const px2 = toPx(x).toFixed(1), py2 = toPy(y2).toFixed(1);
      d2 += (d2 === '' ? `M ${px2} ${py2}` : ` L ${px2} ${py2}`);
    }
    secondCurveEl = `<path d="${d2}" fill="none" stroke="${secondCurve.color || '#E11D48'}" stroke-width="2.2" ${secondCurve.dashed ? 'stroke-dasharray="6 4"' : ''}/>`;
  }

  const cls = interactiveId ? 'svg-grid-interactive' : 'svg-thumb';
  const idAttr = interactiveId ? `id="${interactiveId}"` : '';

  return `<svg ${idAttr} class="${cls}" width="${size}" height="${size}" viewBox="0 0 ${size} ${size}" data-range="${range}" data-pad="${pad}">
    <defs><clipPath id="${clipId}"><rect x="${pad}" y="${pad}" width="${plotW}" height="${plotW}"/></clipPath></defs>
    <rect x="${pad}" y="${pad}" width="${plotW}" height="${plotW}" fill="#FFFFFF" stroke="#94A3B8" stroke-width="1"/>
    ${gridLines}
    <g clip-path="url(#${clipId})">
      ${shadeEl}
      ${axisLine}
      ${curveEl}
      ${secondCurveEl}
      ${userCurveEl}
      ${secantEl}
      ${ptsEl}
      ${userEl}
    </g>
    ${axisLabels}
  </svg>`;
}

export function getGridCoordFromClick(svgEl, ev) {
  const rect = svgEl.getBoundingClientRect();
  const range = Number(svgEl.dataset.range || 6);
  const pad = Number(svgEl.dataset.pad || 16);
  const size = Number(svgEl.getAttribute('width') || 245);
  const plotW = size - 2 * pad;
  const cx = ((ev.clientX - rect.left) / rect.width) * size;
  const cy = ((ev.clientY - rect.top) / rect.height) * size;
  const gx = Math.round(((cx - pad) / plotW) * (2 * range) - range);
  const gy = Math.round(range - ((cy - pad) / plotW) * (2 * range));
  if (gx < -range || gx > range || gy < -range || gy > range) return null;
  return { x: gx, y: gy };
}

// General Coordinate Graph Renderer (Linear, Linear Inequalities, Piecewise, Discrete, Polynomials, Abs, Systems of Inequalities)
export function buildCoordinateSVG(spec, size = 185) {
  if (!spec) return '';
  if (!spec.kind || spec.kind === 'parabola') {
    return buildParabolaSVG({ ...spec, size });
  }

  const range = spec.range || 5;
  const pad = 16;
  const plotW = size - 2 * pad;
  const toPx = (x) => pad + ((x + range) / (2 * range)) * plotW;
  const toPy = (y) => pad + ((range - y) / (2 * range)) * plotW;
  const clipId = 'gclip_' + Math.random().toString(36).slice(2, 9);

  let gridLines = '';
  for (let v = -range; v <= range; v++) {
    const px = toPx(v).toFixed(1);
    const py = toPy(v).toFixed(1);
    const isZero = v === 0;
    gridLines += `<line x1="${px}" y1="${pad}" x2="${px}" y2="${size - pad}" stroke="${isZero ? '#0F172A' : '#E2E8F0'}" stroke-width="${isZero ? 1.5 : 1}"/>`;
    gridLines += `<line x1="${pad}" y1="${py}" x2="${size - pad}" y2="${py}" stroke="${isZero ? '#0F172A' : '#E2E8F0'}" stroke-width="${isZero ? 1.5 : 1}"/>`;
  }

  let axisLabels = '';
  if (size >= 140) {
    const tickFont = size < 200 ? 7.5 : 9;
    const tickYOff = size < 200 ? 10 : 12;
    const tickXOff = size < 200 ? 4 : 6;
    for (let v = -range; v <= range; v++) {
      if (v === 0 || v % 2 !== 0) continue;
      axisLabels += `<text x="${toPx(v)}" y="${toPy(0) + tickYOff}" font-size="${tickFont}" fill="#64748B" text-anchor="middle">${v}</text>`;
      axisLabels += `<text x="${toPx(0) - tickXOff}" y="${toPy(v) + 3}" font-size="${tickFont}" fill="#64748B" text-anchor="end">${v}</text>`;
    }
  }
  axisLabels += `<text x="${toPx(0) - 5}" y="${toPy(0) + 11}" font-size="9" font-weight="700" fill="#334155" text-anchor="end">0</text>`;

  let content = '';

  if (spec.kind === 'linear' || spec.kind === 'linearIneq') {
    const m = spec.m ?? 1;
    const b = spec.b ?? 0;
    const xL = -range - 1, xR = range + 1;
    const yL = m * xL + b, yR = m * xR + b;

    if (spec.kind === 'linearIneq' && spec.shade) {
      const topY = toPy(range + 10).toFixed(1);
      const botY = toPy(-range - 10).toFixed(1);
      const edgeY = spec.shade === 'above' ? topY : botY;
      const poly = `M ${toPx(xL).toFixed(1)} ${toPy(yL).toFixed(1)} L ${toPx(xR).toFixed(1)} ${toPy(yR).toFixed(1)} L ${toPx(xR).toFixed(1)} ${edgeY} L ${toPx(xL).toFixed(1)} ${edgeY} Z`;
      content += `<path d="${poly}" fill="rgba(79, 70, 229, 0.24)"/>`;
    }
    content += `<line x1="${toPx(xL).toFixed(1)}" y1="${toPy(yL).toFixed(1)}" x2="${toPx(xR).toFixed(1)}" y2="${toPy(yR).toFixed(1)}" stroke="#1E1B4B" stroke-width="2.4" ${spec.dashed ? 'stroke-dasharray="6 4"' : ''}/>`;
    (spec.points || []).forEach(pt => {
      content += `<circle cx="${toPx(pt.x).toFixed(1)}" cy="${toPy(pt.y).toFixed(1)}" r="4.5" fill="${pt.color || '#0D9488'}" stroke="#fff" stroke-width="1.5"/>`;
    });
  } else if (spec.kind === 'discrete') {
    (spec.points || []).forEach(pt => {
      const [px, py] = Array.isArray(pt) ? pt : [pt.x, pt.y];
      content += `<circle cx="${toPx(px).toFixed(1)}" cy="${toPy(py).toFixed(1)}" r="4.8" fill="#4F46E5" stroke="#fff" stroke-width="1.5"/>`;
    });
  } else if (spec.kind === 'poly') {
    const coeffs = spec.coeffs || [1, 0, 0];
    const evalPoly = (x) => {
      let sum = 0;
      for (let i = 0; i < coeffs.length; i++) {
        sum = sum * x + coeffs[i];
      }
      return sum;
    };
    let d = '';
    for (let x = -range - 1; x <= range + 1 + 1e-6; x += 0.1) {
      const px = toPx(x).toFixed(1);
      const py = toPy(evalPoly(x)).toFixed(1);
      d += (d === '' ? `M ${px} ${py}` : ` L ${px} ${py}`);
    }
    content += `<path d="${d}" fill="none" stroke="#1E1B4B" stroke-width="2.4"/>`;
  } else if (spec.kind === 'abs') {
    const { a = 1, h = 0, k = 0 } = spec;
    let d = '';
    for (let x = -range - 1; x <= range + 1 + 1e-6; x += 0.2) {
      const y = a * Math.abs(x - h) + k;
      const px = toPx(x).toFixed(1), py = toPy(y).toFixed(1);
      d += (d === '' ? `M ${px} ${py}` : ` L ${px} ${py}`);
    }
    content += `<path d="${d}" fill="none" stroke="#1E1B4B" stroke-width="2.4"/>`;
    content += `<circle cx="${toPx(h).toFixed(1)}" cy="${toPy(k).toFixed(1)}" r="4" fill="#4F46E5" stroke="#fff" stroke-width="1.2"/>`;
  } else if (spec.kind === 'piecewise') {
    for (const pc of (spec.pieces || [])) {
      const y1 = pc.m * pc.xMin + pc.b;
      const y2 = pc.m * pc.xMax + pc.b;
      content += `<line x1="${toPx(pc.xMin).toFixed(1)}" y1="${toPy(y1).toFixed(1)}" x2="${toPx(pc.xMax).toFixed(1)}" y2="${toPy(y2).toFixed(1)}" stroke="#0D9488" stroke-width="2.6"/>`;
      if (pc.openStart) {
        content += `<circle cx="${toPx(pc.xMin).toFixed(1)}" cy="${toPy(y1).toFixed(1)}" r="4.5" fill="#fff" stroke="#0D9488" stroke-width="2.2"/>`;
      } else if (pc.closedStart) {
        content += `<circle cx="${toPx(pc.xMin).toFixed(1)}" cy="${toPy(y1).toFixed(1)}" r="4.5" fill="#0D9488"/>`;
      }
      if (pc.openEnd) {
        content += `<circle cx="${toPx(pc.xMax).toFixed(1)}" cy="${toPy(y2).toFixed(1)}" r="4.5" fill="#fff" stroke="#0D9488" stroke-width="2.2"/>`;
      } else if (pc.closedEnd) {
        content += `<circle cx="${toPx(pc.xMax).toFixed(1)}" cy="${toPy(y2).toFixed(1)}" r="4.5" fill="#0D9488"/>`;
      }
    }
  } else if (spec.kind === 'sysIneq') {
    const evalLineIneq = (l, x, y) => {
      const lhs = l.a * x + l.b * y;
      if (l.op === '<=') return lhs <= l.c + 1e-6;
      if (l.op === '<') return lhs < l.c;
      if (l.op === '>=') return lhs >= l.c - 1e-6;
      return lhs > l.c;
    };
    const drawLine = (l, color) => {
      if (Math.abs(l.b) < 1e-6) {
        const xv = l.c / l.a;
        const px = toPx(xv).toFixed(1);
        return `<line x1="${px}" y1="${pad}" x2="${px}" y2="${size - pad}" stroke="${color}" stroke-width="2.2" ${l.dashed ? 'stroke-dasharray="6 4"' : ''}/>`;
      }
      const x1 = -range - 1, x2 = range + 1;
      const y1 = (l.c - l.a * x1) / l.b;
      const y2 = (l.c - l.a * x2) / l.b;
      return `<line x1="${toPx(x1).toFixed(1)}" y1="${toPy(y1).toFixed(1)}" x2="${toPx(x2).toFixed(1)}" y2="${toPy(y2).toFixed(1)}" stroke="${color}" stroke-width="2.2" ${l.dashed ? 'stroke-dasharray="6 4"' : ''}/>`;
    };
    // Rasterize overlap region crisply onto a fine grid inside plotW
    const cells = 28;
    const cellW = plotW / cells;
    for (let i = 0; i < cells; i++) {
      for (let j = 0; j < cells; j++) {
        const gx = -range + ((i + 0.5) / cells) * (2 * range);
        const gy = range - ((j + 0.5) / cells) * (2 * range);
        if (evalLineIneq(spec.l1, gx, gy) && evalLineIneq(spec.l2, gx, gy)) {
          content += `<rect x="${(pad + i * cellW).toFixed(1)}" y="${(pad + j * cellW).toFixed(1)}" width="${(cellW + 0.6).toFixed(1)}" height="${(cellW + 0.6).toFixed(1)}" fill="rgba(79, 70, 229, 0.25)"/>`;
        }
      }
    }
    content += drawLine(spec.l1, '#1E1B4B');
    content += drawLine(spec.l2, '#0D9488');
  }

  return `<svg class="svg-thumb" width="${size}" height="${size}" viewBox="0 0 ${size} ${size}">
    <defs><clipPath id="${clipId}"><rect x="${pad}" y="${pad}" width="${plotW}" height="${plotW}"/></clipPath></defs>
    <rect x="${pad}" y="${pad}" width="${plotW}" height="${plotW}" fill="#FFFFFF" stroke="#94A3B8" stroke-width="1"/>
    ${gridLines}
    <g clip-path="url(#${clipId})">${content}</g>
    ${axisLabels}
  </svg>`;
}
