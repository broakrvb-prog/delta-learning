export type Level = 1 | 2 | 3 | 4 | 5 | 6;
export type Difficulty = 'facile' | 'moyen' | 'difficile';
export type CategoryId =
  | 'algebre' | 'geometrie' | 'fractions' | 'equations' | 'fonctions' | 'pourcentages'
  | 'proportionnalite' | 'puissances' | 'racines' | 'statistiques' | 'probabilites' | 'trigonometrie';

export type FigureSpec =
  | { kind: 'triangle'; left: string; bottom: string; right: string; angle?: boolean; caption?: string }
  | { kind: 'rectangle'; width: string; height: string; caption?: string }
  | { kind: 'circle'; radius: string; caption?: string }
  | { kind: 'parabola'; a: number; b: number; c: number; caption?: string }
  | { kind: 'bars'; values: { label: string; value: number }[]; unit?: string; caption?: string }
  | { kind: 'fractionbar'; numerator: number; denominator: number; parts?: number; filled?: number; caption?: string }
  | { kind: 'numberline'; min: number; max: number; marks: { value: number; label?: string }[]; caption?: string }
  | { kind: 'righttriangle'; horizontal: string; vertical: string; hypotenuse: string; caption?: string };

export interface User {
  id: number;
  email: string;
  name: string;
  level: Level;
  createdAt: string;
}

export interface LevelInfo {
  level: Level;
  label: string;
  short: string;
  age: string;
  tagline: string;
  description: string;
  courseCount: number;
  exerciseCount: number;
}

export interface CategoryInfo {
  id: CategoryId;
  label: string;
  icon: string;
  color: string;
  description: string;
  courseCount: number;
}

export interface Meta {
  levels: LevelInfo[];
  categories: CategoryInfo[];
  totals: { courses: number; exercises: number };
}

export interface CourseSummary {
  id: string;
  level: Level;
  category: CategoryId;
  title: string;
  subtitle: string;
  duration: number;
  exerciseCount: number;
}

export interface ExercisePublic {
  id: string;
  type: 'qcm' | 'saisie' | 'calcul';
  difficulty: Difficulty;
  prompt: string;
  hint: string;
  choices?: string[];
  placeholder?: string;
  unit?: string;
  figure?: FigureSpec;
  courseId: string;
  courseTitle: string;
  level: Level;
  category: CategoryId;
}

export interface Course extends CourseSummary {
  intro: string;
  objectives: string[];
  sections: { heading: string; body: string[] }[];
  formulas: { label: string; latex: string }[];
  examples: { title: string; steps: { text: string }[] }[];
  keyPoints: string[];
  figure?: FigureSpec;
  exercises: ExercisePublic[];
}

export interface AttemptResult {
  correct: boolean;
  correctIndex?: number;
  correctAnswer: string;
  solution: string[];
  points: number;
  saved: boolean;
}

export interface CourseProgress {
  id: string;
  level: Level;
  category: CategoryId;
  title: string;
  subtitle: string;
  duration: number;
  exerciseCount: number;
}

export interface Badge {
  id: string;
  label: string;
  description: string;
  earned: boolean;
}

export interface ProgressData {
  user: { id: number; name: string; level: Level; levelLabel?: string };
  stats: {
    exercisesDone: number;
    correctAnswers: number;
    accuracy: number;
    points: number;
    coursesStarted: number;
    coursesMastered: number;
    totalCourses: number;
    streak: number;
  };
  mastered: CourseProgress[];
  toReview: CourseProgress[];
  categories: {
    id: CategoryId;
    label: string;
    color: string;
    attempts: number;
    correct: number;
    accuracy: number;
    exercisesValidated: number;
  }[];
  badges: Badge[];
  exams: { id: number; score: number; correctCount: number; questionCount: number; createdAt: string }[];
  favorites: CourseProgress[];
  recentAttempts: {
    id: number;
    exerciseId: string;
    courseId: string;
    courseTitle: string;
    prompt: string;
    correct: boolean;
    difficulty: Difficulty;
    createdAt: string;
  }[];
}

export interface ExamQuestion extends ExercisePublic {}

export interface ExamConfig {
  level: Level;
  categories: CategoryId[];
  difficulty: string;
  durationMinutes: number;
}

export interface ExamPayload {
  exam: {
    level: Level;
    categories: CategoryId[];
    difficulty: string;
    durationMinutes: number;
    questions: ExamQuestion[];
  };
}

export interface ExamDetail {
  exerciseId: string;
  prompt: string;
  courseId?: string;
  courseTitle?: string;
  difficulty: Difficulty;
  correct: boolean;
  givenAnswer: string;
  correctAnswer: string;
  correctIndex?: number;
  solution: string[];
}

export interface ExamResult {
  score: number;
  correctCount: number;
  total: number;
  details: ExamDetail[];
  examId?: number;
  saved: boolean;
}

export interface TutorReply {
  kind: string;
  message: string;
  steps: string[];
  suggestions: string[];
  courseId?: string;
}
