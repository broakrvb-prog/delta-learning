import { useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { api, errorMessage } from '../lib/api';
import { categoryInfo, levelInfo, useMeta } from '../lib/meta';
import type { CourseSummary, Level } from '../lib/types';
import { MathText } from '../components/MathText';

export function Courses() {
  const { meta } = useMeta();
  const [params, setParams] = useSearchParams();
  const level = params.get('niveau') ?? '';
  const category = params.get('categorie') ?? '';
  const [search, setSearch] = useState(params.get('q') ?? '');
  const [debounced, setDebounced] = useState(search);
  const [courses, setCourses] = useState<CourseSummary[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const timer = window.setTimeout(() => setDebounced(search.trim()), 250);
    return () => window.clearTimeout(timer);
  }, [search]);

  useEffect(() => {
    const controller = new AbortController();
    const query = new URLSearchParams();
    if (level) query.set('level', level);
    if (category) query.set('category', category);
    if (debounced) query.set('q', debounced);
    setLoading(true);
    setError('');
    api<{ courses: CourseSummary[] }>(`/courses?${query.toString()}`, { signal: controller.signal })
      .then((data) => setCourses(data.courses))
      .catch((err) => {
        if (err instanceof DOMException && err.name === 'AbortError') return;
        setError(errorMessage(err));
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false);
      });
    return () => controller.abort();
  }, [level, category, debounced]);

  const update = (key: string, value: string) => {
    const next = new URLSearchParams(params);
    if (value) next.set(key, value);
    else next.delete(key);
    if (key === 'q') next.delete('q');
    setParams(next, { replace: true });
  };

  const updateSearch = (value: string) => {
    setSearch(value);
    const next = new URLSearchParams(params);
    if (value.trim()) next.set('q', value.trim());
    else next.delete('q');
    setParams(next, { replace: true });
  };

  const reset = () => {
    setSearch('');
    setParams(new URLSearchParams(), { replace: true });
  };

  const activeLevel = level ? levelInfo(meta, Number(level)) : undefined;
  const activeCategory = category ? categoryInfo(meta, category) : undefined;

  const heading = useMemo(() => {
    if (activeLevel && activeCategory) return `${activeCategory.label} · ${activeLevel.label}`;
    if (activeLevel) return `Les cours de ${activeLevel.label}`;
    if (activeCategory) return activeCategory.label;
    return 'Tous les cours de mathématiques';
  }, [activeLevel, activeCategory]);

  return (
    <div className="page">
      <div className="page-hero">
        <div className="container">
          <nav className="breadcrumbs" aria-label="Fil d’Ariane">
            <Link to="/">Accueil</Link>
            <span aria-hidden="true">/</span>
            <span>Cours</span>
          </nav>
          <h1>{heading}</h1>
          <p className="page-lead">
            {activeLevel?.description ??
              'Des leçons structurées, des formules claires et des exemples résolus pas à pas. Filtre par niveau et par chapitre pour trouver exactement ce dont tu as besoin.'}
          </p>
        </div>
      </div>

      <div className="container page-body">
        <div className="filter-panel">
          <div className="filter-row">
            <span className="filter-label">Niveau</span>
            <div className="chip-row">
              <button type="button" className={`chip ${!level ? 'active' : ''}`} onClick={() => update('niveau', '')}>
                Tous
              </button>
              {(meta?.levels ?? []).map((item) => (
                <button
                  key={item.level}
                  type="button"
                  className={`chip ${level === String(item.level) ? 'active' : ''}`}
                  onClick={() => update('niveau', String(item.level))}
                >
                  {item.short} sec.
                </button>
              ))}
            </div>
          </div>
          <div className="filter-row">
            <span className="filter-label">Chapitre</span>
            <select className="select" value={category} onChange={(event) => update('categorie', event.target.value)} aria-label="Filtrer par chapitre">
              <option value="">Tous les chapitres</option>
              {(meta?.categories ?? []).map((item) => (
                <option key={item.id} value={item.id}>{item.label}</option>
              ))}
            </select>
            <div className="search-field">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <circle cx="11" cy="11" r="7" stroke="currentColor" strokeWidth="2" />
                <path d="M16.5 16.5L21 21" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              </svg>
              <input
                type="search"
                placeholder="Rechercher un cours (ex. Pythagore)"
                value={search}
                onChange={(event) => updateSearch(event.target.value)}
                aria-label="Rechercher un cours"
              />
            </div>
          </div>
        </div>

        <div className="results-bar">
          <span>{loading ? 'Chargement…' : `${courses.length} cours ${courses.length > 1 ? 'trouvés' : 'trouvé'}`}</span>
          {(level || category || search) && (
            <button type="button" className="link-button" onClick={reset}>Réinitialiser les filtres</button>
          )}
        </div>

        {error && <div className="alert alert-error">{error}</div>}

        {loading ? (
          <div className="course-grid">
            {Array.from({ length: 6 }).map((_, index) => <div className="skeleton-card" key={index} />)}
          </div>
        ) : courses.length === 0 ? (
          <div className="empty-state">
            <span className="empty-icon" aria-hidden="true">🔎</span>
            <h2>Aucun cours trouvé</h2>
            <p>Essaie un autre chapitre, un autre niveau ou un mot-clé plus court.</p>
            <button type="button" className="btn btn-primary" onClick={reset}>Voir tous les cours</button>
          </div>
        ) : (
          <div className="course-grid">
            {courses.map((course) => {
              const cat = categoryInfo(meta, course.category);
              const lvl = levelInfo(meta, course.level);
              return (
                <Link to={`/cours/${course.id}`} className="course-card" key={course.id}>
                  <div className="course-card-top">
                    <span className="course-icon" style={{ background: `${cat?.color ?? '#5b6bff'}18`, color: cat?.color }}>
                      {cat?.icon ?? '📘'}
                    </span>
                    <span className="course-levels">{lvl?.short ?? `${course.level}e`} sec.</span>
                  </div>
                  <span className="course-category" style={{ color: cat?.color }}>{cat?.label}</span>
                  <h2>{course.title}</h2>
                  <p><MathText text={course.subtitle} /></p>
                  <div className="course-card-footer">
                    <span>⏱ {course.duration} min</span>
                    <span>✍ {course.exerciseCount} exercices</span>
                  </div>
                </Link>
              );
            })}
          </div>
        )}

        {!level && !category && !search && (
          <div className="level-shortcuts">
            <h2>Accès rapide par niveau</h2>
            <div className="shortcut-grid">
              {(meta?.levels ?? []).map((item) => (
                <button key={item.level} type="button" className="shortcut" onClick={() => update('niveau', String(item.level as Level))}>
                  <strong>{item.label}</strong>
                  <span>{item.tagline}</span>
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
