import { MOD1 } from './mod1.js';
import { MOD2 } from './mod2.js';
import { MOD3 } from './mod3.js';
import { MOD4 } from './mod4.js';
import { MOD1_SCAFFOLDS } from './scaffolds-mod1.js';
import { MOD2_SCAFFOLDS } from './scaffolds-mod2.js';
import { MOD3_SCAFFOLDS } from './scaffolds-mod3.js';
import { MOD4_SCAFFOLDS } from './scaffolds-mod4.js';

function attachScaffolds(mod, scaffoldMap) {
  for (const q of mod.diagnostic || []) {
    const sc = scaffoldMap[`q${q.num}`];
    if (sc) q.scaffolds = sc;
  }
}

attachScaffolds(MOD1, MOD1_SCAFFOLDS);
attachScaffolds(MOD2, MOD2_SCAFFOLDS);
attachScaffolds(MOD3, MOD3_SCAFFOLDS);
attachScaffolds(MOD4, MOD4_SCAFFOLDS);

export const MODULES = {
  mod1: MOD1,
  mod2: MOD2,
  mod3: MOD3,
  mod4: MOD4
};

export const MODULE_LIST = [MOD1, MOD2, MOD3, MOD4];

// =========================================================================
// MATH & FACTORING GRADERS (Server-side authoritative grading)
// =========================================================================
function parseNumInput(val) {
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

function approxEq(a, b, tol = 1e-6) {
  return Number.isFinite(a) && Number.isFinite(b) && Math.abs(a - b) <= tol;
}

function gcd(a, b) {
  a = Math.abs(Math.round(a));
  b = Math.abs(Math.round(b));
  while (b) { [a, b] = [b, a % b]; }
  return a || 1;
}

function arraysEqualUnordered(a, b) {
  if (!Array.isArray(a) || !Array.isArray(b) || a.length !== b.length) return false;
  const sa = [...a].sort(), sb = [...b].sort();
  return sa.every((v, i) => v === sb[i]);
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

export function gradeCubicFactoring(userInput, coeffs) {
  const raw = String(userInput || '').trim().replace(/\u2212/g, '-');
  if (!raw) {
    return {
      ok: false,
      msg: 'No factored expression submitted.',
      errorPointer: 'Pull out the full GCF (number AND x) first, then factor the remaining quadratic into two binomials.'
    };
  }

  const [c3, c2, c1, c0] = coeffs;
  const expectedFn = (x) => c3 * x * x * x + c2 * x * x + c1 * x + c0;
  const testXs = [0.7, 1.3, -0.9, 2.1, -1.7];
  for (const x of testXs) {
    const uVal = evaluatePolyStr(raw, x);
    const eVal = expectedFn(x);
    if (!Number.isFinite(uVal) || Math.abs(uVal - eVal) > 1e-4) {
      return {
        ok: false,
        msg: 'Expression does not expand to the original polynomial.',
        errorPointer: 'If you multiply your factors back out, it does not equal the starting cubic. Double-check your GCF, signs, and coefficients.'
      };
    }
  }

  const clean = raw.replace(/\s+/g, '').replace(/²/g, '^2').replace(/³/g, '^3').replace(/[·×]/g, '*');
  if (/x\^2|x\*\*2/i.test(clean)) {
    return {
      ok: false,
      msg: 'Factoring incomplete: quadratic factor remains.',
      errorPointer: 'You pulled out the GCF, which is great, but there is still an x² inside the parentheses—factor that quadratic into two ( ) binomials!'
    };
  }

  const parenGroups = clean.match(/\([^()]+\)/g) || [];
  if (parenGroups.length < 2) {
    return {
      ok: false,
      msg: 'Factoring incomplete: split into GCF and two linear binomials.',
      errorPointer: 'Factor all the way down into a GCF in front and two linear ( ) binomials, like 4x(4x+3)(x-1).'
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
        msg: 'Each parentheses group must be linear.',
        errorPointer: 'One of your ( ) groups is not first-degree—factor completely down into linear binomials.'
      };
    }
    const ip = Math.round(p), iq = Math.round(q);
    if (Math.abs(p - ip) > 1e-5 || Math.abs(q - iq) > 1e-5) {
      return {
        ok: false,
        msg: 'Use integer coefficients inside each factor.',
        errorPointer: 'Factor out common integers so every ( ) group uses whole numbers only.'
      };
    }
    if (ip !== 0) {
      xFactors += 1;
      if (iq !== 0) {
        binomialCount += 1;
        if (gcd(ip, iq) > 1) {
          return {
            ok: false,
            msg: `Factor ${g} still shares a common factor.`,
            errorPointer: `${g} still has a common number factor inside it—pull the full Greatest Common Factor out in front!`
          };
        }
      }
    }
  }

  if (xFactors < 3 || binomialCount < 2) {
    return {
      ok: false,
      msg: 'Factoring incomplete.',
      errorPointer: 'Remember to pull out the full GCF (number AND x) in front and factor the inside quadratic into two ( ) groups.'
    };
  }

  return { ok: true, msg: 'Correct! Full GCF pulled out and completely factored.' };
}

export function gradeGraphWidget(q, d) {
  if (!d || !Array.isArray(d.table) || !Array.isArray(d.pts)) {
    return {
      ok: false,
      msg: 'Incomplete 5-point table or graph.',
      errorPointer: 'Fill all 5 rows of the table centered on the vertex and plot all 5 points on the coordinate grid.'
    };
  }
  const vx = parseNumInput(d.table[2]?.x), vy = parseNumInput(d.table[2]?.y);
  if (!approxEq(vx, q.h) || !approxEq(vy, q.k)) {
    return {
      ok: false,
      msg: 'Center row of table is not the vertex.',
      errorPointer: `The center (3rd) row MUST be the VERTEX (${q.h}, ${q.k}) so your mirror points balance symmetrically!`
    };
  }
  const tablePts = [];
  for (let r = 0; r < 5; r++) {
    const rx = parseNumInput(d.table[r]?.x), ry = parseNumInput(d.table[r]?.y);
    if (!Number.isFinite(rx) || !Number.isFinite(ry) || Math.abs(rx - Math.round(rx)) > 1e-6) {
      return {
        ok: false,
        msg: 'Invalid values in 5-point table.',
        errorPointer: 'Fill all 5 rows with consecutive integer x-values around the vertex and accurate y-values.'
      };
    }
    const ix = Math.round(rx);
    const expY = q.a * ix * ix + q.b * ix + q.c;
    if (!approxEq(ry, expY, 1e-4)) {
      return {
        ok: false,
        msg: `Incorrect y-value at x = ${ix}.`,
        errorPointer: `Check your arithmetic at x = ${ix}: substituting x = ${ix} gives y = ${expY}, not ${ry}.`
      };
    }
    tablePts.push({ x: ix, y: Math.round(ry) });
  }

  const uniqueXs = new Set(tablePts.map(p => p.x));
  if (uniqueXs.size !== 5) {
    return {
      ok: false,
      msg: 'Duplicate x-values in table.',
      errorPointer: 'Use 5 distinct integer x-values centered on the vertex.'
    };
  }
  const sortedPts = [...tablePts].sort((p1, p2) => p1.x - p2.x);
  if (sortedPts[2].x !== q.h || sortedPts[0].x + sortedPts[4].x !== 2 * q.h || sortedPts[1].x + sortedPts[3].x !== 2 * q.h) {
    return {
      ok: false,
      msg: 'Table x-values are not symmetric around the vertex.',
      errorPointer: `Center your x-values symmetrically around x = ${q.h} (mirror pairs on left and right).`
    };
  }

  const tablePairSet = new Set(tablePts.map(p => `${p.x},${p.y}`));
  if (d.pts.length !== 5) {
    return {
      ok: false,
      msg: `Only ${d.pts.length}/5 points plotted on the grid.`,
      errorPointer: 'Plot all 5 points from your table onto the coordinate grid.'
    };
  }
  const plottedSet = new Set(d.pts.map(p => `${p.x},${p.y}`));
  for (const key of tablePairSet) {
    if (!plottedSet.has(key)) {
      return {
        ok: false,
        msg: 'Plotted grid points do not match your table.',
        errorPointer: 'Double-check your plotted dots so each (x, y) on the grid matches a row in your 5-point table.'
      };
    }
  }

  if (q.kind === 'graph_ineq' || q.type === 'graph_ineq') {
    if (d.line !== q.ansLine) {
      return {
        ok: false,
        msg: `Boundary line should be ${q.ansLine}.`,
        errorPointer: `< or > uses a DASHED boundary; ≤ or ≥ (with the equal bar) uses a SOLID boundary.`
      };
    }
    if (d.test !== q.ansTest) {
      return {
        ok: false,
        msg: `Test point (0, 0) result should be ${q.ansTest}.`,
        errorPointer: `Substitute (0, 0) into the original inequality and check carefully whether the statement is TRUE or FALSE.`
      };
    }
    if (d.shade !== q.ansShade) {
      return {
        ok: false,
        msg: `Shading region should be ${q.ansShade}.`,
        errorPointer: `If (0, 0) is TRUE, shade the side containing (0, 0); if FALSE, shade the opposite side (${q.ansShade}).`
      };
    }
  }

  return { ok: true, msg: 'Correct! Table, plotted points, and graph features are accurate.' };
}

// =========================================================================
// ASSESSMENT GRADING & ERROR-POINTER GENERATOR
// =========================================================================
function buildMCErrorPointer(q, userSel) {
  const fb = q.optionFeedback || {};
  if (!userSel || userSel.length === 0) {
    return 'No answer was selected for this question. Review the worked explanation below.';
  }
  const wrongChosen = userSel.filter(id => !q.ans.includes(id));
  const missedCorrect = q.ans.filter(id => !userSel.includes(id));
  const parts = [];

  for (const wid of wrongChosen) {
    if (fb[wid]) parts.push(`Choice ${wid}: ${fb[wid]}`);
  }
  if (q.multi && missedCorrect.length > 0) {
    const missedNotes = missedCorrect.map(cid => fb[cid] ? `${cid} (${fb[cid]})` : cid).join('; ');
    parts.push(`Missed correct option(s): ${missedNotes}`);
  }
  if (parts.length === 0 && missedCorrect.length > 0) {
    parts.push(`Correct answer is ${q.ans.join(', ')}. ${q.explain}`);
  }
  return parts.join(' ');
}

function findDiagnosticQuestion(moduleId, qKey) {
  const mod = MODULES[moduleId];
  if (!mod) throw new Error(`Unknown module: ${moduleId}`);
  const q = (mod.diagnostic || []).find((item, idx) => (item.id || `q${item.num || idx + 1}`) === qKey);
  if (!q) throw new Error(`Unknown diagnostic question: ${qKey}`);
  return q;
}

function resolveDiagnosticTarget(q, level) {
  if (level === 'high') return q;
  if (level === 'medium') return q.scaffolds?.medium || null;
  if (level === 'easy') return q.scaffolds?.easy || null;
  return null;
}

export function checkDiagnosticStep(moduleId, qKey, level, userSel) {
  if (!['high', 'medium', 'easy'].includes(level)) {
    throw new Error('Please choose Original, Bridge, or Foundation.');
  }
  const q = findDiagnosticQuestion(moduleId, qKey);
  const target = resolveDiagnosticTarget(q, level);
  if (!target) {
    throw new Error('That question version is unavailable for this problem.');
  }
  const sel = Array.isArray(userSel) ? userSel : [];
  const ok = arraysEqualUnordered(sel, target.ans);
  if (ok) {
    return {
      ok: true,
      level,
      masteredLevel: level,
      skill: target.skill || null,
      explain: target.explain,
      correctAnswer: target.ans,
      canRollbackTo: null,
      exhausted: false
    };
  }
  const canRollbackTo = level === 'high' ? 'medium' : level === 'medium' ? 'easy' : null;
  const exhausted = level === 'easy';
  return {
    ok: false,
    level,
    skill: target.skill || null,
    errorPointer: buildMCErrorPointer(target, sel),
    canRollbackTo,
    exhausted,
    explain: exhausted ? target.explain : null,
    correctAnswer: exhausted ? target.ans : null
  };
}

function normalizeConfidence(val) {
  if (val === null || val === undefined || val === '') return null;
  const n = Number(val);
  return Number.isInteger(n) && n >= 0 && n <= 5 ? n : null;
}

function computeCalibration(masteredLevel, confidence, missedHigh, highConfidence) {
  if (masteredLevel === 'high' && confidence !== null && confidence >= 4) {
    return 'true_strength';
  }
  if ((masteredLevel === 'none' && confidence !== null && confidence >= 4) ||
      (missedHigh && highConfidence !== null && highConfidence >= 4)) {
    return 'misconception_alert';
  }
  if (masteredLevel !== 'none' && confidence !== null && confidence <= 2) {
    return 'fragile_mastery';
  }
  if (masteredLevel !== 'high' && confidence !== null && confidence <= 2) {
    return 'aware_of_gap';
  }
  return 'developing';
}

function gradeDiagnosticAssessment(mod, items, userAnswers) {
  const results = [];
  const sectionBreakdown = {};
  const masteryCounts = { high: 0, medium: 0, easy: 0, none: 0 };
  const calibrationCounts = {
    trueStrength: 0,
    fragileMastery: 0,
    misconceptionAlert: 0,
    awareOfGap: 0,
    developing: 0
  };
  const LEVEL_WEIGHT = { high: 1.0, medium: 0.65, easy: 0.35, none: 0.0 };

  let weightedSum = 0;
  let confidenceSum = 0;
  let confidenceCount = 0;
  const strengths = [];
  const weaknesses = [];

  for (let i = 0; i < items.length; i++) {
    const q = items[i];
    const qKey = q.id || `q${q.num}`;
    const rawVal = userAnswers ? userAnswers[qKey] : undefined;
    const secId = q.section || 'sec1';
    if (!sectionBreakdown[secId]) {
      const secObj = mod.sections.find(s => s.id === secId);
      sectionBreakdown[secId] = {
        sectionId: secId,
        title: secObj ? secObj.title : secId,
        correct: 0,
        total: 0,
        highCount: 0,
        mediumCount: 0,
        easyCount: 0,
        noneCount: 0,
        weightedSum: 0,
        confidenceSum: 0,
        confidenceCount: 0
      };
    }
    const sb = sectionBreakdown[secId];
    sb.total += 1;

    // Normalize legacy plain array ['A'] vs rich scaffolded diagnostic object
    const isRich = rawVal && !Array.isArray(rawVal) && typeof rawVal === 'object';
    let finalLevel = isRich && ['high', 'medium', 'easy'].includes(rawVal.finalLevel) ? rawVal.finalLevel : 'high';
    const gaveUp = isRich ? Boolean(rawVal.gaveUp) : false;

    const rawHistory = isRich && Array.isArray(rawVal.history) ? rawVal.history : [];
    const gradedHistory = [];

    for (const step of rawHistory) {
      if (!step || !['high', 'medium', 'easy'].includes(step.level)) continue;
      const target = resolveDiagnosticTarget(q, step.level);
      if (!target) continue;
      const stepConf = normalizeConfidence(step.confidence);
      if (step.skipped) {
        gradedHistory.push({
          level: step.level,
          skipped: true,
          ok: false,
          confidence: stepConf
        });
        continue;
      }
      const sel = Array.isArray(step.selectedAnswer) ? step.selectedAnswer : [];
      const ok = arraysEqualUnordered(sel, target.ans);
      gradedHistory.push({
        level: step.level,
        skipped: false,
        selectedAnswer: sel,
        ok,
        confidence: stepConf,
        errorPointer: ok ? null : buildMCErrorPointer(target, sel)
      });
    }

    if (gradedHistory.length === 0) {
      const sel = Array.isArray(rawVal)
        ? rawVal
        : (isRich && Array.isArray(rawVal.selectedAnswer) ? rawVal.selectedAnswer : []);
      const confTop = isRich ? normalizeConfidence(rawVal.confidence) : null;
      if (!gaveUp && sel.length > 0) {
        const target = resolveDiagnosticTarget(q, finalLevel) || q;
        const ok = arraysEqualUnordered(sel, target.ans);
        gradedHistory.push({
          level: finalLevel,
          skipped: false,
          selectedAnswer: sel,
          ok,
          confidence: confTop,
          errorPointer: ok ? null : buildMCErrorPointer(target, sel)
        });
      } else if (confTop !== null) {
        gradedHistory.push({
          level: finalLevel,
          skipped: true,
          ok: false,
          confidence: confTop
        });
      }
    }

    let masteredLevel = 'none';
    for (const lvl of ['high', 'medium', 'easy']) {
      if (gradedHistory.some(h => !h.skipped && h.level === lvl && h.ok)) {
        masteredLevel = lvl;
        break;
      }
    }

    const lastStep = gradedHistory[gradedHistory.length - 1] || null;
    if (masteredLevel !== 'none') {
      finalLevel = masteredLevel;
    } else if (lastStep) {
      finalLevel = lastStep.level;
    }

    const confidence = isRich && normalizeConfidence(rawVal.confidence) !== null
      ? normalizeConfidence(rawVal.confidence)
      : (lastStep ? lastStep.confidence : null);

    const highStep = gradedHistory.find(h => h.level === 'high');
    const missedHigh = Boolean(highStep && !highStep.skipped && !highStep.ok);
    const highConfidence = highStep ? highStep.confidence : (finalLevel === 'high' ? confidence : null);

    const calibration = computeCalibration(masteredLevel, confidence, missedHigh, highConfidence);
    const weightedCredit = LEVEL_WEIGHT[masteredLevel];
    weightedSum += weightedCredit;
    masteryCounts[masteredLevel] += 1;

    if (calibration === 'true_strength') calibrationCounts.trueStrength += 1;
    else if (calibration === 'misconception_alert') calibrationCounts.misconceptionAlert += 1;
    else if (calibration === 'fragile_mastery') calibrationCounts.fragileMastery += 1;
    else if (calibration === 'aware_of_gap') calibrationCounts.awareOfGap += 1;
    else calibrationCounts.developing += 1;

    if (confidence !== null) {
      confidenceSum += confidence;
      confidenceCount += 1;
      sb.confidenceSum += confidence;
      sb.confidenceCount += 1;
    }

    if (masteredLevel === 'high') sb.highCount += 1;
    else if (masteredLevel === 'medium') sb.mediumCount += 1;
    else if (masteredLevel === 'easy') sb.easyCount += 1;
    else sb.noneCount += 1;
    if (masteredLevel === 'high') sb.correct += 1;
    sb.weightedSum += weightedCredit;

    const activeLevel = masteredLevel !== 'none' ? masteredLevel : finalLevel;
    const activeTarget = resolveDiagnosticTarget(q, activeLevel) || q;
    const matchingStep = [...gradedHistory].reverse().find(h => !h.skipped && h.level === activeLevel);
    const userAnswer = matchingStep
      ? matchingStep.selectedAnswer
      : (Array.isArray(rawVal) ? rawVal : (isRich && Array.isArray(rawVal.selectedAnswer) ? rawVal.selectedAnswer : []));
    const ok = masteredLevel === 'high';
    const stepSolved = masteredLevel !== 'none';
    const errorPointer = stepSolved ? null : (matchingStep?.errorPointer || buildMCErrorPointer(activeTarget, userAnswer));
    const skillName = activeTarget.skill || `${sb.title} (Question ${q.num || i + 1})`;

    if (masteredLevel === 'high') {
      strengths.push({
        qKey,
        num: q.num || i + 1,
        section: secId,
        skill: skillName,
        confidence,
        calibration
      });
    }
    if (masteredLevel !== 'high' || calibration === 'misconception_alert' || calibration === 'fragile_mastery') {
      weaknesses.push({
        qKey,
        num: q.num || i + 1,
        section: secId,
        masteredLevel,
        confidence,
        calibration,
        skill: skillName,
        errorPointer: errorPointer || activeTarget.explain
      });
    }

    results.push({
      qKey,
      num: q.num || i + 1,
      section: secId,
      kind: 'mc',
      multi: !!activeTarget.multi,
      prompt: q.prompt,
      svgPrompt: q.svgPrompt || null,
      options: q.options || null,
      graphOptions: !!q.graphOptions,
      activePrompt: activeTarget.prompt,
      activeSvgPrompt: activeTarget.svgPrompt || null,
      activeOptions: activeTarget.options || null,
      activeGraphOptions: !!activeTarget.graphOptions,
      activeMulti: !!activeTarget.multi,
      activeSkill: skillName,
      userAnswer: userAnswer ?? null,
      correctAnswer: activeTarget.ans,
      correctDisplay: activeTarget.ans.join(', '),
      highCorrectAnswer: q.ans,
      ok,
      masteredLevel,
      finalLevel,
      confidence,
      calibration,
      weightedCredit,
      gaveUp,
      history: gradedHistory,
      errorPointer,
      optionFeedback: activeTarget.optionFeedback || null,
      explain: activeTarget.explain
    });
  }

  strengths.sort((a, b) => (b.confidence ?? -1) - (a.confidence ?? -1));
  const tierPriority = { none: 0, easy: 1, medium: 2, high: 3 };
  weaknesses.sort((a, b) => {
    const aAlert = a.calibration === 'misconception_alert' ? 0 : 1;
    const bAlert = b.calibration === 'misconception_alert' ? 0 : 1;
    if (aAlert !== bAlert) return aAlert - bAlert;
    return (tierPriority[a.masteredLevel] ?? 3) - (tierPriority[b.masteredLevel] ?? 3);
  });

  const finalizedBreakdown = Object.values(sectionBreakdown).map(sb => ({
    sectionId: sb.sectionId,
    title: sb.title,
    correct: sb.correct,
    total: sb.total,
    highCount: sb.highCount,
    mediumCount: sb.mediumCount,
    easyCount: sb.easyCount,
    noneCount: sb.noneCount,
    readinessPct: sb.total > 0 ? Math.round((sb.weightedSum / sb.total) * 100) : 0,
    avgConfidence: sb.confidenceCount > 0 ? Math.round((sb.confidenceSum / sb.confidenceCount) * 100) / 100 : null
  }));

  const readinessScore = items.length > 0 ? Math.round((weightedSum / items.length) * 100) : 0;
  const avgConfidence = confidenceCount > 0 ? Math.round((confidenceSum / confidenceCount) * 100) / 100 : null;

  return {
    moduleId: mod.id,
    assessmentType: 'diagnostic',
    sectionId: null,
    sectionTitle: null,
    score: masteryCounts.high,
    total: items.length,
    wrongCount: masteryCounts.none,
    sectionBreakdown: finalizedBreakdown,
    diagnosticAnalytics: {
      masteryCounts,
      readinessScore,
      avgConfidence,
      calibrationCounts,
      strengths,
      weaknesses
    },
    results
  };
}

export function gradeAssessment(moduleId, assessmentType, sectionId, userAnswers) {
  const mod = MODULES[moduleId];
  if (!mod) throw new Error(`Unknown module: ${moduleId}`);

  if (assessmentType === 'diagnostic') {
    return gradeDiagnosticAssessment(mod, mod.diagnostic, userAnswers);
  }

  let items;
  let sectionTitle = null;
  if (assessmentType === 'section_quiz') {
    const sec = mod.sections.find(s => s.id === sectionId);
    if (!sec) throw new Error(`Unknown section: ${sectionId}`);
    items = sec.quiz;
    sectionTitle = sec.title;
  } else if (assessmentType === 'testA') {
    items = mod.testA.items;
  } else if (assessmentType === 'testB') {
    items = mod.testB.items;
  } else {
    throw new Error(`Unknown assessmentType: ${assessmentType}`);
  }

  const results = [];
  let score = 0;
  const sectionBreakdown = {};

  for (let i = 0; i < items.length; i++) {
    const q = items[i];
    const qKey = q.id || `q${q.num}`;
    const userVal = userAnswers ? userAnswers[qKey] : undefined;
    const secId = q.section || sectionId || 'sec1';
    if (!sectionBreakdown[secId]) {
      const secObj = mod.sections.find(s => s.id === secId);
      sectionBreakdown[secId] = { sectionId: secId, title: secObj ? secObj.title : secId, correct: 0, total: 0 };
    }
    sectionBreakdown[secId].total += 1;

    let ok = false;
    let errorPointer = null;
    let correctDisplay = '';

    if (q.kind === 'mc' || !q.kind) {
      const sel = Array.isArray(userVal) ? userVal : [];
      ok = arraysEqualUnordered(sel, q.ans);
      correctDisplay = q.ans.join(', ');
      if (!ok) {
        errorPointer = buildMCErrorPointer(q, sel);
      }
    } else if (q.kind === 'cubic_factor') {
      const expr = typeof userVal === 'object' ? userVal?.expr : userVal;
      const g = gradeCubicFactoring(expr, q.coeffs);
      ok = g.ok;
      correctDisplay = q.ansDisplay;
      if (!ok) errorPointer = g.errorPointer;
    } else if (q.kind === 'graph_eq' || q.kind === 'graph_ineq') {
      const g = gradeGraphWidget(q, userVal);
      ok = g.ok;
      correctDisplay = `Vertex (${q.h}, ${q.k})${q.kind === 'graph_ineq' ? `, ${q.ansLine}, Test (0,0)=${q.ansTest}, Shade ${q.ansShade}` : ''}`;
      if (!ok) errorPointer = g.errorPointer;
    }

    if (ok) {
      score += 1;
      sectionBreakdown[secId].correct += 1;
    }

    results.push({
      qKey,
      num: q.num || i + 1,
      section: secId,
      kind: q.kind || 'mc',
      multi: !!q.multi,
      prompt: q.prompt,
      svgPrompt: q.svgPrompt || null,
      options: q.options || null,
      graphOptions: !!q.graphOptions,
      userAnswer: userVal ?? null,
      correctAnswer: q.ans || q.ansDisplay || correctDisplay,
      correctDisplay,
      ok,
      errorPointer,
      optionFeedback: q.optionFeedback || null,
      explain: q.explain
    });
  }

  return {
    moduleId,
    assessmentType,
    sectionId: sectionId || null,
    sectionTitle,
    score,
    total: items.length,
    wrongCount: items.length - score,
    sectionBreakdown: Object.values(sectionBreakdown),
    results
  };
}

// =========================================================================
// SANITIZER (Strips answer keys & feedback before sending to student client)
// =========================================================================
function sanitizeScaffoldItem(s) {
  if (!s) return null;
  return {
    level: s.level,
    label: s.label,
    skill: s.skill,
    prompt: s.prompt,
    options: s.options || null,
    multi: !!s.multi,
    graphOptions: !!s.graphOptions,
    svgPrompt: s.svgPrompt || null
  };
}

function sanitizeMCItem(q, index) {
  const out = {
    id: q.id || `q${q.num || index + 1}`,
    num: q.num || index + 1,
    section: q.section || null,
    tier: q.tier || null,
    kind: q.kind || 'mc',
    multi: !!q.multi,
    graphOptions: !!q.graphOptions,
    prompt: q.prompt,
    svgPrompt: q.svgPrompt || null,
    options: q.options || null
  };
  if (q.scaffolds) {
    out.scaffolds = {
      medium: sanitizeScaffoldItem(q.scaffolds.medium),
      easy: sanitizeScaffoldItem(q.scaffolds.easy)
    };
  }
  return out;
}

export function getSanitizedModule(moduleId) {
  const mod = MODULES[moduleId];
  if (!mod) return null;

  return {
    id: mod.id,
    number: mod.number,
    title: mod.title,
    shortTitle: mod.shortTitle,
    subtitle: mod.subtitle,
    topTraps: mod.topTraps,
    checklistItems: mod.checklistItems,
    sections: mod.sections.map(sec => ({
      id: sec.id,
      title: sec.title,
      subtitle: sec.subtitle,
      concepts: sec.concepts,
      // Practice items keep client-side immediate scaffolded checking metadata
      practice: sec.practice,
      // Quiz items strip answers & optionFeedback until submitted
      quiz: sec.quiz.map((q, i) => sanitizeMCItem(q, i))
    })),
    diagnostic: mod.diagnostic.map((q, i) => sanitizeMCItem(q, i)),
    testA: {
      id: mod.testA.id,
      title: mod.testA.title,
      subtitle: mod.testA.subtitle,
      items: mod.testA.items.map((q, i) => sanitizeMCItem(q, i))
    },
    testB: {
      id: mod.testB.id,
      title: mod.testB.title,
      subtitle: mod.testB.subtitle,
      items: mod.testB.items.map((q, i) => sanitizeMCItem(q, i))
    }
  };
}
