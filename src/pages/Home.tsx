import { Link } from 'react-router-dom';
import { useAuth } from '../lib/auth';
import { useMeta } from '../lib/meta';
import { MathText } from '../components/MathText';

const FEATURES = [
  {
    icon: '📘',
    title: 'Des cours qui expliquent vraiment',
    text: 'Chaque notion est introduite simplement, avec les formules, un exemple résolu pas à pas et un résumé à retenir.',
  },
  {
    icon: '✍️',
    title: 'Des exercices corrigés en détail',
    text: 'QCM, calculs et figures : après chaque réponse, la correction explique la méthode au lieu de donner seulement le résultat.',
  },
  {
    icon: '🤖',
    title: 'DELTA, ton assistant IA',
    text: 'Pose une question, demande une explication plus simple ou fais vérifier un calcul : DELTA t’accompagne sans jamais court-circuiter ton raisonnement.',
  },
  {
    icon: '📊',
    title: 'Une progression visible',
    text: 'Points, chapitres maîtrisés, chapitres à retravailler : ton tableau de bord te montre exactement où tu en es.',
  },
  {
    icon: '⏱️',
    title: 'Un vrai mode examen',
    text: 'Choisis un chapitre, une difficulté et une durée, réponds dans le temps imparti et reçois une note sur 20 avec les corrections.',
  },
  {
    icon: '⭐',
    title: 'Tes cours favoris à portée de main',
    text: 'Enregistre les chapitres que tu veux revoir et retrouve tout ton historique d’exercices dans ton espace personnel.',
  },
];

const STEPS = [
  {
    number: '1',
    title: 'Choisis ton niveau',
    text: 'De la 1re à la 6e secondaire, le contenu s’adapte à ton programme et à ton âge.',
  },
  {
    number: '2',
    title: 'Comprends la leçon',
    text: 'Lis l’essentiel, les formules et les exemples détaillés, puis teste ta compréhension avec les exercices.',
  },
  {
    number: '3',
    title: 'Progresse et mesure tes acquis',
    text: 'Chaque réponse est corrigée et expliquée. Ton tableau de bord met en avant ce que tu maîtrises et ce qu’il faut revoir.',
  },
];

export function Home() {
  const { meta } = useMeta();
  const { user } = useAuth();

  const stats = meta?.totals ?? { courses: 0, exercises: 0 };

  return (
    <>
      <section className="hero">
        <div className="hero-glow hero-glow-one" aria-hidden="true" />
        <div className="hero-glow hero-glow-two" aria-hidden="true" />
        <div className="container hero-grid">
          <div className="hero-copy">
            <span className="eyebrow">
              <span className="pulse-dot" /> Nouveau : l’assistant DELTA est là pour toi
            </span>
            <h1>Les maths deviennent faciles !</h1>
            <p className="hero-subtitle">Apprends, entraîne-toi et progresse à ton rythme.</p>
            <p className="hero-text">
              Cours clairs, exercices interactifs corrigés pas à pas et suivi personnalisé : tout ce qu’il faut pour
              comprendre les mathématiques du secondaire, sans stress et sans décrocher.
            </p>
            <div className="hero-actions">
              <Link to={user ? '/tableau-de-bord' : '/cours'} className="btn btn-primary btn-lg">
                Commencer à réviser
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </Link>
              <Link to="/exercices" className="btn btn-outline btn-lg">
                Essayer un exercice
              </Link>
            </div>
            <ul className="hero-bullets">
              <li><span aria-hidden="true">✓</span> 6 niveaux du secondaire</li>
              <li><span aria-hidden="true">✓</span> 12 catégories essentielles</li>
              <li><span aria-hidden="true">✓</span> Corrections expliquées</li>
            </ul>
          </div>

          <div className="hero-visual" aria-hidden="true">
            <div className="hero-card main-card">
              <div className="hero-card-top">
                <span className="mini-badge">Équation du premier degré</span>
                <span className="mini-xp">+15 pts</span>
              </div>
              <p className="hero-equation">3x + 5 = 20</p>
              <ol className="hero-steps">
                <li><span>1</span> <MathText text="On soustrait 5 des deux côtés : $3x = 15$." /></li>
                <li><span>2</span> <MathText text="On divise par 3 : $x = 5$." /></li>
                <li><span>3</span> <MathText text="Vérification : $3 \times 5 + 5 = 20$ ✓" /></li>
              </ol>
              <div className="hero-result">
                <span className="check">✓</span> Corrigé et expliqué
              </div>
            </div>
            <div className="hero-card float-card float-top">
              <span className="float-icon">📈</span>
              <div>
                <strong>Progression</strong>
                <div className="mini-progress"><span /></div>
                <small>7 chapitres maîtrisés</small>
              </div>
            </div>
            <div className="hero-card float-card float-bottom">
              <span className="float-icon delta">Δ</span>
              <div>
                <strong>DELTA</strong>
                <small>« Montre-moi l’étape qui te bloque. »</small>
              </div>
            </div>
          </div>
        </div>

        <div className="container stats-strip">
          <div><strong>{stats.courses}</strong><span>cours structurés</span></div>
          <div><strong>{stats.exercises}</strong><span>exercices corrigés</span></div>
          <div><strong>12</strong><span>catégories clés</span></div>
          <div><strong>100 %</strong><span>gratuit et sans pub</span></div>
        </div>
      </section>

      <section className="section" id="niveaux">
        <div className="container">
          <div className="section-head">
            <span className="section-kicker">Ton parcours</span>
            <h2>Choisis ton niveau scolaire</h2>
            <p>Le contenu s’adapte à ton année : mêmes notions, mais les bons exemples et le bon rythme.</p>
          </div>
          <div className="level-grid">
            {(meta?.levels ?? []).map((level) => (
              <Link
                key={level.level}
                to={`/cours?niveau=${level.level}`}
                className={`level-card ${user?.level === level.level ? 'is-current' : ''}`}
              >
                <div className="level-top">
                  <span className="level-number">{level.short}</span>
                  <span className="level-age">{level.age}</span>
                </div>
                <h3>{level.label}</h3>
                <p className="level-tagline">{level.tagline}</p>
                <p className="level-description">{level.description}</p>
                <div className="level-footer">
                  <span>{level.courseCount} cours · {level.exerciseCount} exercices</span>
                  <span className="level-arrow" aria-hidden="true">→</span>
                </div>
                {user?.level === level.level && <span className="current-flag">Ton niveau</span>}
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-soft">
        <div className="container">
          <div className="section-head">
            <span className="section-kicker">Tout au même endroit</span>
            <h2>Une plateforme pensée pour comprendre</h2>
            <p>Pas de boutons décoratifs : chaque fonctionnalité répond à un vrai besoin d’élève.</p>
          </div>
          <div className="feature-grid">
            {FEATURES.map((feature) => (
              <article className="feature-card" key={feature.title}>
                <span className="feature-icon" aria-hidden="true">{feature.icon}</span>
                <h3>{feature.title}</h3>
                <p>{feature.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <span className="section-kicker">Simple et efficace</span>
            <h2>Comment fonctionne ΔΕLTA ?</h2>
          </div>
          <div className="steps-grid">
            {STEPS.map((step) => (
              <article className="step-card" key={step.number}>
                <span className="step-number">{step.number}</span>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </article>
            ))}
          </div>
          <div className="how-demo">
            <div className="how-demo-text">
              <h3>Et si tu te trompes ? C’est là que tu apprends le plus.</h3>
              <p>
                Chaque réponse est analysée. Si elle est fausse, ΔΕLTA affiche la bonne réponse, la méthode complète
                et l’étape qui pose problème. Tu peux recommencer immédiatement, puis demander à DELTA de reformuler.
              </p>
              <Link to="/exercices" className="btn btn-primary">Tester la correction détaillée</Link>
            </div>
            <div className="how-demo-card">
              <p className="demo-question">Calcule : <MathText text="$2x + 3 = 11$" /></p>
              <div className="demo-answer wrong"><span>✗</span> x = 5</div>
              <div className="demo-correction">
                <strong>La bonne réponse est x = 4.</strong>
                <MathText text="On soustrait 3 : $2x = 8$, puis on divise par 2 : $x = 4$." />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section section-soft">
        <div className="container">
          <div className="section-head">
            <span className="section-kicker">La bibliothèque</span>
            <h2>12 catégories essentielles</h2>
            <p>Des fractions aux logarithmes, tout le programme du secondaire est couvert, niveau par niveau.</p>
          </div>
          <div className="category-grid">
            {(meta?.categories ?? []).map((category) => (
              <Link key={category.id} to={`/cours?categorie=${category.id}`} className="category-card">
                <span className="category-icon" style={{ background: `${category.color}1a`, color: category.color }}>
                  {category.icon}
                </span>
                <strong>{category.label}</strong>
                <span className="category-count">{category.courseCount} cours</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="cta-panel">
            <div className="cta-content">
              <h2>Prêt à faire décoller tes maths ?</h2>
              <p>Crée ton compte gratuit pour enregistrer ta progression, tes favoris et tes résultats d’examen.</p>
              <div className="cta-actions">
                <Link to={user ? '/tableau-de-bord' : '/inscription'} className="btn btn-white btn-lg">
                  {user ? 'Voir ma progression' : 'Créer mon compte gratuit'}
                </Link>
                <Link to="/cours" className="btn btn-glass btn-lg">Explorer les cours</Link>
              </div>
            </div>
            <div className="cta-orbit" aria-hidden="true">
              <span>π</span><span>√</span><span>∑</span><span>Δ</span>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
