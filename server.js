import crypto from 'node:crypto';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import express from 'express';

import {
  db,
  hashPassword,
  verifyPassword,
  encryptCredential,
  decryptCredential,
  hashToken,
  generateReadablePassword,
  generateNumericAccountNumber,
  getTeacherClassIds,
  isTeacherAssignedToClass,
  awardIdempotentPoints,
  adjustAccountPoints,
  upsertCertificateAndCup,
  getAccountTrophySummary
} from './db/database.js';
import { MODULES, MODULE_LIST, getSanitizedModule, gradeAssessment, checkDiagnosticStep } from './data/modules/index.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PUBLIC_DIR = path.resolve(__dirname, 'public');

const SESSION_COOKIE = 'alg2_session';
const SESSION_TTL_MS = 7 * 24 * 60 * 60 * 1000;

function csvEscape(val) {
  const s = String(val ?? '');
  if (/[",\r\n]/.test(s)) return `"${s.replace(/"/g, '""')}"`;
  return s;
}

export function createApp() {
  const app = express();
  app.use(express.json({ limit: '4mb' }));

  // =========================================================================
  // COOKIE & SESSION MIDDLEWARE
  // =========================================================================
  function parseCookies(req) {
    const header = req.headers.cookie || '';
    const out = {};
    for (const part of header.split(';')) {
      const idx = part.indexOf('=');
      if (idx === -1) continue;
      const k = part.slice(0, idx).trim();
      const v = part.slice(idx + 1).trim();
      if (k) out[k] = decodeURIComponent(v);
    }
    return out;
  }

  function createSession(res, role, subjectId) {
    const rawToken = crypto.randomBytes(32).toString('hex');
    const tokenHash = hashToken(rawToken);
    const now = new Date();
    const expiresAt = new Date(now.getTime() + SESSION_TTL_MS).toISOString();
    db.prepare('INSERT INTO sessions (token_hash, role, subject_id, expires_at, created_at) VALUES (?, ?, ?, ?, ?)')
      .run(tokenHash, role, String(subjectId), expiresAt, now.toISOString());

    res.cookie(SESSION_COOKIE, rawToken, {
      httpOnly: true,
      sameSite: 'lax',
      path: '/',
      maxAge: SESSION_TTL_MS
    });
  }

  function revokeSessionInDb(req) {
    const cookies = parseCookies(req);
    const rawToken = cookies[SESSION_COOKIE];
    if (rawToken) {
      db.prepare('DELETE FROM sessions WHERE token_hash = ?').run(hashToken(rawToken));
    }
  }

  function clearSession(req, res) {
    revokeSessionInDb(req);
    res.clearCookie(SESSION_COOKIE, { path: '/' });
  }

  function loadSession(req) {
    const cookies = parseCookies(req);
    const rawToken = cookies[SESSION_COOKIE];
    if (!rawToken) return null;
    const tokenHash = hashToken(rawToken);
    const row = db.prepare('SELECT * FROM sessions WHERE token_hash = ?').get(tokenHash);
    if (!row) return null;
    if (new Date(row.expires_at).getTime() <= Date.now()) {
      db.prepare('DELETE FROM sessions WHERE token_hash = ?').run(tokenHash);
      return null;
    }
    return row;
  }

  function requireStudent(req, res, next) {
    const sess = loadSession(req);
    if (!sess || sess.role !== 'student') {
      return res.status(401).json({ error: 'Student sign-in required.' });
    }
    const acct = db.prepare('SELECT account_number, class_id, points, is_active FROM accounts WHERE account_number = ?').get(sess.subject_id);
    if (!acct || !acct.is_active) {
      return res.status(401).json({ error: 'Account inactive or not found.' });
    }
    req.student = acct;
    next();
  }

  function requireTeacher(req, res, next) {
    const sess = loadSession(req);
    if (!sess || sess.role !== 'teacher') {
      return res.status(401).json({ error: 'Teacher sign-in required.' });
    }
    const teacher = db.prepare('SELECT id, username, display_name, is_active FROM teachers WHERE id = ?').get(Number(sess.subject_id));
    if (!teacher || !teacher.is_active) {
      return res.status(401).json({ error: 'Teacher account inactive or not found.' });
    }
    req.teacher = teacher;
    next();
  }

  function requireAdmin(req, res, next) {
    const sess = loadSession(req);
    if (!sess || sess.role !== 'admin') {
      return res.status(401).json({ error: 'Admin sign-in required.' });
    }
    const admin = db.prepare('SELECT id, username FROM admins WHERE username = ?').get(sess.subject_id);
    if (!admin) {
      return res.status(401).json({ error: 'Admin account not found.' });
    }
    req.admin = admin;
    next();
  }

  // =========================================================================
  // SHARED QUERY & CSV HELPERS
  // =========================================================================
  function getClassTeachersMap() {
    const rows = db.prepare(`
      SELECT ct.class_id, t.id, t.username, t.display_name, t.is_active
      FROM class_teachers ct
      JOIN teachers t ON t.id = ct.teacher_id
      ORDER BY t.display_name ASC, t.username ASC
    `).all();
    const map = {};
    for (const r of rows) {
      if (!map[r.class_id]) map[r.class_id] = [];
      map[r.class_id].push({
        id: r.id,
        username: r.username,
        displayName: r.display_name,
        isActive: Boolean(r.is_active)
      });
    }
    return map;
  }

  function queryAccountStatsRows(whereSql = '', params = []) {
    return db.prepare(`
      SELECT
        a.account_number,
        a.class_id,
        cl.name AS class_name,
        a.points,
        a.is_active,
        a.created_at,
        (SELECT COUNT(*) FROM practice_progress p WHERE p.account_number = a.account_number AND p.solved = 1) AS practice_solved,
        (SELECT COUNT(*) FROM certificates c WHERE c.account_number = a.account_number) AS cert_count,
        (SELECT COUNT(*) FROM certificates c WHERE c.account_number = a.account_number AND c.trophy_tier = 'gold') AS gold_cups,
        (SELECT COUNT(*) FROM certificates c WHERE c.account_number = a.account_number AND c.trophy_tier = 'silver') AS silver_cups,
        (SELECT COUNT(*) FROM certificates c WHERE c.account_number = a.account_number AND c.trophy_tier = 'bronze') AS bronze_cups,
        (SELECT COUNT(*) FROM assessments s WHERE s.account_number = a.account_number) AS assessment_count,
        (SELECT MAX(ts) FROM (
          SELECT MAX(updated_at) AS ts FROM practice_progress p WHERE p.account_number = a.account_number
          UNION ALL
          SELECT MAX(submitted_at) AS ts FROM assessments s WHERE s.account_number = a.account_number
          UNION ALL
          SELECT MAX(updated_at) AS ts FROM certificates c WHERE c.account_number = a.account_number
        )) AS last_activity
      FROM accounts a
      LEFT JOIN classes cl ON cl.id = a.class_id
      ${whereSql}
      ORDER BY a.created_at DESC, a.account_number ASC
    `).all(...params);
  }

  function getAccountDetailedStats(acctNum) {
    const acct = db.prepare(`
      SELECT a.account_number, a.class_id, cl.name AS class_name, a.points, a.is_active, a.created_at
      FROM accounts a
      LEFT JOIN classes cl ON cl.id = a.class_id
      WHERE a.account_number = ?
    `).get(acctNum);
    if (!acct) return null;

    const certificates = db.prepare('SELECT * FROM certificates WHERE account_number = ? ORDER BY module_id, section_id').all(acctNum);
    const rawAssessments = db.prepare('SELECT id, module_id, assessment_type, section_id, score, total, wrong_count, results_json, submitted_at FROM assessments WHERE account_number = ? ORDER BY id DESC LIMIT 50').all(acctNum);
    const assessments = rawAssessments.map(a => {
      let diagnosticSummary = null;
      if (a.assessment_type === 'diagnostic' && a.results_json) {
        try {
          const parsed = JSON.parse(a.results_json);
          if (parsed?.diagnosticAnalytics) {
            diagnosticSummary = {
              ...parsed.diagnosticAnalytics,
              sectionBreakdown: parsed.sectionBreakdown || []
            };
          }
        } catch {
          diagnosticSummary = null;
        }
      }
      return {
        id: a.id,
        module_id: a.module_id,
        assessment_type: a.assessment_type,
        section_id: a.section_id,
        score: a.score,
        total: a.total,
        wrong_count: a.wrong_count,
        submitted_at: a.submitted_at,
        diagnosticSummary
      };
    });
    const transactions = db.prepare('SELECT id, delta, reason, created_at FROM point_transactions WHERE account_number = ? ORDER BY id DESC LIMIT 50').all(acctNum);
    const practiceSolved = db.prepare('SELECT module_id, COUNT(*) AS cnt FROM practice_progress WHERE account_number = ? AND solved = 1 GROUP BY module_id').all(acctNum);

    return {
      accountNumber: acct.account_number,
      classId: acct.class_id,
      className: acct.class_name || null,
      points: acct.points,
      isActive: Boolean(acct.is_active),
      createdAt: acct.created_at,
      trophySummary: getAccountTrophySummary(acctNum),
      practiceSolved,
      certificates,
      assessments,
      transactions
    };
  }

  function parseBatchPointsCSV(csvText, allowedClassIds = null) {
    const cleaned = String(csvText || '').replace(/^\uFEFF/, '');
    const rawLines = cleaned.split(/\r?\n/);
    const rows = [];
    const errors = [];

    for (let i = 0; i < rawLines.length; i++) {
      const line = rawLines[i].trim();
      if (!line) continue;

      const cells = [];
      let cur = '', inQuotes = false;
      for (let c = 0; c < line.length; c++) {
        const ch = line[c];
        if (ch === '"') inQuotes = !inQuotes;
        else if (ch === ',' && !inQuotes) { cells.push(cur.trim()); cur = ''; }
        else cur += ch;
      }
      cells.push(cur.trim());

      const colA = (cells[0] || '').trim();
      const colB = (cells[1] || '').trim();

      if (rows.length === 0 && errors.length === 0 && !/^\d+$/.test(colA)) {
        continue;
      }

      if (!/^\d{5}$/.test(colA)) {
        errors.push({ line: i + 1, raw: line, error: `Column A "${colA}" is not a valid 5-digit numeric account number.` });
        continue;
      }
      if (!/^[+-]?\d+$/.test(colB)) {
        errors.push({ line: i + 1, raw: line, error: `Column B "${colB}" is not a valid signed integer.` });
        continue;
      }

      const delta = parseInt(colB, 10);
      if (delta === 0) {
        errors.push({ line: i + 1, raw: line, error: 'Column B delta is 0 (no change).' });
        continue;
      }

      const acct = db.prepare('SELECT account_number, class_id, points FROM accounts WHERE account_number = ?').get(colA);
      if (!acct) {
        errors.push({ line: i + 1, raw: line, error: `Account #${colA} does not exist.` });
        continue;
      }
      if (allowedClassIds && (!acct.class_id || !allowedClassIds.has(acct.class_id))) {
        errors.push({ line: i + 1, raw: line, error: `Account #${colA} is not in one of your assigned classes.` });
        continue;
      }

      rows.push({
        line: i + 1,
        accountNumber: colA,
        currentPoints: acct.points,
        delta,
        projectedPoints: acct.points + delta
      });
    }

    return { rows, errors };
  }

  function buildAccountsCsv(whereSql = '', params = []) {
    const rows = db.prepare(`
      SELECT
        a.account_number,
        a.password_enc,
        cl.name AS class_name,
        a.points,
        a.created_at,
        (SELECT COUNT(*) FROM certificates c WHERE c.account_number = a.account_number) AS certificates,
        (SELECT COUNT(*) FROM certificates c WHERE c.account_number = a.account_number AND c.trophy_tier = 'gold') AS gold_cups,
        (SELECT COUNT(*) FROM certificates c WHERE c.account_number = a.account_number AND c.trophy_tier = 'silver') AS silver_cups,
        (SELECT COUNT(*) FROM certificates c WHERE c.account_number = a.account_number AND c.trophy_tier = 'bronze') AS bronze_cups
      FROM accounts a
      LEFT JOIN classes cl ON cl.id = a.class_id
      ${whereSql}
      ORDER BY a.account_number ASC
    `).all(...params);

    const lines = ['account_number,password,class_name,points,certificates,gold_cups,silver_cups,bronze_cups,created_at'];
    for (const r of rows) {
      const pw = decryptCredential(r.password_enc);
      lines.push([
        r.account_number,
        pw,
        csvEscape(r.class_name || 'Unassigned'),
        r.points,
        r.certificates,
        r.gold_cups,
        r.silver_cups,
        r.bronze_cups,
        r.created_at
      ].join(','));
    }
    return lines.join('\r\n') + '\r\n';
  }

  // =========================================================================
  // AUTH ROUTES
  // =========================================================================
  app.post('/api/auth/student-login', (req, res) => {
    const accountNumber = String(req.body?.accountNumber || '').trim();
    const password = String(req.body?.password || '').trim();
    if (!/^\d{5}$/.test(accountNumber) || !password) {
      return res.status(400).json({ error: 'Enter your 5-digit numeric account number and password.' });
    }
    const acct = db.prepare('SELECT * FROM accounts WHERE account_number = ?').get(accountNumber);
    if (!acct || !acct.is_active || !verifyPassword(password, acct.password_hash)) {
      return res.status(401).json({ error: 'Invalid account number or password.' });
    }
    revokeSessionInDb(req);
    createSession(res, 'student', acct.account_number);
    res.json({
      role: 'student',
      accountNumber: acct.account_number,
      points: acct.points,
      trophySummary: getAccountTrophySummary(acct.account_number)
    });
  });

  app.post('/api/auth/teacher-login', (req, res) => {
    const username = String(req.body?.username || '').trim();
    const password = String(req.body?.password || '');
    if (!username || !password) {
      return res.status(400).json({ error: 'Teacher username and password are required.' });
    }
    const teacher = db.prepare('SELECT * FROM teachers WHERE username = ?').get(username);
    if (!teacher || !teacher.is_active || !verifyPassword(password, teacher.password_hash)) {
      return res.status(401).json({ error: 'Invalid teacher credentials or account disabled.' });
    }
    revokeSessionInDb(req);
    createSession(res, 'teacher', String(teacher.id));
    res.json({
      role: 'teacher',
      id: teacher.id,
      username: teacher.username,
      displayName: teacher.display_name
    });
  });

  app.post('/api/auth/admin-login', (req, res) => {
    const username = String(req.body?.username || '').trim();
    const password = String(req.body?.password || '');
    if (!username || !password) {
      return res.status(400).json({ error: 'Username and password are required.' });
    }
    const admin = db.prepare('SELECT * FROM admins WHERE username = ?').get(username);
    if (!admin || !verifyPassword(password, admin.password_hash)) {
      return res.status(401).json({ error: 'Invalid admin credentials.' });
    }
    revokeSessionInDb(req);
    createSession(res, 'admin', admin.username);
    res.json({ role: 'admin', username: admin.username });
  });

  app.post('/api/auth/logout', (req, res) => {
    clearSession(req, res);
    res.json({ ok: true });
  });

  app.get('/api/auth/me', (req, res) => {
    const sess = loadSession(req);
    if (!sess) return res.json({ role: null });
    if (sess.role === 'student') {
      const acct = db.prepare('SELECT account_number, points, is_active FROM accounts WHERE account_number = ?').get(sess.subject_id);
      if (!acct || !acct.is_active) return res.json({ role: null });
      return res.json({
        role: 'student',
        accountNumber: acct.account_number,
        points: acct.points,
        trophySummary: getAccountTrophySummary(acct.account_number)
      });
    }
    if (sess.role === 'teacher') {
      const teacher = db.prepare('SELECT id, username, display_name, is_active FROM teachers WHERE id = ?').get(Number(sess.subject_id));
      if (!teacher || !teacher.is_active) return res.json({ role: null });
      return res.json({
        role: 'teacher',
        id: teacher.id,
        username: teacher.username,
        displayName: teacher.display_name
      });
    }
    if (sess.role === 'admin') {
      const admin = db.prepare('SELECT username FROM admins WHERE username = ?').get(sess.subject_id);
      if (!admin) return res.json({ role: null });
      return res.json({ role: 'admin', username: admin.username });
    }
    res.json({ role: null });
  });

  // =========================================================================
  // STUDENT ROUTES
  // =========================================================================
  app.get('/api/modules', requireStudent, (req, res) => {
    const acctNum = req.student.account_number;
    const practiceRows = db.prepare('SELECT module_id, COUNT(*) AS cnt FROM practice_progress WHERE account_number = ? AND solved = 1 GROUP BY module_id').all(acctNum);
    const practiceMap = Object.fromEntries(practiceRows.map(r => [r.module_id, r.cnt]));

    const certRows = db.prepare('SELECT * FROM certificates WHERE account_number = ?').all(acctNum);
    const assessRows = db.prepare('SELECT id, module_id, assessment_type, section_id, score, total, wrong_count, submitted_at FROM assessments WHERE account_number = ? ORDER BY id DESC').all(acctNum);

    const modulesSummary = MODULE_LIST.map(m => {
      const totalPractice = m.sections.reduce((acc, s) => acc + s.practice.length, 0);
      const mCerts = certRows.filter(c => c.module_id === m.id);
      const mAssess = assessRows.filter(a => a.module_id === m.id);
      const bestOf = (type) => {
        const matches = mAssess.filter(a => a.assessment_type === type);
        if (matches.length === 0) return null;
        return matches.reduce((best, cur) => (cur.score > best.score ? cur : best), matches[0]);
      };
      return {
        id: m.id,
        number: m.number,
        title: m.title,
        shortTitle: m.shortTitle,
        subtitle: m.subtitle,
        practiceSolved: practiceMap[m.id] || 0,
        practiceTotal: totalPractice,
        sectionCount: m.sections.length,
        certificatesEarned: mCerts.length,
        cups: {
          gold: mCerts.filter(c => c.trophy_tier === 'gold').length,
          silver: mCerts.filter(c => c.trophy_tier === 'silver').length,
          bronze: mCerts.filter(c => c.trophy_tier === 'bronze').length
        },
        diagnostic: bestOf('diagnostic'),
        testA: bestOf('testA'),
        testB: bestOf('testB')
      };
    });

    res.json({
      accountNumber: acctNum,
      points: req.student.points,
      trophySummary: getAccountTrophySummary(acctNum),
      modules: modulesSummary
    });
  });

  app.get('/api/modules/:modId', requireStudent, (req, res) => {
    const modId = req.params.modId;
    const sanitized = getSanitizedModule(modId);
    if (!sanitized) return res.status(404).json({ error: 'Module not found.' });

    const acctNum = req.student.account_number;
    const pRows = db.prepare('SELECT question_id, solved, attempts, last_draft_json FROM practice_progress WHERE account_number = ? AND module_id = ?').all(acctNum, modId);
    const practiceState = {};
    for (const r of pRows) {
      practiceState[r.question_id] = {
        solved: Boolean(r.solved),
        attempts: r.attempts,
        draft: r.last_draft_json ? JSON.parse(r.last_draft_json) : null
      };
    }

    const chkRow = db.prepare('SELECT checklist_json FROM module_checklist WHERE account_number = ? AND module_id = ?').get(acctNum, modId);
    const checklist = chkRow ? JSON.parse(chkRow.checklist_json) : sanitized.checklistItems.map(() => false);

    const certs = db.prepare('SELECT * FROM certificates WHERE account_number = ? AND module_id = ?').all(acctNum, modId);
    const attempts = db.prepare('SELECT id, assessment_type, section_id, score, total, wrong_count, submitted_at FROM assessments WHERE account_number = ? AND module_id = ? ORDER BY id DESC').all(acctNum, modId);

    res.json({
      module: sanitized,
      practiceState,
      checklist,
      certificates: certs,
      attempts
    });
  });

  app.post('/api/practice/check', requireStudent, (req, res) => {
    const { moduleId, sectionId, questionId, draft, solved } = req.body || {};
    const mod = MODULES[moduleId];
    if (!mod) return res.status(400).json({ error: 'Invalid module.' });
    const sec = mod.sections.find(s => s.id === sectionId);
    if (!sec) return res.status(400).json({ error: 'Invalid section.' });
    const q = sec.practice.find(item => item.id === questionId);
    if (!q) return res.status(400).json({ error: 'Invalid practice question.' });

    const acctNum = req.student.account_number;
    const now = new Date().toISOString();
    const existing = db.prepare('SELECT solved, attempts FROM practice_progress WHERE account_number = ? AND module_id = ? AND question_id = ?').get(acctNum, moduleId, questionId);

    const finalSolved = Boolean(solved) || Boolean(existing?.solved);
    const attempts = (existing?.attempts || 0) + 1;
    const draftStr = draft ? JSON.stringify(draft) : null;

    if (!existing) {
      db.prepare(`
        INSERT INTO practice_progress (account_number, module_id, section_id, question_id, solved, attempts, last_draft_json, updated_at)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?)
      `).run(acctNum, moduleId, sectionId, questionId, finalSolved ? 1 : 0, attempts, draftStr, now);
    } else {
      db.prepare(`
        UPDATE practice_progress
        SET solved = ?, attempts = ?, last_draft_json = ?, updated_at = ?
        WHERE account_number = ? AND module_id = ? AND question_id = ?
      `).run(finalSolved ? 1 : 0, attempts, draftStr, now, acctNum, moduleId, questionId);
    }

    let pointsAwarded = 0;
    if (finalSolved) {
      pointsAwarded = awardIdempotentPoints(
        acctNum,
        5,
        `Solved practice problem ${questionId} (${mod.shortTitle})`,
        `practice:${acctNum}:${moduleId}:${questionId}`
      );
    }

    const updatedAcct = db.prepare('SELECT points FROM accounts WHERE account_number = ?').get(acctNum);
    res.json({
      ok: true,
      solved: finalSolved,
      pointsAwarded,
      points: updatedAcct.points
    });
  });

  app.post('/api/modules/:modId/checklist', requireStudent, (req, res) => {
    const modId = req.params.modId;
    if (!MODULES[modId]) return res.status(404).json({ error: 'Module not found.' });
    const checklist = Array.isArray(req.body?.checklist) ? req.body.checklist.map(Boolean) : [];
    db.prepare(`
      INSERT INTO module_checklist (account_number, module_id, checklist_json)
      VALUES (?, ?, ?)
      ON CONFLICT(account_number, module_id) DO UPDATE SET checklist_json = excluded.checklist_json
    `).run(req.student.account_number, modId, JSON.stringify(checklist));
    res.json({ ok: true, checklist });
  });

  app.post('/api/diagnostic/check-step', requireStudent, (req, res) => {
    const { moduleId, qKey, level, answer, confidence } = req.body || {};
    if (!MODULES[moduleId]) return res.status(400).json({ error: 'That module could not be found.' });
    if (!qKey || !['high', 'medium', 'easy'].includes(level)) {
      return res.status(400).json({ error: 'Please choose Original, Bridge, or Foundation.' });
    }
    const conf = confidence === null || confidence === undefined || confidence === '' ? NaN : Number(confidence);
    if (!Number.isInteger(conf) || conf < 0 || conf > 5) {
      return res.status(400).json({ error: 'Please select your confidence level (0 to 5) before checking your answer.' });
    }
    try {
      const stepRes = checkDiagnosticStep(moduleId, String(qKey), level, answer);
      res.json({ ...stepRes, confidence: conf });
    } catch (e) {
      return res.status(400).json({ error: e.message });
    }
  });

  app.post('/api/assessments/submit', requireStudent, (req, res) => {
    const { moduleId, assessmentType, sectionId, answers } = req.body || {};
    if (!MODULES[moduleId]) return res.status(400).json({ error: 'That module could not be found.' });
    if (!['section_quiz', 'diagnostic', 'testA', 'testB'].includes(assessmentType)) {
      return res.status(400).json({ error: 'Invalid test type.' });
    }

    if (assessmentType === 'diagnostic') {
      const missingConf = [];
      for (const q of MODULES[moduleId].diagnostic || []) {
        const qKey = q.id || `q${q.num}`;
        const entry = answers && typeof answers === 'object' ? answers[qKey] : null;
        const rawConf = entry && typeof entry === 'object' && !Array.isArray(entry) ? entry.confidence : undefined;
        const conf = rawConf === null || rawConf === undefined || rawConf === '' ? NaN : Number(rawConf);
        if (!Number.isInteger(conf) || conf < 0 || conf > 5) {
          missingConf.push(q.num || qKey);
        }
      }
      if (missingConf.length > 0) {
        return res.status(400).json({
          error: `Confidence rating (0–5) is required for every diagnostic question. Missing on Question(s): ${missingConf.join(', ')}.`,
          missingQuestions: missingConf
        });
      }
    }

    let graded;
    try {
      graded = gradeAssessment(moduleId, assessmentType, sectionId, answers || {});
    } catch (e) {
      return res.status(400).json({ error: e.message });
    }

    const acctNum = req.student.account_number;
    const mod = MODULES[moduleId];
    const now = new Date().toISOString();

    const insertRes = db.prepare(`
      INSERT INTO assessments (account_number, module_id, assessment_type, section_id, score, total, wrong_count, answers_json, results_json, submitted_at)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `).run(
      acctNum,
      moduleId,
      assessmentType,
      graded.sectionId,
      graded.score,
      graded.total,
      graded.wrongCount,
      JSON.stringify(answers || {}),
      JSON.stringify({
        sectionBreakdown: graded.sectionBreakdown,
        diagnosticAnalytics: graded.diagnosticAnalytics || null,
        results: graded.results
      }),
      now
    );

    const attemptId = Number(insertRes.lastInsertRowid);
    let pointsAwarded = 0;
    let certificate = null;
    let attemptTier = null;

    if (assessmentType === 'section_quiz') {
      pointsAwarded += awardIdempotentPoints(
        acctNum,
        50,
        `Completed review quiz: ${mod.shortTitle} · ${graded.sectionTitle}`,
        `review:${acctNum}:${moduleId}:${graded.sectionId}`
      );
      const certRes = upsertCertificateAndCup({
        accountNumber: acctNum,
        moduleId,
        sectionId: graded.sectionId,
        sectionTitle: graded.sectionTitle,
        score: graded.score,
        total: graded.total,
        wrongCount: graded.wrongCount
      });
      certificate = certRes.certificate;
      attemptTier = certRes.attemptTier;
      pointsAwarded += certRes.cupPointsAwarded;
    } else if (assessmentType === 'diagnostic') {
      pointsAwarded += awardIdempotentPoints(
        acctNum,
        75,
        `Completed ${mod.shortTitle} Diagnostic Test`,
        `diag:${acctNum}:${moduleId}`
      );
    } else if (assessmentType === 'testA' || assessmentType === 'testB') {
      const label = assessmentType === 'testA' ? 'Practice Test A' : 'Practice Test B';
      pointsAwarded += awardIdempotentPoints(
        acctNum,
        100,
        `Completed ${mod.shortTitle} ${label}`,
        `test:${acctNum}:${moduleId}:${assessmentType}`
      );
      const pct = graded.total > 0 ? graded.score / graded.total : 0;
      if (pct >= 0.8) {
        pointsAwarded += awardIdempotentPoints(
          acctNum,
          25,
          `80%+ Mastery Bonus on ${mod.shortTitle} ${label}`,
          `test80:${acctNum}:${moduleId}:${assessmentType}`
        );
      }
      if (graded.wrongCount === 0) {
        pointsAwarded += awardIdempotentPoints(
          acctNum,
          25,
          `Perfect Score Bonus on ${mod.shortTitle} ${label}`,
          `test100:${acctNum}:${moduleId}:${assessmentType}`
        );
      }
    }

    const updatedAcct = db.prepare('SELECT points FROM accounts WHERE account_number = ?').get(acctNum);

    res.json({
      attemptId,
      moduleId,
      assessmentType,
      sectionId: graded.sectionId,
      sectionTitle: graded.sectionTitle,
      score: graded.score,
      total: graded.total,
      wrongCount: graded.wrongCount,
      sectionBreakdown: graded.sectionBreakdown,
      diagnosticAnalytics: graded.diagnosticAnalytics || null,
      results: graded.results,
      pointsAwarded,
      points: updatedAcct.points,
      certificate,
      attemptTier,
      trophySummary: getAccountTrophySummary(acctNum),
      submittedAt: now
    });
  });

  app.get('/api/assessments/:attemptId', requireStudent, (req, res) => {
    const attemptId = Number(req.params.attemptId);
    const row = db.prepare('SELECT * FROM assessments WHERE id = ? AND account_number = ?').get(attemptId, req.student.account_number);
    if (!row) return res.status(404).json({ error: 'Assessment attempt not found.' });
    const parsed = JSON.parse(row.results_json);
    const mod = MODULES[row.module_id];
    let sectionTitle = null;
    if (row.section_id && mod) {
      sectionTitle = mod.sections.find(s => s.id === row.section_id)?.title || row.section_id;
    }
    res.json({
      attemptId: row.id,
      moduleId: row.module_id,
      moduleTitle: mod ? mod.title : row.module_id,
      assessmentType: row.assessment_type,
      sectionId: row.section_id,
      sectionTitle,
      score: row.score,
      total: row.total,
      wrongCount: row.wrong_count,
      sectionBreakdown: parsed.sectionBreakdown || [],
      diagnosticAnalytics: parsed.diagnosticAnalytics || null,
      results: parsed.results || [],
      submittedAt: row.submitted_at
    });
  });

  app.get('/api/profile', requireStudent, (req, res) => {
    const acctNum = req.student.account_number;
    const certificates = db.prepare('SELECT * FROM certificates WHERE account_number = ? ORDER BY module_id, section_id').all(acctNum);
    const transactions = db.prepare('SELECT id, delta, reason, created_at FROM point_transactions WHERE account_number = ? ORDER BY id DESC LIMIT 100').all(acctNum);
    const recentAssessments = db.prepare('SELECT id, module_id, assessment_type, section_id, score, total, wrong_count, submitted_at FROM assessments WHERE account_number = ? ORDER BY id DESC LIMIT 50').all(acctNum);

    const catalog = [];
    for (const mod of MODULE_LIST) {
      for (const sec of mod.sections) {
        const earned = certificates.find(c => c.module_id === mod.id && c.section_id === sec.id) || null;
        catalog.push({
          moduleId: mod.id,
          moduleNumber: mod.number,
          moduleTitle: mod.title,
          moduleShortTitle: mod.shortTitle,
          sectionId: sec.id,
          sectionTitle: sec.title,
          earned
        });
      }
    }

    res.json({
      accountNumber: acctNum,
      points: req.student.points,
      trophySummary: getAccountTrophySummary(acctNum),
      certificates,
      trophyCatalog: catalog,
      transactions,
      recentAssessments
    });
  });

  // =========================================================================
  // ADMIN ROUTES (TEACHER ACCOUNTS, CLASSES, 5-DIGIT STUDENTS, POINTS)
  // =========================================================================
  app.get('/api/admin/overview', requireAdmin, (req, res) => {
    const accounts = queryAccountStatsRows();
    const ctMap = getClassTeachersMap();

    const teacherRows = db.prepare(`
      SELECT id, username, display_name, is_active, created_at
      FROM teachers
      ORDER BY display_name ASC, username ASC
    `).all();
    const teachers = teacherRows.map(t => {
      const assignedClasses = db.prepare(`
        SELECT cl.id, cl.name
        FROM class_teachers ct
        JOIN classes cl ON cl.id = ct.class_id
        WHERE ct.teacher_id = ?
        ORDER BY cl.name ASC
      `).all(t.id);
      return {
        id: t.id,
        username: t.username,
        displayName: t.display_name,
        isActive: Boolean(t.is_active),
        createdAt: t.created_at,
        classes: assignedClasses
      };
    });

    const classRows = db.prepare(`
      SELECT cl.*,
        (SELECT COUNT(*) FROM accounts a WHERE a.class_id = cl.id) AS student_count
      FROM classes cl
      ORDER BY cl.name ASC, cl.id ASC
    `).all();
    const classes = classRows.map(cl => ({
      id: cl.id,
      name: cl.name,
      studentCount: cl.student_count,
      teachers: ctMap[cl.id] || [],
      createdAt: cl.created_at
    }));

    res.json({
      totalAccounts: accounts.length,
      totalTeachers: teachers.length,
      totalClasses: classes.length,
      totalPoints: accounts.reduce((sum, a) => sum + a.points, 0),
      totalCertificates: accounts.reduce((sum, a) => sum + a.cert_count, 0),
      totalGoldCups: accounts.reduce((sum, a) => sum + a.gold_cups, 0),
      accounts,
      teachers,
      classes
    });
  });

  app.post('/api/admin/teachers', requireAdmin, (req, res) => {
    const username = String(req.body?.username || '').trim();
    const displayName = String(req.body?.displayName || username).trim();
    const customPassword = String(req.body?.password || '').trim();

    if (!/^[a-zA-Z0-9._-]{3,40}$/.test(username)) {
      return res.status(400).json({ error: 'Username must be 3–40 characters (letters, digits, ., _, -).' });
    }
    if (!displayName) {
      return res.status(400).json({ error: 'Display name is required.' });
    }
    const existing = db.prepare('SELECT id FROM teachers WHERE username = ?').get(username);
    if (existing) {
      return res.status(409).json({ error: `Teacher username "${username}" already exists.` });
    }

    const password = customPassword || generateReadablePassword(8);
    if (password.length < 6) {
      return res.status(400).json({ error: 'Password must be at least 6 characters.' });
    }
    const now = new Date().toISOString();
    const info = db.prepare(`
      INSERT INTO teachers (username, display_name, password_hash, password_enc, is_active, created_at)
      VALUES (?, ?, ?, ?, 1, ?)
    `).run(username, displayName, hashPassword(password), encryptCredential(password), now);

    res.json({
      id: Number(info.lastInsertRowid),
      username,
      displayName,
      password,
      createdAt: now
    });
  });

  app.post('/api/admin/teachers/:teacherId/reset-password', requireAdmin, (req, res) => {
    const teacherId = Number(req.params.teacherId);
    const teacher = db.prepare('SELECT id, username, display_name FROM teachers WHERE id = ?').get(teacherId);
    if (!teacher) return res.status(404).json({ error: 'Teacher account not found.' });

    const newPassword = generateReadablePassword(8);
    db.prepare('UPDATE teachers SET password_hash = ?, password_enc = ? WHERE id = ?')
      .run(hashPassword(newPassword), encryptCredential(newPassword), teacherId);

    res.json({ id: teacher.id, username: teacher.username, displayName: teacher.display_name, password: newPassword });
  });

  app.post('/api/admin/teachers/:teacherId/toggle-active', requireAdmin, (req, res) => {
    const teacherId = Number(req.params.teacherId);
    const teacher = db.prepare('SELECT id, is_active FROM teachers WHERE id = ?').get(teacherId);
    if (!teacher) return res.status(404).json({ error: 'Teacher account not found.' });
    const nextActive = teacher.is_active ? 0 : 1;
    db.prepare('UPDATE teachers SET is_active = ? WHERE id = ?').run(nextActive, teacherId);
    if (!nextActive) {
      db.prepare("DELETE FROM sessions WHERE role = 'teacher' AND subject_id = ?").run(String(teacherId));
    }
    res.json({ id: teacherId, isActive: Boolean(nextActive) });
  });

  app.post('/api/admin/classes', requireAdmin, (req, res) => {
    const name = String(req.body?.name || '').trim();
    const teacherIds = Array.isArray(req.body?.teacherIds) ? req.body.teacherIds.map(Number).filter(Number.isFinite) : [];
    if (!name || name.length > 80) {
      return res.status(400).json({ error: 'Class name is required (max 80 characters).' });
    }
    const now = new Date().toISOString();
    const info = db.prepare(`
      INSERT INTO classes (name, created_by_role, created_by_id, created_at)
      VALUES (?, 'admin', ?, ?)
    `).run(name, req.admin.username, now);
    const classId = Number(info.lastInsertRowid);

    const assignStmt = db.prepare('INSERT OR IGNORE INTO class_teachers (class_id, teacher_id, assigned_at) VALUES (?, ?, ?)');
    for (const tid of teacherIds) {
      const t = db.prepare('SELECT id FROM teachers WHERE id = ?').get(tid);
      if (t) assignStmt.run(classId, tid, now);
    }

    const ctMap = getClassTeachersMap();
    res.json({ id: classId, name, teachers: ctMap[classId] || [], studentCount: 0, createdAt: now });
  });

  app.post('/api/admin/classes/:classId/teachers', requireAdmin, (req, res) => {
    const classId = Number(req.params.classId);
    const teacherId = Number(req.body?.teacherId);
    if (!db.prepare('SELECT id FROM classes WHERE id = ?').get(classId)) {
      return res.status(404).json({ error: 'Class not found.' });
    }
    if (!db.prepare('SELECT id FROM teachers WHERE id = ?').get(teacherId)) {
      return res.status(404).json({ error: 'Teacher not found.' });
    }
    db.prepare('INSERT OR IGNORE INTO class_teachers (class_id, teacher_id, assigned_at) VALUES (?, ?, ?)')
      .run(classId, teacherId, new Date().toISOString());
    const ctMap = getClassTeachersMap();
    res.json({ classId, teachers: ctMap[classId] || [] });
  });

  app.delete('/api/admin/classes/:classId/teachers/:teacherId', requireAdmin, (req, res) => {
    const classId = Number(req.params.classId);
    const teacherId = Number(req.params.teacherId);
    db.prepare('DELETE FROM class_teachers WHERE class_id = ? AND teacher_id = ?').run(classId, teacherId);
    const ctMap = getClassTeachersMap();
    res.json({ classId, teachers: ctMap[classId] || [] });
  });

  app.post('/api/admin/accounts/generate', requireAdmin, (req, res) => {
    const count = Math.min(Math.max(Math.trunc(Number(req.body?.count) || 1), 1), 200);
    const rawClassId = req.body?.classId;
    let classId = null;
    let className = null;

    if (rawClassId !== undefined && rawClassId !== null && rawClassId !== '') {
      const cl = db.prepare('SELECT id, name FROM classes WHERE id = ?').get(Number(rawClassId));
      if (!cl) return res.status(404).json({ error: 'Selected class not found.' });
      classId = cl.id;
      className = cl.name;
    }

    const now = new Date().toISOString();
    const created = [];
    const insertStmt = db.prepare(`
      INSERT INTO accounts (account_number, password_hash, password_enc, class_id, points, is_active, created_at)
      VALUES (?, ?, ?, ?, 0, 1, ?)
    `);

    db.exec('BEGIN IMMEDIATE');
    try {
      for (let i = 0; i < count; i++) {
        const accountNumber = generateNumericAccountNumber(db);
        const password = generateReadablePassword(8);
        insertStmt.run(accountNumber, hashPassword(password), encryptCredential(password), classId, now);
        created.push({ accountNumber, password, classId, className });
      }
      db.exec('COMMIT');
    } catch (err) {
      db.exec('ROLLBACK');
      return res.status(500).json({ error: 'Failed to generate 5-digit accounts.' });
    }

    res.json({ count: created.length, classId, className, accounts: created });
  });

  app.post('/api/admin/accounts/:accountNumber/assign-class', requireAdmin, (req, res) => {
    const acctNum = String(req.params.accountNumber || '').trim();
    if (!db.prepare('SELECT account_number FROM accounts WHERE account_number = ?').get(acctNum)) {
      return res.status(404).json({ error: 'Account not found.' });
    }
    const rawClassId = req.body?.classId;
    let classId = null;
    if (rawClassId !== undefined && rawClassId !== null && rawClassId !== '') {
      const cl = db.prepare('SELECT id FROM classes WHERE id = ?').get(Number(rawClassId));
      if (!cl) return res.status(404).json({ error: 'Class not found.' });
      classId = cl.id;
    }
    db.prepare('UPDATE accounts SET class_id = ? WHERE account_number = ?').run(classId, acctNum);
    res.json({ accountNumber: acctNum, classId });
  });

  app.get('/api/admin/accounts/export-csv', requireAdmin, (req, res) => {
    const csv = buildAccountsCsv();
    res.setHeader('Content-Type', 'text/csv; charset=utf-8');
    res.setHeader('Content-Disposition', 'attachment; filename="algebra2-student-accounts.csv"');
    res.send(csv);
  });

  app.post('/api/admin/accounts/:accountNumber/reset-password', requireAdmin, (req, res) => {
    const acctNum = String(req.params.accountNumber || '').trim();
    const acct = db.prepare('SELECT account_number FROM accounts WHERE account_number = ?').get(acctNum);
    if (!acct) return res.status(404).json({ error: 'Account not found.' });

    const newPassword = generateReadablePassword(8);
    db.prepare('UPDATE accounts SET password_hash = ?, password_enc = ? WHERE account_number = ?')
      .run(hashPassword(newPassword), encryptCredential(newPassword), acctNum);

    res.json({ accountNumber: acctNum, password: newPassword });
  });

  app.post('/api/admin/accounts/:accountNumber/points', requireAdmin, (req, res) => {
    const acctNum = String(req.params.accountNumber || '').trim();
    const delta = Math.trunc(Number(req.body?.delta));
    const reason = String(req.body?.reason || 'Admin adjustment').trim() || 'Admin adjustment';
    if (!Number.isFinite(delta) || delta === 0) {
      return res.status(400).json({ error: 'Point adjustment must be a non-zero integer.' });
    }
    const result = adjustAccountPoints(acctNum, delta, reason);
    if (!result) return res.status(404).json({ error: 'Account not found.' });
    res.json(result);
  });

  app.post('/api/admin/points/batch-csv', requireAdmin, (req, res) => {
    const csvText = String(req.body?.csvText || '');
    const reason = String(req.body?.reason || 'Admin CSV batch adjustment').trim() || 'Admin CSV batch adjustment';
    const dryRun = Boolean(req.body?.dryRun);

    if (!csvText.trim()) return res.status(400).json({ error: 'CSV content is empty.' });

    const { rows, errors } = parseBatchPointsCSV(csvText, null);
    if (dryRun) return res.json({ dryRun: true, validCount: rows.length, errorCount: errors.length, rows, errors });
    if (errors.length > 0 && rows.length === 0) return res.status(400).json({ error: 'No valid rows found in CSV.', rows, errors });

    const applied = [];
    db.exec('BEGIN IMMEDIATE');
    try {
      for (const r of rows) {
        const resAdj = adjustAccountPoints(r.accountNumber, r.delta, reason);
        if (resAdj) applied.push(resAdj);
      }
      db.exec('COMMIT');
    } catch {
      db.exec('ROLLBACK');
      return res.status(500).json({ error: 'Batch CSV transaction failed.' });
    }

    res.json({ dryRun: false, appliedCount: applied.length, errorCount: errors.length, applied, errors });
  });

  app.get('/api/admin/accounts/:accountNumber/stats', requireAdmin, (req, res) => {
    const acctNum = String(req.params.accountNumber || '').trim();
    const stats = getAccountDetailedStats(acctNum);
    if (!stats) return res.status(404).json({ error: 'Account not found.' });
    res.json(stats);
  });

  app.post('/api/admin/change-password', requireAdmin, (req, res) => {
    const currentPassword = String(req.body?.currentPassword || '');
    const newPassword = String(req.body?.newPassword || '');
    if (newPassword.length < 6) {
      return res.status(400).json({ error: 'New password must be at least 6 characters.' });
    }
    const admin = db.prepare('SELECT * FROM admins WHERE username = ?').get(req.admin.username);
    if (!admin || !verifyPassword(currentPassword, admin.password_hash)) {
      return res.status(401).json({ error: 'Current password is incorrect.' });
    }
    db.prepare('UPDATE admins SET password_hash = ? WHERE username = ?').run(hashPassword(newPassword), req.admin.username);
    res.json({ ok: true });
  });

  // =========================================================================
  // TEACHER ROUTES (CLASS MANAGEMENT, MULTI-TEACHER, CLASS STATS & ACTIVITY)
  // =========================================================================
  app.get('/api/teacher/overview', requireTeacher, (req, res) => {
    const tid = req.teacher.id;
    const ctMap = getClassTeachersMap();

    const classRows = db.prepare(`
      SELECT cl.*,
        (SELECT COUNT(*) FROM accounts a WHERE a.class_id = cl.id) AS student_count,
        (SELECT COALESCE(SUM(a.points), 0) FROM accounts a WHERE a.class_id = cl.id) AS total_points,
        (SELECT COUNT(*) FROM assessments s JOIN accounts a ON a.account_number = s.account_number WHERE a.class_id = cl.id) AS total_assessments,
        (SELECT COUNT(*) FROM certificates c JOIN accounts a ON a.account_number = c.account_number WHERE a.class_id = cl.id) AS total_certificates
      FROM classes cl
      JOIN class_teachers ct ON ct.class_id = cl.id
      WHERE ct.teacher_id = ?
      ORDER BY cl.name ASC, cl.id ASC
    `).all(tid);

    const classes = classRows.map(cl => ({
      id: cl.id,
      name: cl.name,
      studentCount: cl.student_count,
      totalPoints: cl.total_points,
      totalAssessments: cl.total_assessments,
      totalCertificates: cl.total_certificates,
      teachers: ctMap[cl.id] || [],
      createdAt: cl.created_at
    }));

    const classIds = classes.map(c => c.id);
    const accounts = classIds.length > 0
      ? queryAccountStatsRows(`WHERE a.class_id IN (${classIds.map(() => '?').join(',')})`, classIds)
      : [];

    const allTeachers = db.prepare(`
      SELECT id, username, display_name
      FROM teachers
      WHERE is_active = 1
      ORDER BY display_name ASC, username ASC
    `).all().map(t => ({ id: t.id, username: t.username, displayName: t.display_name }));

    res.json({
      teacher: {
        id: req.teacher.id,
        username: req.teacher.username,
        displayName: req.teacher.display_name
      },
      classes,
      allTeachers,
      accounts
    });
  });

  app.post('/api/teacher/classes', requireTeacher, (req, res) => {
    const name = String(req.body?.name || '').trim();
    const coTeacherIds = Array.isArray(req.body?.coTeacherIds) ? req.body.coTeacherIds.map(Number).filter(Number.isFinite) : [];
    if (!name || name.length > 80) {
      return res.status(400).json({ error: 'Class name is required (max 80 characters).' });
    }
    const now = new Date().toISOString();
    const info = db.prepare(`
      INSERT INTO classes (name, created_by_role, created_by_id, created_at)
      VALUES (?, 'teacher', ?, ?)
    `).run(name, String(req.teacher.id), now);
    const classId = Number(info.lastInsertRowid);

    const assignStmt = db.prepare('INSERT OR IGNORE INTO class_teachers (class_id, teacher_id, assigned_at) VALUES (?, ?, ?)');
    assignStmt.run(classId, req.teacher.id, now);
    for (const tid of coTeacherIds) {
      const t = db.prepare('SELECT id FROM teachers WHERE id = ? AND is_active = 1').get(tid);
      if (t) assignStmt.run(classId, tid, now);
    }

    const ctMap = getClassTeachersMap();
    res.json({ id: classId, name, teachers: ctMap[classId] || [], studentCount: 0, createdAt: now });
  });

  app.post('/api/teacher/classes/:classId/teachers', requireTeacher, (req, res) => {
    const classId = Number(req.params.classId);
    if (!isTeacherAssignedToClass(req.teacher.id, classId)) {
      return res.status(403).json({ error: 'You are not assigned to this class.' });
    }
    const teacherId = Number(req.body?.teacherId);
    const target = db.prepare('SELECT id FROM teachers WHERE id = ? AND is_active = 1').get(teacherId);
    if (!target) return res.status(404).json({ error: 'Teacher not found or inactive.' });

    db.prepare('INSERT OR IGNORE INTO class_teachers (class_id, teacher_id, assigned_at) VALUES (?, ?, ?)')
      .run(classId, teacherId, new Date().toISOString());
    const ctMap = getClassTeachersMap();
    res.json({ classId, teachers: ctMap[classId] || [] });
  });

  app.delete('/api/teacher/classes/:classId/teachers/:teacherId', requireTeacher, (req, res) => {
    const classId = Number(req.params.classId);
    const teacherId = Number(req.params.teacherId);
    if (!isTeacherAssignedToClass(req.teacher.id, classId)) {
      return res.status(403).json({ error: 'You are not assigned to this class.' });
    }
    const count = db.prepare('SELECT COUNT(*) AS cnt FROM class_teachers WHERE class_id = ?').get(classId).cnt;
    if (count <= 1) {
      return res.status(400).json({ error: 'A class must have at least one assigned teacher.' });
    }
    db.prepare('DELETE FROM class_teachers WHERE class_id = ? AND teacher_id = ?').run(classId, teacherId);
    const ctMap = getClassTeachersMap();
    res.json({ classId, teachers: ctMap[classId] || [] });
  });

  app.post('/api/teacher/classes/:classId/accounts/generate', requireTeacher, (req, res) => {
    const classId = Number(req.params.classId);
    if (!isTeacherAssignedToClass(req.teacher.id, classId)) {
      return res.status(403).json({ error: 'You are not assigned to this class.' });
    }
    const cl = db.prepare('SELECT id, name FROM classes WHERE id = ?').get(classId);
    if (!cl) return res.status(404).json({ error: 'Class not found.' });

    const count = Math.min(Math.max(Math.trunc(Number(req.body?.count) || 1), 1), 200);
    const now = new Date().toISOString();
    const created = [];
    const insertStmt = db.prepare(`
      INSERT INTO accounts (account_number, password_hash, password_enc, class_id, points, is_active, created_at)
      VALUES (?, ?, ?, ?, 0, 1, ?)
    `);

    db.exec('BEGIN IMMEDIATE');
    try {
      for (let i = 0; i < count; i++) {
        const accountNumber = generateNumericAccountNumber(db);
        const password = generateReadablePassword(8);
        insertStmt.run(accountNumber, hashPassword(password), encryptCredential(password), classId, now);
        created.push({ accountNumber, password, classId, className: cl.name });
      }
      db.exec('COMMIT');
    } catch {
      db.exec('ROLLBACK');
      return res.status(500).json({ error: 'Failed to generate 5-digit accounts.' });
    }

    res.json({ classId: cl.id, className: cl.name, count: created.length, accounts: created });
  });

  app.get('/api/teacher/classes/:classId/export-csv', requireTeacher, (req, res) => {
    const classId = Number(req.params.classId);
    if (!isTeacherAssignedToClass(req.teacher.id, classId)) {
      return res.status(403).json({ error: 'You are not assigned to this class.' });
    }
    const cl = db.prepare('SELECT id, name FROM classes WHERE id = ?').get(classId);
    if (!cl) return res.status(404).json({ error: 'Class not found.' });

    const csv = buildAccountsCsv('WHERE a.class_id = ?', [classId]);
    const safeName = cl.name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || `class-${classId}`;
    res.setHeader('Content-Type', 'text/csv; charset=utf-8');
    res.setHeader('Content-Disposition', `attachment; filename="${safeName}-accounts.csv"`);
    res.send(csv);
  });

  app.get('/api/teacher/accounts/export-csv', requireTeacher, (req, res) => {
    const classIds = getTeacherClassIds(req.teacher.id);
    if (classIds.length === 0) {
      res.setHeader('Content-Type', 'text/csv; charset=utf-8');
      res.setHeader('Content-Disposition', 'attachment; filename="my-classes-accounts.csv"');
      return res.send('account_number,password,class_name,points,certificates,gold_cups,silver_cups,bronze_cups,created_at\r\n');
    }
    const csv = buildAccountsCsv(`WHERE a.class_id IN (${classIds.map(() => '?').join(',')})`, classIds);
    res.setHeader('Content-Type', 'text/csv; charset=utf-8');
    res.setHeader('Content-Disposition', 'attachment; filename="my-classes-accounts.csv"');
    res.send(csv);
  });

  app.get('/api/teacher/classes/:classId/activity', requireTeacher, (req, res) => {
    const classId = Number(req.params.classId);
    if (!isTeacherAssignedToClass(req.teacher.id, classId)) {
      return res.status(403).json({ error: 'You are not assigned to this class.' });
    }
    const cl = db.prepare('SELECT id, name, created_at FROM classes WHERE id = ?').get(classId);
    if (!cl) return res.status(404).json({ error: 'Class not found.' });

    const ctMap = getClassTeachersMap();
    const students = queryAccountStatsRows('WHERE a.class_id = ?', [classId]);

    const summary = {
      studentCount: students.length,
      totalPoints: students.reduce((s, a) => s + a.points, 0),
      avgPoints: students.length ? Math.round((students.reduce((s, a) => s + a.points, 0) / students.length) * 10) / 10 : 0,
      totalPracticeSolved: students.reduce((s, a) => s + a.practice_solved, 0),
      totalAssessments: students.reduce((s, a) => s + a.assessment_count, 0),
      totalCertificates: students.reduce((s, a) => s + a.cert_count, 0),
      goldCups: students.reduce((s, a) => s + a.gold_cups, 0),
      silverCups: students.reduce((s, a) => s + a.silver_cups, 0),
      bronzeCups: students.reduce((s, a) => s + a.bronze_cups, 0)
    };

    const fmtMod = (mId) => `Module ${String(mId || '').replace(/^mod/i, '')}`;
    const fmtSec = (sId) => `Section ${String(sId || '').replace(/^sec/i, '')}`;
    const fmtType = (ev) => {
      if (ev.assessment_type === 'section_quiz') return `${fmtSec(ev.section_id)} Review`;
      if (ev.assessment_type === 'testA') return 'Practice Test A';
      if (ev.assessment_type === 'testB') return 'Practice Test B';
      if (ev.assessment_type === 'diagnostic') return 'Diagnostic';
      return ev.assessment_type;
    };

    const assessEvents = db.prepare(`
      SELECT s.id, s.account_number, s.module_id, s.assessment_type, s.section_id, s.score, s.total, s.wrong_count, s.results_json, s.submitted_at AS ts
      FROM assessments s
      JOIN accounts a ON a.account_number = s.account_number
      WHERE a.class_id = ?
      ORDER BY s.submitted_at DESC
      LIMIT 60
    `).all(classId).map(ev => {
      let detail = `${fmtMod(ev.module_id)} · ${fmtType(ev)}: ${ev.score}/${ev.total} (${ev.wrong_count} wrong)`;
      if (ev.assessment_type === 'diagnostic' && ev.results_json) {
        try {
          const parsed = JSON.parse(ev.results_json);
          const da = parsed?.diagnosticAnalytics;
          if (da) {
            const mc = da.masteryCounts || {};
            detail = `${fmtMod(ev.module_id)} · Diagnostic: Readiness ${da.readinessScore}% (Original: ${mc.high || 0}, Bridge: ${mc.medium || 0}, Foundation: ${mc.easy || 0}, Needs Review: ${mc.none || 0}${da.avgConfidence !== null && da.avgConfidence !== undefined ? ` · Confidence ${da.avgConfidence}/5` : ''})`;
          }
        } catch {}
      }
      return {
        kind: 'assessment',
        accountNumber: ev.account_number,
        moduleId: ev.module_id,
        detail,
        ts: ev.ts
      };
    });

    const certEvents = db.prepare(`
      SELECT c.account_number, c.module_id, c.section_title, c.trophy_tier, c.best_score, c.total, c.updated_at AS ts
      FROM certificates c
      JOIN accounts a ON a.account_number = c.account_number
      WHERE a.class_id = ?
      ORDER BY c.updated_at DESC
      LIMIT 60
    `).all(classId).map(ev => ({
      kind: 'certificate',
      accountNumber: ev.account_number,
      moduleId: ev.module_id,
      detail: `Earned Certificate${ev.trophy_tier ? ` + ${ev.trophy_tier.toUpperCase()} Cup` : ''} in ${fmtMod(ev.module_id)} (${ev.section_title}) · ${ev.best_score}/${ev.total}`,
      ts: ev.ts
    }));

    const practiceEvents = db.prepare(`
      SELECT p.account_number, p.module_id, p.section_id, p.question_id, p.solved, p.attempts, p.updated_at AS ts
      FROM practice_progress p
      JOIN accounts a ON a.account_number = p.account_number
      WHERE a.class_id = ?
      ORDER BY p.updated_at DESC
      LIMIT 60
    `).all(classId).map(ev => ({
      kind: 'practice',
      accountNumber: ev.account_number,
      moduleId: ev.module_id,
      detail: `${ev.solved ? 'Solved' : 'Attempted'} ${fmtMod(ev.module_id)} ${fmtSec(ev.section_id)} · ${ev.attempts} attempt(s)`,
      ts: ev.ts
    }));

    const recentActivity = [...assessEvents, ...certEvents, ...practiceEvents]
      .sort((x, y) => String(y.ts).localeCompare(String(x.ts)))
      .slice(0, 100);

    res.json({
      classInfo: {
        id: cl.id,
        name: cl.name,
        teachers: ctMap[cl.id] || [],
        createdAt: cl.created_at
      },
      summary,
      students,
      recentActivity
    });
  });

  function requireTeacherOwnsStudent(req, accountNumber) {
    const acct = db.prepare('SELECT account_number, class_id FROM accounts WHERE account_number = ?').get(accountNumber);
    if (!acct) return { ok: false, status: 404, error: 'Account not found.' };
    if (!acct.class_id || !isTeacherAssignedToClass(req.teacher.id, acct.class_id)) {
      return { ok: false, status: 403, error: 'Account does not belong to any of your assigned classes.' };
    }
    return { ok: true, acct };
  }

  app.get('/api/teacher/accounts/:accountNumber/stats', requireTeacher, (req, res) => {
    const acctNum = String(req.params.accountNumber || '').trim();
    const check = requireTeacherOwnsStudent(req, acctNum);
    if (!check.ok) return res.status(check.status).json({ error: check.error });
    const stats = getAccountDetailedStats(acctNum);
    res.json(stats);
  });

  app.post('/api/teacher/accounts/:accountNumber/reset-password', requireTeacher, (req, res) => {
    const acctNum = String(req.params.accountNumber || '').trim();
    const check = requireTeacherOwnsStudent(req, acctNum);
    if (!check.ok) return res.status(check.status).json({ error: check.error });

    const newPassword = generateReadablePassword(8);
    db.prepare('UPDATE accounts SET password_hash = ?, password_enc = ? WHERE account_number = ?')
      .run(hashPassword(newPassword), encryptCredential(newPassword), acctNum);
    res.json({ accountNumber: acctNum, password: newPassword });
  });

  app.post('/api/teacher/accounts/:accountNumber/points', requireTeacher, (req, res) => {
    const acctNum = String(req.params.accountNumber || '').trim();
    const check = requireTeacherOwnsStudent(req, acctNum);
    if (!check.ok) return res.status(check.status).json({ error: check.error });

    const delta = Math.trunc(Number(req.body?.delta));
    const reason = String(req.body?.reason || `Teacher (${req.teacher.username}) adjustment`).trim();
    if (!Number.isFinite(delta) || delta === 0) {
      return res.status(400).json({ error: 'Point adjustment must be a non-zero integer.' });
    }
    const result = adjustAccountPoints(acctNum, delta, reason);
    res.json(result);
  });

  app.post('/api/teacher/points/batch-csv', requireTeacher, (req, res) => {
    const csvText = String(req.body?.csvText || '');
    const reason = String(req.body?.reason || `Teacher (${req.teacher.username}) CSV batch`).trim();
    const dryRun = Boolean(req.body?.dryRun);
    if (!csvText.trim()) return res.status(400).json({ error: 'CSV content is empty.' });

    const allowedClasses = new Set(getTeacherClassIds(req.teacher.id));
    const { rows, errors } = parseBatchPointsCSV(csvText, allowedClasses);
    if (dryRun) return res.json({ dryRun: true, validCount: rows.length, errorCount: errors.length, rows, errors });
    if (errors.length > 0 && rows.length === 0) return res.status(400).json({ error: 'No valid rows found in CSV.', rows, errors });

    const applied = [];
    db.exec('BEGIN IMMEDIATE');
    try {
      for (const r of rows) {
        const resAdj = adjustAccountPoints(r.accountNumber, r.delta, reason);
        if (resAdj) applied.push(resAdj);
      }
      db.exec('COMMIT');
    } catch {
      db.exec('ROLLBACK');
      return res.status(500).json({ error: 'Batch CSV transaction failed.' });
    }
    res.json({ dryRun: false, appliedCount: applied.length, errorCount: errors.length, applied, errors });
  });

  app.post('/api/teacher/change-password', requireTeacher, (req, res) => {
    const currentPassword = String(req.body?.currentPassword || '');
    const newPassword = String(req.body?.newPassword || '');
    if (newPassword.length < 6) {
      return res.status(400).json({ error: 'New password must be at least 6 characters.' });
    }
    const teacher = db.prepare('SELECT * FROM teachers WHERE id = ?').get(req.teacher.id);
    if (!teacher || !verifyPassword(currentPassword, teacher.password_hash)) {
      return res.status(401).json({ error: 'Current password is incorrect.' });
    }
    db.prepare('UPDATE teachers SET password_hash = ?, password_enc = ? WHERE id = ?')
      .run(hashPassword(newPassword), encryptCredential(newPassword), req.teacher.id);
    res.json({ ok: true });
  });

  // =========================================================================
  // STATIC FRONTEND HOSTING
  // =========================================================================
  app.use(express.static(PUBLIC_DIR, {
    etag: false,
    setHeaders: (res) => {
      res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate');
    }
  }));
  app.get('/{*splat}', (req, res) => {
    if (req.path.startsWith('/api/')) {
      return res.status(404).json({ error: 'API route not found.' });
    }
    res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate');
    res.sendFile(path.join(PUBLIC_DIR, 'index.html'));
  });

  return app;
}

const isMain = process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);
if (isMain) {
  const port = Number(process.env.PORT) || 3000;
  const app = createApp();
  app.listen(port, () => {
    console.log(`Algebra 2 Practice & Testing Portal running at http://localhost:${port}`);
  });
}
