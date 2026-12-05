import { useCallback, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { api, errorMessage } from '../lib/api';
import { useMeta } from '../lib/meta';
import type { ExamDetail, ExamPayload, ExamResult, Level } from '../lib/types';
import { MathText } from '../components/MathText';
import { Figure } from '../components/Figure';
import { DifficultyBadge } from '../components/DifficultyBadge';

type Phase = 'setup' | 'running' | 'result';
type Answers = Record<string, string>;

const COUNTS = [5, 10, 15, 20];
const DURATIONS = [10, 20, 30, 45];

function formatClock(seconds: number): string {
  const m = Math.floor(Math.max(seconds, 0) / 60);
  const s = Math.max(seconds, 0) % 60;
  return `${m}:${s.toString().padStart(2, '0')}`;
}

export function Exam() {
  const { meta } = useMeta();
  const [phase, setPhase] = useState<Phase>('setup');
  const [level, setLevel] = useState<Level>(3);
  const [categories, setCategories] = useState<string[]>([]);
  const [difficulty, setDifficulty] = useState('tous');
  const [count, setCount] = useState(10);
  const [duration, setDuration] = useState(20);
  const [exam, setExam] = useState<ExamPayload['exam'] | null>(null);
  const [answers, setAnswers] = useState<Answers>({});
  const [index, setIndex] = useState(0);
  const [remaining, setRemaining] = useState(0);
  const [result, setResult] = useState<ExamResult | null>(null);
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const answersRef = useRef<Answers>({});
  const examRef = useRef<ExamPayload['exam'] | null>(null);
  const submittedRef = useRef(false);

  const submit = useCallback(async () => {
    const active = examRef.current;
    if (!active || submittedRef.current) return;
    submittedRef.current = true;
    setBusy(true);
    setError('');
    try {
      const payload = active.questions.map((question) => ({
        exerciseId: question.id,
        answer: answersRef.current[question.id] ?? '',
      }));
      const data = await api<ExamResult>('/exam/submit', { method: 'POST', body: { answers: payload } });
      setResult(data);
      setPhase('result');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch (err) {
      submittedRef.current = false;
      setError(errorMessage(err));
    } finally {
      setBusy(false);
    }
  }, []);

  useEffect(() => {
    if (phase !== 'running') return;
    const timer = window.setInterval(() => {
      setRemaining((value) => {
        if (value <= 1) {
          window.clearInterval(timer);
          void submit();
          return 0;
        }
        return value - 1;
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, [phase, submit]);

  const generate = async () => {
    setBusy(true);
    setError('');
    try {
      const data = await api<ExamPayload>('/exam/generate', {
        method: 'POST',
        body: { level, categories, difficulty, count, durationMinutes: duration },
      });
      setExam(data.exam);
      examRef.current = data.exam;
      setAnswers({});
      answersRef.current = {};
      setIndex(0);
      setRemaining(data.exam.durationMinutes * 60);
      setResult(null);
      submittedRef.current = false;
      setPhase('running');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch (err) {
      setError(errorMessage(err));
    } finally {
      setBusy(false);
    }
  };

  const choose = (questionId: string, value: string) => {
    const next = { ...answersRef.current, [questionId]: value };
    answersRef.current = next;
    setAnswers(next);
  };

  const reset = () => {
    setPhase('setup');
    setExam(null);
    examRef.current = null;
    setResult(null);
    setAnswers({});
    answersRef.current = {};
    setError('');
  };

  if (phase === 'setup') {
    return (
      <div className="page">
        <div className="page-hero">
          <div className="container">
            <nav className="breadcrumbs" aria-label="Fil d’Ariane">
              <Link to="/">Accueil</Link><span aria-hidden="true">/</span><span>Mode examen</span>
            </nav>
            <h1>Mode examen</h1>
            <p className="page-lead">
              Entraîne-toi dans les conditions d’un vrai test : choisis un chapitre, une difficulté et une durée, puis
              reçois une note sur 20 avec la correction détaillée de chaque question.
            </p>
          </div>
        </div>
        <div className="container page-body exam-setup">
          {error && <div className="alert alert-error">{error}</div>}
          <section className="panel">
            <div className="panel-head"><h2>1. Ton niveau</h2></div>
            <div className="chip-row">
              {(meta?.levels ?? []).map((item) => (
                <button key={item.level} type="button" className={`chip ${level === item.level ? 'active' : ''}`} onClick={() => setLevel(item.level)}>
                  {item.label}
                </button>
              ))}
            </div>
          </section>

          <section className="panel">
            <div className="panel-head"><h2>2. Les chapitres</h2><span>Plusieurs choix possibles</span></div>
            <div className="chip-row">
              <button type="button" className={`chip ${categories.length === 0 ? 'active' : ''}`} onClick={() => setCategories([])}>Tous les chapitres</button>
              {(meta?.categories ?? []).map((category) => (
                <button
                  key={category.id}
                  type="button"
                  className={`chip ${categories.includes(category.id) ? 'active' : ''}`}
                  onClick={() => setCategories((prev) => (prev.includes(category.id) ? prev.filter((id) => id !== category.id) : [...prev, category.id]))}
                >
                  {category.icon} {category.label}
                </button>
              ))}
            </div>
          </section>

          <section className="panel">
            <div className="panel-head"><h2>3. La difficulté</h2></div>
            <div className="chip-row">
              {[
                { value: 'tous', label: 'Toutes les difficultés' },
                { value: 'facile', label: 'Facile' },
                { value: 'moyen', label: 'Moyen' },
                { value: 'difficile', label: 'Difficile' },
              ].map((option) => (
                <button key={option.value} type="button" className={`chip ${difficulty === option.value ? 'active' : ''}`} onClick={() => setDifficulty(option.value)}>
                  {option.label}
                </button>
              ))}
            </div>
          </section>

          <div className="exam-setup-grid">
            <section className="panel">
              <div className="panel-head"><h2>4. Nombre de questions</h2></div>
              <div className="chip-row">
                {COUNTS.map((value) => (
                  <button key={value} type="button" className={`chip ${count === value ? 'active' : ''}`} onClick={() => setCount(value)}>{value} questions</button>
                ))}
              </div>
            </section>
            <section className="panel">
              <div className="panel-head"><h2>5. Durée</h2></div>
              <div className="chip-row">
                {DURATIONS.map((value) => (
                  <button key={value} type="button" className={`chip ${duration === value ? 'active' : ''}`} onClick={() => setDuration(value)}>{value} min</button>
                ))}
              </div>
            </section>
          </div>

          <div className="exam-launch">
            <div>
              <strong>{count} questions · {duration} minutes</strong>
              <p className="muted small">Note sur 20 et corrections détaillées à la fin. Tu peux revenir sur une question avant de valider.</p>
            </div>
            <button type="button" className="btn btn-primary btn-lg" onClick={() => void generate()} disabled={busy}>
              {busy ? 'Préparation…' : 'Commencer l’examen'}
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (phase === 'running' && exam && exam.questions[index]) {
    const current = exam.questions[index];
    const value = answers[current.id] ?? '';
    const isLast = index === exam.questions.length - 1;
    const answeredCount = exam.questions.filter((question) => (answers[question.id] ?? '').trim() !== '').length;
    return (
      <div className="page exam-running">
        <div className="exam-topbar">
          <div className="container exam-topbar-inner">
            <div>
              <strong>Examen · {exam.level}e secondaire</strong>
              <span className="exam-progress-text">{answeredCount}/{exam.questions.length} questions répondues</span>
            </div>
            <div className={`exam-timer ${remaining <= 60 ? 'urgent' : ''}`} aria-live="polite">
              <span aria-hidden="true">⏱</span> {formatClock(remaining)}
            </div>
          </div>
        </div>
        <div className="container exam-layout">
          <section className="panel exam-panel">
            <div className="panel-head">
              <div>
                <span className="section-kicker">Question {index + 1} sur {exam.questions.length}</span>
                <h2>{current.courseTitle}</h2>
              </div>
              <DifficultyBadge difficulty={current.difficulty} />
            </div>
            <div className="exam-body">
              <div className="exam-prompt"><MathText text={current.prompt} /></div>
              {current.figure && <Figure spec={current.figure} />}
              {current.choices ? (
                <div className="choices" role="radiogroup" aria-label="Réponses possibles">
                  {current.choices.map((choice, choiceIndex) => (
                    <button
                      key={choiceIndex}
                      type="button"
                      role="radio"
                      aria-checked={value === String(choiceIndex)}
                      className={`choice ${value === String(choiceIndex) ? 'isSelected' : ''}`}
                      onClick={() => choose(current.id, String(choiceIndex))}
                    >
                      <span className="choice-letter">{String.fromCharCode(65 + choiceIndex)}</span>
                      <span className="choice-text"><MathText text={choice} /></span>
                    </button>
                  ))}
                </div>
              ) : (
                <label className="answer-field">
                  <span className="sr-only">Ta réponse</span>
                  <div className="input-with-unit">
                    <input
                      value={value}
                      onChange={(event) => choose(current.id, event.target.value)}
                      placeholder={current.placeholder ?? 'Écris ta réponse…'}
                      autoComplete="off"
                    />
                    {current.unit && <span className="unit">{current.unit}</span>}
                  </div>
                </label>
              )}
            </div>
            <div className="exam-actions">
              <button type="button" className="btn btn-outline" onClick={() => setIndex((v) => Math.max(0, v - 1))} disabled={index === 0}>
                ← Précédente
              </button>
              <div className="exam-actions-right">
                {isLast ? (
                  <button type="button" className="btn btn-primary" onClick={() => void submit()} disabled={busy}>
                    {busy ? 'Correction…' : 'Terminer et corriger'}
                  </button>
                ) : (
                  <button type="button" className="btn btn-primary" onClick={() => setIndex((v) => Math.min(exam.questions.length - 1, v + 1))}>
                    Suivante →
                  </button>
                )}
              </div>
            </div>
            {error && <div className="alert alert-error">{error}</div>}
          </section>

          <aside className="panel exam-nav">
            <h3>Navigation</h3>
            <div className="exam-dots">
              {exam.questions.map((question, questionIndex) => {
                const filled = (answers[question.id] ?? '').trim() !== '';
                return (
                  <button
                    key={question.id}
                    type="button"
                    className={`exam-dot ${questionIndex === index ? 'current' : ''} ${filled ? 'filled' : ''}`}
                    onClick={() => setIndex(questionIndex)}
                    aria-label={`Question ${questionIndex + 1}${filled ? ', répondue' : ''}`}
                  >
                    {questionIndex + 1}
                  </button>
                );
              })}
            </div>
            <p className="muted small">Tu peux revenir sur tes réponses avant de terminer.</p>
            <button type="button" className="btn btn-soft btn-block" onClick={() => void submit()} disabled={busy}>
              Terminer maintenant
            </button>
          </aside>
        </div>
      </div>
    );
  }

  if (phase === 'result' && result) {
    const appreciation =
      result.score >= 16 ? 'Excellent travail !' : result.score >= 12 ? 'Bien joué, tu progresses !' : result.score >= 10 ? 'C’est validé, continue tes efforts.' : 'C’est en s’entraînant qu’on progresse.';
    return (
      <div className="page">
        <div className="page-hero">
          <div className="container">
            <nav className="breadcrumbs" aria-label="Fil d’Ariane">
              <Link to="/">Accueil</Link><span aria-hidden="true">/</span><span>Résultat de l’examen</span>
            </nav>
            <div className="result-head">
              <div className={`score-ring ${result.score >= 10 ? 'ok' : 'ko'}`}>
                <strong>{result.score.toFixed(1).replace('.', ',')}</strong>
                <span>/ 20</span>
              </div>
              <div>
                <h1>{appreciation}</h1>
                <p className="page-lead">
                  {result.correctCount} bonnes réponses sur {result.total}.{' '}
                  {result.saved ? 'Ton résultat a été enregistré dans ton tableau de bord.' : 'Connecte-toi pour enregistrer tes résultats d’examen.'}
                </p>
                <div className="inline-actions">
                  <button type="button" className="btn btn-primary" onClick={() => void generate()} disabled={busy}>Recommencer un examen</button>
                  <button type="button" className="btn btn-outline" onClick={reset}>Changer les réglages</button>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="container page-body">
          <h2>Correction détaillée</h2>
          <div className="correction-list">
            {result.details.map((detail: ExamDetail, detailIndex) => (
              <article key={`${detail.exerciseId}-${detailIndex}`} className={`panel correction-item ${detail.correct ? 'ok' : 'ko'}`}>
                <div className="correction-head">
                  <span className="correction-number">{detailIndex + 1}</span>
                  <div className="correction-title"><MathText text={detail.prompt} /></div>
                  <span className={`correction-status ${detail.correct ? 'ok' : 'ko'}`}>{detail.correct ? '✓ Juste' : '✗ À revoir'}</span>
                </div>
                <div className="correction-meta">
                  <span>Ta réponse : <strong>{detail.givenAnswer || 'Aucune réponse'}</strong></span>
                  {!detail.correct && <span>Bonne réponse : <strong><MathText text={detail.correctAnswer} /></strong></span>}
                </div>
                {detail.solution.length > 0 && (
                  <ol className="solution">
                    {detail.solution.map((step, stepIndex) => (
                      <li key={stepIndex}><MathText text={step} /></li>
                    ))}
                  </ol>
                )}
                {detail.courseId && <Link className="link-button" to={`/cours/${detail.courseId}`}>Revoir le cours →</Link>}
              </article>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="container page-body">
      <div className="alert alert-error">{error || 'Impossible de charger l’examen.'}</div>
      <button type="button" className="btn btn-primary" onClick={reset}>Revenir à la configuration</button>
    </div>
  );
}
