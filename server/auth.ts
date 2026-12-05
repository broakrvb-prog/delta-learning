import { randomBytes, scryptSync, timingSafeEqual } from 'node:crypto';
import type { NextFunction, Request, Response } from 'express';
import { getSession, type UserRow } from './db.js';

const KEY_LENGTH = 64;
export const SESSION_COOKIE = 'mf_session';
export const SESSION_MAX_AGE_MS = 30 * 24 * 60 * 60 * 1000;

export function hashPassword(password: string, salt = randomBytes(16).toString('hex')) {
  const hash = scryptSync(password, salt, KEY_LENGTH).toString('hex');
  return { hash, salt };
}

export function verifyPassword(password: string, hash: string, salt: string): boolean {
  const candidate = scryptSync(password, salt, KEY_LENGTH);
  const stored = Buffer.from(hash, 'hex');
  return stored.length === candidate.length && timingSafeEqual(stored, candidate);
}

export function newSessionToken(): string {
  return randomBytes(32).toString('hex');
}

declare global {
  // eslint-disable-next-line @typescript-eslint/no-namespace
  namespace Express {
    interface Request {
      user?: UserRow;
    }
  }
}

export function readSessionUser(req: Request): UserRow | undefined {
  const token = (req.cookies as Record<string, string> | undefined)?.[SESSION_COOKIE];
  if (!token) return undefined;
  const session = getSession(token);
  if (!session) return undefined;
  if (new Date(session.expires_at).getTime() < Date.now()) return undefined;
  return session.user;
}

/** Attache l'utilisateur si une session valide existe, sans bloquer la requête. */
export function attachUser(req: Request, _res: Response, next: NextFunction): void {
  req.user = readSessionUser(req);
  next();
}

export function requireAuth(req: Request, res: Response, next: NextFunction): void {
  if (!req.user) {
    res.status(401).json({ error: 'Connexion requise.' });
    return;
  }
  next();
}

export function publicUser(user: UserRow) {
  return { id: user.id, email: user.email, name: user.name, level: user.level, createdAt: user.created_at };
}
