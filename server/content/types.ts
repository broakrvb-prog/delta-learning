export type Level = 1 | 2 | 3 | 4 | 5 | 6;

export type CategoryId =
  | 'algebre'
  | 'geometrie'
  | 'fractions'
  | 'equations'
  | 'fonctions'
  | 'pourcentages'
  | 'proportionnalite'
  | 'puissances'
  | 'racines'
  | 'statistiques'
  | 'probabilites'
  | 'trigonometrie';

export type Difficulty = 'facile' | 'moyen' | 'difficile';

export type FigureSpec =
  | { kind: 'triangle'; left: string; bottom: string; right: string; angle?: boolean; caption?: string }
  | { kind: 'rectangle'; width: string; height: string; caption?: string }
  | { kind: 'circle'; radius: string; caption?: string }
  | { kind: 'parabola'; a: number; b: number; c: number; caption?: string }
  | { kind: 'bars'; values: { label: string; value: number }[]; unit?: string; caption?: string }
  | { kind: 'fractionbar'; numerator: number; denominator: number; parts?: number; filled?: number; caption?: string }
  | { kind: 'numberline'; min: number; max: number; marks: { value: number; label?: string }[]; caption?: string }
  | { kind: 'righttriangle'; horizontal: string; vertical: string; hypotenuse: string; caption?: string };

export interface ExampleStep {
  text: string;
}

export interface CourseExample {
  title: string;
  steps: ExampleStep[];
}

export interface CourseSection {
  heading: string;
  body: string[];
}

interface ExerciseBase {
  id: string;
  difficulty: Difficulty;
  prompt: string;
  hint: string;
  solution: string[];
  figure?: FigureSpec;
  points?: number;
}

export interface McqExercise extends ExerciseBase {
  type: 'qcm';
  choices: string[];
  correctIndex: number;
}

export interface InputExercise extends ExerciseBase {
  type: 'saisie';
  answer: string;
  accept?: string[];
  placeholder?: string;
  unit?: string;
}

export interface NumericExercise extends ExerciseBase {
  type: 'calcul';
  answer: number;
  tolerance?: number;
  placeholder?: string;
  unit?: string;
}

export type Exercise = McqExercise | InputExercise | NumericExercise;

export interface Course {
  id: string;
  level: Level;
  category: CategoryId;
  title: string;
  subtitle: string;
  duration: number;
  intro: string;
  objectives: string[];
  sections: CourseSection[];
  formulas: { label: string; latex: string }[];
  examples: CourseExample[];
  keyPoints: string[];
  figure?: FigureSpec;
  exercises: Exercise[];
}

export const DIFFICULTY_LABELS: Record<Difficulty, string> = {
  facile: 'Facile',
  moyen: 'Moyen',
  difficile: 'Difficile',
};

export const POINTS_BY_DIFFICULTY: Record<Difficulty, number> = {
  facile: 10,
  moyen: 15,
  difficile: 25,
};
