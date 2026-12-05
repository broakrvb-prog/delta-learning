import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { api, errorMessage } from '../lib/api';
import type { AttemptResult, ExercisePublic } from '../lib/types';
import { DifficultyBadge } from './DifficultyBadge';
import { Figure } from './Figure';
import { MathText } from './MathText';

interface Props {
  exercise: ExercisePublic;
  index?: number;
  total?: number;
  onAnswered?: (result: AttemptResult) => void;
  onNext?: () => void;
  nextLabel?: string;
}

export function ExercisePlayer({ exercise, index, total, onAnswered, onNext, nextLabel = 'Exercice suivant' }: Props) {
  const [selected, setSelected] = useState<number | null>(null);
  const [input, setInput] = useState('');
  const [status, setStatus] = useState<'idle' | 'checking' | 'done'>('idle');
  const [result, setResult] = useState<AttemptResult | null>(null);
  const [error, setError] = useState('');
  const [showHint, setShowHint] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setSelected(null);
    setInput('');
    setStatus('idle');
    setResult(null);
    setError('');
    setShowHint(false);
  }, [exercise.id]);

  const isQcm = exercise.type === 'qcm' && Boolean(exercise.choices?.length);
  const canSubmit = status !== 'checking' && (isQcm ? selected !== null : input.trim().length > 0);

  const submit = async (event: React.FormEvent) => {
    event.preventDefault();
    if (!canSubmit) return;
    setStatus('checking');
    setError('');
    try {
      const answer = isQcm ? selected : input.trim();
      const data = await api<AttemptResult>('/attempts', {
        method: 'POST',
        body: { exerciseId: exercise.id, answer },
      });
      setResult(data);
      setStatus('done');
      onAnswered?.(data);
      cardRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    } catch (err) {
      setError(errorMessage(err));
      setStatus('idle');
    }
  };

  const restart = () => {
    setSelected(null);
    setInput('');
    setStatus('idle');
    setResult(null);
    setError('');
    setShowHint(false);
  };

  const askDelta = `/assistant?exercice=${encodeURIComponent(exercise.id)}&q=${encodeURIComponent(
    'Je ne comprends pas cet exercice. Peux-tu m’expliquer la méthode étape par étape ?'
  )}`;

  return (
    <div className="exercise-card" ref={cardRef}>
      <div className="exercise-head">
        <div className="exercise-tags">
          <span className="badge badge-level">Niveau {exercise.level}</span>
          <DifficultyBadge difficulty={exercise.difficulty} />
          {typeof index === 'number' && (
            <span className="exercise-counter">
              Exercice {index + 1}
              {typeof total === 'number' ? ` / ${total}` : ''}
            </span>
          )}
        </div>
        <span className="exercise-type">{isQcm ? 'Choix multiple' : 'Réponse à écrire'}</span>
      </div>

      <div className="exercise-body">
        <div className="exercise-prompt">
          <MathText text={exercise.prompt} />
        </div>
        {exercise.figure && <Figure spec={exercise.figure} />}

        <form onSubmit={submit} className="exercise-form">
          {isQcm ? (
            <div className="choices" role="radiogroup" aria-label="Réponses possibles">
              {(exercise.choices ?? []).map((choice, choiceIndex) => {
                const isSelected = selected === choiceIndex;
                const isRight = status === 'done' && result?.correctIndex === choiceIndex;
                const isWrong = status === 'done' && isSelected && !result?.correct;
                return (
                  <button
                    type="button"
                    key={choiceIndex}
                    role="radio"
                    aria-checked={isSelected}
                    className={`choice ${isSelected ? 'selected' : ''} ${isRight ? 'right' : ''} ${isWrong ? 'wrong' : ''}`}
                    disabled={status === 'done'}
                    onClick={() => setSelected(choiceIndex)}
                  >
                    <span className="choice-letter">{String.fromCharCode(65 + choiceIndex)}</span>
                    <span className="choice-text">
                      <MathText text={choice} />
                    </span>
                  </button>
                );
              })}
            </div>
          ) : (
            <div className="answer-field">
              <label htmlFor={`answer-${exercise.id}`}>Ta réponse</label>
              <div className="input-with-unit">
                <input
                  id={`answer-${exercise.id}`}
                  type="text"
                  inputMode="text"
                  autoComplete="off"
                  placeholder={exercise.placeholder ?? 'Écris ta réponse…'}
                  value={input}
                  disabled={status === 'done'}
                  onChange={(event) => setInput(event.target.value)}
                />
                {exercise.unit && <span className="unit">{exercise.unit}</span>}
              </div>
              <p className="field-help">Tu peux écrire une fraction comme 3/4 ou un nombre décimal avec une virgule.</p>
            </div>
          )}

          {error && <p className="form-error" role="alert">{error}</p>}

          <div className="exercise-actions">
            {status !== 'done' ? (
              <>
                <button type="submit" className="btn btn-primary" disabled={!canSubmit}>
                  {status === 'checking' ? 'Vérification…' : 'Vérifier ma réponse'}
                </button>
                {exercise.hint && (
                  <button type="button" className="btn btn-ghost" onClick={() => setShowHint((value) => !value)}>
                    {showHint ? 'Cacher l’indice' : 'Voir un indice'}
                  </button>
                )}
              </>
            ) : (
              <>
                <button type="button" className="btn btn-outline" onClick={restart}>
                  Recommencer
                </button>
                {onNext && (
                  <button type="button" className="btn btn-primary" onClick={onNext}>
                    {nextLabel}
                  </button>
                )}
              </>
            )}
            <Link to={askDelta} className="btn btn-soft">
              <span aria-hidden="true">Δ</span> Demander à DELTA
            </Link>
          </div>
        </form>

        {showHint && status !== 'done' && exercise.hint && (
          <div className="hint-box">
            <strong>Indice</strong>
            <MathText text={exercise.hint} />
          </div>
        )}

        {status === 'done' && result && (
          <div className={`feedback ${result.correct ? 'feedback-correct' : 'feedback-wrong'}`} aria-live="polite">
            <div className="feedback-head">
              <span className="feedback-icon" aria-hidden="true">{result.correct ? '✓' : '!'}</span>
              <div>
                <strong>{result.correct ? 'Bien joué, c’est juste !' : 'Ce n’est pas encore ça.'}</strong>
                <p>
                  {result.correct
                    ? `Tu gagnes ${result.points} points.${result.saved ? ' Ta progression est enregistrée.' : ''}`
                    : 'Compare ta réponse avec la correction détaillée ci-dessous, puis réessaie.'}
                </p>
              </div>
            </div>

            {!result.correct && (
              <p className="correct-answer">
                La bonne réponse est <strong><MathText text={result.correctAnswer} /></strong>
                {exercise.unit ? ` ${exercise.unit}` : ''}.
              </p>
            )}

            <div className="solution">
              <h4>Correction détaillée</h4>
              <ol>
                {result.solution.map((step, stepIndex) => (
                  <li key={stepIndex}>
                    <MathText text={step} />
                  </li>
                ))}
              </ol>
            </div>

            {!result.saved && (
              <p className="feedback-note">
                <Link to="/inscription">Crée un compte gratuit</Link> pour enregistrer tes points et suivre ta progression.
              </p>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
