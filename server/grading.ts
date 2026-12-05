import type { Exercise } from './content/types.js';
import type { ExerciseWithContext } from './content/index.js';

/** Retire ce qui ne doit pas être envoyé au navigateur avant la réponse. */
export function publicExercise(e: ExerciseWithContext) {
  const clone = { ...(e as unknown as Record<string, unknown>) };
  delete clone.answer;
  delete clone.accept;
  delete clone.correctIndex;
  delete clone.solution;
  delete clone.tolerance;
  return clone;
}

export function normalizeText(value: string): string {
  return value
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/²/g, '^2')
    .replace(/³/g, '^3')
    .replace(/[×·]/g, '*')
    .replace(/÷/g, '/')
    .replace(/,/g, '.')
    .replace(/\s+/g, '')
    .replace(/^\+/, '');
}

/** Interprète "3/4", "0,75", "12" … Renvoie NaN si ce n'est pas un nombre. */
export function parseNumber(value: string): number {
  const cleaned = normalizeText(value)
    .replace(/[€%°]/g, '')
    .replace(/^x=?/, '')
    .replace(/^-?\d+\.0+$/, (m) => String(parseFloat(m)));
  if (cleaned === '') return Number.NaN;
  const fraction = /^(-?\d+(?:\.\d+)?)\/(-?\d+(?:\.\d+)?)$/.exec(cleaned);
  if (fraction) return Number(fraction[1]) / Number(fraction[2]);
  if (!/^-?\d*\.?\d+$/.test(cleaned)) return Number.NaN;
  return Number(cleaned);
}

function closeEnough(given: number, expected: number, tolerance?: number): boolean {
  if (!Number.isFinite(given)) return false;
  const limit = tolerance ?? Math.max(1e-6, Math.abs(expected) * 1e-6);
  return Math.abs(given - expected) <= limit;
}

export function isCorrect(exercise: Exercise, rawAnswer: unknown): boolean {
  if (exercise.type === 'qcm') {
    return Number(rawAnswer) === exercise.correctIndex;
  }
  if (exercise.type === 'calcul') {
    const given = typeof rawAnswer === 'number' ? rawAnswer : parseNumber(String(rawAnswer ?? ''));
    return closeEnough(given, exercise.answer, exercise.tolerance);
  }
  const given = normalizeText(String(rawAnswer ?? ''));
  if (!given) return false;
  const candidates = [exercise.answer, ...(exercise.accept ?? [])].map(normalizeText);
  if (candidates.includes(given)) return true;
  const asNumber = parseNumber(given);
  if (Number.isFinite(asNumber)) {
    return candidates.some((c) => {
      const n = parseNumber(c);
      return Number.isFinite(n) && closeEnough(asNumber, n, 1e-9);
    });
  }
  return false;
}

export function pointsFor(difficulty: string): number {
  if (difficulty === 'difficile') return 25;
  if (difficulty === 'moyen') return 15;
  return 10;
}
