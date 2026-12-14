import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { DatabaseSync } from 'node:sqlite';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DATA_DIR = path.resolve(__dirname, '..', 'data');
const DB_PATH = process.env.ALGEBRA2_DB_PATH || path.join(DATA_DIR, 'algebra2.db');
const SECRET_PATH = path.join(DATA_DIR, '.secret');

fs.mkdirSync(DATA_DIR, { recursive: true });

function loadOrCreateSecret() {
  if (process.env.APP_SECRET && process.env.APP_SECRET.length >= 32) {
    return crypto.createHash('sha256').update(process.env.APP_SECRET).digest();
  }
  if (fs.existsSync(SECRET_PATH)) {
    const raw = fs.readFileSync(SECRET_PATH, 'utf8').trim();
    if (/^[0-9a-f]{64}$/i.test(raw)) {
      return Buffer.from(raw, 'hex');
    }
  }
  const key = crypto.randomBytes(32);
  fs.writeFileSync(SECRET_PATH, key.toString('hex'), { mode: 0o600 });
  return key;
}

const SECRET_KEY = loadOrCreateSecret();

// =========================================================================
// CRYPTO HELPERS (scrypt password hashing + AES-256-GCM credential cipher)
// =========================================================================
export function hashPassword(password) {
  const salt = crypto.randomBytes(16).toString('hex');
  const derived = crypto.scryptSync(String(password), salt, 64).toString('hex');
  return `${salt}:${derived}`;
}

export function verifyPassword(password, storedHash) {
  if (!storedHash || !storedHash.includes(':')) return false;
  const [salt, hex] = storedHash.split(':');
  const expected = Buffer.from(hex, 'hex');
  const derived = crypto.scryptSync(String(password), salt, 64);
  if (expected.length !== derived.length) return false;
  return crypto.timingSafeEqual(expected, derived);
}

export function encryptCredential(plaintext) {
  const iv = crypto.randomBytes(12);
  const cipher = crypto.createCipheriv('aes-256-gcm', SECRET_KEY, iv);
  const enc = Buffer.concat([cipher.update(String(plaintext), 'utf8'), cipher.final()]);
  const tag = cipher.getAuthTag();
  return `${iv.toString('hex')}:${tag.toString('hex')}:${enc.toString('hex')}`;
}

export function decryptCredential(payload) {
  if (!payload) return '';
  const parts = String(payload).split(':');
  if (parts.length !== 3) return '';
  const [ivHex, tagHex, encHex] = parts;
  const decipher = crypto.createDecipheriv('aes-256-gcm', SECRET_KEY, Buffer.from(ivHex, 'hex'));
  decipher.setAuthTag(Buffer.from(tagHex, 'hex'));
  const dec = Buffer.concat([decipher.update(Buffer.from(encHex, 'hex')), decipher.final()]);
  return dec.toString('utf8');
}

export function hashToken(token) {
  return crypto.createHmac('sha256', SECRET_KEY).update(String(token)).digest('hex');
}

// Readable 8-char alphanumeric password excluding ambiguous 0, O, 1, I, l
const PASS_ALPHABET = '23456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz';
export function generateReadablePassword(len = 8) {
  const bytes = crypto.randomBytes(len * 2);
  let out = '';
  for (let i = 0; i < len; i++) {
    out += PASS_ALPHABET[bytes[i] % PASS_ALPHABET.length];
  }
  return out;
}

// Strictly 5-digit numeric student account numbers (10000 - 99999, no letters or symbols)
export function generateNumericAccountNumber(db) {
  const checkStmt = db.prepare('SELECT 1 FROM accounts WHERE account_number = ?');
  for (let attempt = 0; attempt < 500; attempt++) {
    const num = String(crypto.randomInt(10000, 100000));
    if (!checkStmt.get(num)) return num;
  }
  throw new Error('Failed to generate unique 5-digit numeric account number');
}

// =========================================================================
// SQLITE INITIALIZATION (STRICTLY ZERO STUDENT PII)
// =========================================================================
export const db = new DatabaseSync(DB_PATH);
db.exec(`
  PRAGMA journal_mode = WAL;
  PRAGMA foreign_keys = ON;

  CREATE TABLE IF NOT EXISTS admins (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    username TEXT UNIQUE NOT NULL,
    password_hash TEXT NOT NULL,
    created_at TEXT NOT NULL
  );

  CREATE TABLE IF NOT EXISTS teachers (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    username TEXT UNIQUE NOT NULL,
    display_name TEXT NOT NULL,
    password_hash TEXT NOT NULL,
    password_enc TEXT NOT NULL,
    is_active INTEGER NOT NULL DEFAULT 1,
    created_at TEXT NOT NULL
  );

  CREATE TABLE IF NOT EXISTS classes (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    created_by_role TEXT NOT NULL CHECK(created_by_role IN ('admin', 'teacher')),
    created_by_id TEXT NOT NULL,
    created_at TEXT NOT NULL
  );

  CREATE TABLE IF NOT EXISTS class_teachers (
    class_id INTEGER NOT NULL,
    teacher_id INTEGER NOT NULL,
    assigned_at TEXT NOT NULL,
    PRIMARY KEY (class_id, teacher_id),
    FOREIGN KEY (class_id) REFERENCES classes(id) ON DELETE CASCADE,
    FOREIGN KEY (teacher_id) REFERENCES teachers(id) ON DELETE CASCADE
  );

  CREATE TABLE IF NOT EXISTS accounts (
    account_number TEXT PRIMARY KEY CHECK(length(account_number) = 5 AND account_number GLOB '[0-9][0-9][0-9][0-9][0-9]'),
    password_hash TEXT NOT NULL,
    password_enc TEXT NOT NULL,
    class_id INTEGER,
    points INTEGER NOT NULL DEFAULT 0,
    is_active INTEGER NOT NULL DEFAULT 1,
    created_at TEXT NOT NULL,
    FOREIGN KEY (class_id) REFERENCES classes(id) ON DELETE SET NULL
  );

  CREATE TABLE IF NOT EXISTS sessions (
    token_hash TEXT PRIMARY KEY,
    role TEXT NOT NULL CHECK(role IN ('student', 'teacher', 'admin')),
    subject_id TEXT NOT NULL,
    expires_at TEXT NOT NULL,
    created_at TEXT NOT NULL
  );

  CREATE TABLE IF NOT EXISTS practice_progress (
    account_number TEXT NOT NULL,
    module_id TEXT NOT NULL,
    section_id TEXT NOT NULL,
    question_id TEXT NOT NULL,
    solved INTEGER NOT NULL DEFAULT 0,
    attempts INTEGER NOT NULL DEFAULT 0,
    last_draft_json TEXT,
    updated_at TEXT NOT NULL,
    PRIMARY KEY (account_number, module_id, question_id),
    FOREIGN KEY (account_number) REFERENCES accounts(account_number) ON DELETE CASCADE
  );

  CREATE TABLE IF NOT EXISTS assessments (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    account_number TEXT NOT NULL,
    module_id TEXT NOT NULL,
    assessment_type TEXT NOT NULL CHECK(assessment_type IN ('section_quiz', 'diagnostic', 'testA', 'testB')),
    section_id TEXT,
    score INTEGER NOT NULL,
    total INTEGER NOT NULL,
    wrong_count INTEGER NOT NULL,
    answers_json TEXT NOT NULL,
    results_json TEXT NOT NULL,
    submitted_at TEXT NOT NULL,
    FOREIGN KEY (account_number) REFERENCES accounts(account_number) ON DELETE CASCADE
  );

  CREATE TABLE IF NOT EXISTS certificates (
    id TEXT PRIMARY KEY,
    account_number TEXT NOT NULL,
    module_id TEXT NOT NULL,
    section_id TEXT NOT NULL,
    section_title TEXT NOT NULL,
    best_score INTEGER NOT NULL,
    total INTEGER NOT NULL,
    best_wrong_count INTEGER NOT NULL,
    trophy_tier TEXT CHECK(trophy_tier IN ('gold', 'silver', 'bronze') OR trophy_tier IS NULL),
    earned_at TEXT NOT NULL,
    updated_at TEXT NOT NULL,
    UNIQUE (account_number, module_id, section_id),
    FOREIGN KEY (account_number) REFERENCES accounts(account_number) ON DELETE CASCADE
  );

  CREATE TABLE IF NOT EXISTS point_transactions (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    account_number TEXT NOT NULL,
    delta INTEGER NOT NULL,
    reason TEXT NOT NULL,
    source_key TEXT UNIQUE,
    created_at TEXT NOT NULL,
    FOREIGN KEY (account_number) REFERENCES accounts(account_number) ON DELETE CASCADE
  );

  CREATE TABLE IF NOT EXISTS module_checklist (
    account_number TEXT NOT NULL,
    module_id TEXT NOT NULL,
    checklist_json TEXT NOT NULL,
    PRIMARY KEY (account_number, module_id),
    FOREIGN KEY (account_number) REFERENCES accounts(account_number) ON DELETE CASCADE
  );
`);

// Seed default admin on first boot if none exists
const adminCount = db.prepare('SELECT COUNT(*) AS cnt FROM admins').get().cnt;
if (adminCount === 0) {
  const defaultPass = process.env.ADMIN_PASSWORD || 'Algebra2Admin!';
  db.prepare('INSERT INTO admins (username, password_hash, created_at) VALUES (?, ?, ?)')
    .run('admin', hashPassword(defaultPass), new Date().toISOString());
}

// =========================================================================
// TEACHER & CLASS HELPERS
// =========================================================================
export function getTeacherClassIds(teacherId) {
  return db.prepare('SELECT class_id FROM class_teachers WHERE teacher_id = ?')
    .all(Number(teacherId))
    .map(r => r.class_id);
}

export function isTeacherAssignedToClass(teacherId, classId) {
  const row = db.prepare('SELECT 1 FROM class_teachers WHERE teacher_id = ? AND class_id = ?')
    .get(Number(teacherId), Number(classId));
  return Boolean(row);
}

// =========================================================================
// POINTS, CERTIFICATES & TROPHY CUP HELPERS
// =========================================================================
const TIER_RANK = { none: 0, bronze: 1, silver: 2, gold: 3 };
const TIER_POINTS = { none: 0, bronze: 10, silver: 20, gold: 35 };

export function computeCupTier(wrongCount) {
  if (wrongCount === 0) return 'gold';
  if (wrongCount === 1) return 'silver';
  if (wrongCount === 2) return 'bronze';
  return null;
}

export function awardIdempotentPoints(accountNumber, delta, reason, sourceKey) {
  if (!delta) return 0;
  const now = new Date().toISOString();
  const tx = db.prepare('INSERT OR IGNORE INTO point_transactions (account_number, delta, reason, source_key, created_at) VALUES (?, ?, ?, ?, ?)');
  const res = tx.run(accountNumber, delta, reason, sourceKey, now);
  if (res.changes > 0) {
    db.prepare('UPDATE accounts SET points = points + ? WHERE account_number = ?').run(delta, accountNumber);
    return delta;
  }
  return 0;
}

export function adjustAccountPoints(accountNumber, delta, reason) {
  const now = new Date().toISOString();
  const intDelta = Math.trunc(Number(delta));
  if (!Number.isFinite(intDelta) || intDelta === 0) return null;
  const acct = db.prepare('SELECT account_number, points FROM accounts WHERE account_number = ?').get(accountNumber);
  if (!acct) return null;
  db.prepare('INSERT INTO point_transactions (account_number, delta, reason, source_key, created_at) VALUES (?, ?, ?, NULL, ?)')
    .run(accountNumber, intDelta, reason, now);
  db.prepare('UPDATE accounts SET points = points + ? WHERE account_number = ?')
    .run(intDelta, accountNumber);
  const updated = db.prepare('SELECT points FROM accounts WHERE account_number = ?').get(accountNumber);
  return { accountNumber, previousPoints: acct.points, delta: intDelta, newPoints: updated.points };
}

export function upsertCertificateAndCup({ accountNumber, moduleId, sectionId, sectionTitle, score, total, wrongCount }) {
  const now = new Date().toISOString();
  const newTier = computeCupTier(wrongCount);
  const existing = db.prepare('SELECT * FROM certificates WHERE account_number = ? AND module_id = ? AND section_id = ?')
    .get(accountNumber, moduleId, sectionId);

  let pointsAwarded = 0;
  let certRecord;

  if (!existing) {
    const certId = `CERT-${moduleId.toUpperCase()}-${sectionId.toUpperCase()}-${accountNumber}-${crypto.randomBytes(2).toString('hex').toUpperCase()}`;
    db.prepare(`
      INSERT INTO certificates (id, account_number, module_id, section_id, section_title, best_score, total, best_wrong_count, trophy_tier, earned_at, updated_at)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `).run(certId, accountNumber, moduleId, sectionId, sectionTitle, score, total, wrongCount, newTier, now, now);

    if (newTier) {
      pointsAwarded += awardIdempotentPoints(
        accountNumber,
        TIER_POINTS[newTier],
        `Earned ${newTier.toUpperCase()} Cup on ${moduleId.toUpperCase()} · ${sectionTitle}`,
        `cup:${accountNumber}:${moduleId}:${sectionId}:${newTier}`
      );
    }
    certRecord = db.prepare('SELECT * FROM certificates WHERE id = ?').get(certId);
  } else {
    const bestScore = Math.max(existing.best_score, score);
    const bestWrong = Math.min(existing.best_wrong_count, wrongCount);
    const oldTierName = existing.trophy_tier || 'none';
    const newTierName = newTier || 'none';
    const finalTier = TIER_RANK[newTierName] > TIER_RANK[oldTierName] ? newTier : existing.trophy_tier;

    db.prepare(`
      UPDATE certificates
      SET best_score = ?, best_wrong_count = ?, trophy_tier = ?, section_title = ?, updated_at = ?
      WHERE id = ?
    `).run(bestScore, bestWrong, finalTier, sectionTitle, now, existing.id);

    if (TIER_RANK[newTierName] > TIER_RANK[oldTierName]) {
      const diff = TIER_POINTS[newTierName] - TIER_POINTS[oldTierName];
      pointsAwarded += awardIdempotentPoints(
        accountNumber,
        diff,
        `Upgraded to ${newTierName.toUpperCase()} Cup on ${moduleId.toUpperCase()} · ${sectionTitle}`,
        `cup:${accountNumber}:${moduleId}:${sectionId}:${newTierName}`
      );
    }
    certRecord = db.prepare('SELECT * FROM certificates WHERE id = ?').get(existing.id);
  }

  return { certificate: certRecord, cupPointsAwarded: pointsAwarded, attemptTier: newTier };
}

export function getAccountTrophySummary(accountNumber) {
  const rows = db.prepare('SELECT trophy_tier, COUNT(*) AS cnt FROM certificates WHERE account_number = ? GROUP BY trophy_tier').all(accountNumber);
  const summary = { certificates: 0, gold: 0, silver: 0, bronze: 0 };
  for (const r of rows) {
    summary.certificates += r.cnt;
    if (r.trophy_tier === 'gold') summary.gold += r.cnt;
    else if (r.trophy_tier === 'silver') summary.silver += r.cnt;
    else if (r.trophy_tier === 'bronze') summary.bronze += r.cnt;
  }
  return summary;
}
