import { COURSES, COURSE_MAP, EXERCISE_MAP } from './content/index.js';
import type { Course } from './content/types.js';
import { evaluate, formatNumber, gcd, MathParseError, solveEquation } from './math/parser.js';

export interface TutorReply {
  kind: 'greeting' | 'equation' | 'calculation' | 'percentage' | 'fraction' | 'course' | 'exercise' | 'fallback';
  message: string;
  steps: string[];
  suggestions: string[];
  courseId?: string;
}

const strip = (value: string) =>
  value
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');

const STOP_WORDS = new Set([
  'les', 'des', 'une', 'pour', 'que', 'qui', 'est', 'dans', 'avec', 'comment', 'pourquoi', 'quoi', 'quel',
  'quelle', 'mon', 'mes', 'ton', 'sur', 'pas', 'plus', 'moins', 'aide', 'aider', 'peux', 'explique', 'expliquer',
  'comprends', 'comprendre', 'exercice', 'exercices', 'cours', 'chapitre', 'maths', 'mathematiques', 'svp',
  'stp', 'merci', 'bonjour', 'salut', 'the', 'and',
]);

function polyToLatex(a: number, b: number, c: number): string {
  const parts: string[] = [];
  if (Math.abs(a) > 1e-10) parts.push(`${formatNumber(a)}x^2`);
  if (Math.abs(b) > 1e-10) parts.push(`${b > 0 && parts.length ? '+' : ''}${formatNumber(b)}x`);
  if (Math.abs(c) > 1e-10) parts.push(`${c > 0 && parts.length ? '+' : ''}${formatNumber(c)}`);
  if (!parts.length) return '0';
  return parts.join(' ');
}

function findCourse(message: string): Course | undefined {
  const tokens = strip(message)
    .replace(/[^a-z0-9\s]/g, ' ')
    .split(/\s+/)
    .filter((t) => t.length > 2 && !STOP_WORDS.has(t));
  if (!tokens.length) return undefined;

  let best: { course: Course; score: number } | undefined;
  for (const course of COURSES) {
    const haystack = strip(
      [
        course.title,
        course.subtitle,
        course.intro,
        ...course.objectives,
        ...course.keyPoints,
        ...course.formulas.map((f) => f.label),
        ...course.sections.flatMap((s) => [s.heading, ...s.body]),
      ].join(' ')
    );
    const title = strip(course.title + ' ' + course.subtitle);
    let score = 0;
    for (const token of tokens) {
      if (title.includes(token)) score += 4;
      if (haystack.includes(token)) score += 1;
    }
    if (score > 0 && (!best || score > best.score)) best = { course, score };
  }
  return best && best.score >= 4 ? best.course : undefined;
}

function courseAnswer(course: Course, message: string): TutorReply {
  const simpler = /plus simple|simple|pas compris|comprends pas|bloque/i.test(message);
  const formula = course.formulas[0];
  const keyPoint = course.keyPoints[0];
  const steps = simpler
    ? [
        `L’idée principale : ${course.objectives[0].toLowerCase()}.`,
        keyPoint,
        `Regarde l’exemple « ${course.examples[0]?.title ?? course.title} » dans le cours : chaque étape y est détaillée.`,
      ]
    : course.keyPoints.slice(0, 3);

  return {
    kind: 'course',
    courseId: course.id,
    message:
      `**${course.title}** — ${course.subtitle}. ${course.intro}` +
      (formula ? `\n\nFormule à retenir : $${formula.latex}$` : ''),
    steps,
    suggestions: [
      `Donne-moi un exemple sur : ${course.title.toLowerCase()}`,
      'Explique-moi cette notion plus simplement',
      'Propose-moi un exercice sur ce chapitre',
    ],
  };
}

function exerciseAnswer(exerciseId: string, message: string): TutorReply | undefined {
  const exercise = EXERCISE_MAP.get(exerciseId);
  if (!exercise) return undefined;
  const wantsSolution = /solution|réponse|reponse|corrige|correction/i.test(message);
  const steps = wantsSolution
    ? exercise.solution
    : [
        exercise.hint,
        'Écris ce que tu sais, puis ce que tu cherches.',
        'Essaie une étape, je te dirai si la piste est bonne — sans te donner la réponse tout de suite.',
      ];
  return {
    kind: 'exercise',
    courseId: exercise.courseId,
    message: wantsSolution
      ? 'Voici la correction détaillée. Lis chaque étape et refais-la ensuite sans regarder.'
      : 'Je ne vais pas donner la réponse directement : avançons ensemble, étape par étape.',
    steps,
    suggestions: [
      'Explique-moi la première étape',
      'Donne-moi un indice supplémentaire',
      'Montre-moi une solution détaillée',
    ],
  };
}

function equationAnswer(equation: string): TutorReply | undefined {
  try {
    const solution = solveEquation(equation);
    const { kind, a, b, c, discriminant, roots } = solution;
    if (kind === 'identity') {
      return {
        kind: 'equation',
        message: 'Cette équation est toujours vraie : tous les nombres réels sont solutions.',
        steps: ['Les deux membres sont égaux quelle que soit la valeur de $x$.'],
        suggestions: ['Résous 2x + 3 = 7', 'Explique-moi les équations du premier degré'],
      };
    }
    if (kind === 'contradiction') {
      return {
        kind: 'equation',
        message: 'Cette équation n’a aucune solution : les deux membres ne peuvent jamais être égaux.',
        steps: ['En simplifiant, on obtient une égalité fausse, par exemple $0 = 5$.'],
        suggestions: ['Résous 2x + 3 = 2x + 5', 'Explique-moi les équations impossibles'],
      };
    }

    if (kind === 'linear') {
      const left = `$${polyToLatex(0, b, c)} = 0$`;
      return {
        kind: 'equation',
        message: `Résolvons $${equation.replace(/×/g, '\\times')}$. On se ramène à une équation du premier degré.`,
        steps: [
          `On rassemble tout d’un côté : ${left}.`,
          `On isole $x$ : $${formatNumber(b)}x = ${formatNumber(-c)}$.`,
          `On divise par $${formatNumber(b)}$ : $x = ${formatNumber(roots[0])}$.`,
          `Vérification : en remplaçant $x$ par $${formatNumber(roots[0])}$, les deux membres sont bien égaux.`,
        ],
        suggestions: ['Vérifie ma réponse : x = ' + formatNumber(roots[0]), 'Donne-moi un autre exemple', 'Explique-moi la méthode de résolution'],
      };
    }

    const deltaText = `$\\Delta = b^2 - 4ac = ${formatNumber(discriminant ?? 0)}$`;
    if (!roots.length) {
      return {
        kind: 'equation',
        message: `C’est une équation du second degré. ${deltaText} est négatif : elle n’a pas de solution réelle.`,
        steps: [
          `On identifie $a = ${formatNumber(a)}$, $b = ${formatNumber(b)}$, $c = ${formatNumber(c)}$.`,
          `On calcule $\\Delta = ${formatNumber(discriminant ?? 0)}$.`,
          'Comme $\\Delta < 0$, la parabole ne coupe pas l’axe des abscisses : aucune solution réelle.',
        ],
        suggestions: ['Explique-moi le discriminant', 'Résous x² - 5x + 6 = 0', 'Donne-moi un exemple avec deux solutions'],
      };
    }
    if (roots.length === 1) {
      return {
        kind: 'equation',
        message: `Équation du second degré avec $\\Delta = 0$ : une solution double.`,
        steps: [
          `$a = ${formatNumber(a)}$, $b = ${formatNumber(b)}$, $c = ${formatNumber(c)}$.`,
          `${deltaText}.`,
          `Solution double : $x = -\\frac{b}{2a} = ${formatNumber(roots[0])}$.`,
        ],
        suggestions: ['Explique-moi le discriminant', 'Résous x² - 5x + 6 = 0'],
      };
    }
    const [r1, r2] = roots;
    return {
      kind: 'equation',
      message: `C’est une équation du second degré. ${deltaText} > 0 : elle a deux solutions.`,
      steps: [
        `On identifie $a = ${formatNumber(a)}$, $b = ${formatNumber(b)}$, $c = ${formatNumber(c)}$.`,
        `On calcule $\\Delta = ${formatNumber(discriminant ?? 0)}$.`,
        `$x_1 = \\frac{-b - \\sqrt{\\Delta}}{2a} = ${formatNumber(r1)}$ et $x_2 = \\frac{-b + \\sqrt{\\Delta}}{2a} = ${formatNumber(r2)}$.`,
        `On vérifie avec la somme : $x_1 + x_2 = ${formatNumber(r1 + r2)}$, ce qui vaut bien $-\\frac{b}{a}$.`,
      ],
      suggestions: ['Explique-moi le discriminant', 'Donne-moi un autre exemple', 'Comment vérifier mes solutions ?'],
    };
  } catch (error) {
    if (error instanceof MathParseError) return undefined;
    throw error;
  }
}

function percentageAnswer(match: RegExpMatchArray): TutorReply {
  const rate = Number(match[1].replace(',', '.'));
  const total = Number(match[2].replace(',', '.'));
  const result = (rate / 100) * total;
  return {
    kind: 'percentage',
    message: `${match[1]} % de ${match[2]}, c’est ${formatNumber(result)}.`,
    steps: [
      `Un pourcentage est une fraction sur 100 : $${match[1]}\\,\\% = \\frac{${match[1]}}{100}$.`,
      `On multiplie : $\\frac{${match[1]}}{100} \\times ${match[2]} = ${formatNumber(result)}$.`,
      'Pour une hausse de ce pourcentage, on multiplierait par $1 + \\frac{t}{100}$.',
    ],
    suggestions: ['Calcule une hausse de 20 % puis une baisse de 20 %', 'Explique-moi les pourcentages'],
  };
}

function fractionAnswer(match: RegExpMatchArray): TutorReply {
  const [n1, d1, op, n2, d2] = [Number(match[1]), Number(match[2]), match[3], Number(match[4]), Number(match[5])];
  if (d1 === 0 || d2 === 0) {
    return {
      kind: 'fraction',
      message: 'Attention : un dénominateur ne peut pas être nul.',
      steps: ['On ne divise jamais par zéro.'],
      suggestions: ['Explique-moi les fractions'],
    };
  }
  let num: number;
  let den: number;
  const steps: string[] = [];
  if (op === '+' || op === '-') {
    den = d1 * d2;
    num = op === '+' ? n1 * d2 + n2 * d1 : n1 * d2 - n2 * d1;
    steps.push(`On met au même dénominateur : $\\frac{${n1}}{${d1}} ${op === '-' ? '-' : '+'} \\frac{${n2}}{${d2}} = \\frac{${n1 * d2} ${op} ${n2 * d1}}{${den}}$.`);
  } else if (op === '*') {
    num = n1 * n2;
    den = d1 * d2;
    steps.push('On multiplie les numérateurs entre eux et les dénominateurs entre eux.');
  } else {
    num = n1 * d2;
    den = d1 * n2;
    steps.push(`Diviser revient à multiplier par l’inverse : $\\frac{${n1}}{${d1}} \\times \\frac{${d2}}{${n2}}$.`);
  }
  if (den === 0) {
    return { kind: 'fraction', message: 'Division par zéro impossible.', steps: ['Le dénominateur serait nul.'], suggestions: [] };
  }
  steps.push(`On obtient $\\frac{${num}}{${den}}$.`);
  const divisor = gcd(num, den) || 1;
  const sn = num / divisor;
  const sd = den / divisor;
  if (divisor !== 1) steps.push(`On simplifie par $${divisor}$ : $\\frac{${sn}}{${sd}}$.`);
  return {
    kind: 'fraction',
    message: `Résultat : $\\frac{${sn}}{${sd}}$.`,
    steps,
    suggestions: ['Donne-moi un autre calcul de fractions', 'Explique-moi la simplification'],
  };
}

function calculationAnswer(expression: string): TutorReply | undefined {
  try {
    const value = evaluate(expression);
    return {
      kind: 'calculation',
      message: `$${expression.replace(/\*/g, ' \\times ')}$ = **${formatNumber(value)}**.`,
      steps: [
        'Je respecte les priorités : parenthèses, puissances, puis multiplications et divisions, enfin additions et soustractions.',
        `Résultat : ${formatNumber(value)}.`,
      ],
      suggestions: ['Vérifie mon calcul : ' + expression + ' = ' + formatNumber(value + 1), 'Propose-moi un calcul plus difficile'],
    };
  } catch {
    return undefined;
  }
}

export function answerQuestion(input: { message: string; courseId?: string; exerciseId?: string }): TutorReply {
  const message = (input.message ?? '').trim();
  if (!message) {
    return {
      kind: 'fallback',
      message: 'Pose-moi une question de maths : une équation, un calcul, un pourcentage, ou demande-moi d’expliquer un chapitre.',
      steps: ['Par exemple : « Résous 2x + 3 = 11 » ou « explique-moi le théorème de Pythagore ».'],
      suggestions: ['Explique-moi les fractions', 'Résous 2x + 3 = 11', 'Calcule 15 % de 80'],
    };
  }

  if (/^(bonjour|salut|coucou|hello|bonsoir)\b/i.test(message) && message.length < 30) {
    return {
      kind: 'greeting',
      message: 'Bonjour ! Je suis ton assistant IA en maths. On travaille sur quoi aujourd’hui ?',
      steps: ['Je peux expliquer une notion, vérifier un calcul ou t’aider à démarrer un exercice.'],
      suggestions: ['Explique-moi les équations du second degré', 'Calcule 3/4 + 1/2', 'Aide-moi avec un exercice'],
    };
  }

  if (input.exerciseId && /aide|indice|bloqu|commence|comment faire|solution|réponse|reponse|vérifi|verifi/i.test(message)) {
    const reply = exerciseAnswer(input.exerciseId, message);
    if (reply) return reply;
  }

  const percentage = message.match(/(\d+(?:[.,]\d+)?)\s*%\s*(?:de|du|des|d')\s*(\d+(?:[.,]\d+)?)/i);
  if (percentage) return percentageAnswer(percentage);

  const fraction = message.match(/(-?\d+)\s*\/\s*(\d+)\s*([+\-*/])\s*(-?\d+)\s*\/\s*(\d+)/);
  if (fraction) return fractionAnswer(fraction);

  const equationCandidate = message
    .replace(/[?!;]/g, '')
    .replace(/^(résous|resous|résoudre|resoudre|vérifie|verifie|calcule)\s*/i, '')
    .replace(/^(l'équation|l’équation|l'equation|l’equation)\s*/i, '')
    .replace(/(?:les?\s+)?(?:étapes?|etapes?)\s+par\s+(?:étapes?|etapes?)/gi, ' ')
    .replace(/pas\s+à\s+pas|pas\s+a\s+pas/gi, ' ')
    .replace(/(?:en\s+détaillant|en\s+detallant|s'?il\s+te\s+pla[iî]t|\bstp\b|\bsvp\b|\bmerci\b)/gi, ' ')
    .trim()
    .replace(/[.,;:\s]+$/, '');
  if (/=/.test(equationCandidate) && /[xX]/.test(equationCandidate) && /^[0-9xX+\-*/^().,=×÷²³\s]+$/.test(equationCandidate)) {
    const reply = equationAnswer(equationCandidate.replace(/\s+/g, ''));
    if (reply) return reply;
  }

  if (/^[0-9+\-*/^().,×÷²³\s]+$/.test(message) && /\d/.test(message)) {
    const reply = calculationAnswer(message);
    if (reply) return reply;
  }

  if (input.courseId && /plus simple|pas compris|comprends pas|explique/i.test(message)) {
    const course = COURSE_MAP.get(input.courseId);
    if (course) return courseAnswer(course, message);
  }

  const course = findCourse(message);
  if (course) return courseAnswer(course, message);

  return {
    kind: 'fallback',
    message:
      'Je n’ai pas reconnu de notion précise. Je peux t’expliquer un chapitre du programme, vérifier un calcul, résoudre une équation ou t’aider à démarrer un exercice.',
    steps: [
      'Essaie par exemple : « explique-moi les puissances », « résous 3x - 4 = 8 » ou « combien font 12 % de 250 ? ».',
    ],
    suggestions: ['Explique-moi les fractions', 'Résous 3x - 4 = 8', 'Combien font 12 % de 250 ?'],
  };
}
