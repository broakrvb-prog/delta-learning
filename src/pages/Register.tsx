import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { errorMessage } from '../lib/api';
import { useAuth } from '../lib/auth';
import { useMeta } from '../lib/meta';
import type { Level } from '../lib/types';

export function Register() {
  const { register } = useAuth();
  const { meta } = useMeta();
  const navigate = useNavigate();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [level, setLevel] = useState<Level>(3);
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  const submit = async (event: React.FormEvent) => {
    event.preventDefault();
    if (password.length < 8) {
      setError('Choisis un mot de passe d’au moins 8 caractères.');
      return;
    }
    setBusy(true);
    setError('');
    try {
      await register({ name: name.trim(), email: email.trim(), password, level });
      navigate('/tableau-de-bord', { replace: true });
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
        <h1>Crée ton compte</h1>
        <p className="auth-lead">Gratuit, sans publicité. Ta progression est sauvegardée sur ton profil.</p>
        {error && <div className="alert alert-error">{error}</div>}
        <form onSubmit={submit} className="form">
          <label>
            Prénom et nom
            <input value={name} onChange={(event) => setName(event.target.value)} required minLength={2} maxLength={80} autoComplete="name" placeholder="Lina Dupont" />
          </label>
          <label>
            Adresse e-mail
            <input type="email" value={email} onChange={(event) => setEmail(event.target.value)} required autoComplete="email" placeholder="ton.adresse@exemple.be" />
          </label>
          <label>
            Mot de passe
            <input type="password" value={password} onChange={(event) => setPassword(event.target.value)} required minLength={8} autoComplete="new-password" placeholder="8 caractères minimum" />
            <small>Utilise au moins 8 caractères.</small>
          </label>
          <fieldset className="level-fieldset">
            <legend>Ton niveau scolaire</legend>
            <div className="chip-row">
              {(meta?.levels ?? [1, 2, 3, 4, 5, 6].map((value) => ({ level: value, short: `${value}e`, label: `${value}e secondaire` }))).map((item) => (
                <button key={item.level} type="button" className={`chip ${level === item.level ? 'active' : ''}`} onClick={() => setLevel(item.level as Level)}>
                  {item.short} sec.
                </button>
              ))}
            </div>
          </fieldset>
          <button type="submit" className="btn btn-primary btn-block" disabled={busy}>
            {busy ? 'Création…' : 'Créer mon compte'}
          </button>
        </form>
        <p className="auth-switch">Déjà inscrit ? <Link to="/connexion">Se connecter</Link></p>
      </div>
      <div className="auth-aside">
        <h2>Rejoins les élèves qui progressent à leur rythme.</h2>
        <ul>
          <li>✓ 6 niveaux, de la 1re à la 6e secondaire</li>
          <li>✓ Des exercices corrigés et expliqués</li>
          <li>✓ Un tableau de bord motivant</li>
          <li>✓ Des examens notés sur 20</li>
        </ul>
      </div>
    </div>
  );
}
