import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { errorMessage } from '../lib/api';
import { useAuth } from '../lib/auth';

export function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const from = (location.state as { from?: string } | null)?.from ?? '/tableau-de-bord';
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  const submit = async (event: React.FormEvent) => {
    event.preventDefault();
    setBusy(true);
    setError('');
    try {
      await login(email.trim(), password);
      navigate(from, { replace: true });
    } catch (err) {
      setError(errorMessage(err));
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        <span className="brand-mark" aria-hidden="true">Δ</span>
        <h1>Content de te revoir</h1>
        <p className="auth-lead">Connecte-toi pour retrouver ta progression, tes favoris et ton historique.</p>
        {error && <div className="alert alert-error">{error}</div>}
        <form onSubmit={submit} className="form">
          <label>
            Adresse e-mail
            <input type="email" value={email} onChange={(event) => setEmail(event.target.value)} required autoComplete="email" placeholder="ton.adresse@exemple.be" />
          </label>
          <label>
            Mot de passe
            <input type="password" value={password} onChange={(event) => setPassword(event.target.value)} required autoComplete="current-password" placeholder="••••••••" />
          </label>
          <button type="submit" className="btn btn-primary btn-block" disabled={busy}>
            {busy ? 'Connexion…' : 'Se connecter'}
          </button>
        </form>
        {import.meta.env.VITE_DEMO === 'true' && (
          <div className="demo-login">
            <strong>Compte de démonstration</strong>
            <span>demo@delta.local · demo1234</span>
            <button
              type="button"
              className="link-button"
              onClick={() => {
                setEmail('demo@delta.local');
                setPassword('demo1234');
              }}
            >
              Remplir automatiquement
            </button>
          </div>
        )}
        <p className="auth-switch">Pas encore de compte ? <Link to="/inscription">Créer un compte gratuit</Link></p>
      </div>
      <div className="auth-aside">
        <h2>Les maths deviennent faciles, un exercice à la fois.</h2>
        <ul>
          <li>✓ Des cours clairs pour chaque niveau</li>
          <li>✓ Des corrections qui expliquent la méthode</li>
          <li>✓ DELTA, ton assistant IA disponible</li>
          <li>✓ Une progression enregistrée automatiquement</li>
        </ul>
      </div>
    </div>
  );
}
