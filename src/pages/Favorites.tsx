import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { api, errorMessage } from '../lib/api';
import { useAuth } from '../lib/auth';
import { categoryInfo, useMeta } from '../lib/meta';
import type { CourseProgress } from '../lib/types';
import { MathText } from '../components/MathText';

export function Favorites() {
  const { user, loading: authLoading } = useAuth();
  const { meta } = useMeta();
  const [favorites, setFavorites] = useState<CourseProgress[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!user) {
      setLoading(false);
      return;
    }
    api<{ favorites: CourseProgress[] }>('/favorites')
      .then((data) => setFavorites(data.favorites))
      .catch((err) => setError(errorMessage(err)))
      .finally(() => setLoading(false));
  }, [user]);

  if (authLoading) return <div className="container page-body"><div className="skeleton-hero" /></div>;

  if (!user) {
    return (
      <div className="container page-body">
        <div className="empty-state">
          <span className="empty-icon" aria-hidden="true">⭐</span>
          <h1>Mes cours favoris</h1>
          <p>Connecte-toi pour enregistrer des cours et les retrouver ici.</p>
          <div className="inline-actions">
            <Link to="/connexion" className="btn btn-primary">Se connecter</Link>
            <Link to="/cours" className="btn btn-outline">Parcourir les cours</Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="page">
      <div className="page-hero">
        <div className="container">
          <nav className="breadcrumbs" aria-label="Fil d’Ariane">
            <Link to="/">Accueil</Link><span aria-hidden="true">/</span><span>Mes favoris</span>
          </nav>
          <h1>Mes cours favoris</h1>
          <p className="page-lead">Retrouve ici les chapitres que tu as enregistrés pour les réviser plus tard.</p>
        </div>
      </div>
      <div className="container page-body">
        {error && <div className="alert alert-error">{error}</div>}
        {loading ? (
          <div className="course-grid"><div className="skeleton-card" /><div className="skeleton-card" /></div>
        ) : favorites.length === 0 ? (
          <div className="empty-state">
            <span className="empty-icon" aria-hidden="true">⭐</span>
            <h2>Aucun favori pour l’instant</h2>
            <p>Ouvre un cours et clique sur « Ajouter aux favoris » pour le retrouver ici.</p>
            <Link to="/cours" className="btn btn-primary">Parcourir les cours</Link>
          </div>
        ) : (
          <div className="course-grid">
            {favorites.map((favorite) => {
              const info = categoryInfo(meta, favorite.category);
              return (
                <Link key={favorite.id} to={`/cours/${favorite.id}`} className="course-card">
                  <div className="course-card-top">
                    <span className="course-icon" style={{ background: `${info?.color ?? '#4c5fd5'}1a`, color: info?.color ?? '#4c5fd5' }}>{info?.icon ?? '📘'}</span>
                    <span className="badge badge-level">{favorite.level}e sec.</span>
                  </div>
                  <h3>{favorite.title}</h3>
                  <p><MathText text={favorite.subtitle} /></p>
                  <div className="course-card-footer">
                    <span>{info?.label}</span>
                    <span>{favorite.exerciseCount} exercices →</span>
                  </div>
                </Link>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
