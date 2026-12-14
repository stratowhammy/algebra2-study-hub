import assert from 'node:assert/strict';
import { MODULES, MODULE_LIST, getSanitizedModule, gradeAssessment } from '../data/modules/index.js';

// Verbatim snippets / equations from Mod 1, Mod 2, Mod 3, Mod 4 PDFs that MUST NEVER appear
const FORBIDDEN_VERBATIM = [
  // Mod 1 PDF
  '9y + 5x = -18',
  '6 - \\sqrt{4x}',
  'Nadia typically types 38',
  'k(x) = (x + 5)^2 - 3',
  '-2|x + 3| - 5',
  // Mod 2 PDF
  '2(7x - 2) - 3(2x + 6) = 38',
  '-2(x + 5) >= -6',
  '2|x - 3| + 2 = 5x - 6',
  '38 words per minute',
  '16x - 130',
  '8x + 150',
  '4x + 3y = 1',
  '2x - 9y = 4',
  '|4x - 2| + 1 > 7',
  '(2, 2) and (-4, 17)',
  // Mod 3 PDF
  'y = -3(x + 1)2 + 8',
  '4(x2 + 5) = -52',
  'y - 8 = 2(3x + 5)2 - 1',
  '-3x2 + 9x + 24',
  '12x2 + 22x - 20',
  'x2 + 20x + 20 = 84',
  '5x2 + 8x + 3 = -8',
  '18x3 + 39x2 - 15x',
  'f(x) = -2(x + 5)2 + 3',
  'f(x) = 2x2 - 4x + 3',
  // Mod 4 PDF
  '-2x2 + 3x3 - 9 + x',
  '3x4 + 2x - 3x2 - 1',
  '(3x3 - 2x + x2) + (7x2 - x + 3)',
  '(2x3 + x - 1) - (x3 + 2x2 - 4x + 3)',
  '12x3(2x - 3)',
  '(x3 - 2x2 - 5x + 6)/(x - 1)',
  '(3x3 - x2 + 9)/(x - 1)',
  '(x3 + 2x2 - x - 2)/(x2 + x - 2)'
];

const normalizeText = (s) => String(s || '')
  .replace(/<[^>]+>/g, ' ')
  .replace(/&lt;/g, '<')
  .replace(/&gt;/g, '>')
  .replace(/&le;/g, '<=')
  .replace(/&ge;/g, '>=')
  .replace(/&plusmn;/g, '±')
  .replace(/\s+/g, ' ')
  .trim();

let totalMCValidated = 0;
let totalItemsValidated = 0;

for (const mod of MODULE_LIST) {
  assert.equal(mod.sections.length, 3, `${mod.id} should have 3 categorized sections`);
  assert.ok(mod.diagnostic.length >= 14, `${mod.id} should have >= 14 diagnostic questions`);
  assert.ok(mod.testA.items.length >= 14, `${mod.id} should have >= 14 Test A questions`);
  assert.ok(mod.testB.items.length >= 14, `${mod.id} should have >= 14 Test B questions`);

  // Check sanitizer strips answers & optionFeedback
  const san = getSanitizedModule(mod.id);
  for (const sec of san.sections) {
    assert.equal(sec.quiz.length, 10, `${mod.id}.${sec.id} quiz should have 10 questions`);
    for (const q of sec.quiz) {
      assert.equal(q.ans, undefined, 'Sanitized quiz must not expose ans');
      assert.equal(q.optionFeedback, undefined, 'Sanitized quiz must not expose optionFeedback');
    }
  }
  for (const q of [...san.diagnostic, ...san.testA.items, ...san.testB.items]) {
    assert.equal(q.ans, undefined, 'Sanitized assessment must not expose ans');
    assert.equal(q.optionFeedback, undefined, 'Sanitized assessment must not expose optionFeedback');
    if (q.scaffolds) {
      for (const lvl of ['medium', 'easy']) {
        assert.ok(q.scaffolds[lvl], `${mod.id} diagnostic Q${q.num} missing sanitized ${lvl} scaffold`);
        assert.equal(q.scaffolds[lvl].ans, undefined, 'Sanitized scaffold must not expose ans');
        assert.equal(q.scaffolds[lvl].optionFeedback, undefined, 'Sanitized scaffold must not expose optionFeedback');
        assert.equal(q.scaffolds[lvl].explain, undefined, 'Sanitized scaffold must not expose explain');
      }
    }
  }

  // Validate every assessment item's answer key, optionFeedback, and non-verbatim rule
  const allAssessments = [
    ...mod.sections.map(s => ({ label: `${mod.id}.${s.id}.quiz`, items: s.quiz })),
    { label: `${mod.id}.diagnostic`, items: mod.diagnostic },
    { label: `${mod.id}.testA`, items: mod.testA.items },
    { label: `${mod.id}.testB`, items: mod.testB.items }
  ];

  for (const group of allAssessments) {
    for (const q of group.items) {
      totalItemsValidated++;
      const flatPrompt = normalizeText(q.prompt);
      for (const bad of FORBIDDEN_VERBATIM) {
        assert.ok(!flatPrompt.includes(bad), `Verbatim exam snippet found in ${group.label}: "${bad}"`);
      }

      assert.ok(q.explain && q.explain.length > 5, `${group.label} Q${q.num || q.id} missing explain`);

      if (!q.kind || q.kind === 'mc') {
        totalMCValidated++;
        assert.ok(Array.isArray(q.options) && q.options.length >= 2, `${group.label} Q${q.num || q.id} missing options`);
        const optIds = new Set(q.options.map(o => o.id));
        assert.ok(Array.isArray(q.ans) && q.ans.length >= 1, `${group.label} Q${q.num || q.id} missing ans`);
        for (const a of q.ans) {
          assert.ok(optIds.has(a), `${group.label} Q${q.num || q.id} ans "${a}" not in options`);
        }
        assert.ok(q.optionFeedback && typeof q.optionFeedback === 'object', `${group.label} Q${q.num || q.id} missing optionFeedback`);
        for (const oid of optIds) {
          assert.ok(
            typeof q.optionFeedback[oid] === 'string' && q.optionFeedback[oid].trim().length >= 8,
            `${group.label} Q${q.num || q.id} missing prepared error pointer for option ${oid}`
          );
        }
      }

      if (group.label === `${mod.id}.diagnostic`) {
        assert.ok(q.scaffolds && q.scaffolds.medium && q.scaffolds.easy, `${mod.id} diagnostic Q${q.num} missing medium/easy scaffolds`);
        for (const lvl of ['medium', 'easy']) {
          totalItemsValidated++;
          totalMCValidated++;
          const sq = q.scaffolds[lvl];
          const flatSq = normalizeText(sq.prompt);
          for (const bad of FORBIDDEN_VERBATIM) {
            assert.ok(!flatSq.includes(bad), `Verbatim exam snippet found in ${mod.id}.diagnostic Q${q.num} (${lvl}): "${bad}"`);
          }
          assert.ok(sq.skill && sq.skill.trim().length >= 3, `${mod.id} diagnostic Q${q.num} (${lvl}) missing skill`);
          assert.ok(sq.explain && sq.explain.length > 5, `${mod.id} diagnostic Q${q.num} (${lvl}) missing explain`);
          assert.ok(Array.isArray(sq.options) && sq.options.length === 4, `${mod.id} diagnostic Q${q.num} (${lvl}) should have 4 options`);
          const sOptIds = new Set(sq.options.map(o => o.id));
          assert.ok(Array.isArray(sq.ans) && sq.ans.length >= 1, `${mod.id} diagnostic Q${q.num} (${lvl}) missing ans`);
          for (const a of sq.ans) assert.ok(sOptIds.has(a), `${mod.id} diagnostic Q${q.num} (${lvl}) ans "${a}" invalid`);
          for (const oid of sOptIds) {
            assert.ok(
              typeof sq.optionFeedback?.[oid] === 'string' && sq.optionFeedback[oid].trim().length >= 8,
              `${mod.id} diagnostic Q${q.num} (${lvl}) missing optionFeedback for ${oid}`
            );
          }
        }
      }
    }
  }
}

// Verify Mod 3 wholesale counts
assert.equal(MODULES.mod3.sections.reduce((s, x) => s + x.practice.length, 0), 30);
assert.equal(MODULES.mod3.sections.reduce((s, x) => s + x.quiz.length, 0), 30);
assert.equal(MODULES.mod3.diagnostic.length, 15);
assert.equal(MODULES.mod3.testA.items.length, 20);
assert.equal(MODULES.mod3.testB.items.length, 20);

// Self-grade check: submitting the exact answer key for every quiz/diag/test should score 100%!
for (const mod of MODULE_LIST) {
  for (const sec of mod.sections) {
    const ansMap = {};
    sec.quiz.forEach(q => { ansMap[q.id] = q.ans; });
    const res = gradeAssessment(mod.id, 'section_quiz', sec.id, ansMap);
    assert.equal(res.score, res.total, `${mod.id}.${sec.id} quiz key did not self-grade to 100%`);
  }
  const buildFullAnswers = (items) => {
    const ans = {};
    for (const q of items) {
      const k = q.id || `q${q.num}`;
      if (!q.kind || q.kind === 'mc') ans[k] = q.ans;
      else if (q.kind === 'cubic_factor') ans[k] = { expr: q.ansDisplay };
      else if (q.kind === 'graph_eq' || q.kind === 'graph_ineq') {
        ans[k] = {
          table: q.pts.map(([x, y]) => ({ x: String(x), y: String(y) })),
          pts: q.pts.map(([x, y]) => ({ x, y })),
          line: q.ansLine,
          test: q.ansTest,
          shade: q.ansShade
        };
      }
    }
    return ans;
  };
  const dRes = gradeAssessment(mod.id, 'diagnostic', null, buildFullAnswers(mod.diagnostic));
  assert.equal(dRes.score, dRes.total, `${mod.id} diagnostic key did not self-grade to 100%`);
  for (const lvl of ['medium', 'easy']) {
    const scAns = {};
    mod.diagnostic.forEach(q => {
      scAns[q.id || `q${q.num}`] = {
        finalLevel: lvl,
        selectedAnswer: q.scaffolds[lvl].ans,
        confidence: 4,
        history: [{ level: lvl, skipped: false, selectedAnswer: q.scaffolds[lvl].ans, confidence: 4 }]
      };
    });
    const scRes = gradeAssessment(mod.id, 'diagnostic', null, scAns);
    assert.equal(scRes.diagnosticAnalytics.masteryCounts[lvl], mod.diagnostic.length, `${mod.id} ${lvl} scaffold key did not self-grade`);
  }
  const aRes = gradeAssessment(mod.id, 'testA', null, buildFullAnswers(mod.testA.items));
  assert.equal(aRes.score, aRes.total, `${mod.id} testA key did not self-grade to 100%`);
  const bRes = gradeAssessment(mod.id, 'testB', null, buildFullAnswers(mod.testB.items));
  assert.equal(bRes.score, bRes.total, `${mod.id} testB key did not self-grade to 100%`);
}

console.log(`CURRICULUM AUDIT PASSED: ${MODULE_LIST.length} modules, ${totalItemsValidated} assessment items (${totalMCValidated} MC items with 100% per-choice error pointers), 0 verbatim exam matches, 100% self-grade verification.`);
