import { COURSES, COURSE_MAP, EXERCISES, EXERCISE_MAP, courseSummary } from '../../server/content/index';
import { CATEGORIES, LEVELS } from '../../server/content/meta';
import type { Course as ServerCourse, Level } from '../../server/content/types';
import { isCorrect, pointsFor, publicExercise } from '../../server/grading';
import { answerQuestion } from '../../server/assistant';
import type {
  AttemptResult,
  CategoryId,
  Course,
  Difficulty,
  CourseProgress,
  ExamDetail,
  ExamPayload,
  ExamResult,
  Meta,
  ProgressData,
  TutorReply,
  User,
} from './types';

/**
 * Adaptateur de démonstration statique.
 *
 * Il reprend les contrats de l'API Express, mais stocke les comptes et la
 * progression dans le navigateur. Aucun mot de passe ne part sur le réseau.
 */
const DB_KEY = 'delta-demo-db-v1';
const SESSION_KEY = 'delta-demo-session-v1';
const DEMO_EMAIL = 'demo@delta.local';
const DEMO_PASSWORD = 'demo1234';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i;
const LEVELS_VALID = [1, 2, 3, 4, 5, 6];

interface StoredUser {
  id: number;
  email: string;
  name: string;
  level: Level;
  createdAt: string;
  password: string;
}

interface StoredAttempt {
  id: number;
  userId: number;
  exerciseId: string;
  courseId: string;
  level: Level;
  category: CategoryId;
  difficulty: Difficulty;
  correct: boolean;
  answer: string;
  createdAt: string;
}

interface StoredExam {
  id: number;
  userId: number;
  level: number;
  categories: string[];
  difficulty: string;
  questionCount: number;
  correctCount: number;
  score: number;
  durationSeconds: number;
  createdAt: string;
}

interface StoredState {
  users: StoredUser[];
  attempts: StoredAttempt[];
  exams: StoredExam[];
  favorites: Record<string, string[]>;
  nextUserId: number;
  nextAttemptId: number;
  nextExamId: number;
}

class DemoApiError extends Error {
  status: number;

  constructor(message: string, status = 400) {
    super(message);
    this.name = 'DemoApiError';
    this.status = status;
  }
}

interface DemoOptions {
  method?: 'GET' | 'POST' | 'PATCH' | 'DELETE';
  body?: unknown;
  signal?: AbortSignal;
}

const now = () => new Date().toISOString();

/** Hachage local sans prétention cryptographique : la démo ne stocke jamais de secret réel. */
function digest(value: string): string {
  let h1 = 0xdeadbeef ^ value.length;
  let h2 = 0x41c6ce57 ^ value.length;
  for (let i = 0; i < value.length; i += 1) {
    const code = value.charCodeAt(i);
    h1 = Math.imul(h1 ^ code, 2654435761);
    h2 = Math.imul(h2 ^ code, 1597334677);
  }
  h1 = Math.imul(h1 ^ (h1 >>> 16), 2246822507) ^ Math.imul(h2 ^ (h2 >>> 13), 3266489909);
  h2 = Math.imul(h2 ^ (h2 >>> 16), 2246822507) ^ Math.imul(h1 ^ (h1 >>> 13), 3266489909);
  return `${(h2 >>> 0).toString(16).padStart(8, '0')}${(h1 >>> 0).toString(16).padStart(8, '0')}`;
}

function seedState(): StoredState {
  const createdAt = now();
  const demoAttempts = EXERCISES.filter((exercise) => exercise.level === 3)
    .slice(0, 6)
    .map((exercise, index) => ({
      id: index + 1,
      userId: 1,
      exerciseId: exercise.id,
      courseId: exercise.courseId,
      level: exercise.level,
      category: exercise.category,
      difficulty: exercise.difficulty,
      correct: index !== 2 && index !== 5,
      answer: '',
      createdAt,
    }));
  return {
    users: [
      {
        id: 1,
        email: DEMO_EMAIL,
        name: 'Élève Démo',
        level: 3,
        createdAt,
        password: digest(DEMO_PASSWORD),
      },
    ],
    attempts: demoAttempts,
    exams: [],
    favorites: { '1': [demoAttempts[0]?.courseId ?? ''] },
    nextUserId: 2,
    nextAttemptId: demoAttempts.length + 1,
    nextExamId: 1,
  };
}

let cache: StoredState | null = null;

function readState(): StoredState {
  if (cache) return cache;
  try {
    const raw = localStorage.getItem(DB_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as StoredState;
      if (parsed && Array.isArray(parsed.users) && Array.isArray(parsed.attempts)) {
        cache = {
          ...parsed,
          exams: Array.isArray(parsed.exams) ? parsed.exams : [],
          favorites: parsed.favorites && typeof parsed.favorites === 'object' ? parsed.favorites : {},
        };
        return cache;
      }
    }
  } catch {
    // Mode navigation privée ou stockage corrompu : on repart d'une démo propre.
  }
  cache = seedState();
  saveState();
  return cache;
}

function saveState(): void {
  if (!cache) return;
  try {
    localStorage.setItem(DB_KEY, JSON.stringify(cache));
  } catch {
    // La démo continue en mémoire si le stockage local est indisponible.
  }
}

function currentUserId(): number | null {
  try {
    const value = Number(localStorage.getItem(SESSION_KEY));
    return Number.isInteger(value) && value > 0 ? value : null;
  } catch {
    return null;
  }
}

function setSession(userId: number | null): void {
  try {
    if (userId) localStorage.setItem(SESSION_KEY, String(userId));
    else localStorage.removeItem(SESSION_KEY);
  } catch {
    // Sans stockage, la session reste valable jusqu'au rechargement.
  }
}

function currentUser(): StoredUser | null {
  const userId = currentUserId();
  if (!userId) return null;
  const user = readState().users.find((entry) => entry.id === userId);
  if (!user) {
    setSession(null);
    return null;
  }
  return user;
}

function requireUser(): StoredUser {
  const user = currentUser();
  if (!user) throw new DemoApiError('Connecte-toi pour accéder à cet espace.', 401);
  return user;
}

function publicUser(user: StoredUser): User {
  return { id: user.id, email: user.email, name: user.name, level: user.level, createdAt: user.createdAt };
}

function asRecord(value: unknown): Record<string, unknown> {
  return value && typeof value === 'object' ? (value as Record<string, unknown>) : {};
}
function courseFor(id: string): ServerCourse | undefined {
  return COURSE_MAP.get(id);
}

function clientCourse(course: ServerCourse): Course {
  const exercises = EXERCISES.filter((exercise) => exercise.courseId === course.id).map((exercise) =>
    publicExercise(exercise)
  );
  return { ...courseSummary(course), ...course, exercises } as unknown as Course;
}

function progressCourse(course: ServerCourse): CourseProgress {
  const summary = courseSummary(course);
  return {
    id: summary.id,
    level: summary.level,
    category: summary.category,
    title: summary.title,
    subtitle: summary.subtitle,
    duration: summary.duration,
    exerciseCount: summary.exerciseCount,
  };
}

function favouriteCourses(userId: number): CourseProgress[] {
  const ids = readState().favorites[String(userId)] ?? [];
  return ids.map((id) => COURSE_MAP.get(id)).filter((course): course is ServerCourse => Boolean(course)).map(progressCourse);
}

function bestAttempts(userId: number): Map<string, StoredAttempt> {
  const best = new Map<string, StoredAttempt>();
  for (const attempt of readState().attempts.filter((entry) => entry.userId === userId)) {
    const previous = best.get(attempt.exerciseId);
    if (!previous || (attempt.correct && !previous.correct)) best.set(attempt.exerciseId, attempt);
  }
  return best;
}

function masteredCourses(best: Map<string, StoredAttempt>): CourseProgress[] {
  return COURSES.filter((course) => {
    const exercises = EXERCISES.filter((exercise) => exercise.courseId === course.id);
    return exercises.length > 0 && exercises.every((exercise) => best.get(exercise.id)?.correct);
  }).map(progressCourse);
}

function reviewCourses(best: Map<string, StoredAttempt>): CourseProgress[] {
  return COURSES.filter((course) => {
    const attempts = Array.from(best.values()).filter((attempt) => attempt.courseId === course.id);
    if (attempts.length === 0) return false;
    return attempts.filter((attempt) => attempt.correct).length / attempts.length < 0.7;
  }).map(progressCourse);
}

function streakDays(attempts: StoredAttempt[]): number {
  const days = new Set(attempts.map((attempt) => attempt.createdAt.slice(0, 10)));
  const cursor = new Date();
  const key = (date: Date) => date.toISOString().slice(0, 10);
  if (!days.has(key(cursor))) cursor.setUTCDate(cursor.getUTCDate() - 1);
  let streak = 0;
  while (days.has(key(cursor))) {
    streak += 1;
    cursor.setUTCDate(cursor.getUTCDate() - 1);
  }
  return streak;
}

function attemptsFor(userId: number): StoredAttempt[] {
  return readState().attempts.filter((attempt) => attempt.userId === userId).sort((a, b) => b.id - a.id);
}

function progressData(user: StoredUser): ProgressData {
  const attempts = attemptsFor(user.id);
  const best = bestAttempts(user.id);
  const correct = attempts.filter((attempt) => attempt.correct).length;
  const points = Array.from(best.values()).reduce(
    (sum, attempt) => (attempt.correct ? sum + pointsFor(attempt.difficulty as 'facile' | 'moyen' | 'difficile') : sum),
    0
  );
  const started = new Set(attempts.map((attempt) => attempt.courseId)).size;
  const mastered = masteredCourses(best);
  const toReview = reviewCourses(best);

  const categoryRows = new Map<string, { attempts: number; correct: number }>();
  for (const attempt of attempts) {
    const row = categoryRows.get(attempt.category) ?? { attempts: 0, correct: 0 };
    row.attempts += 1;
    if (attempt.correct) row.correct += 1;
    categoryRows.set(attempt.category, row);
  }
  const categories = Array.from(categoryRows.entries()).map(([id, row]) => {
    const info = CATEGORIES.find((category) => category.id === id);
    const validated = Array.from(best.values()).filter(
      (attempt) => attempt.category === id && attempt.correct
    ).length;
    return {
      id: id as CategoryId,
      label: info?.label ?? id,
      color: info?.color ?? '#5b6bff',
      attempts: row.attempts,
      correct: row.correct,
      accuracy: row.attempts ? Math.round((row.correct / row.attempts) * 100) : 0,
      exercisesValidated: validated,
    };
  });

  const exams = readState().exams
    .filter((exam) => exam.userId === user.id)
    .sort((a, b) => b.id - a.id);
  const bestExam = exams.reduce((max, exam) => Math.max(max, exam.score), 0);
  const badges = [
    { id: 'premier-pas', label: 'Premier pas', description: 'Terminer un premier exercice.', earned: attempts.length >= 1 },
    { id: 'serie', label: 'Sérieux', description: 'Terminer 20 exercices.', earned: attempts.length >= 20 },
    { id: 'sans-faute', label: 'Sans faute', description: 'Obtenir 10/10 à un examen.', earned: bestExam >= 10 },
    { id: 'examen', label: 'Candidat', description: 'Passer un examen.', earned: exams.length >= 1 },
    { id: 'chapitre', label: 'Chapitre maîtrisé', description: 'Réussir tous les exercices d’un cours.', earned: mastered.length >= 1 },
    { id: 'assidu', label: 'Assidu', description: 'Travailler trois jours de suite.', earned: streakDays(attempts) >= 3 },
  ];

  return {
    user: { id: user.id, name: user.name, level: user.level },
    stats: {
      exercisesDone: attempts.length,
      correctAnswers: correct,
      accuracy: attempts.length ? Math.round((correct / attempts.length) * 100) : 0,
      points,
      coursesStarted: started,
      coursesMastered: mastered.length,
      totalCourses: COURSES.length,
      streak: streakDays(attempts),
    },
    mastered,
    toReview,
    categories,
    badges,
    exams: exams.slice(0, 10).map((exam) => ({
      id: exam.id,
      score: exam.score,
      correctCount: exam.correctCount,
      questionCount: exam.questionCount,
      createdAt: exam.createdAt,
    })),
    favorites: favouriteCourses(user.id),
    recentAttempts: attempts.slice(0, 12).map((attempt) => {
      const course = courseFor(attempt.courseId);
      const exercise = EXERCISE_MAP.get(attempt.exerciseId);
      return {
        id: attempt.id,
        exerciseId: attempt.exerciseId,
        courseId: attempt.courseId,
        courseTitle: course?.title ?? 'Cours',
        prompt: exercise?.prompt ?? '',
        correct: attempt.correct,
        difficulty: attempt.difficulty,
        createdAt: attempt.createdAt,
      };
    }),
  };
}

function metaPayload(): Meta {
  return {
    levels: LEVELS.map((level) => ({
      ...level,
      courseCount: COURSES.filter((course) => course.level === level.level).length,
      exerciseCount: EXERCISES.filter((exercise) => exercise.level === level.level).length,
    })),
    categories: CATEGORIES.map((category) => ({
      ...category,
      courseCount: COURSES.filter((course) => course.category === category.id).length,
    })),
    totals: { courses: COURSES.length, exercises: EXERCISES.length },
  };
}

function optionList(value: unknown): string[] {
  if (Array.isArray(value)) return value.map(String).filter(Boolean);
  if (typeof value === 'string' && value) return [value];
  return [];
}

function shuffle<T>(items: T[]): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function answerOf(exercise: (typeof EXERCISES)[number]): string {
  return exercise.type === 'qcm' ? String(exercise.choices[exercise.correctIndex]) : String(exercise.answer);
}

async function route(path: string, options: DemoOptions): Promise<unknown> {
  const [rawPath, rawQuery = ''] = path.split('?');
  const pathname = rawPath.replace(/\/+$/, '') || '/';
  const query = new URLSearchParams(rawQuery);
  const method = options.method ?? 'GET';
  const body = asRecord(options.body);

  if (options.signal?.aborted) throw new DOMException('Requête annulée', 'AbortError');

  if (pathname === '/meta' && method === 'GET') return metaPayload();

  if (pathname === '/auth/me' && method === 'GET') {
    const user = currentUser();
    return { user: user ? publicUser(user) : null };
  }

  if (pathname === '/auth/register' && method === 'POST') {
    const name = String(body.name ?? '').trim().slice(0, 60);
    const email = String(body.email ?? '').trim().toLowerCase();
    const password = String(body.password ?? '');
    const level = Number(body.level);
    if (name.length < 2) throw new DemoApiError('Indique ton prénom ou un pseudo (2 caractères minimum).');
    if (!EMAIL_RE.test(email)) throw new DemoApiError('Cette adresse e-mail n’est pas valide.');
    if (password.length < 6) throw new DemoApiError('Choisis un mot de passe de 6 caractères minimum.');
    if (!LEVELS_VALID.includes(level)) throw new DemoApiError('Choisis ton niveau scolaire.');
    const state = readState();
    if (state.users.some((user) => user.email === email)) {
      throw new DemoApiError('Un compte existe déjà avec cette adresse e-mail.', 409);
    }
    const user: StoredUser = {
      id: state.nextUserId,
      email,
      name,
      level: level as Level,
      createdAt: now(),
      password: digest(password),
    };
    state.nextUserId += 1;
    state.users.push(user);
    saveState();
    setSession(user.id);
    return { user: publicUser(user) };
  }

  if (pathname === '/auth/login' && method === 'POST') {
    const email = String(body.email ?? '').trim().toLowerCase();
    const password = String(body.password ?? '');
    const user = readState().users.find((entry) => entry.email === email && entry.password === digest(password));
    if (!user) throw new DemoApiError('E-mail ou mot de passe incorrect.', 401);
    setSession(user.id);
    return { user: publicUser(user) };
  }

  if (pathname === '/auth/logout' && method === 'POST') {
    setSession(null);
    return { ok: true };
  }

  if (pathname === '/me' && (method === 'PATCH' || method === 'POST')) {
    const user = requireUser();
    const name = body.name === undefined ? user.name : String(body.name).trim().slice(0, 60);
    const level = body.level === undefined ? user.level : Number(body.level);
    if (name.length < 2) throw new DemoApiError('Le nom doit contenir au moins 2 caractères.');
    if (!LEVELS_VALID.includes(level)) throw new DemoApiError('Ce niveau scolaire n’est pas valide.');
    user.name = name;
    user.level = level as Level;
    saveState();
    return { user: publicUser(user) };
  }

  if (pathname === '/courses' && method === 'GET') {
    const level = Number(query.get('level') ?? 0);
    const category = query.get('category') ?? '';
    const search = (query.get('q') ?? '').trim().toLowerCase();
    const list = COURSES.filter((course) => {
      if (level && course.level !== level) return false;
      if (category && course.category !== category) return false;
      if (search) {
        const haystack = `${course.title} ${course.subtitle} ${course.intro}`.toLowerCase();
        if (!haystack.includes(search)) return false;
      }
      return true;
    }).map(courseSummary);
    return { courses: list };
  }

  if (pathname.startsWith('/courses/') && method === 'GET') {
    const course = courseFor(decodeURIComponent(pathname.slice('/courses/'.length)));
    if (!course) throw new DemoApiError('Ce cours est introuvable.', 404);
    return { course: clientCourse(course) };
  }

  if (pathname === '/progress' && method === 'GET') {
    return progressData(requireUser());
  }

  if (pathname === '/history' && method === 'GET') {
    const user = requireUser();
    const limit = Math.min(Math.max(Number(query.get('limit') ?? 20), 1), 100);
    return {
      attempts: attemptsFor(user.id)
        .slice(0, limit)
        .map((attempt) => ({
          id: attempt.id,
          exerciseId: attempt.exerciseId,
          courseId: attempt.courseId,
          courseTitle: courseFor(attempt.courseId)?.title ?? 'Cours',
          prompt: EXERCISE_MAP.get(attempt.exerciseId)?.prompt ?? '',
          correct: attempt.correct,
          difficulty: attempt.difficulty,
          createdAt: attempt.createdAt,
        })),
    };
  }

  if (pathname === '/attempts' && method === 'POST') {
    const exercise = EXERCISE_MAP.get(String(body.exerciseId ?? ''));
    if (!exercise) throw new DemoApiError('Cet exercice est introuvable.', 404);
    const rawAnswer = body.answer;
    if (rawAnswer === undefined || String(rawAnswer).trim() === '') {
      throw new DemoApiError('Écris une réponse avant de valider.');
    }
    const correct = isCorrect(exercise, rawAnswer);
    const user = currentUser();
    if (user) {
      const state = readState();
      state.attempts.push({
        id: state.nextAttemptId,
        userId: user.id,
        exerciseId: exercise.id,
        courseId: exercise.courseId,
        level: exercise.level,
        category: exercise.category,
        difficulty: exercise.difficulty,
        correct,
        answer: String(rawAnswer).slice(0, 200),
        createdAt: now(),
      });
      state.nextAttemptId += 1;
      saveState();
    }
    return {
      correct,
      correctIndex: exercise.type === 'qcm' ? exercise.correctIndex : undefined,
      correctAnswer: answerOf(exercise),
      solution: exercise.solution,
      points: correct ? pointsFor(exercise.difficulty) : 0,
      saved: Boolean(user),
    } satisfies AttemptResult;
  }

  if (pathname === '/favorites' && method === 'GET') {
    return { favorites: favouriteCourses(requireUser().id) };
  }

  if (pathname.startsWith('/favorites/')) {
    const user = requireUser();
    const courseId = decodeURIComponent(pathname.slice('/favorites/'.length));
    if (!COURSE_MAP.has(courseId)) throw new DemoApiError('Ce cours est introuvable.', 404);
    const state = readState();
    const list = state.favorites[String(user.id)] ?? [];
    if (method === 'POST') {
      state.favorites[String(user.id)] = [courseId, ...list.filter((id) => id !== courseId)];
    } else if (method === 'DELETE') {
      state.favorites[String(user.id)] = list.filter((id) => id !== courseId);
    } else {
      throw new DemoApiError('Méthode non autorisée.', 405);
    }
    saveState();
    return { favorites: favouriteCourses(user.id) };
  }

  if (pathname === '/exam/generate' && method === 'POST') {
    const level = Number(body.level);
    const categories = optionList(body.categories);
    const difficulty = String(body.difficulty ?? 'tous');
    const count = Math.min(Math.max(Number(body.count ?? 10), 3), 20);
    const durationMinutes = Math.min(Math.max(Number(body.durationMinutes ?? 20), 5), 120);
    if (!LEVELS_VALID.includes(level)) throw new DemoApiError('Choisis un niveau valide.');
    const available = EXERCISES.filter((exercise) => {
      if (exercise.level !== level) return false;
      if (categories.length && !categories.includes(exercise.category)) return false;
      if (difficulty !== 'tous' && exercise.difficulty !== difficulty) return false;
      return true;
    });
    if (available.length < 3) throw new DemoApiError('Pas assez d’exercices pour ces choix. Élargis les chapitres ou la difficulté.');
    const chosen = shuffle(available).slice(0, Math.min(count, available.length));
    return {
      exam: {
        level: level as Level,
        categories: categories as CategoryId[],
        difficulty,
        durationMinutes,
        questions: chosen.map((exercise) => publicExercise(exercise)) as unknown as ExamPayload['exam']['questions'],
      },
    } satisfies ExamPayload;
  }

  if (pathname === '/exam/submit' && method === 'POST') {
    const entries = Array.isArray(body.answers) ? body.answers : [];
    if (!entries.length || entries.length > 40) throw new DemoApiError('Réponses d’examen invalides.');
    const details: ExamDetail[] = entries.map((entry) => {
      const item = asRecord(entry);
      const exercise = EXERCISE_MAP.get(String(item.exerciseId ?? ''));
      if (!exercise) throw new DemoApiError('Une question de l’examen est introuvable.', 404);
      const given = String(item.answer ?? '');
      return {
        exerciseId: exercise.id,
        prompt: exercise.prompt,
        courseId: exercise.courseId,
        courseTitle: courseFor(exercise.courseId)?.title,
        difficulty: exercise.difficulty,
        correct: given.trim() !== '' && isCorrect(exercise, item.answer),
        givenAnswer: given,
        correctAnswer: answerOf(exercise),
        correctIndex: exercise.type === 'qcm' ? exercise.correctIndex : undefined,
        solution: exercise.solution,
      };
    });
    const correctCount = details.filter((detail) => detail.correct).length;
    const score = Math.round((correctCount / details.length) * 20 * 100) / 100;
    const user = currentUser();
    let examId: number | undefined;
    if (user) {
      const state = readState();
      examId = state.nextExamId;
      state.exams.push({
        id: examId,
        userId: user.id,
        level: user.level,
        categories: [],
        difficulty: 'tous',
        questionCount: details.length,
        correctCount,
        score,
        durationSeconds: 0,
        createdAt: now(),
      });
      state.nextExamId += 1;
      saveState();
    }
    return { score, correctCount, total: details.length, details, examId, saved: Boolean(user) } satisfies ExamResult;
  }

  if (pathname === '/assistant' && method === 'POST') {
    const reply: TutorReply = answerQuestion({
      message: String(body.message ?? ''),
      courseId: typeof body.courseId === 'string' ? body.courseId : undefined,
      exerciseId: typeof body.exerciseId === 'string' ? body.exerciseId : undefined,
    });
    return reply;
  }

  throw new DemoApiError(`Route de démonstration inconnue : ${pathname}`, 404);
}

export async function demoApi<T>(path: string, options: DemoOptions = {}): Promise<T> {
  return (await route(path, options)) as T;
}


