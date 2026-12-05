import express from 'express';
import type { NextFunction, Request, Response } from 'express';
import { existsSync } from 'node:fs';
import { resolve } from 'node:path';
import { attachUser } from './auth.js';
import { authRouter } from './routes/auth.js';
import { contentRouter } from './routes/content.js';
import { progressRouter } from './routes/progress.js';
import { examRouter } from './routes/exam.js';
import { assistantRouter } from './routes/assistant.js';

export function createApp(options: { serveStatic?: boolean } = {}) {
  const app = express();
  app.disable('x-powered-by');
  app.use(express.json({ limit: '100kb' }));

  app.use((req: Request, _res: Response, next: NextFunction) => {
    const header = req.headers.cookie;
    const cookies: Record<string, string> = {};
    if (header) {
      for (const part of header.split(';')) {
        const index = part.indexOf('=');
        if (index > 0) {
          cookies[part.slice(0, index).trim()] = decodeURIComponent(part.slice(index + 1).trim());
        }
      }
    }
    (req as Request & { cookies: Record<string, string> }).cookies = cookies;
    next();
  });

  app.use(attachUser);

  app.get('/api/health', (_req, res) => {
    res.json({ ok: true, service: 'ΔΕLTA', time: new Date().toISOString() });
  });

  app.use('/api', authRouter);
  app.use('/api', contentRouter);
  app.use('/api', progressRouter);
  app.use('/api', examRouter);
  app.use('/api', assistantRouter);

  app.use('/api', (_req, res) => {
    res.status(404).json({ error: 'Route inconnue.' });
  });

  const dist = resolve(process.cwd(), 'dist');
  if (options.serveStatic && existsSync(dist)) {
    app.use(express.static(dist, { maxAge: '1h', index: false }));
    app.get('*', (_req, res) => {
      res.sendFile(resolve(dist, 'index.html'));
    });
  }

  app.use((error: unknown, _req: Request, res: Response, _next: NextFunction) => {
    console.error(error);
    if (res.headersSent) return;
    res.status(500).json({ error: 'Une erreur interne est survenue. Réessaie dans un instant.' });
  });

  return app;
}
