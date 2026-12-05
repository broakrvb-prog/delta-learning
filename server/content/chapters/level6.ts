import type { Course } from '../types.js';

export const level6: Course[] = [
  {
    id: '6s-fonctions-exponentielle',
    level: 6,
    category: 'fonctions',
    title: 'La fonction exponentielle',
    subtitle: 'Croissance et décroissance exponentielles',
    duration: 35,
    intro:
      "Une fonction exponentielle est de la forme $f(x) = a^x$ avec $a > 0$. Elle modélise les phénomènes où chaque étape multiplie la quantité par un même facteur : intérêts, croissance d’une population, refroidissement, désintégration radioactive.",
    objectives: [
      'Reconnaître une fonction exponentielle',
      'Utiliser les propriétés des puissances',
      'Résoudre une équation exponentielle simple',
    ],
    sections: [
      {
        heading: 'Définition et propriétés',
        body: [
          "Pour $a > 0$, la fonction $f(x) = a^x$ est définie sur $\\mathbb{R}$ et vérifie $f(0) = 1$, $a^{x+y} = a^x \\times a^y$ et $a^{-x} = \\frac{1}{a^x}$.",
          "Si $a > 1$, la fonction est strictement croissante. Si $0 < a < 1$, elle est strictement décroissante.",
        ],
      },
      {
        heading: 'Équations exponentielles',
        body: [
          "Pour résoudre $a^x = a^y$, on utilise la stricte monotonie : $x = y$.",
          "Exemple : $2^x = 8$ s’écrit $2^x = 2^3$, donc $x = 3$. De même $2^x = \\frac{1}{4} = 2^{-2}$ donne $x = -2$.",
        ],
      },
    ],
    formulas: [
      { label: 'Fonction exponentielle', latex: 'f(x) = a^x, \\quad a > 0' },
      { label: 'Propriétés', latex: 'a^{x+y} = a^x a^y, \\quad a^{-x} = \\dfrac{1}{a^x}' },
      { label: 'Équation', latex: 'a^x = a^y \\iff x = y' },
    ],
    examples: [
      {
        title: 'Population qui double',
        steps: [
          { text: 'Une bactérie : la population double toutes les heures. On part de 100 bactéries.' },
          { text: 'Après $x$ heures : $N(x) = 100 \\times 2^x$.' },
          { text: 'Après 3 heures : $N(3) = 100 \\times 8 = 800$.' },
        ],
      },
      {
        title: 'Résoudre $3^x = 81$',
        steps: [
          { text: 'On écrit 81 comme une puissance de 3 : $81 = 3^4$.' },
          { text: '$3^x = 3^4$.' },
          { text: 'La fonction $x \\mapsto 3^x$ est strictement croissante, donc $x = 4$.' },
        ],
      },
    ],
    keyPoints: [
      '$a^0 = 1$ pour tout $a > 0$.',
      '$a^x$ est toujours strictement positif.',
      'Croissante si $a > 1$, décroissante si $0 < a < 1$.',
      'On se ramène à la même base pour résoudre une équation.',
    ],
    exercises: [
      {
        id: '6s-ex-ex1',
        type: 'calcul',
        difficulty: 'facile',
        prompt: 'Quelle est la valeur de $2^0$ ?',
        answer: 1,
        placeholder: 'Ta réponse',
        hint: 'Tout nombre non nul élevé à la puissance 0 vaut 1.',
        solution: ['$2^0 = 1$ : c’est vrai pour toute base $a > 0$.'],
      },
      {
        id: '6s-ex-ex2',
        type: 'calcul',
        difficulty: 'moyen',
        prompt: 'Résous $3^x = 81$. Quelle est la valeur de $x$ ?',
        answer: 4,
        placeholder: 'x = …',
        hint: '$81 = 3^4$.',
        solution: ['$81 = 3^4$, donc $3^x = 3^4$.', 'La fonction exponentielle de base 3 est injective, donc $x = 4$.'],
      },
      {
        id: '6s-ex-ex3',
        type: 'saisie',
        difficulty: 'moyen',
        prompt: 'Résous $2^x = \\frac{1}{16}$. Quelle est la valeur de $x$ ?',
        answer: '-4',
        accept: ['x=-4'],
        placeholder: 'x = …',
        hint: '$16 = 2^4$ et $\\frac{1}{2^4} = 2^{-4}$.',
        solution: ['$\\frac{1}{16} = \\frac{1}{2^4} = 2^{-4}$.', '$2^x = 2^{-4}$ donc $x = -4$.'],
      },
      {
        id: '6s-ex-ex4',
        type: 'calcul',
        difficulty: 'difficile',
        prompt:
          'Une population de 100 bactéries double chaque heure. Combien y en a-t-il après 3 heures ?',
        answer: 800,
        placeholder: 'Ta réponse',
        hint: 'Multiplie par 2 trois fois de suite.',
        solution: ['$N(x) = 100 \\times 2^x$.', '$N(3) = 100 \\times 2^3 = 100 \\times 8 = 800$.'],
      },
    ],
  },
  {
    id: '6s-probabilites-denombrement',
    level: 6,
    category: 'probabilites',
    title: 'Dénombrement et probabilités',
    subtitle: 'Compter les issues avec arrangements et combinaisons',
    duration: 35,
    intro:
      "Quand une expérience a beaucoup d’issues, les énumérer est impossible : il faut compter intelligemment. Le principe multiplicatif, les arrangements et les combinaisons permettent de calculer des probabilités dans les jeux de cartes, les tirages et les codes.",
    objectives: [
      'Utiliser le principe multiplicatif',
      'Distinguer arrangement et combinaison',
      'Calculer une probabilité par dénombrement',
    ],
    sections: [
      {
        heading: 'Principe multiplicatif',
        body: [
          "Si une première étape offre $n_1$ choix, la deuxième $n_2$ choix, etc., le nombre total de résultats est $n_1 \\times n_2 \\times \\cdots$.",
          "Un code de 3 chiffres distincts choisis parmi 10 : $10 \\times 9 \\times 8 = 720$ possibilités.",
        ],
      },
      {
        heading: 'Arrangements et combinaisons',
        body: [
          "Un arrangement tient compte de l’ordre : $A_n^k = \\frac{n!}{(n-k)!}$.",
          "Une combinaison ne tient pas compte de l’ordre : $\\binom{n}{k} = \\frac{n!}{k!(n-k)!}$. Une main de cartes est une combinaison, un code est un arrangement.",
        ],
      },
    ],
    formulas: [
      { label: 'Arrangements', latex: 'A_n^k = \\dfrac{n!}{(n-k)!}' },
      { label: 'Combinaisons', latex: '\\binom{n}{k} = \\dfrac{n!}{k!(n-k)!}' },
      { label: 'Probabilité', latex: 'P(A) = \\dfrac{\\text{nombre de cas favorables}}{\\text{nombre de cas possibles}}' },
    ],
    examples: [
      {
        title: 'Un comité',
        steps: [
          { text: 'On choisit 3 élèves parmi 10 pour former un comité. L’ordre n’importe pas.' },
          { text: '$\\binom{10}{3} = \\frac{10!}{3! \\, 7!} = \\frac{10 \\times 9 \\times 8}{3 \\times 2 \\times 1}$.' },
          { text: '$= \\frac{720}{6} = 120$ comités possibles.' },
        ],
      },
      {
        title: 'Probabilité d’un tirage',
        steps: [
          { text: 'Dans un sac de 5 boules numérotées, on tire 2 boules sans remise, l’ordre comptant.' },
          { text: 'Nombre de tirages : $5 \\times 4 = 20$.' },
          { text: 'Probabilité d’obtenir (1 ; 2) dans cet ordre : $\\frac{1}{20}$.' },
        ],
      },
    ],
    keyPoints: [
      'L’ordre compte : arrangement. L’ordre ne compte pas : combinaison.',
      '$\binom{n}{k}$ se lit « k parmi n ».',
      'Une probabilité est le quotient des cas favorables par les cas possibles.',
      'On vérifie toujours si l’ordre intervient avant de compter.',
    ],
    exercises: [
      {
        id: '6s-de-ex1',
        type: 'calcul',
        difficulty: 'facile',
        prompt: 'Combien de codes à 3 chiffres distincts peut-on former avec les chiffres de 0 à 9 ?',
        answer: 720,
        placeholder: 'Ta réponse',
        hint: '$10 \\times 9 \\times 8$.',
        solution: ['10 choix pour le premier chiffre, 9 pour le second, 8 pour le troisième.', '$10 \\times 9 \\times 8 = 720$ codes.'],
      },
      {
        id: '6s-de-ex2',
        type: 'calcul',
        difficulty: 'moyen',
        prompt: 'Combien vaut $\\binom{5}{2}$ ?',
        answer: 10,
        placeholder: 'Ta réponse',
        hint: '$\\binom{5}{2} = \\frac{5 \\times 4}{2 \\times 1}$.',
        solution: ['$\\binom{5}{2} = \\frac{5!}{2!\\,3!} = \\frac{5 \\times 4}{2}$', '$= 10$.'],
      },
      {
        id: '6s-de-ex3',
        type: 'calcul',
        difficulty: 'moyen',
        prompt: 'Combien de « mots » différents peut-on former avec les 4 lettres M, A, T, H (toutes utilisées) ?',
        answer: 24,
        placeholder: 'Ta réponse',
        hint: 'C’est le nombre de permutations de 4 objets : $4!$.',
        solution: ['$4! = 4 \\times 3 \\times 2 \\times 1$', '$= 24$ mots différents.'],
      },
      {
        id: '6s-de-ex4',
        type: 'calcul',
        difficulty: 'difficile',
        prompt: 'Combien de comités de 3 personnes peut-on former parmi 10 personnes ?',
        answer: 120,
        placeholder: 'Ta réponse',
        hint: 'L’ordre n’importe pas : c’est $\\binom{10}{3}$.',
        solution: ['Un comité est un ensemble : l’ordre n’intervient pas.', '$\\binom{10}{3} = \\frac{10 \\times 9 \\times 8}{3 \\times 2 \\times 1} = 120$.'],
      },
    ],
  },
  {
    id: '6s-geometrie-vecteurs',
    level: 6,
    category: 'geometrie',
    title: 'Vecteurs et repérage',
    subtitle: 'Coordonnées, norme, milieu et colinéarité',
    duration: 35,
    intro:
      "Un vecteur décrit un déplacement : sa direction, son sens et sa longueur. Dans un repère, on le représente par un couple de coordonnées. Les vecteurs permettent de démontrer des alignements et des parallélismes sans figure complexe.",
    objectives: [
      'Calculer les coordonnées d’un vecteur',
      'Calculer une norme et un milieu',
      'Tester la colinéarité de deux vecteurs',
    ],
    sections: [
      {
        heading: 'Coordonnées et norme',
        body: [
          "Si $A(x_A ; y_A)$ et $B(x_B ; y_B)$, alors $\\overrightarrow{AB}\\binom{x_B - x_A}{y_B - y_A}$.",
          "La norme est $\\|\\overrightarrow{AB}\\| = \\sqrt{(x_B - x_A)^2 + (y_B - y_A)^2}$ : c’est la distance $AB$.",
        ],
      },
      {
        heading: 'Milieu et colinéarité',
        body: [
          "Le milieu $I$ de $[AB]$ a pour coordonnées $\\left(\\frac{x_A + x_B}{2} ; \\frac{y_A + y_B}{2}\\right)$.",
          "Deux vecteurs $\\vec{u}(x ; y)$ et $\\vec{v}(x' ; y')$ sont colinéaires si leur déterminant est nul : $xy' - yx' = 0$.",
        ],
      },
    ],
    formulas: [
      { label: 'Vecteur', latex: '\\overrightarrow{AB}\\binom{x_B - x_A}{y_B - y_A}' },
      { label: 'Norme', latex: '\\|\\overrightarrow{AB}\\| = \\sqrt{(x_B-x_A)^2 + (y_B-y_A)^2}' },
      { label: 'Colinéarité', latex: 'xy\' - yx\' = 0' },
    ],
    examples: [
      {
        title: 'Coordonnées et distance',
        steps: [
          { text: 'Soit $A(2 ; 3)$ et $B(5 ; 7)$.' },
          { text: '$\\overrightarrow{AB}\\binom{5-2}{7-3} = \\binom{3}{4}$.' },
          { text: '$AB = \\sqrt{3^2 + 4^2} = \\sqrt{25} = 5$.' },
        ],
      },
      {
        title: 'Trouver $k$ pour être colinéaire',
        steps: [
          { text: 'On cherche $k$ tel que $\\vec{u}(2 ; 3)$ et $\\vec{v}(4 ; k)$ soient colinéaires.' },
          { text: 'Déterminant : $2k - 3 \\times 4 = 0$.' },
          { text: '$2k = 12$, donc $k = 6$. Ici $\\vec{v} = 2\\vec{u}$.' },
        ],
      },
    ],
    keyPoints: [
      'Un vecteur se calcule « extrémité moins origine ».',
      'La norme d’un vecteur est une distance.',
      'Le milieu est la moyenne des coordonnées.',
      'Déterminant nul $\\iff$ vecteurs colinéaires.',
    ],
    exercises: [
      {
        id: '6s-ve-ex1',
        type: 'qcm',
        difficulty: 'facile',
        prompt: 'Avec $A(2 ; 3)$ et $B(5 ; 7)$, quelles sont les coordonnées de $\\overrightarrow{AB}$ ?',
        choices: ['$(3 ; 4)$', '$(7 ; 10)$', '$(-3 ; -4)$', '$(4 ; 3)$'],
        correctIndex: 0,
        hint: 'Extrémité moins origine.',
        solution: ['$\\overrightarrow{AB}\\binom{5 - 2}{7 - 3} = \\binom{3}{4}$.'],
      },
      {
        id: '6s-ve-ex2',
        type: 'calcul',
        difficulty: 'moyen',
        prompt: 'Toujours avec $A(2 ; 3)$ et $B(5 ; 7)$, quelle est la longueur $AB$ ?',
        answer: 5,
        placeholder: 'AB = …',
        hint: 'Pythagore avec les coordonnées du vecteur.',
        solution: ['$AB = \\sqrt{(5-2)^2 + (7-3)^2}$', '$= \\sqrt{9 + 16} = \\sqrt{25} = 5$.'],
      },
      {
        id: '6s-ve-ex3',
        type: 'qcm',
        difficulty: 'moyen',
        prompt: 'Quel est le milieu de $[AB]$ avec $A(2 ; 3)$ et $B(5 ; 7)$ ?',
        choices: ['$(3{,}5 ; 5)$', '$(7 ; 10)$', '$(1{,}5 ; 2)$', '$(3 ; 4)$'],
        correctIndex: 0,
        hint: 'Fais la moyenne des abscisses et celle des ordonnées.',
        solution: ['$x_I = \\frac{2 + 5}{2} = 3{,}5$ et $y_I = \\frac{3 + 7}{2} = 5$.', 'Le milieu est $(3{,}5 ; 5)$.'],
      },
      {
        id: '6s-ve-ex4',
        type: 'calcul',
        difficulty: 'difficile',
        prompt: 'Pour quelle valeur de $k$ les vecteurs $\\vec{u}(2 ; 3)$ et $\\vec{v}(4 ; k)$ sont-ils colinéaires ?',
        answer: 6,
        placeholder: 'k = …',
        hint: 'Le déterminant $2k - 3 \\times 4$ doit être nul.',
        solution: ['Colinéarité : $2 \\times k - 3 \\times 4 = 0$.', '$2k = 12$, donc $k = 6$.', 'On a bien $\\vec{v} = 2\\vec{u}$.'],
      },
    ],
  },
  {
    id: '6s-algebre-inequations',
    level: 6,
    category: 'algebre',
    title: 'Inéquations et tableaux de signes',
    subtitle: 'Résoudre des inéquations produit et quotient',
    duration: 35,
    intro:
      "Résoudre une inéquation, c’est trouver tous les nombres qui la vérifient, souvent une réunion d’intervalles. Pour les produits et quotients, un tableau de signes organise l’étude. C’est la base de l’optimisation et de l’étude de fonctions.",
    objectives: [
      'Résoudre une inéquation du premier degré',
      'Construire un tableau de signes',
      'Résoudre une inéquation produit ou quotient',
    ],
    sections: [
      {
        heading: 'Règles de base',
        body: [
          "On peut ajouter ou soustraire un même nombre aux deux membres sans changer le sens de l’inégalité.",
          "On peut multiplier ou diviser par un nombre **strictement positif** sans changer le sens ; par un nombre **négatif**, on change le sens. Exemple : $-2x > 6$ donne $x < -3$.",
        ],
      },
      {
        heading: 'Tableau de signes',
        body: [
          "On cherche les valeurs qui annulent chaque facteur, puis on étudie le signe de chaque facteur sur les intervalles délimités.",
          "Pour $(x-1)(x+2) \\leq 0$, le produit est négatif entre les racines : $x \\in [-2 ; 1]$. Pour un quotient, on exclut les valeurs qui annulent le dénominateur.",
        ],
      },
    ],
    formulas: [
      { label: 'Inéquation du premier degré', latex: 'ax + b > 0' },
      { label: 'Produit', latex: 'A(x) \\times B(x) \\text{ : signe étudié facteur par facteur}' },
      { label: 'Quotient', latex: '\\dfrac{A(x)}{B(x)} \\text{ est défini si } B(x) \\neq 0' },
    ],
    examples: [
      {
        title: 'Une inéquation simple',
        steps: [
          { text: 'Résoudre $2x - 6 > 0$.' },
          { text: '$2x > 6$, puis $x > 3$ en divisant par 2 (positif).' },
          { text: 'Solution : $x \\in ]3 ; +\\infty[$.' },
        ],
      },
      {
        title: 'Un quotient',
        steps: [
          { text: 'Étudier le signe de $\\frac{2x - 4}{x + 1}$ sur $]-1 ; 2[$.' },
          { text: 'Pour $x \\in ]-1 ; 2[$ : $2x - 4 < 0$ et $x + 1 > 0$.' },
          { text: 'Quotient d’un négatif par un positif : le quotient est négatif.' },
        ],
      },
    ],
    keyPoints: [
      'Diviser par un négatif change le sens de l’inégalité.',
      'Un tableau de signes organise l’étude des produits et quotients.',
      'Une valeur interdite (dénominateur nul) s’exclut toujours.',
      'Les crochets sont ouverts aux bornes exclues et à l’infini.',
    ],
    exercises: [
      {
        id: '6s-in-ex1',
        type: 'qcm',
        difficulty: 'facile',
        prompt: 'Quel est l’ensemble solution de $2x - 6 > 0$ ?',
        choices: ['$x > 3$', '$x < 3$', '$x > -3$', '$x < -3$'],
        correctIndex: 0,
        hint: 'Ajoute 6 puis divise par 2.',
        solution: ['$2x > 6$', '$x > 3$', 'Solution : $x \\in ]3 ; +\\infty[$.'],
      },
      {
        id: '6s-in-ex2',
        type: 'qcm',
        difficulty: 'moyen',
        prompt: 'Quel est l’ensemble solution de $(x - 1)(x + 2) \\leq 0$ ?',
        choices: ['$[-2 ; 1]$', '$]-\\infty ; -2] \\cup [1 ; +\\infty[$', '$[-1 ; 2]$', '$[1 ; +\\infty[$'],
        correctIndex: 0,
        hint: 'Le produit de deux facteurs est négatif entre les racines.',
        solution: ['Les racines sont $-2$ et $1$.', 'Le trinôme du second degré dont le coefficient de $x^2$ est positif est négatif entre ses racines.', 'Solution : $x \\in [-2 ; 1]$.'],
      },
      {
        id: '6s-in-ex3',
        type: 'calcul',
        difficulty: 'moyen',
        prompt: 'Quelle est la valeur interdite de l’expression $\\frac{x + 3}{x - 5}$ ?',
        answer: 5,
        placeholder: 'x = …',
        hint: 'Un dénominateur ne peut pas être nul.',
        solution: ['Il faut $x - 5 \\neq 0$.', 'La valeur interdite est donc $x = 5$.'],
      },
      {
        id: '6s-in-ex4',
        type: 'qcm',
        difficulty: 'difficile',
        prompt: 'Quel est le signe de $\\frac{2x - 4}{x + 1}$ sur l’intervalle $]-1 ; 2[$ ?',
        choices: ['Négatif', 'Positif', 'Nul', 'Cela dépend de $x$'],
        correctIndex: 0,
        hint: 'Étudie le signe du numérateur et du dénominateur séparément.',
        solution: ['Sur $]-1 ; 2[$ : $2x - 4 < 0$ (car $x < 2$).', 'Et $x + 1 > 0$ (car $x > -1$).', 'Négatif divisé par positif : le quotient est négatif.'],
      },
    ],
  },
  {
    id: '6s-pourcentages-interets',
    level: 6,
    category: 'pourcentages',
    title: 'Intérêts composés et évolutions successives',
    subtitle: 'Coefficients multiplicateurs et placement à long terme',
    duration: 30,
    intro:
      "Les pourcentages se multiplient : augmenter de 20 % puis de 10 % ne revient pas à augmenter de 30 %. Les évolutions successives se modélisent avec des coefficients multiplicateurs, et les intérêts composés utilisent une puissance.",
    objectives: [
      'Utiliser un coefficient multiplicateur',
      'Calculer une valeur finale après plusieurs évolutions',
      'Résoudre un problème d’intérêts composés',
    ],
    sections: [
      {
        heading: 'Coefficient multiplicateur',
        body: [
          "Augmenter de $t\\%$ revient à multiplier par $1 + \\frac{t}{100}$ ; diminuer de $t\\%$ revient à multiplier par $1 - \\frac{t}{100}$.",
          "Deux évolutions successives se composent en multipliant leurs coefficients : une hausse de 20 % suivie d’une baisse de 20 % donne $1{,}2 \\times 0{,}8 = 0{,}96$, soit une baisse de 4 %.",
        ],
      },
      {
        heading: 'Intérêts composés',
        body: [
          "Un capital $C_0$ placé à $t\\%$ par an avec intérêts composés devient après $n$ ans : $C_n = C_0\\left(1 + \\frac{t}{100}\\right)^n$.",
          "Chaque année, les intérêts s’ajoutent au capital et produisent eux-mêmes des intérêts.",
        ],
      },
    ],
    formulas: [
      { label: 'Coefficient', latex: '1 + \\dfrac{t}{100} \\quad \\text{ou} \\quad 1 - \\dfrac{t}{100}' },
      { label: 'Intérêts composés', latex: 'C_n = C_0\\left(1 + \\frac{t}{100}\\right)^n' },
    ],
    examples: [
      {
        title: 'Placement sur 2 ans',
        steps: [
          { text: 'On place 1 000 € à 5 % par an pendant 2 ans.' },
          { text: '$C_2 = 1000 \\times 1{,}05^2$.' },
          { text: '$1{,}05^2 = 1{,}1025$.' },
          { text: '$C_2 = 1\\,102{,}50$ € (soit 102,50 € d’intérêts).' },
        ],
      },
      {
        title: 'Évolutions successives',
        steps: [
          { text: 'Un article coûte 80 €. Il augmente de 10 %, puis baisse de 30 %.' },
          { text: 'Coefficients : $1{,}1$ puis $0{,}7$.' },
          { text: '$80 \\times 1{,}1 \\times 0{,}7 = 80 \\times 0{,}77 = 61{,}60$ €.' },
          { text: 'La baisse globale est de 23 %, et non de 20 %.' },
        ],
      },
    ],
    keyPoints: [
      'On multiplie les coefficients, on n’additionne pas les pourcentages.',
      'Une hausse de 20 % puis une baisse de 20 % donne $-4\\%$.',
      '$C_n = C_0(1 + t/100)^n$ pour des intérêts composés.',
      'Le coefficient global est le produit des coefficients annuels.',
    ],
    exercises: [
      {
        id: '6s-ic-ex1',
        type: 'calcul',
        difficulty: 'facile',
        prompt: 'Quel est le coefficient multiplicateur d’une augmentation de 8 % ?',
        answer: 1.08,
        tolerance: 0.0001,
        placeholder: 'Coefficient = …',
        hint: '$1 + \\frac{8}{100}$.',
        solution: ['$1 + \\frac{8}{100} = 1 + 0{,}08$', '$= 1{,}08$.'],
      },
      {
        id: '6s-ic-ex2',
        type: 'calcul',
        difficulty: 'moyen',
        prompt: 'On place 1 000 € à 5 % par an avec intérêts composés. Quel est le capital après 2 ans ? (en euros)',
        answer: 1102.5,
        tolerance: 0.005,
        unit: '€',
        placeholder: 'Ta réponse',
        hint: '$1000 \\times 1{,}05^2$.',
        solution: ['$C_2 = 1000 \\times 1{,}05^2$', '$1{,}05^2 = 1{,}1025$', '$C_2 = 1\\,102{,}50$ €.'],
      },
      {
        id: '6s-ic-ex3',
        type: 'qcm',
        difficulty: 'moyen',
        prompt: 'Un prix augmente de 20 %, puis baisse de 20 %. Quelle est la variation globale ?',
        choices: ['Une baisse de 4 %', 'Une hausse de 4 %', 'Aucune variation', 'Une baisse de 40 %'],
        correctIndex: 0,
        hint: 'Multiplie $1{,}2$ par $0{,}8$.',
        solution: ['$1{,}2 \\times 0{,}8 = 0{,}96$.', '$0{,}96 = 1 - 0{,}04$ : le prix a baissé de 4 %.'],
      },
      {
        id: '6s-ic-ex4',
        type: 'calcul',
        difficulty: 'difficile',
        prompt:
          'Un capital de 500 € est placé à 4 % par an avec intérêts composés. Quel est le capital après 3 ans ? (arrondis au centime)',
        answer: 562.43,
        tolerance: 0.01,
        unit: '€',
        placeholder: 'Ta réponse',
        hint: '$500 \\times 1{,}04^3$.',
        solution: ['$C_3 = 500 \\times 1{,}04^3$', '$1{,}04^3 = 1{,}124\\,864$', '$C_3 \\approx 562{,}43$ €.'],
      },
    ],
  },
  {
    id: '6s-statistiques-correlation',
    level: 6,
    category: 'statistiques',
    title: 'Nuages de points et corrélation',
    subtitle: 'Décrire le lien entre deux variables',
    duration: 30,
    intro:
      "Quand on observe deux grandeurs sur les mêmes individus, on peut tracer un nuage de points et chercher si elles varient ensemble. Le coefficient de corrélation linéaire $r$, entre $-1$ et $1$, mesure la force de ce lien. Attention : corrélation n’est pas causalité.",
    objectives: [
      'Lire un nuage de points',
      'Interpréter un coefficient de corrélation',
      'Faire une prédiction à partir d’une droite d’ajustement',
    ],
    sections: [
      {
        heading: 'Le coefficient $r$',
        body: [
          "$r$ est compris entre $-1$ et $1$. Plus $|r|$ est proche de 1, plus les points sont alignés.",
          "$r > 0$ : les deux variables évoluent dans le même sens (corrélation positive). $r < 0$ : l’une augmente quand l’autre diminue (corrélation négative). $r$ proche de 0 : pas de lien linéaire.",
        ],
      },
      {
        heading: 'Ajustement et prédiction',
        body: [
          "On peut ajuster une droite $y = ax + b$ au nuage pour estimer une valeur. L’interpolation (à l’intérieur des données) est plus fiable que l’extrapolation (au-delà).",
          "Une forte corrélation ne prouve pas une causalité : un troisième facteur peut expliquer les deux variables.",
        ],
      },
    ],
    formulas: [
      { label: 'Coefficient de corrélation', latex: '-1 \\leq r \\leq 1' },
      { label: 'Droite d’ajustement', latex: 'y = ax + b' },
    ],
    examples: [
      {
        title: 'Interpréter $r$',
        steps: [
          { text: 'Une étude sur poids et taille donne $r = 0{,}92$.' },
          { text: '$r$ est proche de 1 : corrélation positive forte.' },
          { text: 'En général, les individus plus grands sont plus lourds, mais cela ne dit rien d’un individu précis.' },
        ],
      },
      {
        title: 'Prédire avec une droite',
        steps: [
          { text: 'Une droite d’ajustement est $y = 2x + 5$.' },
          { text: 'Pour $x = 10$ : $y = 2 \\times 10 + 5 = 25$.' },
          { text: 'C’est une estimation moyenne, pas une valeur garantie.' },
        ],
      },
    ],
    keyPoints: [
      '$r$ est toujours compris entre $-1$ et $1$.',
      '$|r|$ proche de 1 : points très alignés.',
      '$r$ proche de 0 : pas de lien linéaire.',
      'Corrélation n’implique pas causalité.',
    ],
    exercises: [
      {
        id: '6s-co-ex1',
        type: 'qcm',
        difficulty: 'facile',
        prompt: 'Que signifie un coefficient de corrélation $r = -0{,}95$ ?',
        choices: [
          'Une corrélation négative forte',
          'Une corrélation positive forte',
          'Une absence de corrélation',
          'Une erreur de calcul, car $r$ doit être positif',
        ],
        correctIndex: 0,
        hint: 'Le signe donne le sens, la valeur absolue la force.',
        solution: ['Le signe négatif indique que les variables évoluent en sens inverse.', '$|r| = 0{,}95$ est proche de 1 : la corrélation linéaire est forte.', 'C’est donc une corrélation négative forte.'],
      },
      {
        id: '6s-co-ex2',
        type: 'qcm',
        difficulty: 'moyen',
        prompt: 'Une forte corrélation entre deux variables prouve-t-elle qu’une variable cause l’autre ?',
        choices: ['Non, jamais', 'Oui, toujours', 'Seulement si $r > 0{,}9$', 'Seulement si l’échantillon est grand'],
        correctIndex: 0,
        hint: 'Pense à un facteur commun possible.',
        solution: ['Une corrélation, même forte, ne permet pas de conclure à une causalité.', 'Un troisième facteur peut influencer les deux variables, ou le lien peut être fortuit.'],
      },
      {
        id: '6s-co-ex3',
        type: 'calcul',
        difficulty: 'moyen',
        prompt: 'Une droite d’ajustement est $y = 2x + 5$. Quelle valeur de $y$ prédit-elle pour $x = 10$ ?',
        answer: 25,
        placeholder: 'y = …',
        hint: 'Remplace $x$ par 10.',
        solution: ['$y = 2 \\times 10 + 5$', '$= 25$.'],
      },
      {
        id: '6s-co-ex4',
        type: 'qcm',
        difficulty: 'difficile',
        prompt: 'Le coefficient de corrélation entre le nombre de glaces vendues et le nombre de noyades est positif. Quelle est l’explication la plus plausible ?',
        choices: [
          'Les deux augmentent en été : un facteur commun (la chaleur) les influence',
          'Manger des glaces provoque des noyades',
          'Les noyades font acheter des glaces',
          'Le hasard exclut toute corrélation',
        ],
        correctIndex: 0,
        hint: 'Cherche une variable qui augmente les deux en même temps.',
        solution: ['La corrélation est réelle mais ne signifie pas causalité.', 'En été, la chaleur augmente à la fois la consommation de glaces et la fréquentation des baignades, donc le risque de noyade.', 'C’est un facteur de confusion classique.'],
      },
    ],
  },
];
