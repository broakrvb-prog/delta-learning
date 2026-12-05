import { useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { api, errorMessage } from '../lib/api';
import { useAuth } from '../lib/auth';
import { categoryInfo, levelInfo, useMeta } from '../lib/meta';
import type { AttemptResult, Course, CourseSummary, Level } from '../lib/types';
import { DifficultyBadge } from '../components/DifficultyBadge';
import { ExercisePlayer } from '../components/ExercisePlayer';
import { MathText } from '../components/MathText';

export function Practice() {
  const { meta } = useMeta();
  const { user } = useAuth();
  const [params, setParams] = useSearchParams();
  const initialLevel = Number(params.get('niveau') ?? user?.level ?? 3) as Level;
  const [level, setLevel] = useState<Level>([1, 2, 3, 4, 5, 6].includes(initialLevel) ? initialLevel : 3);
  const [courses, setCourses] = useState<CourseSummary[]>([]);
  const [course, setCourse] = useState<Course | null>(null);
  const [selectedId, setSelectedId] = useState(params.get('cours') ?? '');
  const [exerciseIndex, setExerciseIndex] = useState(0);
  const [answered, setAnswered] = useState<Record<string, AttemptResult>>({});
  const [loadingCourses, setLoadingCourses] = useState(true);
  const [loadingCourse, setLoadingCourse] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    const controller = new AbortController();
    setLoadingCourses(true);
    api<{ courses: CourseSummary[] }>(`/courses?level=${level}`, { signal: controller.signal })
      .then((data) => {
        setCourses(data.courses);
        setSelectedId((current) => (data.courses.some((item) => item.id === current) ? current : data.courses[0]?.id ?? ''));
      })
      .catch((err) => {
        if (err instanceof DOMException && err.name === 'AbortError') return;
        setError(errorMessage(err));
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoadingCourses(false);
      });
    return () => controller.abort();
  }, [level]);

  useEffect(() => {
    if (!selectedId) {
      setCourse(null);
      return;
    }
    const controller = new AbortController();
    setLoadingCourse(true);
    setError('');
    api<{ course: Course }>(`/courses/${encodeURIComponent(selectedId)}`, { signal: controller.signal })
      .then((data) => {
        setCourse(data.course);
        setExerciseIndex(0);
      })
      .catch((err) => {
        if (err instanceof DOMException && err.name === 'AbortError') return;
        setError(errorMessage(err));
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoadingCourse(false);
      });
    return () => controller.abort();
  }, [selectedId]);

  useEffect(() => {
    const next = new URLSearchParams(params);
    next.set('niveau', String(level));
    if (selectedId) next.set('cours', selectedId);
    else next.delete('cours');
    setParams(next, { replace: true });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [level, selectedId]);

  const grouped = useMemo(() => {
    const map = new Map<string, CourseSummary[]>();
    for (const item of courses) {
      const list = map.get(item.category) ?? [];
      list.push(item);
      map.set(item.category, list);
    }
    return Array.from(map.entries());
  }, [courses]);

  const current = course?.exercises[exerciseIndex];
  const levelEntry = levelInfo(meta, level);
  const exerciseResults = Object.keys(answered).length;
  const correctResults = Object.values(answered).filter((item) => item.correct).length;

  return (
    <div className="page">
      <div className="page-hero">
        <div className="container">
          <nav className="breadcrumbs" aria-label="Fil d’Ariane">
            <Link to="/">Accueil</Link>
            <span aria-hidden="true">/</span>
            <span>Exercices</span>
          </nav>
          <h1>Entraîne-toi, une question à la fois</h1>
          <p className="page-lead">
            Choisis un chapitre, réponds, puis lis la correction détaillée. Les exercices s’adaptent à ton niveau et à la
            difficulté que tu veux travailler.
          </p>
        </div>
      </div>

      <div className="container page-body">
        <div className="practice-toolbar">
          <div className="chip-row">
            {(meta?.levels ?? []).map((item) => (
              <button key={item.level} type="button" className={`chip ${level === item.level ? 'active' : ''}`} onClick={() => setLevel(item.level)}>
                {item.short} sec.
              </button>
            ))}
          </div>
          <div className="practice-stats">
            <span><strong>{exerciseResults}</strong> exercices travaillés</span>
            <span><strong>{correctResults}</strong> réussis</span>
          </div>
        </div>

        {error && <div className="alert alert-error">{error}</div>}

        <div className="practice-layout">
          <aside className="practice-sidebar">
            <div className="sidebar-head">
              <h2>{levelEntry?.label ?? `${level}e secondaire`}</h2>
              <span>{courses.length} chapitres</span>
            </div>
            {loadingCourses ? (
              <div className="skeleton-lines"><span /><span /><span /><span /></div>
            ) : grouped.length === 0 ? (
              <p className="muted">Aucun exercice pour ce niveau.</p>
            ) : (
              grouped.map(([categoryId, list]) => {
                const cat = categoryInfo(meta, categoryId);
                return (
                  <div className="sidebar-group" key={categoryId}>
                    <h3 style={{ color: cat?.color }}>{cat?.icon} {cat?.label}</h3>
                    {list.map((item) => (
                      <button
                        key={item.id}
                        type="button"
                        className={`sidebar-course ${selectedId === item.id ? 'active' : ''}`}
                        onClick={() => setSelectedId(item.id)}
                      >
                        <span>{item.title}</span>
                        <small>{item.exerciseCount} exercices</small>
                      </button>
                    ))}
                  </div>
                );
              })
            )}
          </aside>

          <section className="practice-main">
            {loadingCourse ? (
              <div className="skeleton-hero" />
            ) : course && current ? (
              <>
                <div className="practice-course-head">
                  <div>
                    <span className="section-kicker">{categoryInfo(meta, course.category)?.label}</span>
                    <h2>{course.title}</h2>
                    <p><MathText text={course.subtitle} /></p>
                  </div>
                  <Link to={`/cours/${course.id}`} className="btn btn-outline btn-sm">Lire le cours</Link>
                </div>

                <div className="exercise-overview">
                  {course.exercises.map((exercise, index) => (
                    <button
                      key={exercise.id}
                      type="button"
                      className={`overview-item ${index === exerciseIndex ? 'active' : ''} ${answered[exercise.id] ? (answered[exercise.id].correct ? 'done-correct' : 'done-wrong') : ''}`}
                      onClick={() => setExerciseIndex(index)}
                    >
                      <span className="overview-number">{index + 1}</span>
                      <span className="overview-label">
                        <DifficultyBadge difficulty={exercise.difficulty} />
                      </span>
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
              <div className="empty-state">
                <span className="empty-icon" aria-hidden="true">🧭</span>
                <h2>Choisis un chapitre</h2>
                <p>Sélectionne un chapitre à gauche pour commencer à t’entraîner.</p>
              </div>
            )}
          </section>
        </div>
      </div>
    </div>
  );
}
