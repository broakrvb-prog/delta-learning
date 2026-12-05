import { Router } from 'express';
import { COURSES, COURSE_MAP, EXERCISE_MAP, courseSummary } from '../content/index.js';
import { CATEGORY_MAP, LEVEL_MAP } from '../content/meta.js';
import type { CategoryId, Level } from '../content/types.js';
import { requireAuth } from '../auth.js';
import {
  addFavorite,
  attemptTotals,
  bestByExercise,
  categoryStats,
  listAttempts,
  listExams,
  listFavorites,
  recordAttempt,
  removeFavorite,
} from '../db.js';
import { isCorrect, pointsFor } from '../grading.js';

export const progressRouter = Router();

const MAX_ANSWER_LENGTH = 200;

progressRouter.post('/attempts', (req, res) => {
  const exerciseId = String(req.body?.exerciseId ?? '');
  const exercise = EXERCISE_MAP.get(exerciseId);
  if (!exercise) {
    res.status(404).json({ error: 'Exercice introuvable.' });
    return;
  }
  const raw = req.body?.answer;
  const answerText = String(raw ?? '').slice(0, MAX_ANSWER_LENGTH);
  if (!answerText) {
    res.status(400).json({ error: 'Donne une réponse avant de valider.' });
    return;
  }

  const correct = isCorrect(exercise, raw);
  if (req.user) {
    recordAttempt({
      userId: req.user.id,
      exerciseId: exercise.id,
      courseId: exercise.courseId,
      level: exercise.level,
      category: exercise.category,
      difficulty: exercise.difficulty,
      correct,
      answer: answerText,
    });
  }

  res.json({
    correct,
    correctIndex: exercise.type === 'qcm' ? exercise.correctIndex : undefined,
    correctAnswer:
      exercise.type === 'qcm' ? exercise.choices[exercise.correctIndex] : String(exercise.answer),
    solution: exercise.solution,
    points: correct ? pointsFor(exercise.difficulty) : 0,
    saved: Boolean(req.user),
  });
});

progressRouter.get('/progress', requireAuth, (req, res) => {
  const userId = req.user!.id;
  const totals = attemptTotals(userId);
  const best = bestByExercise(userId);
  const bestMap = new Map(best.map((b) => [b.exercise_id, b]));
  const points = best.reduce((sum, b) => (b.best ? sum + pointsFor(b.difficulty) : sum), 0);
  const accuracy = totals.total ? Math.round((totals.correct / totals.total) * 100) : 0;

  const mastered: ReturnType<typeof courseSummary>[] = [];
  const toReview: ReturnType<typeof courseSummary>[] = [];
  let started = 0;
  for (const course of COURSES) {
    const attempted = course.exercises.filter((e) => bestMap.has(e.id));
    if (!attempted.length) continue;
    started += 1;
    const correctCount = attempted.filter((e) => bestMap.get(e.id)!.best === 1).length;
    const ratio = correctCount / attempted.length;
    if (correctCount === course.exercises.length) mastered.push(courseSummary(course));
    else if (ratio < 0.7) toReview.push(courseSummary(course));
  }

  const categories = categoryStats(userId).map((row) => {
    const category = CATEGORY_MAP.get(row.category as CategoryId);
    const courseIds = COURSES.filter((c) => c.category === row.category).map((c) => c.id);
    const bestInCategory = best.filter((b) => courseIds.includes(b.course_id));
    return {
      id: row.category,
      label: category?.label ?? row.category,
      color: category?.color ?? '#5b6bff',
      attempts: row.total,
      correct: row.correct,
      accuracy: row.total ? Math.round((row.correct / row.total) * 100) : 0,
      exercisesValidated: bestInCategory.filter((b) => b.best === 1).length,
    };
  });

  const dates = new Set(listAttempts(userId, 500).map((a) => a.created_at.slice(0, 10)));
  let streak = 0;
  const day = new Date();
  for (;;) {
    const key = day.toISOString().slice(0, 10);
    if (dates.has(key)) {
      streak += 1;
      day.setDate(day.getDate() - 1);
      continue;
    }
    if (streak === 0) {
      day.setDate(day.getDate() - 1);
      if (dates.has(day.toISOString().slice(0, 10))) {
        streak += 1;
        day.setDate(day.getDate() - 1);
        continue;
      }
    }
    break;
  }

  const exams = listExams(userId, 5).map((exam) => ({
    id: exam.id,
    score: exam.score,
    correctCount: exam.correct_count,
    questionCount: exam.question_count,
    createdAt: exam.created_at,
  }));
  const bestExam = listExams(userId, 50).reduce((max, exam) => Math.max(max, exam.score), 0);

  const badges = [
    { id: 'first', label: 'Premier pas', description: 'Réaliser son premier exercice', earned: totals.total >= 1 },
    { id: 'ten', label: 'En route', description: 'Réaliser 10 exercices', earned: totals.total >= 10 },
    { id: 'fifty', label: 'Travailleur', description: 'Réaliser 50 exercices', earned: totals.total >= 50 },
    { id: 'chapter', label: 'Chapitre maîtrisé', description: 'Maîtriser un chapitre entier', earned: mastered.length >= 1 },
    { id: 'five-chapters', label: 'Mathématicien', description: 'Maîtriser 5 chapitres', earned: mastered.length >= 5 },
    { id: 'sharp', label: 'Précision', description: '80 % de bonnes réponses sur 20 exercices', earned: totals.total >= 20 && accuracy >= 80 },
    { id: 'exam', label: 'Examinateur', description: 'Obtenir 16/20 ou plus à un examen', earned: bestExam >= 16 },
    { id: 'streak', label: 'Régularité', description: 'Réviser 3 jours de suite', earned: streak >= 3 },
  ];

  res.json({
    user: { id: req.user!.id, name: req.user!.name, level: req.user!.level, levelLabel: LEVEL_MAP.get(req.user!.level as Level)?.label },
    stats: {
      exercisesDone: totals.total,
      correctAnswers: totals.correct,
      accuracy,
      points,
      coursesStarted: started,
      coursesMastered: mastered.length,
      totalCourses: COURSES.length,
      streak,
    },
    mastered,
    toReview,
    categories,
    badges,
    exams,
    favorites: listFavorites(userId)
      .map((id) => COURSE_MAP.get(id))
      .filter((c): c is NonNullable<typeof c> => Boolean(c))
      .map(courseSummary),
    recentAttempts: listAttempts(userId, 12).map((a) => ({
      id: a.id,
      exerciseId: a.exercise_id,
      courseId: a.course_id,
      courseTitle: COURSE_MAP.get(a.course_id)?.title ?? a.course_id,
      prompt: EXERCISE_MAP.get(a.exercise_id)?.prompt ?? '',
      correct: Boolean(a.correct),
      difficulty: a.difficulty,
      createdAt: a.created_at,
    })),
  });
});

progressRouter.get('/history', requireAuth, (req, res) => {
  const limit = Math.min(Number(req.query.limit ?? 50) || 50, 200);
  res.json({
    attempts: listAttempts(req.user!.id, limit).map((a) => ({
      id: a.id,
      exerciseId: a.exercise_id,
      courseId: a.course_id,
      courseTitle: COURSE_MAP.get(a.course_id)?.title ?? a.course_id,
      prompt: EXERCISE_MAP.get(a.exercise_id)?.prompt ?? '',
      difficulty: a.difficulty,
      correct: Boolean(a.correct),
      answer: a.answer,
      createdAt: a.created_at,
    })),
  });
});

function favoriteCourses(userId: number) {
  return listFavorites(userId)
    .map((id) => COURSE_MAP.get(id))
    .filter((c): c is NonNullable<typeof c> => Boolean(c))
    .map(courseSummary);
}

progressRouter.get('/favorites', requireAuth, (req, res) => {
  res.json({ favorites: favoriteCourses(req.user!.id) });
});

progressRouter.post('/favorites/:courseId', requireAuth, (req, res) => {
  const course = COURSE_MAP.get(req.params.courseId);
  if (!course) {
    res.status(404).json({ error: 'Cours introuvable.' });
    return;
  }
  addFavorite(req.user!.id, course.id);
  res.status(201).json({ favorites: favoriteCourses(req.user!.id) });
});

progressRouter.delete('/favorites/:courseId', requireAuth, (req, res) => {
  removeFavorite(req.user!.id, req.params.courseId);
  res.json({ favorites: favoriteCourses(req.user!.id) });
});
