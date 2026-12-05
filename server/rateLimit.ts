import type { NextFunction, Request, Response } from 'express';

interface Entry {
  count: number;
  resetAt: number;
}

/** Limiteur simple en mémoire : suffisant pour une instance unique. */
export function rateLimit(options: { windowMs: number; max: number; message?: string }) {
  const hits = new Map<string, Entry>();

  return (req: Request, res: Response, next: NextFunction): void => {
    const key = `${req.ip ?? 'inconnu'}:${req.path}`;
    const now = Date.now();
    const entry = hits.get(key);
    if (!entry || entry.resetAt < now) {
      hits.set(key, { count: 1, resetAt: now + options.windowMs });
      next();
      return;
    }
    entry.count += 1;
    if (entry.count > options.max) {
      res.status(429).json({ error: options.message ?? 'Trop de tentatives. Réessaie dans quelques minutes.' });
      return;
    }
    next();
  };
}
