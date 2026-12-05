import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { api, errorMessage, formatDate } from '../lib/api';
import { useAuth } from '../lib/auth';
import { levelInfo, useMeta } from '../lib/meta';
import type { Level, ProgressData } from '../lib/types';
import { MathText } from '../components/MathText';

interface HistoryAttempt {
  id: number;
  courseId: string;
  courseTitle: string;
  prompt: string;
  correct: boolean;
  answer: string;
  createdAt: string;
  difficulty: string;
}

export function Profile() {
  const { user, logout, updateProfile } = useAuth();
  const { meta } = useMeta();
  const navigate = useNavigate();
  const [name, setName] = useState(user?.name ?? '');
  const [level, setLevel] = useState<Level>((user?.level as Level) ?? 3);
  const [status, setStatus] = useState<'idle' | 'saving' | 'saved'>('idle');
  const [error, setError] = useState('');
  const [progress, setProgress] = useState<ProgressData | null>(null);
  const [history, setHistory] = useState<HistoryAttempt[]>([]);

  useEffect(() => {
    if (user) {
      setName(user.name);
      setLevel(user.level);
    }
  }, [user]);

  useEffect(() => {
    if (!user) return;
    api<ProgressData>('/progress').then(setProgress).catch(() => undefined);
    api<{ attempts: HistoryAttempt[] }>('/history?limit=30').then((data) => setHistory(data.attempts)).catch(() => undefined);
  }, [user]);

  if (!user) {
    return (
      <div className="container page-body">
        <div className="empty-state">
          <span className="empty-icon" aria-hidden="true">👤</span>
          <h1>Mon profil</h1>
          <p>Connecte-toi pour gérer ton profil et retrouver ton historique.</p>
          <Link to="/connexion" className="btn btn-primary">Se connecter</Link>
        </div>
      </div>
    );
  }

  const save = async (event: React.FormEvent) => {
    event.preventDefault();
    setStatus('saving');
    setError('');
    try {
      await updateProfile({ name: name.trim(), level });
      setStatus('saved');
      window.setTimeout(() => setStatus('idle'), 2500);
    } catch (err) {
      setError(errorMessage(err));
      setStatus('idle');
    }
  };

  const signOut = async () => {
    await logout();
    navigate('/');
  };

  return (
    <div className="page">
      <div className="page-hero">
        <div className="container">
          <nav className="breadcrumbs" aria-label="Fil d’Ariane">
            <Link to="/">Accueil</Link><span aria-hidden="true">/</span><span>Mon profil</span>
          </nav>
          <div className="profile-heading">
            <span className="profile-avatar" aria-hidden="true">
              {user.name.split(' ').map((part) => part[0]).slice(0, 2).join('').toUpperCase()}
            </span>
            <div>
              <h1>{user.name}</h1>
              <p>{user.email} · {levelInfo(meta, user.level)?.label}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="container page-body">
        {progress && (
          <div className="stat-grid">
            <div className="stat-card"><strong>{progress.stats.exercisesDone}</strong><span>Exercices réalisés</span></div>
            <div className="stat-card"><strong>{progress.stats.accuracy}%</strong><span>Bonnes réponses</span></div>
            <div className="stat-card"><strong>{progress.stats.points}</strong><span>Points gagnés</span></div>
            <div className="stat-card"><strong>{progress.stats.coursesMastered}</strong><span>Chapitres maîtrisés</span></div>
          </div>
        )}

        <div className="profile-grid">
          <section className="panel">
            <div className="panel-head"><h2>Modifier mon profil</h2></div>
            {error && <div className="alert alert-error">{error}</div>}
            <form className="form" onSubmit={save}>
              <label>
                Nom affiché
                <input value={name} onChange={(event) => setName(event.target.value)} required minLength={2} maxLength={80} />
              </label>
              <label>
                Adresse e-mail
                <input value={user.email} readOnly disabled />
                <small>L’adresse e-mail ne peut pas être modifiée pour le moment.</small>
              </label>
              <fieldset className="level-fieldset">
                <legend>Niveau scolaire</legend>
                <div className="chip-row">
                  {(meta?.levels ?? []).map((item) => (
                    <button key={item.level} type="button" className={`chip ${level === item.level ? 'active' : ''}`} onClick={() => setLevel(item.level)}>
                      {item.short} sec.
                    </button>
                  ))}
                </div>
              </fieldset>
              <div className="form-actions">
                <button type="submit" className="btn btn-primary" disabled={status === 'saving'}>
                  {status === 'saving' ? 'Enregistrement…' : 'Enregistrer les modifications'}
                </button>
                {status === 'saved' && <span className="save-note">✓ Profil mis à jour</span>}
              </div>
            </form>
            <div className="danger-zone">
              <div>
                <strong>Se déconnecter</strong>
                <p>Tu pourras te reconnecter à tout moment, ta progression est conservée.</p>
              </div>
              <button type="button" className="btn btn-outline" onClick={() => void signOut()}>Se déconnecter</button>
            </div>
          </section>

          <section className="panel">
            <div className="panel-head">
              <h2>Historique récent</h2>
              <span>{history.length} essais</span>
            </div>
            {history.length === 0 ? (
              <p className="muted">Aucun exercice réalisé pour l’instant. <Link to="/exercices">Commencer à réviser</Link>.</p>
            ) : (
              <ul className="history-list full">
                {history.map((attempt) => (
                  <li key={attempt.id}>
                    <span className={`history-dot ${attempt.correct ? 'ok' : 'ko'}`} aria-hidden="true" />
                    <div>
                      <strong>{attempt.courseTitle}</strong>
                      <small><MathText text={attempt.prompt} /></small>
                      <small className="history-answer">Réponse : {attempt.answer || '—'}</small>
                    </div>
                    <span className="history-date">{formatDate(attempt.createdAt)}</span>
                  </li>
                ))}
              </ul>
            )}
          </section>
        </div>
      </div>
    </div>
  );
}
