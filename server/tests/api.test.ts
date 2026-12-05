import assert from 'node:assert/strict';
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import type { Server } from 'node:http';

const dir = mkdtempSync(join(tmpdir(), 'mathfacile-test-'));
process.env.MATHFACILE_DB = join(dir, 'test.db');

const { createApp } = await import('../app.js');
const { EXERCISES } = await import('../content/index.js');
const { db } = await import('../db.js');

const app = createApp();
const server: Server = app.listen(0);
await new Promise((resolve) => server.once('listening', resolve));
const address = server.address();
const base = `http://127.0.0.1:${typeof address === 'object' && address ? address.port : 0}/api`;

let cookie = '';
let passed = 0;

async function call(path: string, init: RequestInit = {}) {
  const headers = new Headers(init.headers);
  if (init.body) headers.set('Content-Type', 'application/json');
  if (cookie) headers.set('Cookie', cookie);
  const response = await fetch(base + path, { ...init, headers });
  const setCookie = response.headers.get('set-cookie');
  if (setCookie) cookie = setCookie.split(';')[0];
  const data = await response.json().catch(() => null);
  return { status: response.status, data };
}

function ok(name: string, condition: boolean, details?: unknown) {
  assert.ok(condition, `${name}${details ? ` — ${JSON.stringify(details)}` : ''}`);
  passed += 1;
}

try {
  const health = await call('/health');
  ok('health', health.status === 200 && health.data.ok === true);

  const meta = await call('/meta');
  ok('meta levels', meta.data.levels.length === 6);
  ok('meta categories', meta.data.categories.length === 12);

  const all = await call('/courses');
  ok('course catalogue', all.data.courses.length >= 36, all.data.courses.length);

  const level3 = await call('/courses?level=3');
  ok('level filter', level3.data.courses.every((c: { level: number }) => c.level === 3));

  const courseId = level3.data.courses[0].id;
  const detail = await call(`/courses/${courseId}`);
  ok('course detail', detail.status === 200 && detail.data.course.exercises.length > 0);
  ok('no answer leak in detail', !detail.data.course.exercises.some((e: Record<string, unknown>) => 'answer' in e || 'solution' in e || 'correctIndex' in e));

  const qcm = EXERCISES.find((e) => e.type === 'qcm')!;
  const wrong = await call('/attempts', { method: 'POST', body: JSON.stringify({ exerciseId: qcm.id, answer: (qcm.correctIndex + 1) % qcm.choices.length }) });
  ok('wrong answer explained', wrong.data.correct === false && wrong.data.solution.length > 0 && wrong.data.saved === false);

  const bad = await call('/attempts', { method: 'POST', body: JSON.stringify({ exerciseId: 'inconnu', answer: '1' }) });
  ok('unknown exercise 404', bad.status === 404);

  const register = await call('/auth/register', { method: 'POST', body: JSON.stringify({ name: 'Test Élève', email: 'test@example.com', password: 'motdepasse123', level: 3 }) });
  ok('register', register.status === 201 && Boolean(cookie), register.data);
  ok('register rejects short password', (await call('/auth/register', { method: 'POST', body: JSON.stringify({ name: 'X', email: 'bad', password: '1' }) })).status === 400);

  const me = await call('/auth/me');
  ok('session user', me.data.user?.email === 'test@example.com');

  const correct = await call('/attempts', { method: 'POST', body: JSON.stringify({ exerciseId: qcm.id, answer: qcm.correctIndex }) });
  ok('correct answer saved', correct.data.correct === true && correct.data.saved === true && correct.data.points > 0);

  const progress = await call('/progress');
  ok('progress updated', progress.data.stats.exercisesDone === 1 && progress.data.stats.correctAnswers === 1);

  const favorite = await call(`/favorites/${courseId}`, { method: 'POST' });
  ok('favorite added', favorite.status === 201 && favorite.data.favorites.some((f: { id: string }) => f.id === courseId));
  await call(`/favorites/${courseId}`, { method: 'DELETE' });
  const favorites = await call('/favorites');
  ok('favorite removed', favorites.data.favorites.every((f: { id: string }) => f.id !== courseId));

  const exam = await call('/exam/generate', { method: 'POST', body: JSON.stringify({ level: 3, categories: [], difficulty: 'tous', count: 5, durationMinutes: 10 }) });
  ok('exam generated', exam.data.exam.questions.length === 5);
  ok('exam hides answers', !exam.data.exam.questions.some((q: Record<string, unknown>) => 'answer' in q || 'solution' in q || 'correctIndex' in q));

  const answers = exam.data.exam.questions.map((question: { id: string }) => ({ exerciseId: question.id, answer: '0' }));
  const submit = await call('/exam/submit', { method: 'POST', body: JSON.stringify({ answers, durationSeconds: 300 }) });
  ok('exam submitted and saved', typeof submit.data.score === 'number' && submit.data.total === 5 && submit.data.saved === true);
  ok('exam corrections present', submit.data.details.every((d: { solution: string[] }) => d.solution.length > 0));

  const tutor = await call('/assistant', { method: 'POST', body: JSON.stringify({ message: 'Résous 2x + 3 = 11' }) });
  ok('tutor solves equation', tutor.data.kind === 'equation' && tutor.data.steps.at(-1).includes('4'));

  const tutorPolite = await call('/assistant', {
    method: 'POST',
    body: JSON.stringify({ message: 'Résous 2x + 3 = 11 étape par étape.' }),
  });
  ok(
    'tutor ignores "étape par étape" filler',
    tutorPolite.data.kind === 'equation' && tutorPolite.data.steps.at(-1).includes('4')
  );

  const tutorCourse = await call('/assistant', { method: 'POST', body: JSON.stringify({ message: 'explique-moi les équations' }) });
  ok(
    'tutor course steps are unnumbered for the ordered list',
    tutorCourse.data.kind === 'course' && tutorCourse.data.steps.every((s: string) => !/^\d+\./.test(s))
  );

  const history = await call('/history');
  ok('history recorded', history.data.attempts.length === 1);

  await call('/auth/logout', { method: 'POST' });
  ok('logout', (await call('/progress')).status === 401);

  console.log(`\n${passed} vérifications réussies.`);
} finally {
  server.close();
  db.close();
  rmSync(dir, { recursive: true, force: true });
}
