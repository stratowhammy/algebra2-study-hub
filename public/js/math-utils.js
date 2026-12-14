export function escHtml(s) {
  return String(s ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

export function frac(n, d) {
  return `<span class="frac"><span>${n}</span><span>${d}</span></span>`;
}

export function rad(n) {
  return `<span class="rad"><span class="rad-sign">&radic;</span><span class="rad-body">${n}</span></span>`;
}

export function parseNumInput(val) {
  if (val === null || val === undefined) return NaN;
  const s = String(val).trim().replace(/\u2212/g, '-');
  if (!s) return NaN;
  if (/^[+-]?\d+\s*\/\s*[+-]?\d+$/.test(s)) {
    const [a, b] = s.split('/').map(Number);
    return b === 0 ? NaN : a / b;
  }
  const n = Number(s);
  return Number.isFinite(n) ? n : NaN;
}

export function approxEq(a, b, tol = 1e-6) {
  return Number.isFinite(a) && Number.isFinite(b) && Math.abs(a - b) <= tol;
}

export function normStr(s) {
  return String(s || '').trim().toLowerCase().replace(/\s+/g, '').replace(/\u2212/g, '-');
}

export function gcd(a, b) {
  a = Math.abs(Math.round(a));
  b = Math.abs(Math.round(b));
  while (b) { [a, b] = [b, a % b]; }
  return a || 1;
}

export function simplifyRadicalInt(n) {
  if (n === 0) return { out: 0, inside: 1 };
  let out = 1;
  let inside = Math.abs(n);
  for (let k = Math.floor(Math.sqrt(inside)); k >= 2; k--) {
    if (inside % (k * k) === 0) {
      out = k;
      inside /= (k * k);
      break;
    }
  }
  return { out, inside };
}

function evaluatePolyStr(expr, xVal) {
  const s = String(expr || '').trim()
    .replace(/\u2212/g, '-')
    .replace(/²/g, '^2')
    .replace(/³/g, '^3')
    .replace(/[·×]/g, '*')
    .replace(/\s+/g, '')
    .replace(/(\d)(x|\()/gi, '$1*$2')
    .replace(/(x|\))(\d|\(|x)/gi, '$1*$2')
    .replace(/\)\(/g, ')*(')
    .replace(/\^/g, '**');
  if (!/^[0-9xX+\-*/().*]+$/.test(s)) return NaN;
  try {
    const fn = new Function('x', `return (${s.replace(/X/g, 'x')});`);
    return fn(xVal);
  } catch {
    return NaN;
  }
}

export function gradeCubicFactoringClient(userInput, coeffs) {
  const raw = String(userInput || '').trim().replace(/\u2212/g, '-');
  if (!raw) return { ok: false, msg: 'Type your completely factored answer first.' };

  const [c3, c2, c1, c0] = coeffs;
  const expectedFn = (x) => c3 * x * x * x + c2 * x * x + c1 * x + c0;
  for (const x of [0.7, 1.3, -0.9, 2.1, -1.7]) {
    const uVal = evaluatePolyStr(raw, x);
    const eVal = expectedFn(x);
    if (!Number.isFinite(uVal) || Math.abs(uVal - eVal) > 1e-4) {
      return { ok: false, msg: 'Wait—if you multiply your answer back out, it does not match the starting problem. Double-check your signs, numbers, and the x in front.' };
    }
  }

  const clean = raw.replace(/\s+/g, '').replace(/²/g, '^2').replace(/³/g, '^3').replace(/[·×]/g, '*');
  if (/x\^2|x\*\*2/i.test(clean)) {
    return {
      ok: false,
      trap: true,
      msg: 'Almost done! Your answer matches the problem, but there is still an x² inside the parentheses. Keep the GCF in front and factor the inside part into two ( ) groups!'
    };
  }
  const parenGroups = clean.match(/\([^()]+\)/g) || [];
  if (parenGroups.length < 2) {
    return {
      ok: false,
      trap: true,
      msg: 'Not finished factoring yet: pull the biggest number and x out in front, then split the rest into two ( ) groups, like 4x(4x+3)(x-1).'
    };
  }

  const withoutParens = clean.replace(/\([^()]+\)/g, '');
  let xFactors = /x/i.test(withoutParens) ? 1 : 0;
  let binomialCount = 0;

  for (const g of parenGroups) {
    const inner = g.slice(1, -1);
    const q = evaluatePolyStr(inner, 0);
    const y1 = evaluatePolyStr(inner, 1);
    const y2 = evaluatePolyStr(inner, 2);
    const y07 = evaluatePolyStr(inner, 0.7);
    const p = y1 - q;
    if (![q, y1, y2, y07].every(Number.isFinite) ||
        Math.abs(y2 - (2 * p + q)) > 1e-4 ||
        Math.abs(y07 - (0.7 * p + q)) > 1e-4) {
      return {
        ok: false,
        trap: true,
        msg: 'Almost done! One of your ( ) groups is not linear yet—factor all the way down into first-degree ( ) groups.'
      };
    }
    const ip = Math.round(p), iq = Math.round(q);
    if (Math.abs(p - ip) > 1e-5 || Math.abs(q - iq) > 1e-5) {
      return { ok: false, trap: true, msg: 'Factor out any common number so each ( ) group uses whole numbers only.' };
    }
    if (ip !== 0) {
      xFactors += 1;
      if (iq !== 0) {
        binomialCount += 1;
        if (gcd(ip, iq) > 1) {
          return {
            ok: false,
            trap: true,
            msg: `Almost! ${g} still has a common number factor inside it. Pull the biggest common factor all the way out in front!`
          };
        }
      }
    }
  }

  if (xFactors < 3 || binomialCount < 2) {
    return {
      ok: false,
      trap: true,
      msg: 'Remember: pull out the full GCF (number AND x) and factor the quadratic inside into two ( ) groups.'
    };
  }
  return { ok: true, msg: 'Awesome! You pulled out the full GCF (number + x) and factored all the way down.' };
}

export function gradeGraphWidgetClient(q, d) {
  if (!d || !d.table || !d.pts) return { ok: false, msg: 'Fill in the 5-point table and click 5 points on the graph.' };
  const vx = parseNumInput(d.table[2]?.x), vy = parseNumInput(d.table[2]?.y);
  if (!approxEq(vx, q.h) || !approxEq(vy, q.k)) {
    return { ok: false, trap: true, msg: `The center row MUST be the VERTEX (${q.h}, ${q.k})! Check your middle row.` };
  }
  const tablePts = [];
  for (let r = 0; r < 5; r++) {
    const rx = parseNumInput(d.table[r]?.x), ry = parseNumInput(d.table[r]?.y);
    if (!Number.isFinite(rx) || !Number.isFinite(ry) || Math.abs(rx - Math.round(rx)) > 1e-6) {
      return { ok: false, msg: 'Fill all 5 rows of the table with integer x-values and accurate y-values.' };
    }
    const ix = Math.round(rx);
    const expY = q.a * ix * ix + q.b * ix + q.c;
    if (!approxEq(ry, expY, 1e-4)) {
      return { ok: false, msg: `Check your table calculation when x = ${ix}: y should equal ${expY}.` };
    }
    tablePts.push({ x: ix, y: Math.round(ry) });
  }
  const uniqueXs = new Set(tablePts.map(p => p.x));
  if (uniqueXs.size !== 5) return { ok: false, msg: 'Use 5 different integer x-values centered on the vertex.' };
  const sortedPts = [...tablePts].sort((p1, p2) => p1.x - p2.x);
  if (sortedPts[2].x !== q.h || sortedPts[0].x + sortedPts[4].x !== 2 * q.h || sortedPts[1].x + sortedPts[3].x !== 2 * q.h) {
    return { ok: false, trap: true, msg: `Keep your 5-point table symmetric around the vertex x = ${q.h}!` };
  }
  const tablePairSet = new Set(tablePts.map(p => `${p.x},${p.y}`));
  if (d.pts.length !== 5) return { ok: false, msg: `Plot all 5 points from your table on the coordinate grid (${d.pts.length}/5 plotted).` };
  const plottedSet = new Set(d.pts.map(p => `${p.x},${p.y}`));
  for (const key of tablePairSet) {
    if (!plottedSet.has(key)) return { ok: false, msg: 'Make sure the 5 points plotted on the grid match the 5 points in your table.' };
  }
  if (q.type === 'graph_ineq' || q.kind === 'graph_ineq') {
    if (d.line !== q.ansLine) return { ok: false, trap: true, msg: 'Check your line type: < or > is DASHED; ≤ or ≥ is SOLID.' };
    if (d.test !== q.ansTest) return { ok: false, msg: 'Plug (0, 0) into the starting inequality again and check if it is TRUE or FALSE.' };
    if (d.shade !== q.ansShade) return { ok: false, trap: true, msg: 'Shading rule: TRUE → shade the side WITH (0, 0); FALSE → shade the OTHER side.' };
  }
  return { ok: true, msg: 'Awesome job! Your 5-point table, plotted points, and features are all spot-on!' };
}

export function checkPracticeQuestionClient(q, d) {
  let res = { ok: false, trap: false, msg: '' };
  if (q.type === 'multi_input') {
    if (q.trapField && approxEq(parseNumInput(d[q.trapField]), q.trapVal)) {
      return { ok: false, trap: true, msg: q.trapMsg };
    }
    const allOk = q.fields.every(f => {
      if (f.kind === 'select') return d[f.key] === f.ans;
      return approxEq(parseNumInput(d[f.key]), f.ans, f.tol ?? 0.015);
    });
    res = allOk ? { ok: true, msg: q.explain } : { ok: false, msg: 'One or more values are off. Use the Hint button if needed!' };
  } else if (q.type === 'two_box_maxmin') {
    if (q.trapVal !== undefined && approxEq(parseNumInput(d.val), q.trapVal)) {
      res = { ok: false, trap: true, msg: q.trapMsg };
    } else if (d.kind === q.ansType && approxEq(parseNumInput(d.x), q.ansX) && approxEq(parseNumInput(d.val), q.ansY)) {
      res = { ok: true, msg: q.explain };
    } else {
      res = { ok: false, msg: 'Check Axis of Symmetry (x = -b/(2a)) and Max / Min Value (plug x into y, plus Max vs. Min).' };
    }
  } else if (q.type === 'area_box_std') {
    const normCell = (v) => normStr(v).replace(/\*\*/g, '^').replace(/²/g, '^2').replace(/^\+/, '').replace(/\*/g, '');
    const boxOk = [0, 1, 2, 3].every(i => normCell(d['b' + i]) === normCell(q.boxAns[i]));
    const stdOk = approxEq(parseNumInput(d.a), q.stdAns.a) && approxEq(parseNumInput(d.b), q.stdAns.b) && approxEq(parseNumInput(d.c), q.stdAns.c);
    if (boxOk && stdOk) res = { ok: true, msg: q.explain };
    else if (boxOk && !stdOk) res = { ok: false, trap: true, msg: 'Your 2×2 box is right! Now double-check multiplying by the front number, combining constants, and isolating y.' };
    else res = { ok: false, msg: 'Check each square in the 2×2 box (row × column) and your final a, b, c numbers.' };
  } else if (q.type === 'choice_grid') {
    const allChosen = q.choices.every(c => d[c.letter] === 'YES' || d[c.letter] === 'NO');
    if (!allChosen) res = { ok: false, trap: true, msg: 'Check EVERY choice A–D and pick YES or NO for every single row!' };
    else if (q.choices.every(c => d[c.letter] === c.ans)) res = { ok: true, msg: q.explain };
    else res = { ok: false, msg: 'At least one row A–D is off. Test each equation carefully!' };
  } else if (q.type === 'aroc_steps') {
    if (approxEq(parseNumInput(d.f1), q.ansF1) && approxEq(parseNumInput(d.f2), q.ansF2) && approxEq(parseNumInput(d.aroc), q.ansAroc)) {
      res = { ok: true, msg: q.explain };
    } else {
      res = { ok: false, msg: 'Put ( ) around negative numbers when plugging them in and in (y₂ - y₁)/(x₂ - x₁).' };
    }
  } else if (q.type === 'factoring_ac') {
    const r1 = parseNumInput(d.r1), r2 = parseNumInput(d.r2);
    const rootsMatch = (approxEq(r1, q.ansR1, 1e-3) && approxEq(r2, q.ansR2, 1e-3)) || (approxEq(r1, q.ansR2, 1e-3) && approxEq(r2, q.ansR1, 1e-3));
    if (approxEq(parseNumInput(d.ac), q.ansAC) && approxEq(parseNumInput(d.b), q.ansB) && rootsMatch) {
      res = { ok: true, msg: q.explain };
    } else {
      res = { ok: false, msg: 'Check your X-puzzle (a·c on top, b on bottom) and +/- signs when setting each ( ) equal to 0.' };
    }
  } else if (q.type === 'factoring_gcf') {
    const r1 = parseNumInput(d.r1), r2 = parseNumInput(d.r2);
    const rootsMatch = (approxEq(r1, q.ansR1, 1e-3) && approxEq(r2, q.ansR2, 1e-3)) || (approxEq(r1, q.ansR2, 1e-3) && approxEq(r2, q.ansR1, 1e-3));
    if (approxEq(parseNumInput(d.gcf), parseNumInput(q.ansGCF)) && rootsMatch) res = { ok: true, msg: q.explain };
    else res = { ok: false, msg: 'Pull out the Positive GCF first, then factor the remaining quadratic.' };
  } else if (q.type === 'cubic_factor') {
    res = gradeCubicFactoringClient(d.expr, q.coeffs);
  } else if (q.type === 'complex_sqrt') {
    const x2ok = approxEq(parseNumInput(d.x2), q.ansX2);
    const normComplex = (rawStr) => normStr(rawStr)
      .replace(/^x=/, '')
      .replace(/\+\/-|\+\-|-\+/g, '±')
      .replace(/sqrt\((\d+)\)/g, '√$1')
      .replace(/√\((\d+)\)/g, '√$1');
    const srC = simplifyRadicalInt(Math.abs(q.ansX2));
    const coeffStr = srC.out > 1 ? String(srC.out) : '';
    const radStr = srC.inside > 1 ? `√${srC.inside}` : '';
    const validMags = srC.inside > 1
      ? [`${coeffStr}i${radStr}`, `${coeffStr}${radStr}i`]
      : [`${srC.out}i`];
    const nf = normComplex(d.final);
    let finOk = false;
    if (nf.startsWith('±')) {
      finOk = validMags.includes(nf.slice(1));
    } else {
      const parts = nf.split(/,|and/).filter(Boolean);
      if (parts.length === 2) {
        const hasPos = parts.some(p => validMags.includes(p.replace(/^\+/, '')));
        const hasNeg = parts.some(p => p.startsWith('-') && validMags.includes(p.slice(1)));
        finOk = hasPos && hasNeg;
      }
    }
    if (x2ok && finOk) res = { ok: true, msg: q.explain };
    else if (x2ok && !finOk) res = { ok: false, trap: true, msg: 'You got x² by itself! Now include ± in front AND pull out i with the square root simplified.' };
    else res = { ok: false, msg: 'First get x² by itself, then take ±√ and pull out i.' };
  } else if (q.type === 'cts_5row') {
    if (approxEq(parseNumInput(d.half), q.ansHalf) && approxEq(parseNumInput(d.magic), q.ansMagic) && approxEq(parseNumInput(d.newc), q.ansNewC) && d.roots === q.ansChoice) {
      res = { ok: true, msg: q.explain };
    } else {
      res = { ok: false, msg: 'Check half of b, (b/2)² added to BOTH sides, and simplify the square root!' };
    }
  } else if (q.type === 'disc_step') {
    if (approxEq(parseNumInput(d.a), q.ansA) && approxEq(parseNumInput(d.b), q.ansB) && approxEq(parseNumInput(d.c), q.ansC) && approxEq(parseNumInput(d.d), q.ansD) && d.sol === q.ansSol) {
      res = { ok: true, msg: q.explain };
    } else {
      res = { ok: false, trap: true, msg: 'Make it equal 0 first! Move the right-side constant before picking a, b, c and computing b² - 4ac.' };
    }
  } else if (q.type === 'graph_eq' || q.type === 'graph_ineq') {
    res = gradeGraphWidgetClient(q, d);
  }
  return res;
}
