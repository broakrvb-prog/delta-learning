import { Router } from 'express';
import { COURSES, COURSE_MAP, coursesFor, courseSummary, EXERCISE_MAP } from '../content/index.js';
import { CATEGORIES, LEVELS } from '../content/meta.js';
import type { CategoryId, Level } from '../content/types.js';
import { publicExercise } from '../grading.js';

export const contentRouter = Router();

contentRouter.get('/meta', (_req, res) => {
  const perLevel = LEVELS.map((level) => ({
    ...level,
    courseCount: COURSES.filter((c) => c.level === level.level).length,
    exerciseCount: COURSES.filter((c) => c.level === level.level).reduce((sum, c) => sum + c.exercises.length, 0),
  }));
  const perCategory = CATEGORIES.map((category) => ({
    ...category,
    courseCount: COURSES.filter((c) => c.category === category.id).length,
  }));
  res.json({
    levels: perLevel,
    categories: perCategory,
    totals: {
      courses: COURSES.length,
      exercises: COURSES.reduce((sum, c) => sum + c.exercises.length, 0),
    },
  });
});

contentRouter.get('/courses', (req, res) => {
  const level = req.query.level ? (Number(req.query.level) as Level) : undefined;
  const category =
    typeof req.query.category === 'string' && req.query.category !== 'tous'
      ? (req.query.category as CategoryId)
      : undefined;
  const query = typeof req.query.q === 'string' ? req.query.q.trim().toLowerCase() : '';
  let list = coursesFor(level, category);
  if (query) {
    const strip = (s: string) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
    const q = strip(query);
    list = list.filter((course) => strip([course.title, course.subtitle, course.intro, ...course.objectives].join(' ')).includes(q));
  }
  res.json({ courses: list.map(courseSummary) });
});

contentRouter.get('/courses/:id', (req, res) => {
  const course = COURSE_MAP.get(req.params.id);
  if (!course) {
    res.status(404).json({ error: 'Cours introuvable.' });
    return;
  }
  const exercises = course.exercises.map((exercise) =>
    publicExercise({
      ...exercise,
      courseId: course.id,
      courseTitle: course.title,
      level: course.level,
      category: course.category,
    })
  );
  res.json({ course: { ...course, exercises } });
});

contentRouter.get('/exercises/:id', (req, res) => {
  const exercise = EXERCISE_MAP.get(req.params.id);
  if (!exercise) {
    res.status(404).json({ error: 'Exercice introuvable.' });
    return;
  }
  res.json({ exercise: publicExercise(exercise) });
});
