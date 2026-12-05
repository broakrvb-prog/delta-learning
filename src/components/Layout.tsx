import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import type { ReactNode } from 'react';
import { useAuth } from '../lib/auth';
import { useMeta, levelInfo } from '../lib/meta';
import { useTheme } from '../lib/theme';

const NAV = [
  { to: '/', label: 'Accueil', end: true },
  { to: '/cours', label: 'Cours' },
  { to: '/exercices', label: 'Exercices' },
  { to: '/examen', label: 'Examen' },
  { to: '/assistant', label: 'Assistant DELTA' },
];

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [pathname]);
  return null;
}

function initials(name: string) {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join('');
}

export function Layout({ children }: { children: ReactNode }) {
  const { user, logout } = useAuth();
  const { meta } = useMeta();
  const { theme, toggle: toggleTheme } = useTheme();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    setMobileOpen(false);
    setMenuOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) setMenuOpen(false);
    };
    document.addEventListener('mousedown', onClick);
    return () => document.removeEventListener('mousedown', onClick);
  }, []);

  const handleLogout = async () => {
    await logout();
    setMenuOpen(false);
    navigate('/');
  };

  return (
    <div className="app-shell">
      <ScrollToTop />
      <a className="skip-link" href="#contenu">
        Aller au contenu
      </a>
      {import.meta.env.VITE_DEMO === 'true' && (
        <div className="demo-bar">
          Version démo en ligne · les comptes et la progression sont enregistrés dans ce navigateur.
        </div>
      )}
      <header className="site-header">
        <div className="container header-inner">
          <Link to="/" className="brand" aria-label="ΔΕLTA, accueil">
            <span className="brand-mark" aria-hidden="true">
              <span>√</span>
            </span>
            <span className="brand-text">
              ΔΕ<span>LTA</span>
            </span>
          </Link>

          <nav className="main-nav" aria-label="Navigation principale">
            {NAV.map((item) => (
              <NavLink key={item.to} to={item.to} end={item.end} className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}>
                {item.label}
              </NavLink>
            ))}
            {user && (
              <NavLink to="/tableau-de-bord" className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}>
                Tableau de bord
              </NavLink>
            )}
          </nav>

          <div className="header-actions">
            <button
              type="button"
              className="theme-toggle"
              aria-label="Mode sombre"
              aria-pressed={theme === 'dark'}
              title={theme === 'dark' ? 'Passer en mode clair' : 'Passer en mode sombre'}
              onClick={toggleTheme}
            >
              {theme === 'dark' ? (
                <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <circle cx="12" cy="12" r="4.2" stroke="currentColor" strokeWidth="1.9" />
                  <path d="M12 2.4v2.1M12 19.5v2.1M2.4 12h2.1M19.5 12h2.1M5.2 5.2l1.5 1.5M17.3 17.3l1.5 1.5M18.8 5.2l-1.5 1.5M6.7 17.3l-1.5 1.5" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" />
                </svg>
              ) : (
                <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path d="M20.2 14.4A8.3 8.3 0 0 1 9.6 3.8a8.3 8.3 0 1 0 10.6 10.6Z" stroke="currentColor" strokeWidth="1.9" strokeLinejoin="round" />
                </svg>
              )}
            </button>
            {user ? (
              <div className="user-menu" ref={menuRef}>
                <button type="button" className="user-button" aria-haspopup="menu" aria-expanded={menuOpen} onClick={() => setMenuOpen((open) => !open)}>
                  <span className="avatar">{initials(user.name)}</span>
                  <span className="user-meta">
                    <strong>{user.name.split(' ')[0]}</strong>
                    <small>{levelInfo(meta, user.level)?.short ?? `${user.level}e secondaire`}</small>
                  </span>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <path d="M6 9l6 6 6-6" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </button>
                {menuOpen && (
                  <div className="dropdown" role="menu">
                    <Link to="/tableau-de-bord" role="menuitem">
                      Mon tableau de bord
                    </Link>
                    <Link to="/profil" role="menuitem">
                      Mon profil
                    </Link>
                    <Link to="/favoris" role="menuitem">
                      Mes favoris
                    </Link>
                    <button type="button" role="menuitem" onClick={handleLogout}>
                      Se déconnecter
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <div className="auth-actions">
                <Link to="/connexion" className="btn btn-ghost btn-sm">
                  Se connecter
                </Link>
                <Link to="/inscription" className="btn btn-primary btn-sm">
                  Créer un compte
                </Link>
              </div>
            )}
            <button
              type="button"
              className="menu-toggle"
              aria-label={mobileOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen((open) => !open)}
            >
              <span className={mobileOpen ? 'bars open' : 'bars'} />
            </button>
          </div>
        </div>

        {mobileOpen && (
          <div className="mobile-nav">
            {NAV.map((item) => (
              <NavLink key={item.to} to={item.to} end={item.end} className={({ isActive }) => (isActive ? 'mobile-link active' : 'mobile-link')}>
                {item.label}
              </NavLink>
            ))}
            {user ? (
              <>
                <NavLink to="/tableau-de-bord" className="mobile-link">Tableau de bord</NavLink>
                <NavLink to="/profil" className="mobile-link">Mon profil</NavLink>
                <button type="button" className="mobile-link as-button" onClick={handleLogout}>Se déconnecter</button>
              </>
            ) : (
              <div className="mobile-auth">
                <Link to="/connexion" className="btn btn-outline">Se connecter</Link>
                <Link to="/inscription" className="btn btn-primary">Créer un compte</Link>
              </div>
            )}
          </div>
        )}
      </header>

      <main id="contenu">{children}</main>

      <footer className="site-footer">
        <div className="container footer-grid">
          <div className="footer-brand">
            <Link to="/" className="brand">
              <span className="brand-mark" aria-hidden="true"><span>√</span></span>
              <span className="brand-text">ΔΕ<span>LTA</span></span>
            </Link>
            <p>La plateforme qui rend les mathématiques du secondaire plus claires, plus concrètes et plus motivantes.</p>
            <p className="footer-note">Site éducatif indépendant — programme belge du secondaire.</p>
          </div>
          <div>
            <h3>Apprendre</h3>
            <Link to="/cours">Tous les cours</Link>
            <Link to="/exercices">Exercices interactifs</Link>
            <Link to="/examen">Mode examen</Link>
            <Link to="/assistant">Assistant DELTA</Link>
          </div>
          <div>
            <h3>Mon espace</h3>
            <Link to="/tableau-de-bord">Tableau de bord</Link>
            <Link to="/favoris">Cours favoris</Link>
            <Link to="/profil">Mon profil</Link>
            {!user && <Link to="/inscription">Créer un compte</Link>}
          </div>
          <div>
            <h3>Niveaux</h3>
            {(meta?.levels ?? []).map((item) => (
              <Link key={item.level} to={`/cours?niveau=${item.level}`}>{item.label}</Link>
            ))}
          </div>
        </div>
        <div className="container footer-bottom">
          <span>© {new Date().getFullYear()} ΔΕLTA</span>
          <span>Les maths deviennent faciles, un exercice à la fois.</span>
        </div>
      </footer>
    </div>
  );
}
