import type { Course } from '../types.js';

export const level4: Course[] = [
  {
    id: '4s-algebre-identites',
    level: 4,
    category: 'algebre',
    title: 'Les identités remarquables',
    subtitle: 'Reconnaître et utiliser $(a+b)^2$, $(a-b)^2$ et $(a-b)(a+b)$',
    duration: 30,
    intro:
      "Trois développements reviennent sans cesse en algèbre : ce sont les identités remarquables. Les connaître par cœur permet de développer ou de factoriser très rapidement, et de faire du calcul mental surprenant.",
    objectives: [
      'Développer un carré d’une somme ou d’une différence',
      'Reconnaître une différence de deux carrés',
      'Factoriser une expression avec une identité remarquable',
    ],
    sections: [
      {
        heading: 'Les trois identités',
        body: [
          "$(a+b)^2 = a^2 + 2ab + b^2$ et $(a-b)^2 = a^2 - 2ab + b^2$. Attention au double produit : il est souvent oublié.",
          "$(a-b)(a+b) = a^2 - b^2$ : c’est la différence de deux carrés, très utile pour factoriser.",
        ],
      },
      {
        heading: 'Factoriser avec une identité',
        body: [
          "Reconnaître $a^2 - b^2$ permet de factoriser : $x^2 - 25 = x^2 - 5^2 = (x-5)(x+5)$.",
          "Pour un trinôme comme $x^2 + 6x + 9$, on repère $a = x$ et $b = 3$ car $2 \\times x \\times 3 = 6x$ : c’est $(x+3)^2$.",
        ],
      },
    ],
    formulas: [
      { label: 'Carré d’une somme', latex: '(a+b)^2 = a^2 + 2ab + b^2' },
      { label: 'Carré d’une différence', latex: '(a-b)^2 = a^2 - 2ab + b^2' },
      { label: 'Différence de carrés', latex: '(a-b)(a+b) = a^2 - b^2' },
    ],
    examples: [
      {
        title: 'Développer $(x + 3)^2$',
        steps: [
          { text: 'On identifie $a = x$ et $b = 3$.' },
          { text: '$(x+3)^2 = x^2 + 2 \\times x \\times 3 + 3^2$.' },
          { text: 'Résultat : $x^2 + 6x + 9$.' },
          { text: 'Erreur fréquente : écrire $x^2 + 9$ en oubliant le double produit.' },
        ],
      },
      {
        title: 'Calculer $101^2$ de tête',
        steps: [
          { text: 'On écrit $101 = 100 + 1$.' },
          { text: '$(100+1)^2 = 100^2 + 2 \\times 100 \\times 1 + 1^2$.' },
          { text: '$= 10\\,000 + 200 + 1 = 10\\,201$.' },
        ],
      },
    ],
    keyPoints: [
      'Le double produit $2ab$ ne doit jamais être oublié.',
      '$(a+b)^2 \\neq a^2 + b^2$.',
      '$a^2 - b^2$ se factorise en $(a-b)(a+b)$.',
      'Ces identités servent aussi au calcul mental.',
    ],
    exercises: [
      {
        id: '4s-ir-ex1',
        type: 'qcm',
        difficulty: 'facile',
        prompt: 'Développe $(x + 3)^2$.',
        choices: ['$x^2 + 9$', '$x^2 + 6x + 9$', '$x^2 + 3x + 9$', '$x^2 + 6x + 3$'],
        correctIndex: 1,
        hint: 'Utilise $a^2 + 2ab + b^2$ avec $b = 3$.',
        solution: ['$(x+3)^2 = x^2 + 2 \\times x \\times 3 + 3^2$.', '$= x^2 + 6x + 9$.'],
      },
      {
        id: '4s-ir-ex2',
        type: 'saisie',
        difficulty: 'moyen',
        prompt: 'Développe $(x + 5)(x - 5)$ (écris par exemple x^2-25).',
        answer: 'x^2-25',
        accept: ['x²-25', 'x^2 - 25', '-25+x^2'],
        placeholder: 'x^2-…',
        hint: 'C’est une différence de deux carrés.',
        solution: ['$(a-b)(a+b) = a^2 - b^2$ avec $a = x$ et $b = 5$.', 'Donc $(x+5)(x-5) = x^2 - 25$.'],
      },
      {
        id: '4s-ir-ex3',
        type: 'qcm',
        difficulty: 'moyen',
        prompt: 'Factorise $x^2 - 16$.',
        choices: ['$(x-4)^2$', '$(x-4)(x+4)$', '$(x-16)(x+1)$', '$(x+4)^2$'],
        correctIndex: 1,
        hint: '$16 = 4^2$.',
        solution: ['$x^2 - 16 = x^2 - 4^2$.', 'C’est une différence de deux carrés : $(x-4)(x+4)$.', 'Vérification en développant : $x^2 + 4x - 4x - 16 = x^2 - 16$.'],
      },
      {
        id: '4s-ir-ex4',
        type: 'calcul',
        difficulty: 'difficile',
        prompt: 'En utilisant une identité remarquable, calcule $101^2$.',
        answer: 10201,
        placeholder: 'Ta réponse',
        hint: 'Écris $101 = 100 + 1$.',
        solution: ['$(100+1)^2 = 100^2 + 2 \\times 100 \\times 1 + 1^2$.', '$= 10\\,000 + 200 + 1 = 10\\,201$.'],
      },
    ],
  },
  {
    id: '4s-fonctions-affines',
    level: 4,
    category: 'fonctions',
    title: 'Les fonctions affines',
    subtitle: 'Droites, coefficient directeur et ordonnée à l’origine',
    duration: 30,
    intro:
      "Une fonction affine s’écrit $f(x) = ax + b$. Son graphique est une droite. Le nombre $a$ mesure l’inclinaison (coefficient directeur) et $b$ indique où la droite coupe l’axe vertical (ordonnée à l’origine). C’est le modèle de nombreux phénomènes : abonnements, vitesse constante, conversions.",
    objectives: [
      'Calculer des images et des antécédents',
      'Identifier $a$ et $b$ et les interpréter',
      'Déterminer une fonction affine à partir de deux points',
    ],
    sections: [
      {
        heading: 'Lire les paramètres',
        body: [
          "Dans $f(x) = -3x + 4$, le coefficient directeur vaut $-3$ et l’ordonnée à l’origine vaut $4$. La droite coupe l’axe vertical en $(0 ; 4)$ et descend car $a < 0$.",
          "Si $a = 0$, la fonction est constante : sa droite est horizontale. Une fonction linéaire est un cas particulier avec $b = 0$.",
        ],
      },
      {
        heading: 'Déterminer $a$ et $b$',
        body: [
          "Avec deux points $A(x_A ; y_A)$ et $B(x_B ; y_B)$, le coefficient directeur est $a = \\frac{y_B - y_A}{x_B - x_A}$.",
          "On trouve ensuite $b$ en utilisant les coordonnées d’un des points : $y_A = a x_A + b$.",
        ],
      },
    ],
    formulas: [
      { label: 'Fonction affine', latex: 'f(x) = ax + b' },
      { label: 'Coefficient directeur', latex: 'a = \\dfrac{y_B - y_A}{x_B - x_A}' },
      { label: 'Croissance', latex: 'a > 0 \\Rightarrow f \\text{ croissante} ; \\quad a < 0 \\Rightarrow f \\text{ décroissante}' },
    ],
    examples: [
      {
        title: 'Image et antécédent',
        steps: [
          { text: 'Soit $f(x) = 2x - 3$.' },
          { text: 'Image de 5 : $f(5) = 2 \\times 5 - 3 = 7$.' },
          { text: 'Antécédent de 5 : $2x - 3 = 5$, donc $2x = 8$ et $x = 4$.' },
        ],
      },
      {
        title: 'Déterminer une fonction affine',
        steps: [
          { text: 'La droite passe par $(0 ; 2)$ et $(1 ; 5)$.' },
          { text: 'L’ordonnée à l’origine est $b = 2$ (point sur l’axe vertical).' },
          { text: '$a = \\frac{5 - 2}{1 - 0} = 3$.' },
          { text: 'La fonction est $f(x) = 3x + 2$.' },
        ],
      },
    ],
    keyPoints: [
      '$a$ est le coefficient directeur, $b$ l’ordonnée à l’origine.',
      'La droite coupe l’axe vertical en $(0 ; b)$.',
      '$a > 0$ : la fonction est croissante ; $a < 0$ : décroissante.',
      'Deux points suffisent pour déterminer une fonction affine.',
    ],
    exercises: [
      {
        id: '4s-fa-ex1',
        type: 'calcul',
        difficulty: 'facile',
        prompt: 'Soit $f(x) = 2x - 3$. Quelle est l’image de 5 ?',
        answer: 7,
        placeholder: 'f(5) = …',
        hint: 'Remplace $x$ par 5.',
        solution: ['$f(5) = 2 \\times 5 - 3 = 10 - 3 = 7$.'],
      },
      {
        id: '4s-fa-ex2',
        type: 'qcm',
        difficulty: 'facile',
        prompt: 'Quelle est l’ordonnée à l’origine de $f(x) = -3x + 4$ ?',
        choices: ['$-3$', '$3$', '$4$', '$-4$'],
        correctIndex: 2,
        hint: 'C’est la valeur de $f(0)$.',
        solution: ['L’ordonnée à l’origine est le nombre ajouté, ici 4.', 'On vérifie : $f(0) = -3 \\times 0 + 4 = 4$, donc la droite coupe l’axe en $(0 ; 4)$.'],
      },
      {
        id: '4s-fa-ex3',
        type: 'saisie',
        difficulty: 'moyen',
        prompt: 'Soit $f(x) = 2x - 3$. Quel est l’antécédent de 5 ?',
        answer: '4',
        accept: ['x=4'],
        placeholder: 'x = …',
        hint: 'Résous $2x - 3 = 5$.',
        solution: ['$2x - 3 = 5$', '$2x = 8$', '$x = 4$. Vérification : $f(4) = 5$.'],
      },
      {
        id: '4s-fa-ex4',
        type: 'qcm',
        difficulty: 'difficile',
        prompt: 'Quelle fonction affine a pour droite celle qui passe par $(0 ; 2)$ et $(1 ; 5)$ ?',
        choices: ['$f(x) = 3x + 2$', '$f(x) = 2x + 3$', '$f(x) = 5x + 2$', '$f(x) = 3x - 2$'],
        correctIndex: 0,
        hint: 'Calcule $a = \\frac{5-2}{1-0}$, puis lis $b$ sur l’axe vertical.',
        solution: ['$b = 2$ car la droite coupe l’axe vertical en $(0 ; 2)$.', '$a = \\frac{5 - 2}{1 - 0} = 3$.', 'Donc $f(x) = 3x + 2$.'],
      },
    ],
  },
  {
    id: '4s-trigonometrie-triangle-rectangle',
    level: 4,
    category: 'trigonometrie',
    title: 'Cosinus, sinus et tangente',
    subtitle: 'Calculer un angle ou un côté dans un triangle rectangle',
    duration: 35,
    intro:
      "Dans un triangle rectangle, les rapports entre les côtés ne dépendent que de l’angle aigu. Ces rapports portent un nom : cosinus, sinus et tangente. Ils permettent de relier angles et longueurs, ce qui est indispensable en topographie, en architecture ou en navigation.",
    objectives: [
      'Choisir le bon rapport trigonométrique',
      'Calculer un côté connaissant un angle',
      'Calculer un angle connaissant deux côtés',
    ],
    sections: [
      {
        heading: 'SOH-CAH-TOA',
        body: [
          "Dans un triangle rectangle, pour un angle aigu donné : $\\cos = \\frac{\\text{adjacent}}{\\text{hypoténuse}}$, $\\sin = \\frac{\\text{opposé}}{\\text{hypoténuse}}$, $\\tan = \\frac{\\text{opposé}}{\\text{adjacent}}$.",
          "L’hypoténuse est le côté opposé à l’angle droit ; l’opposé et l’adjacent se définissent par rapport à l’angle étudié.",
        ],
      },
      {
        heading: 'Utiliser la calculatrice',
        body: [
          "Pour trouver un côté, on utilise $\\sin$, $\\cos$ ou $\\tan$ de l’angle connu. Pour trouver un angle, on utilise les fonctions inverses $\\arcsin$, $\\arccos$, $\\arctan$ (touches $\\sin^{-1}$, $\\cos^{-1}$, $\\tan^{-1}$).",
          "Vérifie toujours que ta calculatrice est en **degrés** lorsque les angles sont en degrés.",
        ],
      },
    ],
    formulas: [
      { label: 'Cosinus', latex: '\\cos \\alpha = \\dfrac{\\text{adjacent}}{\\text{hypoténuse}}' },
      { label: 'Sinus', latex: '\\sin \\alpha = \\dfrac{\\text{opposé}}{\\text{hypoténuse}}' },
      { label: 'Tangente', latex: '\\tan \\alpha = \\dfrac{\\text{opposé}}{\\text{adjacent}}' },
    ],
    examples: [
      {
        title: 'Calculer un angle',
        steps: [
          { text: 'Un triangle rectangle a un côté opposé de 3 cm et une hypoténuse de 6 cm.' },
          { text: '$\\sin \\alpha = \\frac{3}{6} = 0{,}5$.' },
          { text: '$\\alpha = \\arcsin(0{,}5) = 30°$.' },
        ],
      },
      {
        title: 'Calculer un côté',
        steps: [
          { text: 'Une hypoténuse de 10 cm et un angle de 60° : on cherche le côté adjacent.' },
          { text: '$\\cos 60° = \\frac{\\text{adjacent}}{10}$.' },
          { text: 'Comme $\\cos 60° = 0{,}5$ : adjacent $= 10 \\times 0{,}5 = 5$ cm.' },
        ],
      },
    ],
    keyPoints: [
      'SOH-CAH-TOA résume les trois formules.',
      'On ne peut utiliser la trigonométrie que dans un triangle rectangle.',
      'L’hypoténuse est toujours le plus long côté.',
      'Les fonctions inverses servent à retrouver un angle.',
    ],
    exercises: [
      {
        id: '4s-tr-ex1',
        type: 'qcm',
        difficulty: 'facile',
        prompt: 'Dans un triangle rectangle, $\\cos \\alpha$ est égal à :',
        choices: ['opposé / hypoténuse', 'adjacent / hypoténuse', 'opposé / adjacent', 'hypoténuse / adjacent'],
        correctIndex: 1,
        hint: 'CAH : Cosinus = Adjacent / Hypoténuse.',
        solution: ['CAH : $\\cos \\alpha = \\frac{\\text{adjacent}}{\\text{hypoténuse}}$.', 'C’est le rapport le plus proche de l’angle, avec l’hypoténuse.'],
      },
      {
        id: '4s-tr-ex2',
        type: 'calcul',
        difficulty: 'moyen',
        prompt: 'Dans un triangle rectangle, le côté opposé à l’angle mesure 3 cm et l’hypoténuse 6 cm. Quelle est la mesure de l’angle, en degrés ?',
        answer: 30,
        tolerance: 0.5,
        unit: '°',
        figure: { kind: 'righttriangle', horizontal: 'adjacent', vertical: '3 cm (opposé)', hypotenuse: '6 cm', caption: 'L’angle cherché est en bas à gauche.' },
        placeholder: 'Ta réponse',
        hint: 'Utilise le sinus : opposé / hypoténuse.',
        solution: ['$\\sin \\alpha = \\frac{3}{6} = 0{,}5$.', '$\\alpha = \\arcsin(0{,}5) = 30°$.'],
      },
      {
        id: '4s-tr-ex3',
        type: 'calcul',
        difficulty: 'moyen',
        prompt: 'Une échelle de 10 m forme un angle de 60° avec le sol. À quelle hauteur (en m) atteint-elle le mur ? (arrondis à 0,1)',
        answer: 8.7,
        tolerance: 0.15,
        unit: 'm',
        placeholder: 'Ta réponse',
        hint: 'La hauteur est le côté opposé ; utilise $\\sin 60° = \\frac{h}{10}$.',
        solution: ['$\\sin 60° = \\frac{h}{10}$, donc $h = 10 \\times \\sin 60°$.', '$\\sin 60° \\approx 0{,}866$, donc $h \\approx 8{,}66$ m, soit environ 8,7 m.'],
      },
      {
        id: '4s-tr-ex4',
        type: 'calcul',
        difficulty: 'difficile',
        prompt: 'Un triangle rectangle a deux côtés de l’angle droit égaux. Quel est l’angle aigu, en degrés ?',
        answer: 45,
        tolerance: 0.5,
        unit: '°',
        placeholder: 'Ta réponse',
        hint: 'Calcule $\\tan \\alpha = \\frac{\\text{opposé}}{\\text{adjacent}}$.',
        solution: ['Les deux côtés de l’angle droit sont égaux, donc $\\tan \\alpha = \\frac{1}{1} = 1$.', '$\\alpha = \\arctan(1) = 45°$.', 'Le triangle est rectangle isocèle : ses deux angles aigus valent 45°.'],
      },
    ],
  },
  {
    id: '4s-probabilites-arbres',
    level: 4,
    category: 'probabilites',
    title: 'Arbres et épreuves successives',
    subtitle: 'Multiplier les probabilités le long des branches',
    duration: 30,
    intro:
      "Quand on répète une expérience aléatoire, un arbre de probabilités permet de représenter toutes les issues. Sur une branche, on multiplie les probabilités ; entre plusieurs branches, on les additionne. C’est l’outil de base pour les expériences à plusieurs étapes.",
    objectives: [
      'Construire un arbre de probabilités',
      'Calculer la probabilité d’un chemin',
      'Distinguer avec et sans remise',
    ],
    sections: [
      {
        heading: 'Lire un arbre',
        body: [
          "Chaque niveau de l’arbre correspond à une étape. La probabilité d’une issue complète (un chemin) est le produit des probabilités rencontrées sur ce chemin.",
          "Deux lancers d’une pièce équilibrée : $P(\\text{face puis face}) = \\frac{1}{2} \\times \\frac{1}{2} = \\frac{1}{4}$.",
        ],
      },
      {
        heading: 'Avec ou sans remise',
        body: [
          "Avec remise, l’objet est replacé : les probabilités restent identiques à chaque tirage.",
          "Sans remise, les probabilités changent après chaque tirage. Dans un sac de 2 rouges et 3 bleues, $P(\\text{rouge puis rouge sans remise}) = \\frac{2}{5} \\times \\frac{1}{4} = \\frac{1}{10}$.",
        ],
      },
    ],
    formulas: [
      { label: 'Chemin', latex: 'P(\\text{chemin}) = p_1 \\times p_2 \\times \\cdots' },
      { label: 'Événements incompatibles', latex: 'P(A \\text{ ou } B) = P(A) + P(B)' },
    ],
    examples: [
      {
        title: 'Deux lancers de dé',
        steps: [
          { text: 'On cherche la probabilité d’obtenir un nombre pair, puis un 6.' },
          { text: '$P(\\text{pair}) = \\frac{3}{6} = \\frac{1}{2}$ et $P(6) = \\frac{1}{6}$.' },
          { text: 'Les lancers sont indépendants : $\\frac{1}{2} \\times \\frac{1}{6} = \\frac{1}{12}$.' },
        ],
      },
      {
        title: 'Tirage sans remise',
        steps: [
          { text: 'Un sac contient 3 boules rouges et 2 bleues. On tire deux boules sans remise.' },
          { text: 'Première rouge : $\\frac{3}{5}$.' },
          { text: 'Deuxième rouge : il reste 2 rouges sur 4 boules, soit $\\frac{2}{4} = \\frac{1}{2}$.' },
          { text: '$P(\\text{deux rouges}) = \\frac{3}{5} \\times \\frac{1}{2} = \\frac{3}{10}$.' },
        ],
      },
    ],
    keyPoints: [
      'Sur un chemin, on multiplie.',
      'Entre plusieurs chemins incompatibles, on additionne.',
      'Sans remise, le total et les effectifs diminuent.',
      'Deux épreuves sont indépendantes si le résultat de l’une ne change pas la probabilité de l’autre.',
    ],
    exercises: [
      {
        id: '4s-pa-ex1',
        type: 'saisie',
        difficulty: 'facile',
        prompt: 'On lance deux fois une pièce équilibrée. Quelle est la probabilité d’obtenir deux fois face ?',
        answer: '1/4',
        accept: ['0,25', '0.25', '1 / 4'],
        placeholder: '1/…',
        hint: 'Multiplie $\\frac{1}{2}$ par $\\frac{1}{2}$.',
        solution: ['Les deux lancers sont indépendants.', '$P = \\frac{1}{2} \\times \\frac{1}{2} = \\frac{1}{4} = 0{,}25$.'],
      },
      {
        id: '4s-pa-ex2',
        type: 'qcm',
        difficulty: 'moyen',
        prompt: 'On lance un dé, puis un second. Quelle est la probabilité d’obtenir un nombre pair, puis un 6 ?',
        choices: ['$\\frac{1}{12}$', '$\\frac{1}{6}$', '$\\frac{1}{2}$', '$\\frac{4}{6}$'],
        correctIndex: 0,
        hint: '$\\frac{1}{2} \\times \\frac{1}{6}$.',
        solution: ['$P(\\text{pair}) = \\frac{3}{6} = \\frac{1}{2}$ et $P(6) = \\frac{1}{6}$.', '$P = \\frac{1}{2} \\times \\frac{1}{6} = \\frac{1}{12}$.'],
      },
      {
        id: '4s-pa-ex3',
        type: 'calcul',
        difficulty: 'difficile',
        prompt:
          'Un sac contient 2 boules rouges et 3 boules bleues. On tire une boule, on la remet, puis on en tire une seconde. Quelle est la probabilité d’obtenir deux rouges ?',
        answer: 0.16,
        tolerance: 0.005,
        placeholder: 'Ta réponse (décimal)',
        hint: '$\\frac{2}{5} \\times \\frac{2}{5}$.',
        solution: ['Avec remise, les tirages sont indépendants.', '$P = \\frac{2}{5} \\times \\frac{2}{5} = \\frac{4}{25} = 0{,}16$.'],
      },
      {
        id: '4s-pa-ex4',
        type: 'saisie',
        difficulty: 'difficile',
        prompt:
          'Même sac (2 rouges, 3 bleues), mais cette fois on tire deux boules sans remise. Quelle est la probabilité d’obtenir deux rouges ?',
        answer: '1/10',
        accept: ['0,1', '0.1', '2/20'],
        placeholder: '1/…',
        hint: 'Après le premier tirage, il reste 1 rouge sur 4 boules.',
        solution: ['Premier tirage rouge : $\\frac{2}{5}$.', 'Sans remise, il reste 1 rouge sur 4 boules : $\\frac{1}{4}$.', '$P = \\frac{2}{5} \\times \\frac{1}{4} = \\frac{2}{20} = \\frac{1}{10}$.'],
      },
    ],
  },
  {
    id: '4s-fractions-operations',
    level: 4,
    category: 'fractions',
    title: 'Les quatre opérations sur les fractions',
    subtitle: 'Additionner, soustraire, multiplier et diviser sans erreur',
    duration: 30,
    intro:
      "Les fractions suivent des règles précises. Additionner exige un dénominateur commun, multiplier est plus simple qu’on ne le croit, et diviser revient à multiplier par l’inverse. Ce chapitre consolide ces techniques indispensables en algèbre et en probabilités.",
    objectives: [
      'Additionner et soustraire des fractions',
      'Multiplier et diviser des fractions',
      'Simplifier avant de calculer',
    ],
    sections: [
      {
        heading: 'Addition et soustraction',
        body: [
          "Il faut un dénominateur commun : $\\frac{a}{b} + \\frac{c}{d} = \\frac{ad + bc}{bd}$.",
          "Exemple : $\\frac{2}{3} + \\frac{1}{4} = \\frac{8}{12} + \\frac{3}{12} = \\frac{11}{12}$.",
        ],
      },
      {
        heading: 'Multiplication et division',
        body: [
          "On multiplie les numérateurs entre eux et les dénominateurs entre eux : $\\frac{2}{3} \\times \\frac{4}{5} = \\frac{8}{15}$.",
          "Diviser par une fraction, c’est multiplier par son inverse : $\\frac{2}{3} \\div \\frac{4}{5} = \\frac{2}{3} \\times \\frac{5}{4} = \\frac{10}{12} = \\frac{5}{6}$.",
        ],
      },
    ],
    formulas: [
      { label: 'Addition', latex: '\\dfrac{a}{b} + \\dfrac{c}{d} = \\dfrac{ad + bc}{bd}' },
      { label: 'Multiplication', latex: '\\dfrac{a}{b} \\times \\dfrac{c}{d} = \\dfrac{ac}{bd}' },
      { label: 'Division', latex: '\\dfrac{a}{b} \\div \\dfrac{c}{d} = \\dfrac{a}{b} \\times \\dfrac{d}{c}' },
    ],
    examples: [
      {
        title: 'Multiplier en simplifiant',
        steps: [
          { text: 'On veut $\\frac{3}{4} \\times \\frac{8}{9}$.' },
          { text: 'On simplifie en croix : 8 et 4 se divisent par 4 ; 3 et 9 par 3.' },
          { text: 'Il reste $\\frac{1}{1} \\times \\frac{2}{3} = \\frac{2}{3}$.' },
        ],
      },
      {
        title: 'Soustraction',
        steps: [
          { text: 'Calcule $\\frac{5}{6} - \\frac{1}{4}$.' },
          { text: 'Dénominateur commun 12 : $\\frac{10}{12} - \\frac{3}{12}$.' },
          { text: '$= \\frac{7}{12}$.' },
        ],
      },
    ],
    keyPoints: [
      'Pour additionner, il faut le même dénominateur.',
      'Pour multiplier, on multiplie haut et bas, sans dénominateur commun.',
      'Diviser par $\\frac{c}{d}$ revient à multiplier par $\\frac{d}{c}$.',
      'Simplifier avant de multiplier évite les grands nombres.',
    ],
    exercises: [
      {
        id: '4s-fo-ex1',
        type: 'saisie',
        difficulty: 'facile',
        prompt: 'Calcule $\\frac{3}{4} \\times \\frac{8}{9}$ et donne le résultat sous forme irréductible.',
        answer: '2/3',
        accept: ['2 / 3', '0,666', '0.666'],
        placeholder: 'a/b',
        hint: 'Simplifie 8 avec 4, puis 3 avec 9.',
        solution: ['$\\frac{3 \\times 8}{4 \\times 9} = \\frac{24}{36}$.', 'En simplifiant par 12 : $\\frac{2}{3}$.', 'Plus rapide : $\\frac{3}{9} \\times \\frac{8}{4} = \\frac{1}{3} \\times 2 = \\frac{2}{3}$.'],
      },
      {
        id: '4s-fo-ex2',
        type: 'saisie',
        difficulty: 'moyen',
        prompt: 'Calcule $\\frac{2}{3} \\div \\frac{4}{5}$.',
        answer: '5/6',
        accept: ['5 / 6'],
        placeholder: 'a/b',
        hint: 'Multiplie par l’inverse de $\\frac{4}{5}$.',
        solution: ['$\\frac{2}{3} \\div \\frac{4}{5} = \\frac{2}{3} \\times \\frac{5}{4} = \\frac{10}{12}$.', 'En simplifiant par 2 : $\\frac{5}{6}$.'],
      },
      {
        id: '4s-fo-ex3',
        type: 'qcm',
        difficulty: 'facile',
        prompt: 'Quel est l’inverse de $\\frac{2}{5}$ ?',
        choices: ['$-\\frac{2}{5}$', '$\\frac{5}{2}$', '$\\frac{2}{5}$', '$-\\frac{5}{2}$'],
        correctIndex: 1,
        hint: 'Deux nombres sont inverses si leur produit vaut 1.',
        solution: ['L’inverse de $\\frac{2}{5}$ est $\\frac{5}{2}$.', 'Vérification : $\\frac{2}{5} \\times \\frac{5}{2} = \\frac{10}{10} = 1$.'],
      },
      {
        id: '4s-fo-ex4',
        type: 'saisie',
        difficulty: 'difficile',
        prompt: 'On mange les $\\frac{3}{4}$ d’un gâteau, puis le tiers de ce qui reste. Quelle fraction du gâteau a été mangée en tout ?',
        answer: '5/6',
        accept: ['5 / 6', '10/12'],
        placeholder: 'a/b',
        hint: 'Il reste $\\frac{1}{4}$ ; on en mange $\\frac{1}{3}$, puis on additionne.',
        solution: [
          'Après le premier repas, il reste $1 - \\frac{3}{4} = \\frac{1}{4}$.',
          'On en mange le tiers : $\\frac{1}{3} \\times \\frac{1}{4} = \\frac{1}{12}$.',
          'Total mangé : $\\frac{3}{4} + \\frac{1}{12} = \\frac{9}{12} + \\frac{1}{12} = \\frac{10}{12} = \\frac{5}{6}$.',
        ],
      },
    ],
  },
  {
    id: '4s-equations-systemes',
    level: 4,
    category: 'equations',
    title: 'Systèmes de deux équations',
    subtitle: 'Résoudre avec deux inconnues par substitution ou addition',
    duration: 35,
    intro:
      "Un système de deux équations à deux inconnues décrit deux contraintes simultanées, par exemple le nombre total d’objets et le prix total. Le résoudre, c’est trouver le couple $(x ; y)$ qui vérifie les deux équations à la fois.",
    objectives: [
      'Résoudre un système par substitution',
      'Résoudre un système par addition',
      'Traduire un problème à deux inconnues',
    ],
    sections: [
      {
        heading: 'La substitution',
        body: [
          "On exprime une inconnue en fonction de l’autre à partir d’une équation, puis on remplace dans la seconde.",
          "Pour $y = x + 2$ et $2x + y = 11$ : on remplace $y$ par $x + 2$, d’où $3x + 2 = 11$, $x = 3$ et $y = 5$.",
        ],
      },
      {
        heading: 'L’addition (combinaison)',
        body: [
          "On additionne ou soustrait les deux équations pour éliminer une inconnue. Pour $x + y = 10$ et $x - y = 4$, en additionnant : $2x = 14$, donc $x = 7$ et $y = 3$.",
          "Le couple solution doit toujours être vérifié dans les deux équations.",
        ],
      },
    ],
    formulas: [
      { label: 'Système', latex: '\\begin{cases} ax + by = c \\\\ dx + ey = f \\end{cases}' },
      { label: 'Méthode d’addition', latex: '(1) + (2) \\Rightarrow \\text{élimination d’une inconnue}' },
    ],
    examples: [
      {
        title: 'Par substitution',
        steps: [
          { text: 'Résoudre $\\begin{cases} y = 2x \\\\ 3x + y = 15 \\end{cases}$' },
          { text: 'On remplace : $3x + 2x = 15$, donc $5x = 15$ et $x = 3$.' },
          { text: 'Puis $y = 2 \\times 3 = 6$. Le couple solution est $(3 ; 6)$.' },
          { text: 'Vérification : $3 \\times 3 + 6 = 15$.' },
        ],
      },
      {
        title: 'Un problème concret',
        steps: [
          { text: 'Deux cafés et un thé coûtent 7 € ; un café et un thé coûtent 4,50 €.' },
          { text: 'Soit $c$ le prix d’un café et $t$ celui d’un thé : $2c + t = 7$ et $c + t = 4{,}5$.' },
          { text: 'En soustrayant : $c = 2{,}5$ €, puis $t = 2$ €.' },
        ],
      },
    ],
    keyPoints: [
      'Un système de deux équations peut avoir un couple unique, aucun couple ou une infinité.',
      'La substitution est pratique quand une inconnue est déjà isolée.',
      'L’addition est rapide quand les coefficients sont opposés.',
      'Le couple solution vérifie les deux équations.',
    ],
    exercises: [
      {
        id: '4s-es-ex1',
        type: 'qcm',
        difficulty: 'facile',
        prompt: 'Quel couple est solution du système $x + y = 10$ et $x - y = 4$ ?',
        choices: ['$(7 ; 3)$', '$(6 ; 4)$', '$(5 ; 5)$', '$(8 ; 2)$'],
        correctIndex: 0,
        hint: 'Additionne les deux équations.',
        solution: ['En additionnant : $2x = 14$, donc $x = 7$.', 'Puis $7 + y = 10$, donc $y = 3$.', 'Vérification : $7 - 3 = 4$. Le couple est $(7 ; 3)$.'],
      },
      {
        id: '4s-es-ex2',
        type: 'calcul',
        difficulty: 'moyen',
        prompt: 'Résous $\\begin{cases} y = x + 2 \\\\ 2x + y = 11 \\end{cases}$. Quelle est la valeur de $x$ ?',
        answer: 3,
        placeholder: 'x = …',
        hint: 'Remplace $y$ par $x + 2$ dans la seconde équation.',
        solution: ['$2x + (x + 2) = 11$', '$3x + 2 = 11$', '$x = 3$, puis $y = 5$.'],
      },
      {
        id: '4s-es-ex3',
        type: 'saisie',
        difficulty: 'moyen',
        prompt: 'Résous $\\begin{cases} x + 2y = 8 \\\\ x = y + 2 \\end{cases}$. Quelle est la valeur de $x$ ?',
        answer: '4',
        accept: ['x=4'],
        placeholder: 'x = …',
        hint: 'Remplace $x$ par $y + 2$.',
        solution: ['$(y + 2) + 2y = 8$', '$3y + 2 = 8$, donc $y = 2$.', '$x = y + 2 = 4$. Vérification : $4 + 2 \\times 2 = 8$.'],
      },
      {
        id: '4s-es-ex4',
        type: 'calcul',
        difficulty: 'difficile',
        prompt:
          'Deux cafés et un thé coûtent 7 €. Un café et un thé coûtent 4,50 €. Quel est le prix d’un café ? (en euros)',
        answer: 2.5,
        unit: '€',
        placeholder: 'Ta réponse',
        hint: 'Soustrais la seconde équation de la première.',
        solution: [
          '$2c + t = 7$ et $c + t = 4{,}5$.',
          'En soustrayant : $c = 7 - 4{,}5 = 2{,}5$ €.',
          'Puis $t = 4{,}5 - 2{,}5 = 2$ €. Vérification : $2 \\times 2{,}5 + 2 = 7$.',
        ],
      },
    ],
  },
];
