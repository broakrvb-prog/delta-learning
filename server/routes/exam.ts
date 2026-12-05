import { Router } from 'express';
import { EXERCISES, EXERCISE_MAP } from '../content/index.js';
import type { Difficulty } from '../content/types.js';
import { isCorrect, publicExercise } from '../grading.js';
import { saveExam } from '../db.js';

export const examRouter = Router();

const DIFFICULTIES: Difficulty[] = ['facile', 'moyen', 'difficile'];

function shuffle<T>(items: T[]): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

interface ExamConfig {
  level: number;
  categories: string[];
  difficulty: string;
  count: number;
  durationMinutes: number;
}

function readConfig(body: unknown): { config?: ExamConfig; error?: string } {
  const data = (body ?? {}) as Record<string, unknown>;
  const level = Number(data.level);
  if (![1, 2, 3, 4, 5, 6].includes(level)) return { error: 'Choisis un niveau scolaire valide.' };
  const categories = Array.isArray(data.categories)
    ? data.categories.filter((c): c is string => typeof c === 'string')
    : [];
  const difficulty = String(data.difficulty ?? 'tous');
  if (difficulty !== 'tous' && !DIFFICULTIES.includes(difficulty as Difficulty)) {
    return { error: 'Difficulté invalide.' };
  }
  const count = Math.min(Math.max(Number(data.count ?? 10) || 10, 3), 20);
  const durationMinutes = Math.min(Math.max(Number(data.durationMinutes ?? 20) || 20, 3), 120);
  return { config: { level, categories, difficulty, count, durationMinutes } };
}

function pool(config: ExamConfig) {
  return EXERCISES.filter(
    (exercise) =>
      exercise.level === config.level &&
      (!config.categories.length || config.categories.includes(exercise.category)) &&
      (config.difficulty === 'tous' || exercise.difficulty === config.difficulty)
  );
}

examRouter.get('/exam/options', (_req, res) => {
  res.json({
    difficulties: [
      { id: 'tous', label: 'Toutes les difficultés' },
      { id: 'facile', label: 'Facile' },
      { id: 'moyen', label: 'Moyen' },
      { id: 'difficile', label: 'Difficile' },
    ],
  });
});

examRouter.post('/exam/generate', (req, res) => {
  const { config, error } = readConfig(req.body);
  if (!config) {
    res.status(400).json({ error });
    return;
  }
  const available = pool(config);
  if (available.length < 3) {
    res.status(400).json({
      error: 'Pas assez d’exercices pour ces critères. Choisis un autre chapitre ou une autre difficulté.',
      available: available.length,
    });
    return;
  }
  const questions = shuffle(available).slice(0, Math.min(config.count, available.length));
  res.json({
    exam: {
      level: config.level,
      categories: config.categories,
      difficulty: config.difficulty,
      durationMinutes: config.durationMinutes,
      questions: questions.map(publicExercise),
    },
  });
});

examRouter.post('/exam/submit', (req, res) => {
  const body = (req.body ?? {}) as Record<string, unknown>;
  const answers = Array.isArray(body.answers) ? (body.answers as { exerciseId?: unknown; answer?: unknown }[]) : [];
  if (!answers.length || answers.length > 30) {
    res.status(400).json({ error: 'Réponses invalides.' });
    return;
  }

  const details = answers.map((entry) => {
    const exercise = EXERCISE_MAP.get(String(entry.exerciseId ?? ''));
    if (!exercise) {
      return {
        exerciseId: String(entry.exerciseId ?? ''),
        prompt: 'Exercice introuvable',
        correct: false,
        givenAnswer: '',
        correctAnswer: '',
        correctIndex: undefined,
        solution: [],
        difficulty: 'facile',
      };
    }
    const given = entry.answer;
    const correct = given === undefined || given === null || String(given).trim() === '' ? false : isCorrect(exercise, given);
    return {
      exerciseId: exercise.id,
      prompt: exercise.prompt,
      courseId: exercise.courseId,
      courseTitle: exercise.courseTitle,
      difficulty: exercise.difficulty,
      correct,
      givenAnswer: String(given ?? '').slice(0, 200),
      correctAnswer: exercise.type === 'qcm' ? exercise.choices[exercise.correctIndex] : String(exercise.answer),
      correctIndex: exercise.type === 'qcm' ? exercise.correctIndex : undefined,
      solution: exercise.solution,
    };
  });

  const correctCount = details.filter((d) => d.correct).length;
  const score = Math.round((correctCount / details.length) * 20 * 100) / 100;
  const durationSeconds = Math.min(Math.max(Number(body.durationSeconds ?? 0) || 0, 0), 4 * 3600);

  let examId: number | undefined;
  if (req.user) {
    examId = saveExam({
      userId: req.user.id,
      level: Number(body.level) || 0,
      categories: Array.isArray(body.categories) ? (body.categories as string[]) : [],
      difficulty: String(body.difficulty ?? 'tous'),
      questionCount: details.length,
      correctCount,
      score,
      durationSeconds,
      details,
    });
  }

  res.json({ score, correctCount, total: details.length, details, examId, saved: Boolean(req.user) });
});
