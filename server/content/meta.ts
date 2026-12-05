import type { CategoryId, Level } from './types.js';

export interface LevelInfo {
  level: Level;
  label: string;
  short: string;
  age: string;
  tagline: string;
  description: string;
}

export const LEVELS: LevelInfo[] = [
  {
    level: 1,
    label: '1re secondaire',
    short: '1re',
    age: '12 – 13 ans',
    tagline: 'Les bases solides',
    description:
      "Fractions, nombres relatifs, proportionnalité et premières figures : on consolide les fondations du calcul et du raisonnement.",
  },
  {
    level: 2,
    label: '2e secondaire',
    short: '2e',
    age: '13 – 14 ans',
    tagline: 'Calculer avec méthode',
    description:
      "Puissances, racines carrées, équations du premier degré et aires : on apprend à structurer ses calculs.",
  },
  {
    level: 3,
    label: '3e secondaire',
    short: '3e',
    age: '14 – 15 ans',
    tagline: 'Algèbre et géométrie',
    description:
      "Développer, factoriser, appliquer Pythagore et Thalès, découvrir les fonctions linéaires et les probabilités.",
  },
  {
    level: 4,
    label: '4e secondaire',
    short: '4e',
    age: '15 – 16 ans',
    tagline: 'Modéliser le réel',
    description:
      "Fonctions affines, trigonométrie du triangle rectangle, statistiques et identités remarquables.",
  },
  {
    level: 5,
    label: '5e secondaire',
    short: '5e',
    age: '16 – 17 ans',
    tagline: 'Vers l’analyse',
    description:
      "Second degré, fonctions quadratiques, trigonométrie du cercle et probabilités composées.",
  },
  {
    level: 6,
    label: '6e secondaire',
    short: '6e',
    age: '17 – 18 ans',
    tagline: 'Préparer le supérieur',
    description:
      "Exponentielles, logarithmes, suites, probabilités conditionnelles et statistiques à deux variables.",
  },
];

export interface CategoryInfo {
  id: CategoryId;
  label: string;
  icon: string;
  color: string;
  description: string;
}

export const CATEGORIES: CategoryInfo[] = [
  { id: 'algebre', label: 'Algèbre', icon: '🧮', color: '#6366f1', description: 'Expressions littérales, développement et factorisation.' },
  { id: 'geometrie', label: 'Géométrie', icon: '📐', color: '#0ea5e9', description: 'Figures, aires, volumes, Pythagore et Thalès.' },
  { id: 'fractions', label: 'Fractions', icon: '➗', color: '#8b5cf6', description: 'Comparer, additionner et multiplier des fractions.' },
  { id: 'equations', label: 'Équations', icon: '⚖️', color: '#2563eb', description: 'Résoudre des équations et des problèmes.' },
  { id: 'fonctions', label: 'Fonctions', icon: '📈', color: '#7c3aed', description: 'Linéaire, affine, quadratique, exponentielle, logarithme.' },
  { id: 'pourcentages', label: 'Pourcentages', icon: '💯', color: '#4f46e5', description: 'Calculer une remise, une augmentation, une variation.' },
  { id: 'proportionnalite', label: 'Proportionnalité', icon: '🔁', color: '#0284c7', description: 'Tableaux, produit en croix et échelles.' },
  { id: 'puissances', label: 'Puissances', icon: '⏫', color: '#9333ea', description: 'Règles de calcul et notation scientifique.' },
  { id: 'racines', label: 'Racines carrées', icon: '√', color: '#6d28d9', description: 'Simplifier et encadrer des racines carrées.' },
  { id: 'statistiques', label: 'Statistiques', icon: '📊', color: '#0369a1', description: 'Moyenne, médiane, étendue et graphiques.' },
  { id: 'probabilites', label: 'Probabilités', icon: '🎲', color: '#5b21b6', description: 'Calculer une probabilité et dénombrer.' },
  { id: 'trigonometrie', label: 'Trigonométrie', icon: '📏', color: '#1d4ed8', description: 'Cosinus, sinus, tangente et cercle trigonométrique.' },
];

export const LEVEL_MAP = new Map(LEVELS.map((l) => [l.level, l]));
export const CATEGORY_MAP = new Map(CATEGORIES.map((c) => [c.id, c]));

export function levelLabel(level: number): string {
  return LEVEL_MAP.get(level as Level)?.label ?? `${level}e secondaire`;
}
