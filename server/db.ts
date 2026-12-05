import { DatabaseSync } from 'node:sqlite';
import { mkdirSync } from 'node:fs';
import { dirname, resolve } from 'node:path';

const DB_PATH = process.env.MATHFACILE_DB ?? resolve(process.cwd(), 'data', 'mathfacile.db');

if (DB_PATH !== ':memory:') {
  mkdirSync(dirname(DB_PATH), { recursive: true });
}

export const db = new DatabaseSync(DB_PATH);

db.exec('PRAGMA journal_mode = WAL;');
db.exec('PRAGMA foreign_keys = ON;');
db.exec(`
  CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    email TEXT NOT NULL UNIQUE COLLATE NOCASE,
    name TEXT NOT NULL,
    password_hash TEXT NOT NULL,
    salt TEXT NOT NULL,
    level INTEGER NOT NULL DEFAULT 3,
    created_at TEXT NOT NULL
  );

  CREATE TABLE IF NOT EXISTS sessions (
    token TEXT PRIMARY KEY,
    user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    created_at TEXT NOT NULL,
    expires_at TEXT NOT NULL
  );

  CREATE TABLE IF NOT EXISTS attempts (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    exercise_id TEXT NOT NULL,
    course_id TEXT NOT NULL,
    level INTEGER NOT NULL,
    category TEXT NOT NULL,
    difficulty TEXT NOT NULL,
    correct INTEGER NOT NULL,
    answer TEXT,
    created_at TEXT NOT NULL
  );
  CREATE INDEX IF NOT EXISTS idx_attempts_user ON attempts(user_id, created_at);

  CREATE TABLE IF NOT EXISTS favorites (
    user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    course_id TEXT NOT NULL,
    created_at TEXT NOT NULL,
    PRIMARY KEY (user_id, course_id)
  );

  CREATE TABLE IF NOT EXISTS exams (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    level INTEGER NOT NULL,
    categories TEXT NOT NULL,
    difficulty TEXT NOT NULL,
    question_count INTEGER NOT NULL,
    correct_count INTEGER NOT NULL,
    score REAL NOT NULL,
    duration_seconds INTEGER NOT NULL,
    details TEXT NOT NULL,
    created_at TEXT NOT NULL
  );
  CREATE INDEX IF NOT EXISTS idx_exams_user ON exams(user_id, created_at);
`);

export interface UserRow {
  id: number;
  email: string;
  name: string;
  password_hash: string;
  salt: string;
  level: number;
  created_at: string;
}

export interface AttemptRow {
  id: number;
  user_id: number;
  exercise_id: string;
  course_id: string;
  level: number;
  category: string;
  difficulty: string;
  correct: number;
  answer: string | null;
  created_at: string;
}

const now = () => new Date().toISOString();

export function createUser(email: string, name: string, hash: string, salt: string, level: number): UserRow {
  const stmt = db.prepare(
    'INSERT INTO users (email, name, password_hash, salt, level, created_at) VALUES (?, ?, ?, ?, ?, ?)'
  );
  const result = stmt.run(email, name, hash, salt, level, now());
  return getUserById(Number(result.lastInsertRowid))!;
}

export function getUserByEmail(email: string): UserRow | undefined {
  return db.prepare('SELECT * FROM users WHERE email = ?').get(email) as UserRow | undefined;
}

export function getUserById(id: number): UserRow | undefined {
  return db.prepare('SELECT * FROM users WHERE id = ?').get(id) as UserRow | undefined;
}

export function updateUserLevel(id: number, level: number): void {
  db.prepare('UPDATE users SET level = ? WHERE id = ?').run(level, id);
}

export function createSession(token: string, userId: number, expiresAt: string): void {
  db.prepare('INSERT INTO sessions (token, user_id, created_at, expires_at) VALUES (?, ?, ?, ?)').run(
    token,
    userId,
    now(),
    expiresAt
  );
}

export function getSession(token: string): { user: UserRow; expires_at: string } | undefined {
  const row = db
    .prepare(
      `SELECT u.*, s.expires_at AS session_expires_at
       FROM sessions s JOIN users u ON u.id = s.user_id
       WHERE s.token = ?`
    )
    .get(token) as (UserRow & { session_expires_at: string }) | undefined;
  if (!row) return undefined;
  const { session_expires_at, ...user } = row;
  return { user: user as UserRow, expires_at: session_expires_at };
}

export function deleteSession(token: string): void {
  db.prepare('DELETE FROM sessions WHERE token = ?').run(token);
}

export function purgeExpiredSessions(): void {
  db.prepare('DELETE FROM sessions WHERE expires_at < ?').run(now());
}

export function recordAttempt(a: {
  userId: number;
  exerciseId: string;
  courseId: string;
  level: number;
  category: string;
  difficulty: string;
  correct: boolean;
  answer: string;
}): void {
  db.prepare(
    `INSERT INTO attempts (user_id, exercise_id, course_id, level, category, difficulty, correct, answer, created_at)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`
  ).run(a.userId, a.exerciseId, a.courseId, a.level, a.category, a.difficulty, a.correct ? 1 : 0, a.answer, now());
}

export function listAttempts(userId: number, limit = 50): AttemptRow[] {
  return db
    .prepare('SELECT * FROM attempts WHERE user_id = ? ORDER BY id DESC LIMIT ?')
    .all(userId, limit) as unknown as AttemptRow[];
}

export function bestByExercise(userId: number): { exercise_id: string; course_id: string; difficulty: string; best: number }[] {
  return db
    .prepare(
      `SELECT exercise_id, course_id, difficulty, MAX(correct) AS best
       FROM attempts WHERE user_id = ? GROUP BY exercise_id`
    )
    .all(userId) as { exercise_id: string; course_id: string; difficulty: string; best: number }[];
}

export function attemptTotals(userId: number): { total: number; correct: number } {
  const row = db
    .prepare('SELECT COUNT(*) AS total, COALESCE(SUM(correct), 0) AS correct FROM attempts WHERE user_id = ?')
    .get(userId) as { total: number; correct: number };
  return { total: Number(row.total), correct: Number(row.correct) };
}

export function categoryStats(userId: number): { category: string; total: number; correct: number }[] {
  return db
    .prepare(
      `SELECT category, COUNT(*) AS total, COALESCE(SUM(correct), 0) AS correct
       FROM attempts WHERE user_id = ? GROUP BY category`
    )
    .all(userId) as { category: string; total: number; correct: number }[];
}

export function addFavorite(userId: number, courseId: string): void {
  db.prepare('INSERT OR IGNORE INTO favorites (user_id, course_id, created_at) VALUES (?, ?, ?)').run(
    userId,
    courseId,
    now()
  );
}

export function removeFavorite(userId: number, courseId: string): void {
  db.prepare('DELETE FROM favorites WHERE user_id = ? AND course_id = ?').run(userId, courseId);
}

export function listFavorites(userId: number): string[] {
  const rows = db
    .prepare('SELECT course_id FROM favorites WHERE user_id = ? ORDER BY created_at DESC')
    .all(userId) as { course_id: string }[];
  return rows.map((r) => r.course_id);
}

export function saveExam(e: {
  userId: number;
  level: number;
  categories: string[];
  difficulty: string;
  questionCount: number;
  correctCount: number;
  score: number;
  durationSeconds: number;
  details: unknown;
}): number {
  const result = db
    .prepare(
      `INSERT INTO exams (user_id, level, categories, difficulty, question_count, correct_count, score, duration_seconds, details, created_at)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
    )
    .run(
      e.userId,
      e.level,
      JSON.stringify(e.categories),
      e.difficulty,
      e.questionCount,
      e.correctCount,
      e.score,
      e.durationSeconds,
      JSON.stringify(e.details),
      now()
    );
  return Number(result.lastInsertRowid);
}

export interface ExamRow {
  id: number;
  user_id: number;
  level: number;
  categories: string;
  difficulty: string;
  question_count: number;
  correct_count: number;
  score: number;
  duration_seconds: number;
  details: string;
  created_at: string;
}

export function listExams(userId: number, limit = 20): ExamRow[] {
  return db
    .prepare('SELECT * FROM exams WHERE user_id = ? ORDER BY id DESC LIMIT ?')
    .all(userId, limit) as unknown as ExamRow[];
}

export function getExam(userId: number, id: number): ExamRow | undefined {
  return db.prepare('SELECT * FROM exams WHERE user_id = ? AND id = ?').get(userId, id) as ExamRow | undefined;
}
