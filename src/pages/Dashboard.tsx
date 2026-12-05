import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { api, errorMessage, formatDate } from '../lib/api';
import { useAuth } from '../lib/auth';
import { categoryInfo, levelInfo, useMeta } from '../lib/meta';
import type { CourseProgress, ProgressData } from '../lib/types';
import { ProgressBar } from '../components/ProgressBar';
import { MathText } from '../components/MathText';

function ChapterList({ chapters, empty, tone }: { chapters: CourseProgress[]; empty: string; tone: 'good' | 'warn' }) {
  if (!chapters.length) return <p className="muted">{empty}</p>;
  return (
    <ul className={`chapter-list ${tone}`}>
      {chapters.slice(0, 6).map((chapter) => (
        <li key={chapter.id}>
          <div>
            <Link to={`/cours/${chapter.id}`}>{chapter.title}</Link>
            <small>{chapter.level}e sec. · {chapter.exerciseCount} exercices</small>
          </div>
          <span className="chapter-count">{chapter.exerciseCount} ex.</span>
        </li>
      ))}
    </ul>
  );
}

function CategoryBars({ categories }: { categories: ProgressData['categories'] }) {
  const { meta } = useMeta();
  const active = categories.filter((category) => category.attempts > 0);
  if (!active.length) return <p className="muted">Fais quelques exercices pour voir apparaître tes points forts et tes points à travailler.</p>;
  return (
    <ul className="category-bars">
      {active.map((category) => {
        const info = categoryInfo(meta, category.id);
        return (
          <li key={category.id}>
            <div className="category-bar-head">
              <span>{info?.icon} {info?.label}</span>
              <span>{category.accuracy}% · {category.attempts} essais</span>
            </div>
            <ProgressBar value={category.accuracy} max={100} color={info?.color ?? 'var(--primary)'} />
          </li>
        );
      })}
    </ul>
  );
}

export function Dashboard() {
  const { user } = useAuth();
  const { meta } = useMeta();
  const [data, setData] = useState<ProgressData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    setLoading(true);
    api<ProgressData>('/progress')
      .then(setData)
      .catch((err) => setError(errorMessage(err)))
      .finally(() => setLoading(false));
  }, []);

  if (!user) {
    return (
      <div className="container page-body">
        <div className="empty-state">
          <span className="empty-icon" aria-hidden="true">🔐</span>
          <h1>Ton tableau de bord t’attend</h1>
          <p>Connecte-toi pour enregistrer ta progression, tes points et tes chapitres maîtrisés.</p>
          <div className="inline-actions">
            <Link to="/connexion" className="btn btn-primary">Se connecter</Link>
            <Link to="/inscription" className="btn btn-outline">Créer un compte</Link>
          </div>
        </div>
      </div>
    );
  }

  if (loading) {
    return <div className="container page-body"><div className="skeleton-hero" /><div className="skeleton-lines"><span /><span /><span /></div></div>;
  }

  if (error || !data) {
    return <div className="container page-body"><div className="alert alert-error">{error || 'Impossible de charger ta progression.'}</div></div>;
  }

  const { stats, badges, mastered, toReview, categories, exams, favorites, recentAttempts } = data;
  const courseProgress = Math.round((stats.coursesStarted / Math.max(stats.totalCourses, 1)) * 100);
  const level = levelInfo(meta, user.level);

  return (
    <div className="page">
      <div className="page-hero dashboard-hero">
        <div className="container dashboard-hero-grid">
          <div>
            <span className="eyebrow">Tableau de bord</span>
            <h1>Bonjour {user.name.split(' ')[0]} 👋</h1>
            <p className="page-lead">
              {level?.label} · {stats.coursesStarted} cours commencé{stats.coursesStarted > 1 ? 's' : ''} sur {stats.totalCourses}. Continue sur ta lancée !
            </p>
            <div className="inline-actions">
              <Link to="/exercices" className="btn btn-primary">Continuer à réviser</Link>
              <Link to="/examen" className="btn btn-outline">Passer un examen</Link>
            </div>
          </div>
          <div className="points-card">
            <span>Points gagnés</span>
            <strong>{stats.points}</strong>
            <small>{stats.streak > 1 ? `🔥 ${stats.streak} jours d’affilée` : 'Chaque exercice rapporte des points'}</small>
          </div>
        </div>
      </div>

      <div className="container page-body">
        <div className="stat-grid">
          <div className="stat-card">
            <span className="stat-icon">📘</span>
            <strong>{stats.coursesMastered}</strong>
            <span>Chapitres maîtrisés</span>
          </div>
          <div className="stat-card">
            <span className="stat-icon">✍️</span>
            <strong>{stats.exercisesDone}</strong>
            <span>Exercices réalisés</span>
          </div>
          <div className="stat-card">
            <span className="stat-icon">🎯</span>
            <strong>{stats.accuracy}%</strong>
            <span>Bonnes réponses</span>
          </div>
          <div className="stat-card">
            <span className="stat-icon">🏅</span>
            <strong>{badges.filter((badge) => badge.earned).length}/{badges.length}</strong>
            <span>Récompenses</span>
          </div>
        </div>

        <div className="dashboard-grid">
          <section className="panel">
            <div className="panel-head">
              <h2>Progression globale</h2>
              <span>{courseProgress}%</span>
            </div>
            <ProgressBar value={stats.coursesStarted} max={stats.totalCourses} label="Cours commencés" />
            <ProgressBar value={stats.coursesMastered} max={stats.totalCourses} color="var(--success)" label="Chapitres maîtrisés" />
            <p className="panel-note">Un chapitre est maîtrisé quand tous ses exercices ont été réussis.</p>
            <div className="panel-actions">
              <Link to="/cours" className="link-button">Parcourir les cours →</Link>
            </div>
          </section>

          <section className="panel">
            <div className="panel-head">
              <h2>Mes récompenses</h2>
              <span>{badges.filter((badge) => badge.earned).length}/{badges.length}</span>
            </div>
            <ul className="badge-grid">
              {badges.map((badge) => (
                <li key={badge.id} className={badge.earned ? 'earned' : 'locked'} title={badge.description}>
                  <span aria-hidden="true">{badge.earned ? '🏅' : '🔒'}</span>
                  <div>
                    <strong>{badge.label}</strong>
                    <small>{badge.description}</small>
                  </div>
                </li>
              ))}
            </ul>
          </section>

          <section className="panel">
            <div className="panel-head"><h2>Points forts par chapitre</h2></div>
            <CategoryBars categories={categories} />
          </section>

          <section className="panel">
            <div className="panel-head"><h2>À retravailler</h2></div>
            <ChapterList chapters={toReview} empty="Rien à retravailler pour l’instant : continue comme ça !" tone="warn" />
          </section>

          <section className="panel">
            <div className="panel-head">
              <h2>Chapitres maîtrisés</h2>
              <span>{mastered.length}</span>
            </div>
            <ChapterList chapters={mastered} empty="Réussis tous les exercices d’un chapitre pour le voir ici." tone="good" />
          </section>

          <section className="panel">
            <div className="panel-head"><h2>Derniers exercices</h2></div>
            {recentAttempts.length === 0 ? (
              <p className="muted">Aucun exercice réalisé pour le moment.</p>
            ) : (
              <ul className="history-list">
                {recentAttempts.slice(0, 6).map((attempt) => (
                  <li key={attempt.id}>
                    <span className={`history-dot ${attempt.correct ? 'ok' : 'ko'}`} aria-hidden="true" />
                    <div>
                      <strong>{attempt.courseTitle}</strong>
                      <small><MathText text={attempt.prompt} /></small>
                    </div>
                    <span className="history-date">{formatDate(attempt.createdAt)}</span>
                  </li>
                ))}
              </ul>
            )}
          </section>

          <section className="panel">
            <div className="panel-head">
              <h2>Mes examens</h2>
              <Link to="/examen" className="link-button">Nouveau →</Link>
            </div>
            {exams.length === 0 ? (
              <p className="muted">Tu n’as pas encore passé d’examen.</p>
            ) : (
              <ul className="exam-history">
                {exams.slice(0, 5).map((exam) => (
                  <li key={exam.id}>
                    <span className={`score-pill ${exam.score >= 10 ? 'ok' : 'ko'}`}>{exam.score.toFixed(2).replace('.', ',')}/20</span>
                    <div>
                      <strong>{exam.questionCount} questions</strong>
                      <small>{formatDate(exam.createdAt)}</small>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </section>

          <section className="panel">
            <div className="panel-head"><h2>Mes favoris</h2></div>
            {favorites.length === 0 ? (
              <p className="muted">Ajoute un cours à tes favoris depuis sa page pour le retrouver ici.</p>
            ) : (
              <ul className="favorites-list">
                {favorites.map((favorite) => (
                  <li key={favorite.id}>
                    <Link to={`/cours/${favorite.id}`}>{favorite.title}</Link>
                    <small>{favorite.level}e sec. · {favorite.exerciseCount} exercices</small>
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
