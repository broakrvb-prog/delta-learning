/**
 * Petit analyseur d'expressions mathématiques (sans eval) :
 * nombres, x, + - * / ^, parenthèses. Sert à l’assistant IA
 * pour vérifier un calcul ou résoudre une équation simple.
 */

type Token = { type: 'number'; value: number } | { type: 'x' } | { type: 'op'; value: string } | { type: 'paren'; value: '(' | ')' };

export class MathParseError extends Error {}

function tokenize(input: string): Token[] {
  const src = input
    .replace(/\s+/g, '')
    .replace(/,/g, '.')
    .replace(/[×·]/g, '*')
    .replace(/÷/g, '/')
    .replace(/−/g, '-')
    .replace(/²/g, '^2')
    .replace(/³/g, '^3');
  const tokens: Token[] = [];
  let i = 0;
  while (i < src.length) {
    const ch = src[i];
    if (/[0-9.]/.test(ch)) {
      let num = '';
      while (i < src.length && /[0-9.]/.test(src[i])) num += src[i++];
      if ((num.match(/\./g) ?? []).length > 1 || num === '.') throw new MathParseError(`Nombre invalide : ${num}`);
      tokens.push({ type: 'number', value: Number(num) });
      continue;
    }
    if (ch === 'x' || ch === 'X') {
      tokens.push({ type: 'x' });
      i++;
      continue;
    }
    if ('+-*/^'.includes(ch)) {
      tokens.push({ type: 'op', value: ch });
      i++;
      continue;
    }
    if (ch === '(' || ch === ')') {
      tokens.push({ type: 'paren', value: ch });
      i++;
      continue;
    }
    throw new MathParseError(`Caractère inattendu : ${ch}`);
  }
  return tokens;
}

/** Évalue l'expression pour une valeur donnée de x. */
export function evaluate(expression: string, x = 0): number {
  const tokens = tokenize(expression);
  let pos = 0;

  const peek = () => tokens[pos];

  function parsePrimary(): number {
    const token = peek();
    if (!token) throw new MathParseError('Expression incomplète.');
    if (token.type === 'number') {
      pos++;
      return token.value;
    }
    if (token.type === 'x') {
      pos++;
      return x;
    }
    if (token.type === 'op' && (token.value === '-' || token.value === '+')) {
      pos++;
      const value = parsePrimary();
      return token.value === '-' ? -value : value;
    }
    if (token.type === 'paren' && token.value === '(') {
      pos++;
      const value = parseSum();
      const closing = peek();
      if (!closing || closing.type !== 'paren' || closing.value !== ')') throw new MathParseError('Parenthèse fermante manquante.');
      pos++;
      return value;
    }
    throw new MathParseError('Expression invalide.');
  }

  function parsePower(): number {
    const base = parsePrimary();
    const token = peek();
    if (token && token.type === 'op' && token.value === '^') {
      pos++;
      const exponent = parsePower();
      return Math.pow(base, exponent);
    }
    return base;
  }

  function parseProduct(): number {
    let value = parsePower();
    for (;;) {
      const token = peek();
      if (token && token.type === 'op' && (token.value === '*' || token.value === '/')) {
        pos++;
        const right = parsePower();
        value = token.value === '*' ? value * right : value / right;
      } else if (token && (token.type === 'number' || token.type === 'x' || (token.type === 'paren' && token.value === '('))) {
        // multiplication implicite : 2x, 3(x+1)
        value *= parsePower();
      } else {
        return value;
      }
    }
  }

  function parseSum(): number {
    let value = parseProduct();
    for (;;) {
      const token = peek();
      if (token && token.type === 'op' && (token.value === '+' || token.value === '-')) {
        pos++;
        const right = parseProduct();
        value = token.value === '+' ? value + right : value - right;
      } else {
        return value;
      }
    }
  }

  const result = parseSum();
  if (pos !== tokens.length) throw new MathParseError('Expression invalide.');
  if (!Number.isFinite(result)) throw new MathParseError('Résultat non défini.');
  return result;
}

export function formatNumber(value: number): string {
  if (Number.isInteger(value)) return String(value);
  const rounded = Math.round(value * 1e6) / 1e6;
  return String(rounded).replace('.', ',');
}

export interface PolynomialSolution {
  kind: 'linear' | 'quadratic' | 'identity' | 'contradiction';
  a: number;
  b: number;
  c: number;
  roots: number[];
  discriminant?: number;
}

/** Résout gauche = droite en supposant un polynôme de degré ≤ 2. */
export function solveEquation(input: string): PolynomialSolution {
  const parts = input.split('=');
  if (parts.length !== 2) throw new MathParseError('Il faut exactement un signe =.');
  const [left, right] = parts;
  const f = (x: number) => evaluate(left, x) - evaluate(right, x);
  const f0 = f(0);
  const f1 = f(1);
  const fm1 = f(-1);
  const a = (f1 + fm1) / 2 - f0;
  const b = (f1 - fm1) / 2;
  const c = f0;

  if (Math.abs(a) < 1e-10) {
    if (Math.abs(b) < 1e-10) {
      return { kind: Math.abs(c) < 1e-10 ? 'identity' : 'contradiction', a, b, c, roots: [] };
    }
    return { kind: 'linear', a, b, c, roots: [-c / b] };
  }

  const discriminant = b * b - 4 * a * c;
  if (discriminant < -1e-10) {
    return { kind: 'quadratic', a, b, c, roots: [], discriminant };
  }
  const sqrt = Math.sqrt(Math.max(discriminant, 0));
  const roots =
    Math.abs(discriminant) < 1e-10
      ? [-b / (2 * a)]
      : [(-b - sqrt) / (2 * a), (-b + sqrt) / (2 * a)];
  return { kind: 'quadratic', a, b, c, roots: roots.sort((p, q) => p - q), discriminant };
}

export function gcd(a: number, b: number): number {
  let x = Math.abs(a);
  let y = Math.abs(b);
  while (y > 1e-9) {
    const rest = x % y;
    x = y;
    y = rest;
  }
  return x;
}
