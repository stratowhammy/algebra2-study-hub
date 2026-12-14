import { buildParabolaSVG, buildCoordinateSVG, getGridCoordFromClick } from './svg-graphs.js';
import { gcd, simplifyRadicalInt } from './math-utils.js';

// =========================================================================
// STATE OBJECTS FOR INTERACTIVE MANIPULATIVES
// =========================================================================
export const Lab3State = {
  featSub: 'curve', mode: 'vertex',
  a: 1, h: 2, k: -4,
  sa: -2, sb: 8, sc: 3,
  root1: -2, root2: 6,
  mmA: -2, mmB: 8, mmC: 3,
  formTab: 'box',
  boxA: 3, boxP: 2, boxQ: -1, boxK: 5, boxLeft: 3,
  chkKind: 'vertex', chkVA: 1, chkVH: 4, chkVK: -3, chkFA: 1, chkR1: -1, chkR2: 5, chkSA: 2, chkSB: -8, chkSC: 5,
  arocA: 1, arocB: -2, arocC: 3, x1: -1, x2: 3,
  facMode: 'presets', facPreset: 0,
  cxA: 4, cxB: 5, cxC: -6, cxM: 8, cxN: -3,
  radVal: -45, selectedSq: 9,
  ctsB: 8, ctsLeftConst: 5, ctsRight: 0,
  qfA: 2, qfB: -8, qfC: 3, qfRHS: 0, setZeroGate: true,
  eqPreset: 0, userPts: [],
  ineqOp: '<=', ineqA: -1, ineqB: 4, ineqC: -1, userLine: 'SOLID', userShade: 'Inside',
  errView: 'uncentered', errSym: '<'
};

export const Lab1State = {
  linIdx: 0,
  intRate: -15, intStart: 60,
  domKind: 'parabola',
  featSub: 'parabola',
  symKind: 'even',
  ta: -2, th: 3, tk: 4,
  pwLeftOp: '<', pwRightOp: '>=',
  ineqM: -2, ineqB: 3, ineqOp: '>='
};

export const Lab2State = {
  eqA: -3, eqH: 4, eqC: 15,
  litB: 4,
  absA: 2, absH: 3, absK: 4, absOp: '>',
  stdA: 3, stdB: -4, stdC: 12,
  p1x: -2, p1y: 1, p2x: 4, p2y: 5,
  sysType: 'independent',
  s3x: 1, s3y: 2, s3z: 3,
  siOp1: '<=', siOp2: '>'
};

export const Lab4State = {
  deg: 3, lc: -2, terms: 2,
  ebDeg: 3, ebSign: -1,
  opMode: 'sub',
  multA: 2, multB: -3,
  synRoot: 2, synZero: true,
  ldShowRem: true
};

const FAC_PRESETS = [
  { label: '6x² + 13x - 5 = 0', gcf: '', a: 6, b: 13, c: -5, m: 15, n: -2, box: ['6x²', '15x', '-2x', '-5'], fac: '(2x + 5)(3x - 1) = 0', roots: 'x = -5/2, x = 1/3' },
  { label: '10x² - 5x - 15 = 0 (GCF)', gcf: '5(2x² - x - 3) = 0', a: 2, b: -1, c: -3, m: -3, n: 2, box: ['2x²', '-3x', '2x', '-3'], fac: '5(2x - 3)(x + 1) = 0', roots: 'x = 3/2, x = -1' },
  { label: '15x³ - 5x² - 50x (Cubic)', gcf: '5x(3x² - x - 10)', a: 3, b: -1, c: -10, m: -6, n: 5, box: ['3x²', '-6x', '5x', '-10'], fac: '5x(x - 2)(3x + 5)', roots: 'Keep 5x in front!' },
  { label: '16x³ + 24x² - 40x (Cubic)', gcf: '8x(2x² + 3x - 5)', a: 2, b: 3, c: -5, m: 5, n: -2, box: ['2x²', '5x', '-2x', '-5'], fac: '8x(2x + 5)(x - 1)', roots: 'Keep 8x in front!' }
];

const GRAPH_PRESETS = [
  { label: 'f(x) = -2(x + 1)² + 6', a: -2, b: -4, c: 4, h: -1, k: 6 },
  { label: 'f(x) = x² - 6x + 5', a: 1, b: -6, c: 5, h: 3, k: -4 },
  { label: 'f(x) = 2x² - 8x + 5', a: 2, b: -8, c: 5, h: 2, k: -3 }
];

// =========================================================================
// DISPATCHER
// =========================================================================
export function renderManipulative(manipId, container, rerender) {
  const map = {
    // Module 3 (All 11 wholesale)
    m3_features: renderM3_Features,
    m3_maxmin: renderM3_MaxMin,
    m3_forms: renderM3_Forms,
    m3_aroc: renderM3_AROC,
    m3_factor: renderM3_Factor,
    m3_complex: renderM3_Complex,
    m3_cts: renderM3_CTS,
    m3_qf: renderM3_QF,
    m3_graph: renderM3_Graph,
    m3_ineq: renderM3_Ineq,
    m3_errors: renderM3_Errors,
    // Module 1
    m1_linear: renderM1_Linear,
    m1_intercepts: renderM1_Intercepts,
    m1_domrange: renderM1_DomRange,
    m1_features: renderM1_Features,
    m1_symmetry: renderM1_Symmetry,
    m1_transform: renderM1_Transform,
    m1_piecewise: renderM1_Piecewise,
    m1_ineq: renderM1_Ineq,
    // Module 2
    m2_eq: renderM2_Eq,
    m2_literal: renderM2_Literal,
    m2_abs: renderM2_Abs,
    m2_forms: renderM2_Forms,
    m2_linebuilder: renderM2_LineBuilder,
    m2_sys2: renderM2_Sys2,
    m2_sys3: renderM2_Sys3,
    m2_sysineq: renderM2_SysIneq,
    // Module 4
    m4_classify: renderM4_Classify,
    m4_endbehavior: renderM4_EndBehavior,
    m4_polyops: renderM4_PolyOps,
    m4_polymult: renderM4_PolyMult,
    m4_synth: renderM4_Synth,
    m4_longdiv: renderM4_LongDiv
  };
  const fn = map[manipId];
  if (fn) fn(container, rerender);
  else container.innerHTML = `<div class="card"><h3 class="card-title">Interactive Concept Helper</h3><p>Use the hints and worked steps to solve each question on the right.</p></div>`;
}

// =========================================================================
// MODULE 3 MANIPULATIVES (WHOLESALE)
// =========================================================================
function renderM3_Features(col, rerender) {
  const s = Lab3State;
  if (s.featSub === 'roots') {
    const mid = (s.root1 + s.root2) / 2;
    const sumR = s.root1 + s.root2;
    const prodR = s.root1 * s.root2;
    const upA = 0.25, upB = -0.25 * sumR, upC = 0.25 * prodR;
    const dnA = -0.25, dnB = 0.25 * sumR, dnC = -0.25 * prodR;
    const upVy = upA * mid * mid + upB * mid + upC;
    const dnVy = dnA * mid * mid + dnB * mid + dnC;

    col.innerHTML = `
      <div class="card">
        <div class="card-header">
          <h3 class="card-title">Roots-Midpoint &amp; Feature Explorer</h3>
          <div style="display:flex;gap:6px">
            <button class="btn btn-sm" id="m3f-curve">Features Explorer</button>
            <button class="btn btn-sm btn-teal" id="m3f-roots">Roots Midpoint</button>
          </div>
        </div>
        <div class="grid-2" style="margin-bottom:10px">
          <label style="font-size:0.82rem;font-weight:700">Root 1 (r₁)<br><input id="m3f-r1" class="compact" type="number" min="-5" max="5" value="${s.root1}"></label>
          <label style="font-size:0.82rem;font-weight:700">Root 2 (r₂)<br><input id="m3f-r2" class="compact" type="number" min="-5" max="5" value="${s.root2}"></label>
        </div>
        <div style="display:flex;justify-content:center;margin:10px 0">
          ${buildParabolaSVG({
            a: upA, b: upB, c: upC, size: 245, range: 6, showAxis: true,
            secondCurve: { a: dnA, b: dnB, c: dnC, color: '#E11D48', dashed: true },
            points: [
              { x: s.root1, y: 0, color: '#0D9488' },
              { x: s.root2, y: 0, color: '#0D9488' },
              { x: mid, y: upVy, color: '#4F46E5' },
              { x: mid, y: dnVy, color: '#E11D48' }
            ]
          })}
        </div>
        <div class="math-block" style="font-size:0.94rem">
          Axis of Symmetry: x = (${s.root1} + ${s.root2}) / 2 = <strong>${mid.toFixed(1).replace(/\.0$/, '')}</strong>
        </div>
        <div class="manip-tip">Middle of two roots = (r₁ + r₂) / 2. Both up and down curves share these roots—only the <strong>middle line</strong> is guaranteed.</div>
      </div>`;
    col.querySelector('#m3f-curve').onclick = () => { s.featSub = 'curve'; rerender(); };
    col.querySelector('#m3f-roots').onclick = () => { s.featSub = 'roots'; rerender(); };
    col.querySelector('#m3f-r1').onchange = (e) => { s.root1 = Number(e.target.value) || 0; rerender(); };
    col.querySelector('#m3f-r2').onchange = (e) => { s.root2 = Number(e.target.value) || 0; rerender(); };
    return;
  }

  const a = s.mode === 'vertex' ? s.a : s.sa;
  const b = s.mode === 'vertex' ? -2 * s.a * s.h : s.sb;
  const c = s.mode === 'vertex' ? s.a * s.h * s.h + s.k : s.sc;
  const vx = a !== 0 ? (-b / (2 * a)) : 0;
  const vy = a * vx * vx + b * vx + c;
  const disc = b * b - 4 * a * c;
  const realCount = disc > 1e-9 ? 2 : (Math.abs(disc) <= 1e-9 ? 1 : 0);
  const eqLabel = s.mode === 'vertex'
    ? `f(x) = ${s.a}(x ${s.h >= 0 ? '- ' + s.h : '+ ' + Math.abs(s.h)})² ${s.k >= 0 ? '+ ' + s.k : '- ' + Math.abs(s.k)}`
    : `f(x) = ${s.sa}x² ${s.sb >= 0 ? '+ ' + s.sb : '- ' + Math.abs(s.sb)}x ${s.sc >= 0 ? '+ ' + s.sc : '- ' + Math.abs(s.sc)}`;

  col.innerHTML = `
    <div class="card">
      <div class="card-header">
        <h3 class="card-title">Parabola Features Explorer</h3>
        <div style="display:flex;gap:6px;flex-wrap:wrap">
          <button class="btn btn-sm btn-teal" id="m3f-curve">Features Explorer</button>
          <button class="btn btn-sm" id="m3f-roots">Roots Midpoint</button>
        </div>
      </div>
      <div style="display:flex;gap:6px;margin-bottom:10px">
        <button class="btn btn-sm ${s.mode === 'vertex' ? 'btn-primary' : ''}" id="m3f-vmode">Vertex Form</button>
        <button class="btn btn-sm ${s.mode === 'standard' ? 'btn-primary' : ''}" id="m3f-smode">Standard Signs (a, c)</button>
      </div>
      <div class="math-block">${eqLabel}</div>
      <div style="display:flex;flex-wrap:wrap;gap:14px;align-items:flex-start;margin-top:10px">
        <div>${buildParabolaSVG({ a, b, c, size: 225, range: 6, showAxis: true, points: [{ x: vx, y: vy, color: '#4F46E5' }, { x: 0, y: c, color: '#0D9488' }] })}</div>
        <div style="flex:1;min-width:185px">
          ${s.mode === 'vertex' ? `
            <div class="slider-row"><label>a =</label><input id="m3f-sl1" type="range" min="-3" max="3" step="0.5" value="${s.a}"><span class="slider-val">${s.a}</span></div>
            <div class="slider-row"><label>h =</label><input id="m3f-sl2" type="range" min="-4" max="4" step="1" value="${s.h}"><span class="slider-val">${s.h}</span></div>
            <div class="slider-row"><label>k =</label><input id="m3f-sl3" type="range" min="-5" max="5" step="1" value="${s.k}"><span class="slider-val">${s.k}</span></div>
          ` : `
            <div class="slider-row"><label>a =</label><input id="m3f-sl1" type="range" min="-3" max="3" step="1" value="${s.sa}"><span class="slider-val">${s.sa}</span></div>
            <div class="slider-row"><label>b =</label><input id="m3f-sl2" type="range" min="-8" max="8" step="1" value="${s.sb}"><span class="slider-val">${s.sb}</span></div>
            <div class="slider-row"><label>c =</label><input id="m3f-sl3" type="range" min="-5" max="5" step="1" value="${s.sc}"><span class="slider-val">${s.sc}</span></div>
          `}
          <div style="font-size:0.85rem;line-height:1.7;margin-top:8px">
            <div>Vertex: <strong>(${vx.toFixed(1).replace(/\.0$/, '')}, ${vy.toFixed(1).replace(/\.0$/, '')})</strong></div>
            <div>Opens: <strong>${a > 0 ? 'Upward (Min)' : 'Downward (Max)'}</strong></div>
            <div>y-int (0, c): <strong>(0, ${c.toFixed(1).replace(/\.0$/, '')})</strong></div>
            <div>Real Solutions: <strong>${realCount}</strong></div>
          </div>
        </div>
      </div>
      <div class="manip-tip"><strong>c</strong> is the y-intercept. Slide <strong>a</strong>, <strong>c</strong>, and <strong>k</strong> to see how x-intercepts change.</div>
    </div>`;
  col.querySelector('#m3f-curve').onclick = () => { s.featSub = 'curve'; rerender(); };
  col.querySelector('#m3f-roots').onclick = () => { s.featSub = 'roots'; rerender(); };
  col.querySelector('#m3f-vmode').onclick = () => { s.mode = 'vertex'; rerender(); };
  col.querySelector('#m3f-smode').onclick = () => { s.mode = 'standard'; rerender(); };
  col.querySelector('#m3f-sl1').oninput = (e) => {
    const v = Number(e.target.value);
    if (v !== 0) { if (s.mode === 'vertex') s.a = v; else s.sa = v; rerender(); }
  };
  col.querySelector('#m3f-sl2').oninput = (e) => { if (s.mode === 'vertex') s.h = Number(e.target.value); else s.sb = Number(e.target.value); rerender(); };
  col.querySelector('#m3f-sl3').oninput = (e) => { if (s.mode === 'vertex') s.k = Number(e.target.value); else s.sc = Number(e.target.value); rerender(); };
}

function renderM3_MaxMin(col, rerender) {
  const s = Lab3State;
  const a = s.mmA || 1, b = s.mmB, c = s.mmC;
  const vx = -b / (2 * a);
  const vy = a * vx * vx + b * vx + c;
  col.innerHTML = `
    <div class="card">
      <div class="card-header">
        <h3 class="card-title">Two-Step Highest / Lowest Point Tool</h3>
        <span class="badge badge-teal">X Finds Where · Y Finds Value</span>
      </div>
      <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:10px">
        <button class="btn btn-sm" id="mm-p1">y = -2x² + 8x + 3</button>
        <button class="btn btn-sm" id="mm-p2">y = x² - 8x + 11</button>
        <button class="btn btn-sm" id="mm-p3">y = 2x² - 12x + 11</button>
      </div>
      <div class="grid-3" style="margin-bottom:10px">
        <label style="font-size:0.78rem;font-weight:700">a<br><input id="mm-a" class="compact" type="number" value="${a}"></label>
        <label style="font-size:0.78rem;font-weight:700">b<br><input id="mm-b" class="compact" type="number" value="${b}"></label>
        <label style="font-size:0.78rem;font-weight:700">c<br><input id="mm-c" class="compact" type="number" value="${c}"></label>
      </div>
      <div class="math-block">y = ${a}x² ${b >= 0 ? '+ ' + b : '- ' + Math.abs(b)}x ${c >= 0 ? '+ ' + c : '- ' + Math.abs(c)}</div>
      <div style="display:flex;justify-content:center;margin:10px 0">
        ${buildParabolaSVG({ a, b, c, size: 215, range: 6, showAxis: true, points: [{ x: vx, y: vy, color: '#4F46E5' }] })}
      </div>
      <div class="two-box-grid">
        <div class="organizer-box"><div class="box-label">Where? (x = -b/2a)</div><div class="math">x = ${vx.toFixed(2).replace(/\.00$/, '')}</div></div>
        <div class="organizer-box" style="border-color:var(--teal);background:#F0FDFA"><div class="box-label">${a > 0 ? 'Minimum' : 'Maximum'} (y)</div><div class="math">${vy.toFixed(2).replace(/\.00$/, '')}</div></div>
      </div>
      <div class="manip-tip">First find <strong>x</strong>, then plug <strong>x</strong> back in for the actual <strong>${a > 0 ? 'Minimum' : 'Maximum'} (y)</strong>.</div>
    </div>`;
  col.querySelector('#mm-p1').onclick = () => { Object.assign(s, { mmA: -2, mmB: 8, mmC: 3 }); rerender(); };
  col.querySelector('#mm-p2').onclick = () => { Object.assign(s, { mmA: 1, mmB: -8, mmC: 11 }); rerender(); };
  col.querySelector('#mm-p3').onclick = () => { Object.assign(s, { mmA: 2, mmB: -12, mmC: 11 }); rerender(); };
  col.querySelector('#mm-a').onchange = (e) => { const v = Number(e.target.value); if (v !== 0) { s.mmA = v; rerender(); } };
  col.querySelector('#mm-b').onchange = (e) => { s.mmB = Number(e.target.value) || 0; rerender(); };
  col.querySelector('#mm-c').onchange = (e) => { s.mmC = Number(e.target.value) || 0; rerender(); };
}

function renderM3_Forms(col, rerender) {
  const s = Lab3State;
  if (s.formTab === 'checker') {
    let vx = 0, vy = 0, expr = '';
    if (s.chkKind === 'vertex') {
      vx = s.chkVH; vy = s.chkVK;
      expr = `y = ${s.chkVA}(x ${vx >= 0 ? '- ' + vx : '+ ' + Math.abs(vx)})² ${vy >= 0 ? '+ ' + vy : '- ' + Math.abs(vy)}`;
    } else if (s.chkKind === 'factored') {
      vx = (s.chkR1 + s.chkR2) / 2;
      vy = s.chkFA * (vx - s.chkR1) * (vx - s.chkR2);
      expr = `y = ${s.chkFA}(x ${s.chkR1 >= 0 ? '- ' + s.chkR1 : '+ ' + Math.abs(s.chkR1)})(x ${s.chkR2 >= 0 ? '- ' + s.chkR2 : '+ ' + Math.abs(s.chkR2)})`;
    } else {
      const sa = s.chkSA || 1;
      vx = -s.chkSB / (2 * sa);
      vy = sa * vx * vx + s.chkSB * vx + s.chkSC;
      expr = `y = ${sa}x² ${s.chkSB >= 0 ? '+ ' + s.chkSB : '- ' + Math.abs(s.chkSB)}x ${s.chkSC >= 0 ? '+ ' + s.chkSC : '- ' + Math.abs(s.chkSC)}`;
    }
    col.innerHTML = `
      <div class="card">
        <div class="card-header">
          <h3 class="card-title">Form-to-Vertex Checker</h3>
          <div style="display:flex;gap:6px">
            <button class="btn btn-sm" id="m3bx-box">2×2 Area Box</button>
            <button class="btn btn-sm btn-teal" id="m3bx-chk">Vertex Checker</button>
          </div>
        </div>
        <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:10px">
          <button class="btn btn-sm ${s.chkKind === 'vertex' ? 'btn-primary' : ''}" id="chk-v">Vertex Form</button>
          <button class="btn btn-sm ${s.chkKind === 'factored' ? 'btn-primary' : ''}" id="chk-f">Factored Form</button>
          <button class="btn btn-sm ${s.chkKind === 'standard' ? 'btn-primary' : ''}" id="chk-s">Standard Form</button>
        </div>
        <div class="grid-3">
          ${s.chkKind === 'vertex' ? `
            <label style="font-size:0.78rem">a<br><input id="c1" class="compact" type="number" value="${s.chkVA}"></label>
            <label style="font-size:0.78rem">h<br><input id="c2" class="compact" type="number" value="${s.chkVH}"></label>
            <label style="font-size:0.78rem">k<br><input id="c3" class="compact" type="number" value="${s.chkVK}"></label>
          ` : s.chkKind === 'factored' ? `
            <label style="font-size:0.78rem">a<br><input id="c1" class="compact" type="number" value="${s.chkFA}"></label>
            <label style="font-size:0.78rem">r₁<br><input id="c2" class="compact" type="number" value="${s.chkR1}"></label>
            <label style="font-size:0.78rem">r₂<br><input id="c3" class="compact" type="number" value="${s.chkR2}"></label>
          ` : `
            <label style="font-size:0.78rem">a<br><input id="c1" class="compact" type="number" value="${s.chkSA}"></label>
            <label style="font-size:0.78rem">b<br><input id="c2" class="compact" type="number" value="${s.chkSB}"></label>
            <label style="font-size:0.78rem">c<br><input id="c3" class="compact" type="number" value="${s.chkSC}"></label>
          `}
        </div>
        <div class="math-block" style="margin-top:10px">${expr}</div>
        <div class="two-box-grid">
          <div class="organizer-box"><div class="box-label">Axis x</div><div class="math">${vx.toFixed(2).replace(/\.00$/, '')}</div></div>
          <div class="organizer-box"><div class="box-label">Vertex (h, k)</div><div class="math">(${vx.toFixed(2).replace(/\.00$/, '')}, ${vy.toFixed(2).replace(/\.00$/, '')})</div></div>
        </div>
      </div>`;
    col.querySelector('#m3bx-box').onclick = () => { s.formTab = 'box'; rerender(); };
    col.querySelector('#m3bx-chk').onclick = () => { s.formTab = 'checker'; rerender(); };
    col.querySelector('#chk-v').onclick = () => { s.chkKind = 'vertex'; rerender(); };
    col.querySelector('#chk-f').onclick = () => { s.chkKind = 'factored'; rerender(); };
    col.querySelector('#chk-s').onclick = () => { s.chkKind = 'standard'; rerender(); };
    const i1 = col.querySelector('#c1'), i2 = col.querySelector('#c2'), i3 = col.querySelector('#c3');
    i1.onchange = () => { const v = Number(i1.value) || 1; if (s.chkKind === 'vertex') s.chkVA = v; else if (s.chkKind === 'factored') s.chkFA = v; else if (v !== 0) s.chkSA = v; rerender(); };
    i2.onchange = () => { const v = Number(i2.value) || 0; if (s.chkKind === 'vertex') s.chkVH = v; else if (s.chkKind === 'factored') s.chkR1 = v; else s.chkSB = v; rerender(); };
    i3.onchange = () => { const v = Number(i3.value) || 0; if (s.chkKind === 'vertex') s.chkVK = v; else if (s.chkKind === 'factored') s.chkR2 = v; else s.chkSC = v; rerender(); };
    return;
  }

  const p2 = s.boxP * s.boxP, pq = s.boxP * s.boxQ, q2 = s.boxQ * s.boxQ;
  const distA = s.boxA * p2, distB = s.boxA * 2 * pq, distC = s.boxA * q2;
  const finalC = distC + s.boxK - s.boxLeft;
  col.innerHTML = `
    <div class="card">
      <div class="card-header">
        <h3 class="card-title">2×2 Multiply Box &amp; Builder</h3>
        <div style="display:flex;gap:6px">
          <button class="btn btn-sm btn-teal" id="m3bx-box">2×2 Area Box</button>
          <button class="btn btn-sm" id="m3bx-chk">Vertex Checker</button>
        </div>
      </div>
      <div class="grid-4" style="margin-bottom:8px">
        <label style="font-size:0.78rem">Left m<br><input id="bx-l" class="compact" type="number" value="${s.boxLeft}"></label>
        <label style="font-size:0.78rem">Lead a<br><input id="bx-a" class="compact" type="number" value="${s.boxA}"></label>
        <label style="font-size:0.78rem">Inner p<br><input id="bx-p" class="compact" type="number" value="${s.boxP}"></label>
        <label style="font-size:0.78rem">Inner q<br><input id="bx-q" class="compact" type="number" value="${s.boxQ}"></label>
      </div>
      <div style="margin-bottom:8px"><label style="font-size:0.78rem">Right k: <input id="bx-k" class="compact" type="number" value="${s.boxK}"></label></div>
      <div class="math-block">y ${s.boxLeft >= 0 ? '+ ' + s.boxLeft : '- ' + Math.abs(s.boxLeft)} = ${s.boxA}(${s.boxP}x ${s.boxQ >= 0 ? '+ ' + s.boxQ : '- ' + Math.abs(s.boxQ)})² ${s.boxK >= 0 ? '+ ' + s.boxK : '- ' + Math.abs(s.boxK)}</div>
      <div style="text-align:center">
        <div class="area-box-wrap">
          <div></div><div class="area-header">${s.boxP}x</div><div class="area-header">${s.boxQ >= 0 ? '+' + s.boxQ : s.boxQ}</div>
          <div class="area-header">${s.boxP}x</div><div class="area-cell">${p2}x²</div><div class="area-cell">${pq}x</div>
          <div class="area-header">${s.boxQ >= 0 ? '+' + s.boxQ : s.boxQ}</div><div class="area-cell">${pq}x</div><div class="area-cell">${q2}</div>
        </div>
      </div>
      <div style="font-size:0.83rem;background:var(--surface-2);padding:10px 12px;border-radius:8px;margin-top:8px;font-family:var(--font-mono);line-height:1.65">
        <div><strong>Box:</strong> ${p2}x² ${2 * pq >= 0 ? '+ ' + 2 * pq : '- ' + Math.abs(2 * pq)}x + ${q2}</div>
        <div><strong>× a (${s.boxA}):</strong> ${distA}x² ${distB >= 0 ? '+ ' + distB : '- ' + Math.abs(distB)}x ${distC >= 0 ? '+ ' + distC : '- ' + Math.abs(distC)}</div>
        <div style="color:var(--primary-dark)"><strong>Isolate y:</strong> y = ${distA}x² ${distB >= 0 ? '+ ' + distB : '- ' + Math.abs(distB)}x ${finalC >= 0 ? '+ ' + finalC : '- ' + Math.abs(finalC)}</div>
      </div>
    </div>`;
  col.querySelector('#m3bx-box').onclick = () => { s.formTab = 'box'; rerender(); };
  col.querySelector('#m3bx-chk').onclick = () => { s.formTab = 'checker'; rerender(); };
  col.querySelector('#bx-l').onchange = (e) => { s.boxLeft = Number(e.target.value) || 0; rerender(); };
  col.querySelector('#bx-a').onchange = (e) => { s.boxA = Number(e.target.value) || 1; rerender(); };
  col.querySelector('#bx-p').onchange = (e) => { s.boxP = Number(e.target.value) || 1; rerender(); };
  col.querySelector('#bx-q').onchange = (e) => { s.boxQ = Number(e.target.value) || 0; rerender(); };
  col.querySelector('#bx-k').onchange = (e) => { s.boxK = Number(e.target.value) || 0; rerender(); };
}

function renderM3_AROC(col, rerender) {
  const s = Lab3State;
  const a = s.arocA || 1, b = s.arocB, c = s.arocC;
  const fn = (x) => a * x * x + b * x + c;
  const y1 = fn(s.x1), y2 = fn(s.x2);
  const aroc = s.x2 !== s.x1 ? ((y2 - y1) / (s.x2 - s.x1)) : NaN;
  const secantObj = s.x1 !== s.x2 ? { x1: s.x1, y1, x2: s.x2, y2 } : null;

  col.innerHTML = `
    <div class="card">
      <div class="card-header"><h3 class="card-title">Average Rate of Change Between Two Points</h3><span class="badge badge-teal">Secant Slope</span></div>
      <div class="grid-3" style="margin-bottom:8px">
        <label style="font-size:0.78rem">a<br><input id="ar-a" class="compact" type="number" value="${a}"></label>
        <label style="font-size:0.78rem">b<br><input id="ar-b" class="compact" type="number" value="${b}"></label>
        <label style="font-size:0.78rem">c<br><input id="ar-c" class="compact" type="number" value="${c}"></label>
      </div>
      <div class="math-block">f(x) = ${a}x² ${b >= 0 ? '+ ' + b : '- ' + Math.abs(b)}x ${c >= 0 ? '+ ' + c : '- ' + Math.abs(c)}</div>
      <div style="display:flex;justify-content:center;margin:8px 0">${buildParabolaSVG({ a, b, c, size: 225, range: 6, secant: secantObj })}</div>
      <div class="slider-row"><label>x₁ =</label><input id="ar-x1" type="range" min="-4" max="4" step="1" value="${s.x1}"><span class="slider-val">${s.x1}</span></div>
      <div class="slider-row"><label>x₂ =</label><input id="ar-x2" type="range" min="-4" max="4" step="1" value="${s.x2}"><span class="slider-val">${s.x2}</span></div>
      <div class="math-block" style="font-size:0.9rem">[(${y2}) - (${y1})] / [(${s.x2}) - (${s.x1})] = <strong>${Number.isFinite(aroc) ? aroc.toFixed(2).replace(/\.00$/, '') : 'undefined'}</strong></div>
    </div>`;
  col.querySelector('#ar-a').onchange = (e) => { const v = Number(e.target.value); if (v !== 0) { s.arocA = v; rerender(); } };
  col.querySelector('#ar-b').onchange = (e) => { s.arocB = Number(e.target.value) || 0; rerender(); };
  col.querySelector('#ar-c').onchange = (e) => { s.arocC = Number(e.target.value) || 0; rerender(); };
  col.querySelector('#ar-x1').oninput = (e) => { s.x1 = Number(e.target.value); rerender(); };
  col.querySelector('#ar-x2').oninput = (e) => { s.x2 = Number(e.target.value); rerender(); };
}

function renderM3_Factor(col, rerender) {
  const s = Lab3State;
  if (s.facMode === 'custom') {
    const ac = s.cxA * s.cxC;
    const prodOk = s.cxM * s.cxN === ac;
    const sumOk = s.cxM + s.cxN === s.cxB;
    col.innerHTML = `
      <div class="card">
        <div class="card-header">
          <h3 class="card-title">Custom X-Puzzle &amp; 2×2 Box</h3>
          <div style="display:flex;gap:6px"><button class="btn btn-sm" id="fc-pre">Examples</button><button class="btn btn-sm btn-teal" id="fc-cus">Custom</button></div>
        </div>
        <div class="grid-3" style="margin-bottom:8px">
          <label style="font-size:0.78rem">a<br><input id="cx-a" class="compact" type="number" value="${s.cxA}"></label>
          <label style="font-size:0.78rem">b<br><input id="cx-b" class="compact" type="number" value="${s.cxB}"></label>
          <label style="font-size:0.78rem">c<br><input id="cx-c" class="compact" type="number" value="${s.cxC}"></label>
        </div>
        <div class="grid-2" style="margin-bottom:8px">
          <label style="font-size:0.78rem">Left m<br><input id="cx-m" class="compact" type="number" value="${s.cxM}"></label>
          <label style="font-size:0.78rem">Right n<br><input id="cx-n" class="compact" type="number" value="${s.cxN}"></label>
        </div>
        <div class="grid-2" style="align-items:center">
          <svg width="144" height="118" viewBox="0 0 136 114" style="margin:0 auto">
            <line x1="20" y1="12" x2="116" y2="102" stroke="#94A3B8" stroke-width="2.5"/>
            <line x1="116" y1="12" x2="20" y2="102" stroke="#94A3B8" stroke-width="2.5"/>
            <text x="68" y="24" text-anchor="middle" font-family="monospace" font-weight="700" font-size="13" fill="#4F46E5">a·c = ${ac}</text>
            <text x="68" y="104" text-anchor="middle" font-family="monospace" font-weight="700" font-size="13" fill="#0D9488">b = ${s.cxB}</text>
            <text x="22" y="61" text-anchor="middle" font-family="monospace" font-weight="700" font-size="14" fill="#0F172A">${s.cxM}</text>
            <text x="114" y="61" text-anchor="middle" font-family="monospace" font-weight="700" font-size="14" fill="#0F172A">${s.cxN}</text>
          </svg>
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:5px;max-width:165px;margin:0 auto">
            <div class="area-cell">${s.cxA}x²</div><div class="area-cell">${s.cxM}x</div>
            <div class="area-cell">${s.cxN}x</div><div class="area-cell">${s.cxC}</div>
          </div>
        </div>
        <div class="feedback show ${(prodOk && sumOk) ? 'ok' : 'trap'}">
          ${(prodOk && sumOk) ? `✓ Pair (${s.cxM}, ${s.cxN}) works!` : `Multiply = ${s.cxM * s.cxN} (need ${ac}) · Add = ${s.cxM + s.cxN} (need ${s.cxB})`}
        </div>
      </div>`;
    col.querySelector('#fc-pre').onclick = () => { s.facMode = 'presets'; rerender(); };
    col.querySelector('#fc-cus').onclick = () => { s.facMode = 'custom'; rerender(); };
    col.querySelector('#cx-a').onchange = (e) => { s.cxA = Number(e.target.value) || 1; rerender(); };
    col.querySelector('#cx-b').onchange = (e) => { s.cxB = Number(e.target.value) || 0; rerender(); };
    col.querySelector('#cx-c').onchange = (e) => { s.cxC = Number(e.target.value) || 0; rerender(); };
    col.querySelector('#cx-m').onchange = (e) => { s.cxM = Number(e.target.value) || 0; rerender(); };
    col.querySelector('#cx-n').onchange = (e) => { s.cxN = Number(e.target.value) || 0; rerender(); };
    return;
  }

  const fp = FAC_PRESETS[s.facPreset];
  col.innerHTML = `
    <div class="card">
      <div class="card-header">
        <h3 class="card-title">GCF, X-Puzzle &amp; 2×2 Box Factoring</h3>
        <div style="display:flex;gap:6px"><button class="btn btn-sm btn-teal" id="fc-pre">Examples</button><button class="btn btn-sm" id="fc-cus">Test Own</button></div>
      </div>
      <div style="display:flex;flex-wrap:wrap;gap:6px;margin-bottom:10px">
        ${FAC_PRESETS.map((p, i) => `<button class="btn btn-sm ${s.facPreset === i ? 'btn-primary' : ''}" data-fp="${i}">${p.label}</button>`).join('')}
      </div>
      <div class="math-block">${fp.label}</div>
      <div style="font-size:0.84rem;margin-bottom:8px"><strong>GCF First:</strong> ${fp.gcf ? `<span class="math">${fp.gcf}</span>` : 'None > 1'}</div>
      <div class="grid-2" style="align-items:center">
        <svg width="144" height="118" viewBox="0 0 136 114" style="margin:0 auto">
          <line x1="20" y1="12" x2="116" y2="102" stroke="#94A3B8" stroke-width="2.5"/>
          <line x1="116" y1="12" x2="20" y2="102" stroke="#94A3B8" stroke-width="2.5"/>
          <text x="68" y="24" text-anchor="middle" font-family="monospace" font-weight="700" font-size="13" fill="#4F46E5">a·c = ${fp.a * fp.c}</text>
          <text x="68" y="104" text-anchor="middle" font-family="monospace" font-weight="700" font-size="13" fill="#0D9488">b = ${fp.b}</text>
          <text x="22" y="61" text-anchor="middle" font-family="monospace" font-weight="700" font-size="14" fill="#0F172A">${fp.m}</text>
          <text x="114" y="61" text-anchor="middle" font-family="monospace" font-weight="700" font-size="14" fill="#0F172A">${fp.n}</text>
        </svg>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:5px;max-width:165px;margin:0 auto">
          <div class="area-cell">${fp.box[0]}</div><div class="area-cell">${fp.box[1]}</div>
          <div class="area-cell">${fp.box[2]}</div><div class="area-cell">${fp.box[3]}</div>
        </div>
      </div>
      <div style="background:var(--emerald-soft);padding:10px 12px;border-radius:8px;font-size:0.84rem;margin-top:10px">
        <strong>Factored:</strong> <span class="math">${fp.fac}</span> · <strong>${fp.roots}</strong>
      </div>
    </div>`;
  col.querySelector('#fc-pre').onclick = () => { s.facMode = 'presets'; rerender(); };
  col.querySelector('#fc-cus').onclick = () => { s.facMode = 'custom'; rerender(); };
  col.querySelectorAll('[data-fp]').forEach(b => b.onclick = () => { s.facPreset = Number(b.dataset.fp); rerender(); });
}

function renderM3_Complex(col, rerender) {
  const s = Lab3State;
  const n = Math.trunc(Number(s.radVal)) || -45;
  const isNeg = n < 0;
  const absN = Math.abs(n);
  const squares = [4, 9, 16, 25, 36, 49, 64, 81, 100];
  const sr = simplifyRadicalInt(absN);
  const selDivides = absN % s.selectedSq === 0;
  const selRoot = Math.round(Math.sqrt(s.selectedSq));
  const leftover = selDivides ? absN / s.selectedSq : absN;

  col.innerHTML = `
    <div class="card">
      <div class="card-header"><h3 class="card-title">Square Roots &amp; Imaginary "i" Helper</h3><span class="badge badge-teal">±√ + i</span></div>
      <div style="display:flex;gap:6px;flex-wrap:wrap;align-items:flex-end;margin-bottom:10px">
        <label style="font-size:0.8rem;font-weight:700">x² = N<br><input id="rad-n" class="compact" type="number" value="${n}"></label>
        <button class="btn btn-sm" data-rv="-20">-20</button>
        <button class="btn btn-sm" data-rv="-48">-48</button>
        <button class="btn btn-sm" data-rv="-45">-45</button>
        <button class="btn btn-sm" data-rv="40">40</button>
      </div>
      <div style="display:flex;flex-wrap:wrap;gap:6px;margin-bottom:12px">
        ${squares.map(sq => `<button class="tile-btn ${s.selectedSq === sq ? 'active' : ''}" data-sq="${sq}">${sq}</button>`).join('')}
      </div>
      <div class="math-block" style="font-size:0.94rem">
        ${selDivides
          ? `√(${n}) = ${isNeg ? '√(-1)·' : ''}√(${s.selectedSq})·√(${leftover}) = <strong>${selRoot}${isNeg ? 'i' : ''}${leftover > 1 ? '√' + leftover : ''}</strong>`
          : `${s.selectedSq} does not divide ${absN} evenly — try another square!`}
      </div>
      <div class="two-box-grid">
        <div class="organizer-box"><div class="box-label">Take ±√</div><div class="math">x = ±√(${n})</div></div>
        <div class="organizer-box" style="border-color:var(--teal);background:#F0FDFA"><div class="box-label">Simplest Form</div><div class="math">±${sr.out > 1 || sr.inside === 1 ? sr.out : ''}${isNeg ? 'i' : ''}${sr.inside > 1 ? '√' + sr.inside : ''}</div></div>
      </div>
    </div>`;
  col.querySelector('#rad-n').onchange = (e) => { s.radVal = Number(e.target.value) || -45; rerender(); };
  col.querySelectorAll('[data-rv]').forEach(b => b.onclick = () => { s.radVal = Number(b.dataset.rv); rerender(); });
  col.querySelectorAll('[data-sq]').forEach(b => b.onclick = () => { s.selectedSq = Number(b.dataset.sq); rerender(); });
}

function renderM3_CTS(col, rerender) {
  const s = Lab3State;
  const cMove = s.ctsRight - s.ctsLeftConst;
  const halfB = s.ctsB / 2;
  const magic = halfB * halfB;
  const newC = cMove + magic;
  const radNewC = newC >= 0 ? simplifyRadicalInt(newC) : simplifyRadicalInt(-newC);
  const signLead = halfB >= 0 ? '+' : '-';

  col.innerHTML = `
    <div class="card">
      <div class="card-header"><h3 class="card-title">Completing the Square (Tile Model)</h3><span class="badge badge-indigo">Visual Square</span></div>
      <div class="grid-3" style="margin-bottom:10px">
        <label style="font-size:0.78rem">Even b<br><input id="cts-b" class="compact" type="number" step="2" value="${s.ctsB}"></label>
        <label style="font-size:0.78rem">Left c<br><input id="cts-l" class="compact" type="number" value="${s.ctsLeftConst}"></label>
        <label style="font-size:0.78rem">Right d<br><input id="cts-r" class="compact" type="number" value="${s.ctsRight}"></label>
      </div>
      <div style="display:flex;gap:12px;align-items:center;flex-wrap:wrap">
        <div style="flex:1;min-width:200px;font-family:var(--font-mono);font-size:0.83rem;background:var(--surface-2);padding:10px;border-radius:8px;line-height:1.65">
          <div><strong>Isolate:</strong> x² ${s.ctsB >= 0 ? '+ ' + s.ctsB : '- ' + Math.abs(s.ctsB)}x = ${cMove}</div>
          <div><strong>Magic #:</strong> (b/2)² = (${halfB})² = <strong>${magic}</strong></div>
          <div><strong>Factored:</strong> (x ${signLead} ${Math.abs(halfB)})² = ${newC}</div>
          <div style="color:var(--primary-dark)"><strong>x =</strong> ${-halfB} ± ${newC < 0 ? (radNewC.out > 1 ? radNewC.out : '') + 'i' + (radNewC.inside > 1 ? '√' + radNewC.inside : '') : (radNewC.inside === 1 ? radNewC.out : (radNewC.out > 1 ? radNewC.out : '') + '√' + radNewC.inside)}</div>
        </div>
        <svg width="112" height="112" viewBox="0 0 112 112">
          <rect x="6" y="6" width="64" height="64" fill="#EEF2FF" stroke="#4F46E5" stroke-width="1.5"/>
          <text x="38" y="42" text-anchor="middle" font-family="monospace" font-size="13" font-weight="700">x²</text>
          <rect x="70" y="6" width="36" height="64" fill="#CCFBF1" stroke="#0D9488" stroke-width="1.5"/>
          <text x="88" y="42" text-anchor="middle" font-family="monospace" font-size="11" font-weight="700">${halfB}x</text>
          <rect x="6" y="70" width="64" height="36" fill="#CCFBF1" stroke="#0D9488" stroke-width="1.5"/>
          <text x="38" y="92" text-anchor="middle" font-family="monospace" font-size="11" font-weight="700">${halfB}x</text>
          <rect x="70" y="70" width="36" height="36" fill="#FEF3C7" stroke="#D97706" stroke-width="1.5" stroke-dasharray="3 2"/>
          <text x="88" y="92" text-anchor="middle" font-family="monospace" font-size="12" font-weight="800">+${magic}</text>
        </svg>
      </div>
    </div>`;
  col.querySelector('#cts-b').onchange = (e) => { s.ctsB = Number(e.target.value) || 2; rerender(); };
  col.querySelector('#cts-l').onchange = (e) => { s.ctsLeftConst = Number(e.target.value) || 0; rerender(); };
  col.querySelector('#cts-r').onchange = (e) => { s.ctsRight = Number(e.target.value) || 0; rerender(); };
}

function renderM3_QF(col, rerender) {
  const s = Lab3State;
  const effC = s.qfC - s.qfRHS;
  const disc = s.qfB * s.qfB - 4 * s.qfA * effC;
  const sr = simplifyRadicalInt(Math.abs(disc));
  const negB = -s.qfB, twoA = 2 * s.qfA;
  const triGcd = gcd(gcd(negB, sr.out), twoA);

  col.innerHTML = `
    <div class="card">
      <div class="card-header"><h3 class="card-title">Equal-0, Discriminant &amp; Quadratic Formula</h3><span class="badge badge-amber">Triangle Rule</span></div>
      <div class="grid-4" style="margin-bottom:10px">
        <label style="font-size:0.78rem">a<br><input id="qf-a" class="compact" type="number" value="${s.qfA}"></label>
        <label style="font-size:0.78rem">b<br><input id="qf-b" class="compact" type="number" value="${s.qfB}"></label>
        <label style="font-size:0.78rem">Left c<br><input id="qf-c" class="compact" type="number" value="${s.qfC}"></label>
        <label style="font-size:0.78rem">RHS<br><input id="qf-r" class="compact" type="number" value="${s.qfRHS}"></label>
      </div>
      <div style="font-family:var(--font-mono);font-size:0.83rem;background:var(--surface-2);padding:10px;border-radius:8px;margin-bottom:10px;line-height:1.65">
        <div><strong>Equals 0:</strong> ${s.qfA}x² ${s.qfB >= 0 ? '+ ' + s.qfB : '- ' + Math.abs(s.qfB)}x ${effC >= 0 ? '+ ' + effC : '- ' + Math.abs(effC)} = 0</div>
        <div><strong>D = (${s.qfB})² - 4(${s.qfA})(${effC}) = ${disc}</strong></div>
        <div style="font-weight:700;color:${disc > 0 ? 'var(--emerald)' : disc === 0 ? 'var(--amber)' : 'var(--rose)'}">
          ${disc > 0 ? '2 real solutions' : disc === 0 ? '1 real solution' : '2 complex solutions'}
        </div>
      </div>
      <div style="font-family:var(--font-mono);font-size:0.86rem;background:var(--primary-soft);padding:10px;border-radius:8px;text-align:center">
        (${negB} ± ${sr.out}${disc < 0 ? 'i' : ''}${sr.inside > 1 ? '√' + sr.inside : ''}) / ${twoA} =
        <strong>(${negB / triGcd} ± ${sr.out / triGcd === 1 && (sr.inside > 1 || disc < 0) ? '' : sr.out / triGcd}${disc < 0 ? 'i' : ''}${sr.inside > 1 ? '√' + sr.inside : ''}) / ${twoA / triGcd}</strong>
      </div>
    </div>`;
  col.querySelector('#qf-a').onchange = (e) => { const v = Number(e.target.value); if (v !== 0) { s.qfA = v; rerender(); } };
  col.querySelector('#qf-b').onchange = (e) => { s.qfB = Number(e.target.value) || 0; rerender(); };
  col.querySelector('#qf-c').onchange = (e) => { s.qfC = Number(e.target.value) || 0; rerender(); };
  col.querySelector('#qf-r').onchange = (e) => { s.qfRHS = Number(e.target.value) || 0; rerender(); };
}

function renderM3_Graph(col, rerender) {
  const s = Lab3State;
  const gp = GRAPH_PRESETS[s.eqPreset];
  const rows = [-2, -1, 0, 1, 2].map(dx => {
    const x = gp.h + dx;
    return { x, y: gp.a * x * x + gp.b * x + gp.c, isVertex: dx === 0 };
  });
  col.innerHTML = `
    <div class="card">
      <div class="card-header"><h3 class="card-title">5-Point Table &amp; Mirror Graph Tool</h3><button class="btn btn-sm" id="g3-clr">Clear</button></div>
      <div style="display:flex;flex-wrap:wrap;gap:6px;margin-bottom:10px">
        ${GRAPH_PRESETS.map((p, i) => `<button class="btn btn-sm ${s.eqPreset === i ? 'btn-teal' : ''}" data-gp="${i}">${p.label}</button>`).join('')}
      </div>
      <table class="table-5pt" style="margin-bottom:10px">
        <thead><tr><th>x</th><th>y</th><th>Note</th></tr></thead>
        <tbody>${rows.map(r => `<tr class="${r.isVertex ? 'vertex-row' : ''}"><td>${r.x}</td><td>${r.y}</td><td>${r.isVertex ? 'VERTEX' : 'Mirror'}</td></tr>`).join('')}</tbody>
      </table>
      <div style="display:flex;flex-direction:column;align-items:center;gap:8px">
        ${buildParabolaSVG({ a: gp.a, b: gp.b, c: gp.c, size: 225, range: 6, interactiveId: 'lab3a-svg', userPoints: s.userPts, drawUserCurve: s.userPts.length >= 3 })}
        <button class="btn btn-sm btn-teal" id="g3-auto">Auto-Plot 5 Points</button>
      </div>
    </div>`;
  col.querySelector('#g3-clr').onclick = () => { s.userPts = []; rerender(); };
  col.querySelector('#g3-auto').onclick = () => { s.userPts = rows.map(r => ({ x: r.x, y: r.y })); rerender(); };
  col.querySelectorAll('[data-gp]').forEach(b => b.onclick = () => { s.eqPreset = Number(b.dataset.gp); s.userPts = []; rerender(); });
  const svgEl = col.querySelector('#lab3a-svg');
  if (svgEl) {
    svgEl.onclick = (ev) => {
      const pt = getGridCoordFromClick(svgEl, ev);
      if (!pt) return;
      const idx = s.userPts.findIndex(p => p.x === pt.x && p.y === pt.y);
      if (idx >= 0) s.userPts.splice(idx, 1);
      else s.userPts.push(pt);
      rerender();
    };
  }
}

function renderM3_Ineq(col, rerender) {
  const s = Lab3State;
  const isDashedTrue = s.ineqOp === '<' || s.ineqOp === '>';
  const tpX = 0, tpY = s.ineqC === 0 ? 1 : 0;
  const curveAtTp = s.ineqA * tpX * tpX + s.ineqB * tpX + s.ineqC;
  const testTrue = s.ineqOp === '<=' ? tpY <= curveAtTp : s.ineqOp === '>=' ? tpY >= curveAtTp : s.ineqOp === '<' ? tpY < curveAtTp : tpY > curveAtTp;
  const tpInside = (s.ineqA > 0 && tpY > curveAtTp) || (s.ineqA < 0 && tpY < curveAtTp);
  const expectedShade = (testTrue ? tpInside : !tpInside) ? 'Inside' : 'Outside';
  const expectedLine = isDashedTrue ? 'DASHED' : 'SOLID';
  const sym = s.ineqOp === '<=' ? '≤' : s.ineqOp === '>=' ? '≥' : s.ineqOp;

  col.innerHTML = `
    <div class="card">
      <div class="card-header"><h3 class="card-title">Inequality Boundary &amp; Shading</h3><span class="badge badge-indigo">Test (0,0)</span></div>
      <div class="grid-4" style="margin-bottom:8px">
        <label style="font-size:0.78rem">Op<br><select id="iq-op">
          <option value="<=" ${s.ineqOp === '<=' ? 'selected' : ''}>≤</option>
          <option value=">=" ${s.ineqOp === '>=' ? 'selected' : ''}>≥</option>
          <option value="<" ${s.ineqOp === '<' ? 'selected' : ''}>&lt;</option>
          <option value=">" ${s.ineqOp === '>' ? 'selected' : ''}>&gt;</option>
        </select></label>
        <label style="font-size:0.78rem">a<br><input id="iq-a" class="compact" type="number" value="${s.ineqA}"></label>
        <label style="font-size:0.78rem">b<br><input id="iq-b" class="compact" type="number" value="${s.ineqB}"></label>
        <label style="font-size:0.78rem">c<br><input id="iq-c" class="compact" type="number" value="${s.ineqC}"></label>
      </div>
      <div style="display:flex;justify-content:center;margin:8px 0">
        ${buildParabolaSVG({ a: s.ineqA, b: s.ineqB, c: s.ineqC, size: 215, range: 6, dashed: s.userLine === 'DASHED', shade: s.userShade.toLowerCase(), points: [{ x: tpX, y: tpY, color: testTrue ? '#059669' : '#E11D48' }] })}
      </div>
      <div style="display:flex;gap:8px;justify-content:space-between;flex-wrap:wrap;margin-bottom:8px">
        <div>
          <button class="btn btn-sm ${s.userLine === 'SOLID' ? 'btn-primary' : ''}" id="iq-sol">SOLID</button>
          <button class="btn btn-sm ${s.userLine === 'DASHED' ? 'btn-primary' : ''}" id="iq-dsh">DASHED</button>
        </div>
        <div>
          <button class="btn btn-sm ${s.userShade === 'Inside' ? 'btn-teal' : ''}" id="iq-in">Inside</button>
          <button class="btn btn-sm ${s.userShade === 'Outside' ? 'btn-teal' : ''}" id="iq-out">Outside</button>
        </div>
      </div>
      <div class="feedback show ${(s.userLine === expectedLine && s.userShade === expectedShade) ? 'ok' : 'trap'}">
        <strong>Test (${tpX}, ${tpY}):</strong> ${tpY} ${sym} ${curveAtTp} is <strong>${testTrue ? 'TRUE' : 'FALSE'}</strong> → Needs <strong>${expectedLine}</strong> + <strong>${expectedShade}</strong>.
      </div>
    </div>`;
  col.querySelector('#iq-op').onchange = (e) => { s.ineqOp = e.target.value; rerender(); };
  col.querySelector('#iq-a').onchange = (e) => { const v = Number(e.target.value); if (v !== 0) { s.ineqA = v; rerender(); } };
  col.querySelector('#iq-b').onchange = (e) => { s.ineqB = Number(e.target.value) || 0; rerender(); };
  col.querySelector('#iq-c').onchange = (e) => { s.ineqC = Number(e.target.value) || 0; rerender(); };
  col.querySelector('#iq-sol').onclick = () => { s.userLine = 'SOLID'; rerender(); };
  col.querySelector('#iq-dsh').onclick = () => { s.userLine = 'DASHED'; rerender(); };
  col.querySelector('#iq-in').onclick = () => { s.userShade = 'Inside'; rerender(); };
  col.querySelector('#iq-out').onclick = () => { s.userShade = 'Outside'; rerender(); };
}

function renderM3_Errors(col, rerender) {
  const s = Lab3State;
  const pts = (s.errView === 'uncentered' ? [-2, -1, 0, 1, 2] : [1, 2, 3, 4, 5])
    .map(x => ({ x, y: x * x - 6 * x + 5, color: s.errView === 'uncentered' ? '#E11D48' : '#059669' }));
  col.innerHTML = `
    <div class="card">
      <div class="card-header"><h3 class="card-title">Spot the Mistake · Graphing Tool</h3><span class="badge badge-amber">Fix Errors</span></div>
      <div style="display:flex;gap:8px;margin-bottom:8px;flex-wrap:wrap">
        <button class="btn btn-sm ${s.errView === 'uncentered' ? 'btn-primary' : ''}" id="er-u">Uncentered (-2..2)</button>
        <button class="btn btn-sm ${s.errView === 'centered' ? 'btn-teal' : ''}" id="er-c">Centered (1..5)</button>
      </div>
      <div style="display:flex;justify-content:center">${buildParabolaSVG({ a: 1, b: -6, c: 5, size: 215, range: 6, showAxis: true, points: pts })}</div>
      <div class="manip-tip">${s.errView === 'uncentered' ? 'Picking -2..2 misses the vertex at x = 3!' : 'Centering at x = 3 captures the balanced U-shape.'}</div>
    </div>`;
  col.querySelector('#er-u').onclick = () => { s.errView = 'uncentered'; rerender(); };
  col.querySelector('#er-c').onclick = () => { s.errView = 'centered'; rerender(); };
}

// =========================================================================
// MODULE 1 MANIPULATIVES
// =========================================================================
function renderM1_Linear(col, rerender) {
  const examples = [
    { eq: '4x - 7y = 21', linear: true, why: 'Standard Form Ax + By = C: both x and y have exponent 1.' },
    { eq: 'f(x) = 5x² - 3', linear: false, why: 'x² makes a parabola (degree 2 → nonlinear).' },
    { eq: 'y = 2 + √(9x)', linear: false, why: 'Square root around x makes a curved radical function (nonlinear).' },
    { eq: 'y = 8 - 3/x', linear: false, why: 'Variable x in the denominator (x⁻¹) is nonlinear.' }
  ];
  const cur = examples[Lab1State.linIdx];
  col.innerHTML = `
    <div class="card">
      <div class="card-header"><h3 class="card-title">Linear vs. Nonlinear Classifier</h3><span class="badge badge-indigo">Degree Check</span></div>
      <div style="display:flex;flex-wrap:wrap;gap:6px;margin-bottom:10px">
        ${examples.map((ex, i) => `<button class="btn btn-sm ${Lab1State.linIdx === i ? 'btn-primary' : ''}" data-li="${i}">${ex.eq}</button>`).join('')}
      </div>
      <div class="math-block">${cur.eq}</div>
      <div class="feedback show ${cur.linear ? 'ok' : 'trap'}"><strong>${cur.linear ? '✓ LINEAR:' : '✗ NONLINEAR:'}</strong> ${cur.why}</div>
    </div>`;
  col.querySelectorAll('[data-li]').forEach(b => b.onclick = () => { Lab1State.linIdx = Number(b.dataset.li); rerender(); });
}

function renderM1_Intercepts(col, rerender) {
  const s = Lab1State;
  const xInt = (-s.intStart / s.intRate).toFixed(1).replace(/\.0$/, '');
  col.innerHTML = `
    <div class="card">
      <div class="card-header"><h3 class="card-title">Context Intercepts Explorer</h3><span class="badge badge-teal">(x, 0) &amp; (0, y)</span></div>
      <div class="slider-row"><label>Start y =</label><input id="m1i-st" type="range" min="20" max="100" step="10" value="${s.intStart}"><span class="slider-val">${s.intStart}</span></div>
      <div class="slider-row"><label>Rate =</label><input id="m1i-rt" type="range" min="-20" max="-5" step="5" value="${s.intRate}"><span class="slider-val">${s.intRate}</span></div>
      <div class="two-box-grid">
        <div class="organizer-box"><div class="box-label">y-Intercept (x = 0)</div><div class="math">(0, ${s.intStart})</div><div style="font-size:0.78rem;margin-top:4px">Initial amount at start</div></div>
        <div class="organizer-box"><div class="box-label">x-Intercept (y = 0)</div><div class="math">(${xInt}, 0)</div><div style="font-size:0.78rem;margin-top:4px">Time until 0 remains</div></div>
      </div>
    </div>`;
  col.querySelector('#m1i-st').oninput = (e) => { s.intStart = Number(e.target.value); rerender(); };
  col.querySelector('#m1i-rt').oninput = (e) => { s.intRate = Number(e.target.value); rerender(); };
}

function renderM1_DomRange(col, rerender) {
  const s = Lab1State;
  const specs = {
    parabola: { title: 'Upward Parabola', svg: { kind: 'parabola', a: 1, b: 0, c: -3, range: 5 }, dom: '(-∞, ∞)', rng: '[-3, ∞)' },
    line: { title: 'Slanted Line', svg: { kind: 'linear', m: 1, b: -1, range: 5 }, dom: '(-∞, ∞)', rng: '(-∞, ∞)' },
    discrete: { title: 'Discrete Points', svg: { kind: 'discrete', points: [[-3,2],[-1,-2],[1,3],[4,0]], range: 5 }, dom: '{-3, -1, 1, 4}', rng: '{-2, 0, 2, 3}' }
  };
  const cur = specs[s.domKind];
  col.innerHTML = `
    <div class="card">
      <div class="card-header"><h3 class="card-title">Domain, Range &amp; Discrete Lab</h3><span class="badge badge-indigo">Notation</span></div>
      <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:10px">
        <button class="btn btn-sm ${s.domKind === 'parabola' ? 'btn-primary' : ''}" data-dk="parabola">Parabola</button>
        <button class="btn btn-sm ${s.domKind === 'line' ? 'btn-primary' : ''}" data-dk="line">Line</button>
        <button class="btn btn-sm ${s.domKind === 'discrete' ? 'btn-primary' : ''}" data-dk="discrete">Discrete</button>
      </div>
      <div style="display:flex;justify-content:center;margin:8px 0">${buildCoordinateSVG(cur.svg, 210)}</div>
      <div class="two-box-grid">
        <div class="organizer-box"><div class="box-label">Domain (x: Left → Right)</div><div class="math">${cur.dom}</div></div>
        <div class="organizer-box"><div class="box-label">Range (y: Bottom → Top)</div><div class="math">${cur.rng}</div></div>
      </div>
    </div>`;
  col.querySelectorAll('[data-dk]').forEach(b => b.onclick = () => { s.domKind = b.dataset.dk; rerender(); });
}

function renderM1_Features(col, rerender) {
  const s = Lab1State;
  col.innerHTML = `
    <div class="card">
      <div class="card-header"><h3 class="card-title">Extrema &amp; End Behavior Explorer</h3><span class="badge badge-teal">Features</span></div>
      <div style="display:flex;gap:6px;margin-bottom:10px">
        <button class="btn btn-sm ${s.featSub === 'parabola' ? 'btn-primary' : ''}" data-fs="parabola">Upward Min</button>
        <button class="btn btn-sm ${s.featSub === 'cubic' ? 'btn-primary' : ''}" data-fs="cubic">Relative Max/Min</button>
      </div>
      <div style="display:flex;justify-content:center;margin:8px 0">
        ${s.featSub === 'parabola'
          ? buildCoordinateSVG({ kind: 'parabola', a: 1, b: -4, c: 1, range: 5, points: [{ x: 2, y: -3, color: '#4F46E5' }] }, 215)
          : buildCoordinateSVG({ kind: 'poly', coeffs: [0.35, -0.525, -2.1, 1.5], range: 5 }, 215)}
      </div>
      <div class="manip-tip">
        ${s.featSub === 'parabola'
          ? 'Vertex (2, -3) gives minimum y = -3. Decreases for x < 2, increases for x > 2.'
          : 'Relative maximum is the hilltop x (near -1); relative minimum is the valley x (near 2).'}
      </div>
    </div>`;
  col.querySelectorAll('[data-fs]').forEach(b => b.onclick = () => { s.featSub = b.dataset.fs; rerender(); });
}

function renderM1_Symmetry(col, rerender) {
  const s = Lab1State;
  const svgSpec = s.symKind === 'even'
    ? { kind: 'poly', coeffs: [0.25, 0, -2, 0, 1], range: 5 }
    : { kind: 'poly', coeffs: [0.4, 0, -1.6, 0], range: 5 };
  col.innerHTML = `
    <div class="card">
      <div class="card-header"><h3 class="card-title">Even vs. Odd Symmetry</h3><span class="badge badge-indigo">Symmetry</span></div>
      <div style="display:flex;gap:8px;margin-bottom:10px">
        <button class="btn btn-sm ${s.symKind === 'even' ? 'btn-primary' : ''}" data-sk="even">Even (Line y-axis)</button>
        <button class="btn btn-sm ${s.symKind === 'odd' ? 'btn-primary' : ''}" data-sk="odd">Odd (180° Origin)</button>
      </div>
      <div style="display:flex;justify-content:center">${buildCoordinateSVG(svgSpec, 215)}</div>
      <div class="manip-tip">${s.symKind === 'even' ? 'Even: folds evenly across the vertical y-axis.' : 'Odd: rotating 180° around (0, 0) lands back on the curve.'}</div>
    </div>`;
  col.querySelectorAll('[data-sk]').forEach(b => b.onclick = () => { s.symKind = b.dataset.sk; rerender(); });
}

function renderM1_Transform(col, rerender) {
  const s = Lab1State;
  col.innerHTML = `
    <div class="card">
      <div class="card-header"><h3 class="card-title">Transformation Sandbox · g(x) = a|x - h| + k</h3></div>
      <div class="math-block">g(x) = ${s.ta}|x ${s.th >= 0 ? '- ' + s.th : '+ ' + Math.abs(s.th)}| ${s.tk >= 0 ? '+ ' + s.tk : '- ' + Math.abs(s.tk)}</div>
      <div style="display:flex;justify-content:center;margin:8px 0">${buildCoordinateSVG({ kind: 'abs', a: s.ta, h: s.th, k: s.tk, range: 6 }, 215)}</div>
      <div class="slider-row"><label>a =</label><input id="t-a" type="range" min="-3" max="3" step="1" value="${s.ta}"><span class="slider-val">${s.ta}</span></div>
      <div class="slider-row"><label>h =</label><input id="t-h" type="range" min="-4" max="4" step="1" value="${s.th}"><span class="slider-val">${s.th}</span></div>
      <div class="slider-row"><label>k =</label><input id="t-k" type="range" min="-4" max="4" step="1" value="${s.tk}"><span class="slider-val">${s.tk}</span></div>
      <div class="manip-tip">${s.ta < 0 ? 'Reflected over x-axis · ' : ''}Stretch/Scale ${Math.abs(s.ta)} · ${s.th >= 0 ? 'Right ' + s.th : 'Left ' + Math.abs(s.th)} · ${s.tk >= 0 ? 'Up ' + s.tk : 'Down ' + Math.abs(s.tk)}</div>
    </div>`;
  col.querySelector('#t-a').oninput = (e) => { const v = Number(e.target.value); if (v !== 0) { s.ta = v; rerender(); } };
  col.querySelector('#t-h').oninput = (e) => { s.th = Number(e.target.value); rerender(); };
  col.querySelector('#t-k').oninput = (e) => { s.tk = Number(e.target.value); rerender(); };
}

function renderM1_Piecewise(col, rerender) {
  const s = Lab1State;
  const openL = s.pwLeftOp === '<', openR = s.pwRightOp === '>';
  col.innerHTML = `
    <div class="card">
      <div class="card-header"><h3 class="card-title">Piecewise Open vs. Closed Dots</h3></div>
      <div class="grid-2" style="margin-bottom:10px">
        <label style="font-size:0.8rem;font-weight:700">Left Piece (x = 0)<br>
          <select id="pw-l"><option value="<" ${openL ? 'selected' : ''}>x &lt; 0 (Open)</option><option value="<=" ${!openL ? 'selected' : ''}>x &le; 0 (Closed)</option></select>
        </label>
        <label style="font-size:0.8rem;font-weight:700">Right Piece (x = 1)<br>
          <select id="pw-r"><option value=">=" ${!openR ? 'selected' : ''}>x &ge; 1 (Closed)</option><option value=">" ${openR ? 'selected' : ''}>x &gt; 1 (Open)</option></select>
        </label>
      </div>
      <div style="display:flex;justify-content:center">
        ${buildCoordinateSVG({ kind: 'piecewise', range: 5, pieces: [{ m: 0, b: -2, xMin: -5, xMax: 0, openEnd: openL, closedEnd: !openL }, { m: 1, b: 1, xMin: 1, xMax: 5, openStart: openR, closedStart: !openR }] }, 215)}
      </div>
    </div>`;
  col.querySelector('#pw-l').onchange = (e) => { s.pwLeftOp = e.target.value; rerender(); };
  col.querySelector('#pw-r').onchange = (e) => { s.pwRightOp = e.target.value; rerender(); };
}

function renderM1_Ineq(col, rerender) {
  const s = Lab1State;
  const dashed = s.ineqOp === '<' || s.ineqOp === '>';
  const shade = (s.ineqOp === '>' || s.ineqOp === '>=') ? 'above' : 'below';
  col.innerHTML = `
    <div class="card">
      <div class="card-header"><h3 class="card-title">Linear Inequality Shade Tester</h3></div>
      <div class="grid-3" style="margin-bottom:8px">
        <label style="font-size:0.78rem">Op<br><select id="l1-op">
          <option value=">=" ${s.ineqOp === '>=' ? 'selected' : ''}>≥</option>
          <option value="<=" ${s.ineqOp === '<=' ? 'selected' : ''}>≤</option>
          <option value=">" ${s.ineqOp === '>' ? 'selected' : ''}>&gt;</option>
          <option value="<" ${s.ineqOp === '<' ? 'selected' : ''}>&lt;</option>
        </select></label>
        <label style="font-size:0.78rem">m<br><input id="l1-m" class="compact" type="number" value="${s.ineqM}"></label>
        <label style="font-size:0.78rem">b<br><input id="l1-b" class="compact" type="number" value="${s.ineqB}"></label>
      </div>
      <div style="display:flex;justify-content:center">${buildCoordinateSVG({ kind: 'linearIneq', m: s.ineqM, b: s.ineqB, dashed, shade, range: 5 }, 215)}</div>
      <div class="manip-tip">${dashed ? 'DASHED line (< or >)' : 'SOLID line (≤ or ≥)'} · shaded <strong>${shade.toUpperCase()}</strong></div>
    </div>`;
  col.querySelector('#l1-op').onchange = (e) => { s.ineqOp = e.target.value; rerender(); };
  col.querySelector('#l1-m').onchange = (e) => { s.ineqM = Number(e.target.value) || 0; rerender(); };
  col.querySelector('#l1-b').onchange = (e) => { s.ineqB = Number(e.target.value) || 0; rerender(); };
}

// =========================================================================
// MODULE 2 MANIPULATIVES
// =========================================================================
function renderM2_Eq(col, rerender) {
  const s = Lab2State;
  const rhs = s.eqC - s.eqA * s.eqH;
  const rawSol = rhs / s.eqA;
  const flips = s.eqA < 0;
  col.innerHTML = `
    <div class="card">
      <div class="card-header"><h3 class="card-title">Negative-Division Sign Flipper</h3><span class="badge badge-amber">a·(x + h) ≥ c</span></div>
      <div class="grid-3" style="margin-bottom:8px">
        <label style="font-size:0.78rem">a<br><input id="m2e-a" class="compact" type="number" value="${s.eqA}"></label>
        <label style="font-size:0.78rem">h<br><input id="m2e-h" class="compact" type="number" value="${s.eqH}"></label>
        <label style="font-size:0.78rem">c<br><input id="m2e-c" class="compact" type="number" value="${s.eqC}"></label>
      </div>
      <div class="math-block">${s.eqA}(x ${s.eqH >= 0 ? '+ ' + s.eqH : '- ' + Math.abs(s.eqH)}) ≥ ${s.eqC}</div>
      <div class="feedback show ${flips ? 'trap' : 'ok'}">
        Divide by <strong>${s.eqA}</strong> ${flips ? '(NEGATIVE → FLIP ≥ to ≤!)' : '(positive → keep ≥)'}: x ${flips ? '≤' : '≥'} <strong>${(s.eqC / s.eqA - s.eqH).toFixed(2).replace(/\.00$/, '')}</strong>
      </div>
    </div>`;
  col.querySelector('#m2e-a').onchange = (e) => { const v = Number(e.target.value); if (v !== 0) { s.eqA = v; rerender(); } };
  col.querySelector('#m2e-h').onchange = (e) => { s.eqH = Number(e.target.value) || 0; rerender(); };
  col.querySelector('#m2e-c').onchange = (e) => { s.eqC = Number(e.target.value) || 0; rerender(); };
}

function renderM2_Literal(col, rerender) {
  const b = Lab2State.litB || 3;
  col.innerHTML = `
    <div class="card">
      <div class="card-header"><h3 class="card-title">Literal Formula Solver · S = b² + 2bh</h3></div>
      <label style="font-size:0.82rem;font-weight:700">Given base b = <input id="m2l-b" class="compact" type="number" value="${b}"></label>
      <div style="font-family:var(--font-mono);font-size:0.86rem;background:var(--surface-2);padding:12px;border-radius:8px;margin-top:10px;line-height:1.7">
        <div>1. Plug b = ${b}: S = ${b * b} + ${2 * b}h</div>
        <div>2. Subtract ${b * b}: S - ${b * b} = ${2 * b}h</div>
        <div style="color:var(--primary-dark)"><strong>3. Divide by ${2 * b}: h = (S - ${b * b}) / ${2 * b}</strong></div>
      </div>
    </div>`;
  col.querySelector('#m2l-b').onchange = (e) => { const v = Number(e.target.value); if (v !== 0) { Lab2State.litB = v; rerender(); } };
}

function renderM2_Abs(col, rerender) {
  const s = Lab2State;
  const isOr = s.absOp === '>' || s.absOp === '>=';
  const r1 = (s.absK / s.absA) + s.absH;
  const r2 = (-s.absK / s.absA) + s.absH;
  const lo = Math.min(r1, r2), hi = Math.max(r1, r2);
  col.innerHTML = `
    <div class="card">
      <div class="card-header"><h3 class="card-title">Absolute Value Two-Case Visualizer</h3></div>
      <div class="grid-3" style="margin-bottom:8px">
        <label style="font-size:0.78rem">Op<br><select id="ab-op">
          <option value=">" ${s.absOp === '>' ? 'selected' : ''}>&gt; (OR)</option>
          <option value="<=" ${s.absOp === '<=' ? 'selected' : ''}>≤ (AND)</option>
        </select></label>
        <label style="font-size:0.78rem">h<br><input id="ab-h" class="compact" type="number" value="${s.absH}"></label>
        <label style="font-size:0.78rem">RHS k<br><input id="ab-k" class="compact" type="number" min="2" value="${s.absK}"></label>
      </div>
      <div class="math-block">|${s.absA}(x - ${s.absH})| ${s.absOp === '<=' ? '≤' : '>'} ${s.absK}</div>
      <div class="feedback show ok">
        ${isOr ? `GreatOR (>): <strong>x &lt; ${lo} or x &gt; ${hi}</strong> (outward rays, open dots)` : `Less thAND (≤): <strong>${lo} ≤ x ≤ ${hi}</strong> (between, closed dots)`}
      </div>
    </div>`;
  col.querySelector('#ab-op').onchange = (e) => { s.absOp = e.target.value; rerender(); };
  col.querySelector('#ab-h').onchange = (e) => { s.absH = Number(e.target.value) || 0; rerender(); };
  col.querySelector('#ab-k').onchange = (e) => { s.absK = Math.max(2, Number(e.target.value) || 4); rerender(); };
}

function renderM2_Forms(col, rerender) {
  const s = Lab2State;
  const m = (-s.stdA / s.stdB);
  const b = (s.stdC / s.stdB);
  col.innerHTML = `
    <div class="card">
      <div class="card-header"><h3 class="card-title">Standard ↔ Slope-Intercept Converter</h3></div>
      <div class="grid-3" style="margin-bottom:8px">
        <label style="font-size:0.78rem">A<br><input id="f2-a" class="compact" type="number" value="${s.stdA}"></label>
        <label style="font-size:0.78rem">B<br><input id="f2-b" class="compact" type="number" value="${s.stdB}"></label>
        <label style="font-size:0.78rem">C<br><input id="f2-c" class="compact" type="number" value="${s.stdC}"></label>
      </div>
      <div class="math-block">${s.stdA}x ${s.stdB >= 0 ? '+ ' + s.stdB : '- ' + Math.abs(s.stdB)}y = ${s.stdC}</div>
      <div class="two-box-grid">
        <div class="organizer-box"><div class="box-label">Slope m = -A/B</div><div class="math">${m.toFixed(2).replace(/\.00$/, '')}</div></div>
        <div class="organizer-box"><div class="box-label">y-Int b = C/B</div><div class="math">${b.toFixed(2).replace(/\.00$/, '')}</div></div>
      </div>
    </div>`;
  col.querySelector('#f2-a').onchange = (e) => { s.stdA = Number(e.target.value) || 0; rerender(); };
  col.querySelector('#f2-b').onchange = (e) => { const v = Number(e.target.value); if (v !== 0) { s.stdB = v; rerender(); } };
  col.querySelector('#f2-c').onchange = (e) => { s.stdC = Number(e.target.value) || 0; rerender(); };
}

function renderM2_LineBuilder(col, rerender) {
  const s = Lab2State;
  const dx = s.p2x - s.p1x, dy = s.p2y - s.p1y;
  const m = dx !== 0 ? dy / dx : NaN;
  const b = Number.isFinite(m) ? s.p1y - m * s.p1x : NaN;
  col.innerHTML = `
    <div class="card">
      <div class="card-header"><h3 class="card-title">Two-Point Line Builder</h3></div>
      <div class="grid-4" style="margin-bottom:8px">
        <label style="font-size:0.78rem">x₁<br><input id="lb-x1" class="compact" type="number" value="${s.p1x}"></label>
        <label style="font-size:0.78rem">y₁<br><input id="lb-y1" class="compact" type="number" value="${s.p1y}"></label>
        <label style="font-size:0.78rem">x₂<br><input id="lb-x2" class="compact" type="number" value="${s.p2x}"></label>
        <label style="font-size:0.78rem">y₂<br><input id="lb-y2" class="compact" type="number" value="${s.p2y}"></label>
      </div>
      ${Number.isFinite(m) ? `<div style="display:flex;justify-content:center;margin:8px 0">${buildCoordinateSVG({ kind: 'linear', m, b, range: 6, points: [{ x: s.p1x, y: s.p1y }, { x: s.p2x, y: s.p2y }] }, 200)}</div>` : ''}
      <div class="math-block" style="font-size:0.88rem">m = ${dy}/${dx} = <strong>${Number.isFinite(m) ? m.toFixed(2).replace(/\.00$/, '') : 'undefined'}</strong></div>
    </div>`;
  col.querySelector('#lb-x1').onchange = (e) => { s.p1x = Number(e.target.value) || 0; rerender(); };
  col.querySelector('#lb-y1').onchange = (e) => { s.p1y = Number(e.target.value) || 0; rerender(); };
  col.querySelector('#lb-x2').onchange = (e) => { s.p2x = Number(e.target.value) || 0; rerender(); };
  col.querySelector('#lb-y2').onchange = (e) => { s.p2y = Number(e.target.value) || 0; rerender(); };
}

function renderM2_Sys2(col, rerender) {
  const s = Lab2State;
  const info = {
    independent: 'Crossing lines (different slopes) → Consistent & Independent (1 solution).',
    dependent: 'Same line stacked together (same slope & intercept) → Consistent & Dependent (∞ solutions).',
    inconsistent: 'Parallel lines (same slope, different intercepts) → Inconsistent (0 solutions).'
  };
  col.innerHTML = `
    <div class="card">
      <div class="card-header"><h3 class="card-title">System Classification Guide</h3></div>
      <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:10px">
        <button class="btn btn-sm ${s.sysType === 'independent' ? 'btn-primary' : ''}" data-st="independent">Consistent &amp; Indep.</button>
        <button class="btn btn-sm ${s.sysType === 'dependent' ? 'btn-primary' : ''}" data-st="dependent">Consistent &amp; Dep.</button>
        <button class="btn btn-sm ${s.sysType === 'inconsistent' ? 'btn-primary' : ''}" data-st="inconsistent">Inconsistent</button>
      </div>
      <div class="feedback show ok">${info[s.sysType]}</div>
    </div>`;
  col.querySelectorAll('[data-st]').forEach(b => b.onclick = () => { s.sysType = b.dataset.st; rerender(); });
}

function renderM2_Sys3(col) {
  col.innerHTML = `
    <div class="card">
      <div class="card-header"><h3 class="card-title">3×3 Elimination Strategy</h3><span class="badge badge-indigo">Pair &amp; Eliminate</span></div>
      <div style="font-family:var(--font-mono);font-size:0.84rem;background:var(--surface-2);padding:12px;border-radius:8px;line-height:1.7">
        <div>1. Pick two equations where two variables match (e.g., x+y+z and x+y-z).</div>
        <div>2. Add or subtract them to solve for 1 variable right away!</div>
        <div>3. Plug that value back in to reduce it to a 2×2 system.</div>
      </div>
    </div>`;
}

function renderM2_SysIneq(col, rerender) {
  const s = Lab2State;
  col.innerHTML = `
    <div class="card">
      <div class="card-header"><h3 class="card-title">Parallel Inequality Overlap Tool</h3></div>
      <div class="grid-2" style="margin-bottom:8px">
        <label style="font-size:0.78rem">Line 1: x + y ___ 2<br><select id="si-1">
          <option value="<" ${s.siOp1 === '<' ? 'selected' : ''}>&lt; 2 (Below)</option>
          <option value=">" ${s.siOp1 === '>' ? 'selected' : ''}>&gt; 2 (Above)</option>
        </select></label>
        <label style="font-size:0.78rem">Line 2: x + y ___ -2<br><select id="si-2">
          <option value=">" ${s.siOp2 === '>' ? 'selected' : ''}>&gt; -2 (Above)</option>
          <option value="<" ${s.siOp2 === '<' ? 'selected' : ''}>&lt; -2 (Below)</option>
        </select></label>
      </div>
      <div style="display:flex;justify-content:center">
        ${buildCoordinateSVG({ kind: 'sysIneq', range: 5, l1: { a: 1, b: 1, c: 2, op: s.siOp1 === '<' ? '<' : '>', dashed: true }, l2: { a: 1, b: 1, c: -2, op: s.siOp2 === '>' ? '>' : '<', dashed: true } }, 210)}
      </div>
    </div>`;
  col.querySelector('#si-1').onchange = (e) => { s.siOp1 = e.target.value; rerender(); };
  col.querySelector('#si-2').onchange = (e) => { s.siOp2 = e.target.value; rerender(); };
}

// =========================================================================
// MODULE 4 MANIPULATIVES
// =========================================================================
function renderM4_Classify(col, rerender) {
  const s = Lab4State;
  const degNames = { 0: 'constant', 1: 'linear', 2: 'quadratic', 3: 'cubic', 4: 'quartic', 5: 'quintic' };
  const termNames = { 1: 'monomial', 2: 'binomial', 3: 'trinomial', 4: 'polynomial' };
  col.innerHTML = `
    <div class="card">
      <div class="card-header"><h3 class="card-title">Polynomial Name Builder</h3><span class="badge badge-indigo">Degree + Terms</span></div>
      <div class="grid-2" style="margin-bottom:10px">
        <label style="font-size:0.8rem;font-weight:700">Highest Exponent (Degree)<br>
          <select id="m4c-d">${[1, 2, 3, 4, 5].map(d => `<option value="${d}" ${s.deg === d ? 'selected' : ''}>${d} (${degNames[d]})</option>`).join('')}</select>
        </label>
        <label style="font-size:0.8rem;font-weight:700">Number of Terms<br>
          <select id="m4c-t">${[1, 2, 3].map(t => `<option value="${t}" ${s.terms === t ? 'selected' : ''}>${t} (${termNames[t]})</option>`).join('')}</select>
        </label>
      </div>
      <div class="math-block">Classification: <strong>${degNames[s.deg]} ${termNames[s.terms]}</strong></div>
      <div class="manip-tip">Always look for the HIGHEST exponent, even if the terms are written out of order!</div>
    </div>`;
  col.querySelector('#m4c-d').onchange = (e) => { s.deg = Number(e.target.value); rerender(); };
  col.querySelector('#m4c-t').onchange = (e) => { s.terms = Number(e.target.value); rerender(); };
}

function renderM4_EndBehavior(col, rerender) {
  const s = Lab4State;
  const isEven = s.ebDeg % 2 === 0;
  const left = isEven ? (s.ebSign > 0 ? 'Up (↑)' : 'Down (↓)') : (s.ebSign > 0 ? 'Down (↓)' : 'Up (↑)');
  const right = s.ebSign > 0 ? 'Up (↑)' : 'Down (↓)';
  col.innerHTML = `
    <div class="card">
      <div class="card-header"><h3 class="card-title">Leading-Term End Behavior Tool</h3></div>
      <div class="grid-2" style="margin-bottom:10px">
        <label style="font-size:0.8rem;font-weight:700">Degree Parity<br>
          <select id="eb-d"><option value="3" ${!isEven ? 'selected' : ''}>Odd (3, 5...)</option><option value="4" ${isEven ? 'selected' : ''}>Even (2, 4...)</option></select>
        </label>
        <label style="font-size:0.8rem;font-weight:700">Leading Sign<br>
          <select id="eb-s"><option value="1" ${s.ebSign > 0 ? 'selected' : ''}>Positive (+)</option><option value="-1" ${s.ebSign < 0 ? 'selected' : ''}>Negative (-)</option></select>
        </label>
      </div>
      <div class="two-box-grid">
        <div class="organizer-box"><div class="box-label">Left End (x → -∞)</div><div class="math">${left}</div></div>
        <div class="organizer-box"><div class="box-label">Right End (x → +∞)</div><div class="math">${right}</div></div>
      </div>
      <div class="manip-tip">Turning points ≤ Degree - 1. Even degrees go the SAME way; Odd degrees go OPPOSITE ways.</div>
    </div>`;
  col.querySelector('#eb-d').onchange = (e) => { s.ebDeg = Number(e.target.value); rerender(); };
  col.querySelector('#eb-s').onchange = (e) => { s.ebSign = Number(e.target.value); rerender(); };
}

function renderM4_PolyOps(col, rerender) {
  const s = Lab4State;
  col.innerHTML = `
    <div class="card">
      <div class="card-header"><h3 class="card-title">Distributing Minus &amp; Like Terms</h3></div>
      <div style="display:flex;gap:8px;margin-bottom:10px">
        <button class="btn btn-sm ${s.opMode === 'add' ? 'btn-primary' : ''}" id="op-add">Addition (+)</button>
        <button class="btn btn-sm ${s.opMode === 'sub' ? 'btn-primary' : ''}" id="op-sub">Subtraction (-)</button>
      </div>
      <div class="feedback show ${s.opMode === 'sub' ? 'trap' : 'ok'}">
        ${s.opMode === 'sub'
          ? '<strong>Subtraction Rule:</strong> Flip the sign of EVERY term inside the second parentheses before combining matching powers!'
          : '<strong>Addition Rule:</strong> Match exponents (x³ with x³, x² with x², x with x)—never add exponents when adding terms!'}
      </div>
    </div>`;
  col.querySelector('#op-add').onclick = () => { s.opMode = 'add'; rerender(); };
  col.querySelector('#op-sub').onclick = () => { s.opMode = 'sub'; rerender(); };
}

function renderM4_PolyMult(col, rerender) {
  const s = Lab4State;
  col.innerHTML = `
    <div class="card">
      <div class="card-header"><h3 class="card-title">Area Box Multiply Helper</h3><span class="badge badge-teal">Add Exponents</span></div>
      <div class="grid-2" style="margin-bottom:8px">
        <label style="font-size:0.78rem">First coeff a<br><input id="pm-a" class="compact" type="number" value="${s.multA}"></label>
        <label style="font-size:0.78rem">Constant b<br><input id="pm-b" class="compact" type="number" value="${s.multB}"></label>
      </div>
      <div style="text-align:center">
        <div class="area-box-wrap">
          <div></div><div class="area-header">x²</div><div class="area-header">-2x</div>
          <div class="area-header">${s.multA}x</div><div class="area-cell">${s.multA}x³</div><div class="area-cell">${-2 * s.multA}x²</div>
          <div class="area-header">${s.multB >= 0 ? '+' + s.multB : s.multB}</div><div class="area-cell">${s.multB}x²</div><div class="area-cell">${-2 * s.multB}x</div>
        </div>
      </div>
      <div class="manip-tip">Multiply coefficients and <strong>add exponents</strong> (xᵃ · xᵇ = xᵃ⁺ᵇ).</div>
    </div>`;
  col.querySelector('#pm-a').onchange = (e) => { s.multA = Number(e.target.value) || 1; rerender(); };
  col.querySelector('#pm-b').onchange = (e) => { s.multB = Number(e.target.value) || 0; rerender(); };
}

function renderM4_Synth(col, rerender) {
  const s = Lab4State;
  const row = s.synZero ? [2, -3, 0, 5] : [2, -3, 5];
  const out = [row[0]];
  for (let i = 1; i < row.length; i++) out.push(row[i] + out[i - 1] * s.synRoot);
  col.innerHTML = `
    <div class="card">
      <div class="card-header"><h3 class="card-title">Synthetic Division &amp; 0-Placeholder Lab</h3></div>
      <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:10px">
        <button class="btn btn-sm ${s.synZero ? 'btn-teal' : ''}" id="sy-z">✓ Include 0x Placeholder</button>
        <button class="btn btn-sm ${!s.synZero ? 'btn-rose' : ''}" id="sy-nz">✗ Missing 0x (Trap)</button>
      </div>
      <div class="math-block">(2x³ - 3x² + 5) ÷ (x - ${s.synRoot}) · Box = +${s.synRoot}</div>
      <div style="font-family:var(--font-mono);font-size:0.86rem;background:var(--surface-2);padding:10px;border-radius:8px">
        <div>Top Row: [ ${row.join(',  ')} ]</div>
        <div>Bottom Row: [ ${out.slice(0, -1).join(',  ')} | Remainder: <strong>${out[out.length - 1]}</strong> ]</div>
      </div>
    </div>`;
  col.querySelector('#sy-z').onclick = () => { s.synZero = true; rerender(); };
  col.querySelector('#sy-nz').onclick = () => { s.synZero = false; rerender(); };
}

function renderM4_LongDiv(col) {
  col.innerHTML = `
    <div class="card">
      <div class="card-header"><h3 class="card-title">Polynomial Long Division Steps</h3><span class="badge badge-indigo">Quadratic Divisor</span></div>
      <div style="font-family:var(--font-mono);font-size:0.83rem;background:var(--surface-2);padding:12px;border-radius:8px;line-height:1.7">
        <div>1. Divide leading terms: x³ ÷ x² = x</div>
        <div>2. Multiply x by the entire divisor (x² + bx + c).</div>
        <div>3. <strong>Subtract carefully</strong> (flip every sign!).</div>
        <div>4. Repeat with the new leading term until remainder degree &lt; divisor degree.</div>
      </div>
    </div>`;
}
