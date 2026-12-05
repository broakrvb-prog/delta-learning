import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { api, errorMessage } from '../lib/api';
import { useAuth } from '../lib/auth';
import { categoryInfo, levelInfo, useMeta } from '../lib/meta';
import type { AttemptResult, Course } from '../lib/types';
import { ExercisePlayer } from '../components/ExercisePlayer';
import { Figure } from '../components/Figure';
import { MathText } from '../components/MathText';

export function CourseDetail() {
  const { courseId = '' } = useParams();
  const { meta } = useMeta();
  const { user } = useAuth();
  const [course, setCourse] = useState<Course | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [favorite, setFavorite] = useState(false);
  const [favoriteBusy, setFavoriteBusy] = useState(false);
  const [exerciseIndex, setExerciseIndex] = useState(0);
  const [answered, setAnswered] = useState<Record<string, AttemptResult>>({});

  useEffect(() => {
    setLoading(true);
    setError('');
    setCourse(null);
    setExerciseIndex(0);
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    api<{ course: Course }>(`/courses/${encodeURIComponent(courseId)}`)
      .then((data) => setCourse(data.course))
      .catch((err) => setError(errorMessage(err)))
      .finally(() => setLoading(false));
  }, [courseId]);

  useEffect(() => {
    if (!user) {
      setFavorite(false);
      return;
    }
    api<{ favorites: { id: string }[] }>('/favorites')
      .then((data) => setFavorite(data.favorites.some((item) => item.id === courseId)))
      .catch(() => setFavorite(false));
  }, [user, courseId]);

  const toggleFavorite = async () => {
    if (!user) return;
    setFavoriteBusy(true);
    try {
      if (favorite) {
        await api(`/favorites/${encodeURIComponent(courseId)}`, { method: 'DELETE' });
        setFavorite(false);
      } else {
        await api(`/favorites/${encodeURIComponent(courseId)}`, { method: 'POST' });
        setFavorite(true);
      }
    } catch {
      // Silencieux : l'état précédent reste affiché.
    } finally {
      setFavoriteBusy(false);
    }
  };

  if (loading) {
    return (
      <div className="container page-body">
        <div className="skeleton-hero" />
        <div className="skeleton-lines"><span /><span /><span /></div>
      </div>
    );
  }

  if (error || !course) {
    return (
      <div className="container page-body">
        <div className="empty-state">
          <span className="empty-icon" aria-hidden="true">📕</span>
          <h1>Cours introuvable</h1>
          <p>{error || 'Ce cours n’existe pas ou a été déplacé.'}</p>
          <Link to="/cours" className="btn btn-primary">Retour aux cours</Link>
        </div>
      </div>
    );
  }

  const category = categoryInfo(meta, course.category);
  const level = levelInfo(meta, course.level);
  const exercisesDone = course.exercises.filter((exercise) => answered[exercise.id]).length;
  const current = course.exercises[exerciseIndex];
  const goToExercises = () => document.getElementById('exercices')?.scrollIntoView({ behavior: 'smooth', block: 'start' });

  return (
    <div className="course-page">
      <div className="course-hero">
        <div className="container">
          <nav className="breadcrumbs" aria-label="Fil d’Ariane">
            <Link to="/">Accueil</Link>
            <span aria-hidden="true">/</span>
            <Link to="/cours">Cours</Link>
            <span aria-hidden="true">/</span>
            <Link to={`/cours?niveau=${course.level}`}>{level?.label ?? `${course.level}e secondaire`}</Link>
          </nav>
          <div className="course-hero-main">
            <div>
              <div className="course-hero-tags">
                <span className="badge badge-category" style={{ background: `${category?.color}18`, color: category?.color }}>
                  {category?.icon} {category?.label}
                </span>
                <span className="badge badge-level">{level?.label}</span>
                <span className="badge badge-neutral">⏱ {course.duration} min</span>
              </div>
              <h1>{course.title}</h1>
              <p className="course-subtitle"><MathText text={course.subtitle} /></p>
              <div className="course-hero-actions">
                <button type="button" className="btn btn-primary" onClick={goToExercises}>
                  Passer aux exercices
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <path d="M12 5v14M6 13l6 6 6-6" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </button>
                {user && (
                  <button type="button" className={`btn btn-outline ${favorite ? 'is-favorite' : ''}`} onClick={toggleFavorite} disabled={favoriteBusy}>
                    {favorite ? '★ Retirer des favoris' : '☆ Ajouter aux favoris'}
                  </button>
                )}
              </div>
            </div>
            <div className="course-hero-card">
              <span className="hero-card-label">Dans ce cours</span>
              <ul>
                <li><strong>{course.sections.length}</strong> parties de leçon</li>
                <li><strong>{course.formulas.length}</strong> formules clés</li>
                <li><strong>{course.examples.length}</strong> exemples résolus</li>
                <li><strong>{course.exercises.length}</strong> exercices corrigés</li>
              </ul>
              {exercisesDone > 0 && (
                <p className="hero-progress">{exercisesDone}/{course.exercises.length} exercices travaillés</p>
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="container course-layout">
        <article className="course-content">
          <section className="lesson-intro">
            <MathText text={course.intro} />
          </section>

          <section className="lesson-objectives">
            <h2>À la fin de ce cours, tu sauras…</h2>
            <ul>
              {course.objectives.map((objective) => (
                <li key={objective}><span aria-hidden="true">✓</span> <MathText text={objective} /></li>
              ))}
            </ul>
          </section>

          {course.sections.map((section, index) => (
            <section className="lesson-section" key={section.heading} id={`partie-${index + 1}`}>
              <span className="lesson-number">{String(index + 1).padStart(2, '0')}</span>
              <h2>{section.heading}</h2>
              {section.body.map((paragraph, paragraphIndex) => (
                <p key={paragraphIndex}><MathText text={paragraph} /></p>
              ))}
              {index === 0 && course.figure && <Figure spec={course.figure} />}
            </section>
          ))}

          {course.formulas.length > 0 && (
            <section className="formula-section" id="formules">
              <h2>Les formules à retenir</h2>
              <div className="formula-grid">
                {course.formulas.map((formula) => (
                  <div className="formula-card" key={formula.label}>
                    <span>{formula.label}</span>
                    <MathText text={`$$${formula.latex}$$`} />
                  </div>
                ))}
              </div>
            </section>
          )}

          {course.examples.length > 0 && (
            <section className="example-section" id="exemples">
              <h2>Exemples détaillés</h2>
              {course.examples.map((example) => (
                <div className="example-card" key={example.title}>
                  <h3><MathText text={example.title} /></h3>
                  <ol>
                    {example.steps.map((step, stepIndex) => (
                      <li key={stepIndex}><MathText text={step.text} /></li>
                    ))}
                  </ol>
                </div>
              ))}
            </section>
          )}

          <section className="keypoints" id="resume">
            <h2>À retenir en quelques points</h2>
            <ul>
              {course.keyPoints.map((point) => (
                <li key={point}><MathText text={point} /></li>
              ))}
            </ul>
          </section>

          <section className="practice-section" id="exercices">
            <div className="practice-head">
              <div>
                <span className="section-kicker">À toi de jouer</span>
                <h2>Exercices du chapitre</h2>
                <p>Chaque réponse est corrigée et expliquée. Tu peux recommencer autant de fois que tu veux.</p>
              </div>
              <span className="practice-count">{course.exercises.length} exercices</span>
            </div>

            {course.exercises.length > 0 && current ? (
              <>
                <div className="exercise-tabs" role="tablist" aria-label="Choisir un exercice">
                  {course.exercises.map((exercise, index) => (
                    <button
                      key={exercise.id}
                      type="button"
                      role="tab"
                      aria-selected={index === exerciseIndex}
                      className={`exercise-tab ${index === exerciseIndex ? 'active' : ''} ${answered[exercise.id] ? (answered[exercise.id].correct ? 'done-correct' : 'done-wrong') : ''}`}
                      onClick={() => setExerciseIndex(index)}
                    >
                      {index + 1}
                    </button>
                  ))}
                </div>
                <ExercisePlayer
                  key={current.id}
                  exercise={current}
                  index={exerciseIndex}
                  total={course.exercises.length}
                  onAnswered={(result) => setAnswered((prev) => ({ ...prev, [current.id]: result }))}
                  onNext={exerciseIndex < course.exercises.length - 1 ? () => setExerciseIndex(exerciseIndex + 1) : undefined}
                  nextLabel="Exercice suivant"
                />
              </>
            ) : (
              <p className="muted">Les exercices de ce chapitre arrivent bientôt.</p>
            )}
          </section>
        </article>

        <aside className="course-aside">
          <div className="aside-card sticky">
            <h3>Sommaire</h3>
            <a href="#partie-1">La leçon</a>
            {course.formulas.length > 0 && <a href="#formules">Les formules</a>}
            {course.examples.length > 0 && <a href="#exemples">Les exemples</a>}
            <a href="#resume">Le résumé</a>
            <a href="#exercices">Les exercices</a>
            <div className="aside-cta">
              <strong>Besoin d’aide ?</strong>
              <p>DELTA t’explique la notion autrement, étape par étape.</p>
              <Link to={`/assistant?cours=${encodeURIComponent(course.id)}`} className="btn btn-soft btn-sm">
                <span aria-hidden="true">Δ</span> Ouvrir l’assistant
              </Link>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
