import { Router } from 'express';
import { answerQuestion } from '../assistant.js';
import { rateLimit } from '../rateLimit.js';

export const assistantRouter = Router();

assistantRouter.post(
  '/assistant',
  rateLimit({ windowMs: 60_000, max: 40, message: 'Doucement ! Réessaie dans une minute.' }),
  (req, res) => {
    const message = String(req.body?.message ?? '');
    if (message.length > 600) {
      res.status(400).json({ error: 'Question trop longue (600 caractères maximum).' });
      return;
    }
    if (!message.trim()) {
      res.status(400).json({ error: 'Écris une question.' });
      return;
    }
    const courseId = typeof req.body?.courseId === 'string' ? req.body.courseId : undefined;
    const exerciseId = typeof req.body?.exerciseId === 'string' ? req.body.exerciseId : undefined;
    res.json(answerQuestion({ message, courseId, exerciseId }));
  }
);
