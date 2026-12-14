import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

const tmpDb = path.join(os.tmpdir(), `algebra2-test-${Date.now()}.db`);
process.env.ALGEBRA2_DB_PATH = tmpDb;
process.env.ADMIN_PASSWORD = 'TestAdminPassword99';

const { createApp } = await import('../server.js');
const { db } = await import('../db/database.js');
const { MODULES } = await import('../data/modules/index.js');

const app = createApp();
const server = await new Promise((resolve) => {
  const s = app.listen(0, () => resolve(s));
});
const port = server.address().port;
const baseUrl = `http://127.0.0.1:${port}`;

class Client {
  constructor() { this.cookie = ''; }
  async req(urlPath, opts = {}) {
    const headers = { 'Content-Type': 'application/json', ...(opts.headers || {}) };
    if (this.cookie) headers.Cookie = this.cookie;
    const res = await fetch(`${baseUrl}${urlPath}`, { ...opts, headers });
    const setCookie = res.headers.get('set-cookie');
    if (setCookie) this.cookie = setCookie.split(';')[0];
    const text = await res.text();
    let json = null;
    try { json = JSON.parse(text); } catch { json = text; }
    return { status: res.status, data: json, raw: text };
  }
}

try {
  // 0. Zero PII schema check & strict 5-digit CHECK constraint test
  const cols = db.prepare("PRAGMA table_info('accounts')").all().map(c => c.name);
  for (const forbidden of ['name', 'first_name', 'last_name', 'email', 'student_name']) {
    assert.ok(!cols.includes(forbidden), `Forbidden PII column found: ${forbidden}`);
  }
  assert.ok(cols.includes('class_id'), 'accounts table should include class_id');

  // Verify SQLite CHECK constraint blocks non-5-digit, 4-digit, 6-digit, and non-numeric account numbers
  for (const badNum of ['1234', '123456', '12a45', '12-45']) {
    assert.throws(() => {
      db.prepare('INSERT INTO accounts (account_number, password_hash, password_enc, created_at) VALUES (?, ?, ?, ?)').run(badNum, 'h', 'e', '2026-01-01T00:00:00Z');
    }, /CHECK constraint failed/, `Expected CHECK constraint rejection for "${badNum}"`);
  }

  const admin = new Client();
  // 1. Admin login
  const admLogin = await admin.req('/api/auth/admin-login', {
    method: 'POST',
    body: JSON.stringify({ username: 'admin', password: 'TestAdminPassword99' })
  });
  assert.equal(admLogin.status, 200);
  assert.equal(admLogin.data.role, 'admin');

  // 2. Admin creates 2 Teacher accounts
  const t1Create = await admin.req('/api/admin/teachers', {
    method: 'POST',
    body: JSON.stringify({ username: 'teacher_one', displayName: 'Ms. Rivera' })
  });
  assert.equal(t1Create.status, 200);
  assert.equal(t1Create.data.username, 'teacher_one');
  assert.ok(t1Create.data.password.length >= 8);

  const t2Create = await admin.req('/api/admin/teachers', {
    method: 'POST',
    body: JSON.stringify({ username: 'teacher_two', displayName: 'Mr. Chen' })
  });
  assert.equal(t2Create.status, 200);
  assert.equal(t2Create.data.username, 'teacher_two');

  // 3. Admin generates 5-digit numeric student accounts
  const genRes = await admin.req('/api/admin/accounts/generate', {
    method: 'POST',
    body: JSON.stringify({ count: 2 })
  });
  assert.equal(genRes.status, 200);
  assert.equal(genRes.data.accounts.length, 2);
  for (const a of genRes.data.accounts) {
    assert.match(a.accountNumber, /^\d{5}$/);
    assert.ok(a.password.length >= 8);
  }
  const stuUnassigned1 = genRes.data.accounts[0];
  const stuUnassigned2 = genRes.data.accounts[1];

  // Admin CSV export
  const csvRes = await admin.req('/api/admin/accounts/export-csv');
  assert.equal(csvRes.status, 200);
  assert.ok(csvRes.raw.startsWith('account_number,password,class_name,points,'));
  assert.ok(csvRes.raw.includes(`${stuUnassigned1.accountNumber},${stuUnassigned1.password}`));

  // 4. Teacher 1 logs in, creates Class A, generates 5-digit student accounts, and exports class CSV
  const teacher1 = new Client();
  const t1Login = await teacher1.req('/api/auth/teacher-login', {
    method: 'POST',
    body: JSON.stringify({ username: 'teacher_one', password: t1Create.data.password })
  });
  assert.equal(t1Login.status, 200);
  assert.equal(t1Login.data.role, 'teacher');
  assert.equal(t1Login.data.username, 'teacher_one');

  const clsACreate = await teacher1.req('/api/teacher/classes', {
    method: 'POST',
    body: JSON.stringify({ name: 'Period 1 Algebra 2' })
  });
  assert.equal(clsACreate.status, 200);
  assert.equal(clsACreate.data.name, 'Period 1 Algebra 2');
  assert.equal(clsACreate.data.teachers.length, 1);
  const classAId = clsACreate.data.id;

  const t1Gen = await teacher1.req(`/api/teacher/classes/${classAId}/accounts/generate`, {
    method: 'POST',
    body: JSON.stringify({ count: 3 })
  });
  assert.equal(t1Gen.status, 200);
  assert.equal(t1Gen.data.accounts.length, 3);
  for (const a of t1Gen.data.accounts) {
    assert.match(a.accountNumber, /^\d{5}$/);
    assert.equal(a.classId, classAId);
  }
  const stu1 = t1Gen.data.accounts[0];
  const stu2 = t1Gen.data.accounts[1];
  const stu3 = t1Gen.data.accounts[2];

  const clsACsv = await teacher1.req(`/api/teacher/classes/${classAId}/export-csv`);
  assert.equal(clsACsv.status, 200);
  assert.ok(clsACsv.raw.startsWith('account_number,password,class_name,points,'));
  assert.ok(clsACsv.raw.includes(`${stu1.accountNumber},${stu1.password},Period 1 Algebra 2`));
  assert.ok(!clsACsv.raw.includes(stuUnassigned1.accountNumber), 'Class CSV must not leak unassigned accounts');

  // 5. Assign Teacher 2 as co-teacher to Class A; Teacher 2 logs in and creates private Class B
  const addCoTeacher = await teacher1.req(`/api/teacher/classes/${classAId}/teachers`, {
    method: 'POST',
    body: JSON.stringify({ teacherId: t2Create.data.id })
  });
  assert.equal(addCoTeacher.status, 200);
  assert.equal(addCoTeacher.data.teachers.length, 2);

  const teacher2 = new Client();
  const t2Login = await teacher2.req('/api/auth/teacher-login', {
    method: 'POST',
    body: JSON.stringify({ username: 'teacher_two', password: t2Create.data.password })
  });
  assert.equal(t2Login.status, 200);

  // Co-teacher Teacher 2 can inspect Class A CSV and activity
  const t2ClsACsv = await teacher2.req(`/api/teacher/classes/${classAId}/export-csv`);
  assert.equal(t2ClsACsv.status, 200);
  assert.ok(t2ClsACsv.raw.includes(`${stu1.accountNumber},${stu1.password}`));

  const clsBCreate = await teacher2.req('/api/teacher/classes', {
    method: 'POST',
    body: JSON.stringify({ name: 'Period 5 Honors Algebra 2' })
  });
  assert.equal(clsBCreate.status, 200);
  const classBId = clsBCreate.data.id;

  const t2GenB = await teacher2.req(`/api/teacher/classes/${classBId}/accounts/generate`, {
    method: 'POST',
    body: JSON.stringify({ count: 1 })
  });
  assert.equal(t2GenB.status, 200);
  const stuClassB = t2GenB.data.accounts[0];
  assert.match(stuClassB.accountNumber, /^\d{5}$/);

  // Teacher 1 must get 403 on Class B endpoints & Class B student stats
  const forbiddenActivity = await teacher1.req(`/api/teacher/classes/${classBId}/activity`);
  assert.equal(forbiddenActivity.status, 403);
  const forbiddenGen = await teacher1.req(`/api/teacher/classes/${classBId}/accounts/generate`, {
    method: 'POST',
    body: JSON.stringify({ count: 1 })
  });
  assert.equal(forbiddenGen.status, 403);
  const forbiddenStats = await teacher1.req(`/api/teacher/accounts/${stuClassB.accountNumber}/stats`);
  assert.equal(forbiddenStats.status, 403);

  // 6. Student login validation (non-5-digit rejected with 400, valid 5-digit succeeds)
  const student = new Client();
  const badStuLogin = await student.req('/api/auth/student-login', {
    method: 'POST',
    body: JSON.stringify({ accountNumber: '1234', password: stu1.password })
  });
  assert.equal(badStuLogin.status, 400);

  const stuLogin = await student.req('/api/auth/student-login', {
    method: 'POST',
    body: JSON.stringify({ accountNumber: stu1.accountNumber, password: stu1.password })
  });
  assert.equal(stuLogin.status, 200);
  assert.equal(stuLogin.data.accountNumber, stu1.accountNumber);
  assert.equal(stuLogin.data.points, 0);

  // 5. Solve a practice problem (+5 pts, idempotent)
  const pRes1 = await student.req('/api/practice/check', {
    method: 'POST',
    body: JSON.stringify({ moduleId: 'mod3', sectionId: 'sec1', questionId: 'p1_1', draft: { vx: '3' }, solved: true })
  });
  assert.equal(pRes1.status, 200);
  assert.equal(pRes1.data.pointsAwarded, 5);
  assert.equal(pRes1.data.points, 5);

  const pResDup = await student.req('/api/practice/check', {
    method: 'POST',
    body: JSON.stringify({ moduleId: 'mod3', sectionId: 'sec1', questionId: 'p1_1', draft: { vx: '3' }, solved: true })
  });
  assert.equal(pResDup.data.pointsAwarded, 0, 'Duplicate solve should not double-award points');

  // 6. Trophy Cups & Certificates on Section Review Quiz:
  // Mod 1 sec1: 0 wrong -> GOLD cup (+50 review +35 gold)
  const mod1Sec1Ans = {};
  MODULES.mod1.sections[0].quiz.forEach(q => { mod1Sec1Ans[q.id] = q.ans; });
  const goldRes = await student.req('/api/assessments/submit', {
    method: 'POST',
    body: JSON.stringify({ moduleId: 'mod1', assessmentType: 'section_quiz', sectionId: 'sec1', answers: mod1Sec1Ans })
  });
  assert.equal(goldRes.status, 200);
  assert.equal(goldRes.data.wrongCount, 0);
  assert.equal(goldRes.data.certificate.trophy_tier, 'gold');
  assert.equal(goldRes.data.pointsAwarded, 85); // 50 + 35

  // Mod 1 sec2: 1 wrong -> SILVER cup (+50 review +20 silver) AND verify errorPointer is returned!
  const mod1Sec2Ans = {};
  MODULES.mod1.sections[1].quiz.forEach((q, idx) => {
    if (idx === 0) {
      const wrongOpt = q.options.find(o => !q.ans.includes(o.id)).id;
      mod1Sec2Ans[q.id] = [wrongOpt];
    } else {
      mod1Sec2Ans[q.id] = q.ans;
    }
  });
  const silverRes = await student.req('/api/assessments/submit', {
    method: 'POST',
    body: JSON.stringify({ moduleId: 'mod1', assessmentType: 'section_quiz', sectionId: 'sec2', answers: mod1Sec2Ans })
  });
  assert.equal(silverRes.status, 200);
  assert.equal(silverRes.data.wrongCount, 1);
  assert.equal(silverRes.data.certificate.trophy_tier, 'silver');
  assert.equal(silverRes.data.pointsAwarded, 70); // 50 + 20
  assert.ok(silverRes.data.results[0].errorPointer && silverRes.data.results[0].errorPointer.length > 10);

  // Mod 1 sec3: 2 wrong -> BRONZE cup (+50 review +10 bronze)
  const mod1Sec3Ans = {};
  MODULES.mod1.sections[2].quiz.forEach((q, idx) => {
    if (idx < 2) {
      const wrongOpt = q.options.find(o => !q.ans.includes(o.id)).id;
      mod1Sec3Ans[q.id] = [wrongOpt];
    } else {
      mod1Sec3Ans[q.id] = q.ans;
    }
  });
  const bronzeRes = await student.req('/api/assessments/submit', {
    method: 'POST',
    body: JSON.stringify({ moduleId: 'mod1', assessmentType: 'section_quiz', sectionId: 'sec3', answers: mod1Sec3Ans })
  });
  assert.equal(bronzeRes.status, 200);
  assert.equal(bronzeRes.data.wrongCount, 2);
  assert.equal(bronzeRes.data.certificate.trophy_tier, 'bronze');
  assert.equal(bronzeRes.data.pointsAwarded, 60); // 50 + 10

  // 7. Submit Mod 3 Practice Test A (+100 + 25 + 25 = 150)
  const m3TestAAns = {};
  for (const q of MODULES.mod3.testA.items) {
    const k = `q${q.num}`;
    if (q.kind === 'mc') m3TestAAns[k] = q.ans;
    else if (q.kind === 'cubic_factor') m3TestAAns[k] = { expr: q.ansDisplay };
    else {
      m3TestAAns[k] = {
        table: q.pts.map(([x, y]) => ({ x: String(x), y: String(y) })),
        pts: q.pts.map(([x, y]) => ({ x, y })),
        line: q.ansLine, test: q.ansTest, shade: q.ansShade
      };
    }
  }
  const tARes = await student.req('/api/assessments/submit', {
    method: 'POST',
    body: JSON.stringify({ moduleId: 'mod3', assessmentType: 'testA', answers: m3TestAAns })
  });
  assert.equal(tARes.status, 200);
  assert.equal(tARes.data.score, 20);
  assert.equal(tARes.data.pointsAwarded, 150);

  // 9b. Adaptive Scaffolded Diagnostic + Required Confidence (0-5)
  const mod1Q1 = MODULES.mod1.diagnostic[0];
  const wrongHighOpt = mod1Q1.options.find(o => !mod1Q1.ans.includes(o.id)).id;
  const wrongMedOpt = mod1Q1.scaffolds.medium.options.find(o => !mod1Q1.scaffolds.medium.ans.includes(o.id)).id;
  const wrongEasyOpt = mod1Q1.scaffolds.easy.options.find(o => !mod1Q1.scaffolds.easy.ans.includes(o.id)).id;

  // Missing confidence returns 400 on /api/diagnostic/check-step
  const stepNoConf = await student.req('/api/diagnostic/check-step', {
    method: 'POST',
    body: JSON.stringify({ moduleId: 'mod1', qKey: 'q1', level: 'high', answer: mod1Q1.ans })
  });
  assert.equal(stepNoConf.status, 400);

  // High miss -> rollback to medium; Medium miss -> rollback to easy; Easy miss -> exhausted
  const stepHighMiss = await student.req('/api/diagnostic/check-step', {
    method: 'POST',
    body: JSON.stringify({ moduleId: 'mod1', qKey: 'q1', level: 'high', answer: [wrongHighOpt], confidence: 5 })
  });
  assert.equal(stepHighMiss.status, 200);
  assert.equal(stepHighMiss.data.ok, false);
  assert.equal(stepHighMiss.data.canRollbackTo, 'medium');

  const stepMedMiss = await student.req('/api/diagnostic/check-step', {
    method: 'POST',
    body: JSON.stringify({ moduleId: 'mod1', qKey: 'q1', level: 'medium', answer: [wrongMedOpt], confidence: 2 })
  });
  assert.equal(stepMedMiss.status, 200);
  assert.equal(stepMedMiss.data.ok, false);
  assert.equal(stepMedMiss.data.canRollbackTo, 'easy');

  const stepEasyMiss = await student.req('/api/diagnostic/check-step', {
    method: 'POST',
    body: JSON.stringify({ moduleId: 'mod1', qKey: 'q1', level: 'easy', answer: [wrongEasyOpt], confidence: 1 })
  });
  assert.equal(stepEasyMiss.status, 200);
  assert.equal(stepEasyMiss.data.ok, false);
  assert.equal(stepEasyMiss.data.exhausted, true);

  // Medium hit on q2 succeeds cleanly
  const mod1Q2 = MODULES.mod1.diagnostic[1];
  const stepQ2MedHit = await student.req('/api/diagnostic/check-step', {
    method: 'POST',
    body: JSON.stringify({ moduleId: 'mod1', qKey: 'q2', level: 'medium', answer: mod1Q2.scaffolds.medium.ans, confidence: 4 })
  });
  assert.equal(stepQ2MedHit.status, 200);
  assert.equal(stepQ2MedHit.data.ok, true);
  assert.equal(stepQ2MedHit.data.masteredLevel, 'medium');

  // Submitting diagnostic without required 0-5 confidence returns 400
  const diagMissingConf = await student.req('/api/assessments/submit', {
    method: 'POST',
    body: JSON.stringify({
      moduleId: 'mod1',
      assessmentType: 'diagnostic',
      answers: { q1: { finalLevel: 'high', selectedAnswer: mod1Q1.ans } }
    })
  });
  assert.equal(diagMissingConf.status, 400);

  // Full diagnostic submission with mixed tiers & 0-5 confidence values (+75 pts)
  // Q1: missed High w/ Conf 5 (misconception_alert), missed Med & Easy -> none (Conf 1)
  // Q2: skipped High, mastered Medium (Conf 4) -> medium
  // Q3: mastered Easy (Conf 2) -> easy (fragile_mastery)
  // Q4..Q15: mastered High (Q4 Conf 2 -> fragile_mastery, Q5..Q15 Conf 5 -> true_strength)
  const diagAns = {};
  MODULES.mod1.diagnostic.forEach((dq, idx) => {
    const qk = dq.id || `q${dq.num}`;
    if (idx === 0) {
      diagAns[qk] = {
        finalLevel: 'easy',
        selectedAnswer: [wrongEasyOpt],
        confidence: 1,
        history: [
          { level: 'high', skipped: false, selectedAnswer: [wrongHighOpt], confidence: 5 },
          { level: 'medium', skipped: false, selectedAnswer: [wrongMedOpt], confidence: 2 },
          { level: 'easy', skipped: false, selectedAnswer: [wrongEasyOpt], confidence: 1 }
        ]
      };
    } else if (idx === 1) {
      diagAns[qk] = {
        finalLevel: 'medium',
        selectedAnswer: dq.scaffolds.medium.ans,
        confidence: 4,
        history: [
          { level: 'high', skipped: true, confidence: 0 },
          { level: 'medium', skipped: false, selectedAnswer: dq.scaffolds.medium.ans, confidence: 4 }
        ]
      };
    } else if (idx === 2) {
      diagAns[qk] = {
        finalLevel: 'easy',
        selectedAnswer: dq.scaffolds.easy.ans,
        confidence: 2,
        history: [
          { level: 'high', skipped: true, confidence: 1 },
          { level: 'medium', skipped: true, confidence: 1 },
          { level: 'easy', skipped: false, selectedAnswer: dq.scaffolds.easy.ans, confidence: 2 }
        ]
      };
    } else {
      const c = idx === 3 ? 2 : 5;
      diagAns[qk] = {
        finalLevel: 'high',
        selectedAnswer: dq.ans,
        confidence: c,
        history: [{ level: 'high', skipped: false, selectedAnswer: dq.ans, confidence: c }]
      };
    }
  });
  const diagSubmit = await student.req('/api/assessments/submit', {
    method: 'POST',
    body: JSON.stringify({ moduleId: 'mod1', assessmentType: 'diagnostic', answers: diagAns })
  });
  assert.equal(diagSubmit.status, 200);
  assert.equal(diagSubmit.data.pointsAwarded, 75);
  assert.deepEqual(diagSubmit.data.diagnosticAnalytics.masteryCounts, { high: 12, medium: 1, easy: 1, none: 1 });
  assert.equal(diagSubmit.data.diagnosticAnalytics.readinessScore, 87); // (12 + 0.65 + 0.35)/15 = 86.67% -> 87
  assert.equal(diagSubmit.data.diagnosticAnalytics.calibrationCounts.misconceptionAlert, 1);
  assert.equal(diagSubmit.data.diagnosticAnalytics.calibrationCounts.trueStrength, 11);
  assert.equal(diagSubmit.data.diagnosticAnalytics.calibrationCounts.fragileMastery, 2);

  // Total points so far: 5 + 85 + 70 + 60 + 150 + 75 = 445
  const profRes = await student.req('/api/profile');
  assert.equal(profRes.status, 200);
  assert.equal(profRes.data.points, 445);
  assert.equal(profRes.data.trophySummary.gold, 1);
  assert.equal(profRes.data.trophySummary.silver, 1);
  assert.equal(profRes.data.trophySummary.bronze, 1);
  assert.equal(profRes.data.trophySummary.certificates, 3);

  // 10. Both Teacher 1 and co-teacher Teacher 2 see Class A's live stats and activity (including calibrated diagnostic)
  const t1Act = await teacher1.req(`/api/teacher/classes/${classAId}/activity`);
  assert.equal(t1Act.status, 200);
  assert.equal(t1Act.data.summary.studentCount, 3);
  assert.equal(t1Act.data.summary.goldCups, 1);
  assert.equal(t1Act.data.summary.silverCups, 1);
  assert.equal(t1Act.data.summary.bronzeCups, 1);
  assert.equal(t1Act.data.summary.totalCertificates, 3);
  assert.ok(t1Act.data.recentActivity.some(ev => ev.kind === 'practice' && ev.accountNumber === stu1.accountNumber));
  assert.ok(t1Act.data.recentActivity.some(ev => ev.kind === 'assessment' && ev.detail.includes('Readiness 87%')));
  assert.ok(t1Act.data.recentActivity.some(ev => ev.kind === 'certificate' && ev.accountNumber === stu1.accountNumber));

  const t1StuStats = await teacher1.req(`/api/teacher/accounts/${stu1.accountNumber}/stats`);
  assert.equal(t1StuStats.status, 200);
  const diagRow = t1StuStats.data.assessments.find(a => a.assessment_type === 'diagnostic');
  assert.ok(diagRow && diagRow.diagnosticSummary);
  assert.equal(diagRow.diagnosticSummary.readinessScore, 87);

  const t2Act = await teacher2.req(`/api/teacher/classes/${classAId}/activity`);
  assert.equal(t2Act.status, 200);
  assert.equal(t2Act.data.summary.totalPoints, 445);

  // 11. Teacher batch CSV points upload (only works on Teacher 1's class students; rejects Class B student)
  const teacherBatchCsv = `${stu2.accountNumber},25\n${stuClassB.accountNumber},50\n`;
  const t1Batch = await teacher1.req('/api/teacher/points/batch-csv', {
    method: 'POST',
    body: JSON.stringify({ csvText: teacherBatchCsv, reason: 'Class A bonus', dryRun: false })
  });
  assert.equal(t1Batch.status, 200);
  assert.equal(t1Batch.data.appliedCount, 1);
  assert.equal(t1Batch.data.errorCount, 1);

  // 12. Admin Batch CSV Points Upload (positive adds, negative subtracts)
  const batchCsv = `\uFEFFaccount_number,points\r\n${stu1.accountNumber},-145\r\n${stu2.accountNumber},20\r\n${stu3.accountNumber},-15\r\n`;
  const preview = await admin.req('/api/admin/points/batch-csv', {
    method: 'POST',
    body: JSON.stringify({ csvText: batchCsv, reason: 'Participation check', dryRun: true })
  });
  assert.equal(preview.status, 200);
  assert.equal(preview.data.validCount, 3);
  assert.equal(preview.data.errorCount, 0);

  const apply = await admin.req('/api/admin/points/batch-csv', {
    method: 'POST',
    body: JSON.stringify({ csvText: batchCsv, reason: 'Participation check', dryRun: false })
  });
  assert.equal(apply.status, 200);
  assert.equal(apply.data.appliedCount, 3);

  const profAfter = await student.req('/api/profile');
  assert.equal(profAfter.data.points, 300, '445 + (-145) = 300');

  const ovRes = await admin.req('/api/admin/overview');
  const a2Row = ovRes.data.accounts.find(a => a.account_number === stu2.accountNumber);
  const a3Row = ovRes.data.accounts.find(a => a.account_number === stu3.accountNumber);
  assert.equal(a2Row.points, 45, '25 from teacher batch + 20 from admin batch = 45');
  assert.equal(a3Row.points, -15);

  console.log('API & DB E2E VERIFICATION PASSED: Auth, Zero-PII, 5-Digit Numeric Accounts, Teachers, Multi-Teacher Classes, Class CSV & Activity Scoping, Mod 1-4 Grading, Error Pointers, Cups, Certificates, and Batch CSV Points (+/-).');
} finally {
  server.close();
  try { fs.unlinkSync(tmpDb); } catch {}
}
