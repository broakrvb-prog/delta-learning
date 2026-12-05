# ΔΕLTA

**La plateforme intelligente pour réviser les mathématiques au secondaire.**
6 niveaux, 12 catégories, 36 chapitres, 148 exercices corrigés, un mode examen et **DELTA**, l'assistant pédagogique.

---

## Démarrer en 3 minutes

Prérequis : **Node.js 22.5 ou plus** (le projet utilise `node:sqlite`, intégré à Node). Node 24 est recommandé.

```bash
npm install
npm run seed     # crée la base + le compte de démonstration
npm run dev      # API sur :3001 et interface sur :5173
```

Ouvre ensuite **http://localhost:5173**.

### Démo publique, sans serveur

Une version statique est publiée sur GitHub Pages : **https://broakrvb-prog.github.io/delta-learning/**

Elle reprend les 36 cours, les 148 exercices, le mode examen et l'assistant DELTA. Les comptes, la progression, les favoris et les examens sont enregistrés dans le navigateur (`localStorage`), sans serveur ni base de données. Compte de démonstration : `demo@delta.local` / `demo1234`.

Pour reconstruire cette démo :

```bash
npm run build:demo
```

Le dossier `dist-demo/` peut être publié tel quel sur un hébergement statique. Le routage utilise des URLs `#/...` pour fonctionner sans réécriture serveur.

### Compte de démonstration (version serveur)

| E-mail | Mot de passe |
| --- | --- |
| `demo@mathfacile.be` | `demo1234` |

Le compte contient déjà des exercices réalisés, deux favoris et un examen corrigé.

### Mode production

```bash
npm run build
npm start        # http://localhost:3001 (interface + API)
```

La base SQLite est créée automatiquement dans `data/mathfacile.db` au premier démarrage.
Variables optionnelles : `PORT` (défaut 3001), `MATHFACILE_DB` (chemin de la base), `COOKIE_SECURE=true` (cookie de session HTTPS uniquement, à activer derrière HTTPS).

---

## Ce que contient la plateforme

### Cours
- 36 chapitres répartis sur les 6 niveaux du secondaire et les 12 catégories : algèbre, géométrie, fractions, équations, fonctions, pourcentages, proportionnalité, puissances, racines carrées, statistiques, probabilités, trigonométrie.
- Chaque chapitre : objectifs, explication, formules, exemples détaillés pas à pas, figures géométriques, résumé et exercices associés.
- Filtres par niveau, catégorie et recherche texte ; favoris ; lien direct vers l'assistant avec le cours en contexte.

### Exercices
- 148 exercices : QCM, réponse à saisir, calcul, figures (triangles, fractions, graphiques).
- Trois difficultés : facile (10 pts), moyen (15 pts), difficile (25 pts).
- Correction immédiate **expliquée** : bonne réponse, étapes de la solution, indice, possibilité de recommencer.
- Les réponses correctes ne sont jamais envoyées au navigateur avant validation (elles sont retirées côté serveur).

### Tableau de bord et progression
- Exercices réalisés, taux de réussite, points, cours commencés / maîtrisés, série de jours.
- Statistiques par catégorie, chapitres à retravailler, historique détaillé et badges.
- Barres de progression et récompenses.

### Mode examen
- Choix du niveau, du chapitre, de la difficulté, du nombre de questions et de la durée.
- Chronomètre, navigation entre les questions, note sur 20, correction détaillée et enregistrement dans l'historique pour les comptes connectés.

### Assistant DELTA
- Résout les équations du premier et du second degré étape par étape, vérifie une solution, calcule un pourcentage, additionne des fractions, explique une notion, donne un exemple ou un indice.
- Réponses rédigées en français, avec formule et étapes, et suggestions de suivi.
- **Fonctionne sans clé API** : moteur pédagogique local (analyse de la question + solveur symbolique + base de connaissances des 36 chapitres). Aucune donnée d'élève n'est envoyée à un service externe.
- Pour brancher plus tard un grand modèle de langage, remplacez `answerQuestion()` dans `server/assistant.ts` par un appel à votre fournisseur, en conservant la forme `TutorReply` (`message`, `steps`, `suggestions`).

### Interface
- Design responsive bleu, blanc et violet, animations discrètes, navigation mobile.
- **Mode clair ou sombre** : bouton dans l'en-tête, préférence mémorisée dans le navigateur (`mf-theme`) et respectée au rechargement. Le mode suit aussi la préférence système au premier passage.

### Comptes
- Inscription, connexion, déconnexion, profil (nom, niveau), favoris, historique.
- Mots de passe hachés avec **scrypt** (sel aléatoire), sessions opaques en base, cookie `HttpOnly` + `SameSite=Lax`, expiration 30 jours.
- Limitation de débit sur la connexion et l'assistant.

---

## Architecture

```
server/
  app.ts              application Express (testable sans écouter)
  index.ts            démarrage HTTP
  db.ts               SQLite (node:sqlite), utilisateurs, sessions, progression
  auth.ts             hachage scrypt, sessions, middleware utilisateur
  grading.ts          normalisation et correction des réponses
  math/parser.ts      évaluateur et solveur d'équations
  assistant.ts        moteur pédagogique DELTA
  routes/             auth, content, progress, exam, assistant
  content/            6 fichiers de niveau + méta + types
  seed.ts             compte de démonstration
  tests/api.test.ts   25 vérifications d'API
src/
  pages/              Accueil, Cours, Détail, Exercices, Tableau de bord,
                      Examen, Assistant, Profil, Favoris, Connexion, Inscription
  components/         Layout, ExercisePlayer, MathText (KaTeX), Figure, etc.
  lib/                client API, authentification, métadonnées, thème, types
  index.css           design responsive bleu / blanc / violet
```

### Ajouter un cours
1. Ouvre le fichier du niveau dans `server/content/chapters/levelN.ts`.
2. Ajoute un objet `Course` (id unique `Niveau-categorie-nom`, catégorie, titre, sections, formules, exemples, points clés, exercices).
3. Redémarre : les pages cours, filtres, exercices et statistiques se mettent à jour automatiquement.

Les types sont dans `server/content/types.ts` ; les catégories et niveaux dans `server/content/meta.ts`.

---

## Vérifications

```bash
npm test          # 25 vérifications d'API (inscription, sessions, progression,
                  # favoris, examen, assistant, historique, déconnexion)
npm run build     # TypeScript + build Vite (version serveur)
npm run build:demo # TypeScript + build statique pour GitHub Pages
```

La mise en page a été contrôlée à 390 px de large : aucun débordement horizontal, navigation remplacée par le menu mobile.

---

## Limites connues

- L'assistant DELTA est un moteur local à base de règles : très fiable sur les équations, pourcentages, fractions et les 36 chapitres, mais il ne dialogue pas librement comme un LLM généraliste.
- La réinitialisation de mot de passe par e-mail n'est pas branchée (aucun service d'e-mail n'est configuré).
- Le programme suivi est le programme belge du secondaire (1re à 6e).
- Les données restent locales à l'instance (SQLite) ; pour un déploiement multi-serveurs, prévoir une base PostgreSQL et un stockage de sessions partagé.

---

© 2026 ΔΕLTA — projet éducatif indépendant.
