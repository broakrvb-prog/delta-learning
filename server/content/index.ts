import type { CategoryId, Course, Exercise, Level } from './types.js';
import { level1 } from './chapters/level1.js';
import { level2 } from './chapters/level2.js';
import { level3 } from './chapters/level3.js';
import { level4 } from './chapters/level4.js';
import { level5 } from './chapters/level5.js';
import { level6 } from './chapters/level6.js';

export const COURSES: Course[] = [...level1, ...level2, ...level3, ...level4, ...level5, ...level6];

export const COURSE_MAP: Map<string, Course> = new Map(COURSES.map((c) => [c.id, c]));

export type ExerciseWithContext = Exercise & {
  courseId: string;
  courseTitle: string;
  level: Level;
  category: CategoryId;
};

export const EXERCISES: ExerciseWithContext[] = COURSES.flatMap((course) =>
  course.exercises.map((exercise) => ({
    ...exercise,
    courseId: course.id,
    courseTitle: course.title,
    level: course.level,
    category: course.category,
  }))
);

export const EXERCISE_MAP: Map<string, ExerciseWithContext> = new Map(
  EXERCISES.map((e) => [e.id, e])
);

export function coursesFor(level?: Level, category?: CategoryId): Course[] {
  return COURSES.filter(
    (c) => (level === undefined || c.level === level) && (category === undefined || c.category === category)
  );
}

/** Résumé d'un cours, sans le contenu détaillé (pour les listes). */
export function courseSummary(course: Course) {
  return {
    id: course.id,
    level: course.level,
    category: course.category,
    title: course.title,
    subtitle: course.subtitle,
    duration: course.duration,
    exerciseCount: course.exercises.length,
  };
}
