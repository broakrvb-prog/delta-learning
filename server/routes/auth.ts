import { Router } from 'express';
import type { Response } from 'express';
import {
  createSession,
  createUser,
  deleteSession,
  getUserByEmail,
  getUserById,
  purgeExpiredSessions,
  updateUserLevel,
} from '../db.js';
import {
  hashPassword,
  newSessionToken,
  publicUser,
  requireAuth,
  SESSION_COOKIE,
  SESSION_MAX_AGE_MS,
  verifyPassword,
} from '../auth.js';
import { rateLimit } from '../rateLimit.js';
import { db } from '../db.js';

export const authRouter = Router();

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i;
const LEVELS = [1, 2, 3, 4, 5, 6];

function setSessionCookie(res: Response, token: string): void {
  res.cookie(SESSION_COOKIE, token, {
    httpOnly: true,
    sameSite: 'lax',
    secure: process.env.COOKIE_SECURE === 'true',
    maxAge: SESSION_MAX_AGE_MS,
    path: '/',
  });
}

function startSession(res: Response, userId: number): void {
  const token = newSessionToken();
  createSession(token, userId, new Date(Date.now() + SESSION_MAX_AGE_MS).toISOString());
  setSessionCookie(res, token);
}

authRouter.post('/auth/register', rateLimit({ windowMs: 15 * 60_000, max: 20 }), (req, res) => {
  const name = String(req.body?.name ?? '').trim();
  const email = String(req.body?.email ?? '').trim().toLowerCase();
  const password = String(req.body?.password ?? '');
  const level = Number(req.body?.level ?? 3);

  if (name.length < 2 || name.length > 40) {
    res.status(400).json({ error: 'Le prénom doit contenir entre 2 et 40 caractères.' });
    return;
  }
  if (!EMAIL_RE.test(email)) {
    res.status(400).json({ error: 'Adresse e-mail invalide.' });
    return;
  }
  if (password.length < 8) {
    res.status(400).json({ error: 'Le mot de passe doit contenir au moins 8 caractères.' });
    return;
  }
  if (password.length > 200) {
    res.status(400).json({ error: 'Le mot de passe est trop long.' });
    return;
  }
  if (!LEVELS.includes(level)) {
    res.status(400).json({ error: 'Niveau scolaire invalide.' });
    return;
  }
  if (getUserByEmail(email)) {
    res.status(409).json({ error: 'Un compte existe déjà avec cette adresse e-mail.' });
    return;
  }

  const { hash, salt } = hashPassword(password);
  const user = createUser(email, name, hash, salt, level);
  startSession(res, user.id);
  purgeExpiredSessions();
  res.status(201).json({ user: publicUser(user) });
});

authRouter.post('/auth/login', rateLimit({ windowMs: 10 * 60_000, max: 30 }), (req, res) => {
  const email = String(req.body?.email ?? '').trim().toLowerCase();
  const password = String(req.body?.password ?? '');
  const user = getUserByEmail(email);
  if (!user || !verifyPassword(password, user.password_hash, user.salt)) {
    res.status(401).json({ error: 'E-mail ou mot de passe incorrect.' });
    return;
  }
  startSession(res, user.id);
  res.json({ user: publicUser(user) });
});

authRouter.post('/auth/logout', (req, res) => {
  const token = (req.cookies as Record<string, string> | undefined)?.[SESSION_COOKIE];
  if (token) deleteSession(token);
  res.clearCookie(SESSION_COOKIE, { path: '/' });
  res.json({ ok: true });
});

authRouter.get('/auth/me', (req, res) => {
  if (!req.user) {
    res.json({ user: null });
    return;
  }
  res.json({ user: publicUser(req.user) });
});

authRouter.patch('/me', requireAuth, (req, res) => {
  const userId = req.user!.id;
  const name = req.body?.name;
  const level = req.body?.level;
  if (name !== undefined) {
    const clean = String(name).trim();
    if (clean.length < 2 || clean.length > 40) {
      res.status(400).json({ error: 'Le prénom doit contenir entre 2 et 40 caractères.' });
      return;
    }
    db.prepare('UPDATE users SET name = ? WHERE id = ?').run(clean, userId);
  }
  if (level !== undefined) {
    const value = Number(level);
    if (!LEVELS.includes(value)) {
      res.status(400).json({ error: 'Niveau scolaire invalide.' });
      return;
    }
    updateUserLevel(userId, value);
  }
  const updated = getUserById(userId)!;
  res.json({ user: publicUser(updated) });
});
