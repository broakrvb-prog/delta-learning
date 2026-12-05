import type { Course } from '../types.js';

export const level1: Course[] = [
  {
    id: '1s-fractions-comprendre',
    level: 1,
    category: 'fractions',
    title: 'Les fractions : comprendre et comparer',
    subtitle: 'Une part d’un tout, des fractions égales, des comparaisons sans piège',
    duration: 25,
    intro:
      "Une fraction décrit une part d’un tout. Dans $\\frac{3}{4}$, le 4 indique en combien de parts égales on a partagé le tout et le 3 indique combien de parts on prend. Maîtriser les fractions, c’est savoir les lire, les simplifier et les comparer.",
    objectives: [
      'Lire et représenter une fraction',
      'Reconnaître des fractions égales et simplifier',
      'Comparer deux fractions',
    ],
    sections: [
      {
        heading: 'Le vocabulaire à connaître',
        body: [
          "Dans une fraction $\\frac{a}{b}$, le nombre $a$ s’appelle le **numérateur** et $b$ le **dénominateur**. Le dénominateur ne peut jamais valoir zéro : on ne partage pas en zéro part.",
          "Une fraction est aussi une division : $\\frac{3}{4} = 3 \\div 4 = 0{,}75$. C’est pour cela qu’une fraction peut se placer sur une droite graduée.",
        ],
      },
      {
        heading: 'Des fractions égales',
        body: [
          "Si on multiplie (ou divise) le numérateur **et** le dénominateur par le même nombre non nul, la fraction ne change pas de valeur : $\\frac{2}{3} = \\frac{2 \\times 4}{3 \\times 4} = \\frac{8}{12}$.",
          "Simplifier, c’est faire le chemin inverse : diviser les deux termes par un diviseur commun. $\\frac{18}{24} = \\frac{18 \\div 6}{24 \\div 6} = \\frac{3}{4}$.",
        ],
      },
      {
        heading: 'Comparer deux fractions',
        body: [
          "Quand les dénominateurs sont identiques, on compare les numérateurs : $\\frac{7}{9} > \\frac{5}{9}$.",
          "Quand ils sont différents, on peut les mettre au même dénominateur ou utiliser le **produit en croix** : pour comparer $\\frac{a}{b}$ et $\\frac{c}{d}$ (avec $b$ et $d$ positifs), on compare $a \\times d$ et $c \\times b$.",
        ],
      },
    ],
    formulas: [
      { label: 'Fraction = part d’un tout', latex: '\\dfrac{a}{b} \\quad (b \\neq 0)' },
      { label: 'Fractions égales', latex: '\\dfrac{a}{b} = \\dfrac{a \\times k}{b \\times k}' },
      { label: 'Comparaison (produit en croix)', latex: '\\dfrac{a}{b} > \\dfrac{c}{d} \\iff a \\times d > c \\times b' },
    ],
    examples: [
      {
        title: 'Simplifier une fraction',
        steps: [
          { text: 'On veut simplifier $\\frac{18}{24}$.' },
          { text: 'On cherche un diviseur commun à 18 et 24 : 6 fonctionne (18 = 3 × 6 et 24 = 4 × 6).' },
          { text: 'On divise le haut et le bas par 6 : $\\frac{18 \\div 6}{24 \\div 6} = \\frac{3}{4}$.' },
          { text: '$\\frac{3}{4}$ est irréductible : 3 et 4 n’ont plus de diviseur commun autre que 1.' },
        ],
      },
      {
        title: 'Comparer $\\frac{3}{4}$ et $\\frac{5}{7}$',
        steps: [
          { text: 'On calcule les produits en croix : $3 \\times 7 = 21$ et $5 \\times 4 = 20$.' },
          { text: 'Comme $21 > 20$, on conclut que $\\frac{3}{4} > \\frac{5}{7}$.' },
          { text: 'Vérification décimale : $0{,}75 > 0{,}714\\ldots$ — le résultat est cohérent.' },
        ],
      },
    ],
    keyPoints: [
      'Le dénominateur ne peut pas être nul.',
      'Multiplier ou diviser les deux termes par un même nombre non nul donne une fraction égale.',
      'Pour additionner ou soustraire, il faut le même dénominateur.',
      'Le produit en croix est la méthode rapide pour comparer deux fractions.',
    ],
    exercises: [
      {
        id: '1s-fr-ex1',
        type: 'qcm',
        difficulty: 'facile',
        prompt: 'Quelle fraction représente la partie colorée de la figure ?',
        figure: { kind: 'fractionbar', numerator: 3, denominator: 4, caption: 'La bande est partagée en 4 parts égales.' },
        choices: ['$\\frac{2}{3}$', '$\\frac{3}{4}$', '$\\frac{4}{3}$', '$\\frac{3}{7}$'],
        correctIndex: 1,
        hint: 'Compte le nombre total de parts, puis le nombre de parts colorées.',
        solution: [
          'La bande est partagée en 4 parts égales : le dénominateur est 4.',
          '3 parts sont colorées : le numérateur est 3.',
          'La fraction est donc $\\frac{3}{4}$.',
        ],
      },
      {
        id: '1s-fr-ex2',
        type: 'saisie',
        difficulty: 'facile',
        prompt: 'Simplifie la fraction $\\frac{12}{18}$ (écris le résultat sous la forme a/b).',
        answer: '2/3',
        accept: ['2 / 3'],
        placeholder: '2/3',
        hint: 'Cherche un diviseur commun à 12 et 18 : 2, 3 ou 6.',
        solution: [
          '12 et 18 sont tous les deux divisibles par 6.',
          '$\\frac{12 \\div 6}{18 \\div 6} = \\frac{2}{3}$.',
          '2 et 3 n’ont plus de diviseur commun : la fraction est irréductible.',
        ],
      },
      {
        id: '1s-fr-ex3',
        type: 'qcm',
        difficulty: 'moyen',
        prompt: 'Quelle comparaison est correcte ?',
        choices: ['$\\frac{5}{8} < \\frac{3}{5}$', '$\\frac{5}{8} = \\frac{3}{5}$', '$\\frac{5}{8} > \\frac{3}{5}$', 'On ne peut pas comparer ces fractions'],
        correctIndex: 2,
        hint: 'Utilise le produit en croix : compare 5 × 5 et 3 × 8.',
        solution: [
          'Produits en croix : $5 \\times 5 = 25$ et $3 \\times 8 = 24$.',
          'Comme $25 > 24$, on a $\\frac{5}{8} > \\frac{3}{5}$.',
          'En décimal : $0{,}625 > 0{,}6$, ce qui confirme le résultat.',
        ],
      },
      {
        id: '1s-fr-ex4',
        type: 'saisie',
        difficulty: 'moyen',
        prompt: 'Calcule $\\frac{1}{4} + \\frac{2}{3}$ et donne le résultat sous forme de fraction irréductible.',
        answer: '11/12',
        accept: ['11 / 12'],
        placeholder: '11/12',
        hint: 'Mets les deux fractions sur un dénominateur commun : 12.',
        solution: [
          'Le dénominateur commun de 4 et 3 est 12.',
          '$\\frac{1}{4} = \\frac{3}{12}$ et $\\frac{2}{3} = \\frac{8}{12}$.',
          '$\\frac{3}{12} + \\frac{8}{12} = \\frac{11}{12}$, qui est déjà irréductible.',
        ],
      },
      {
        id: '1s-fr-ex5',
        type: 'saisie',
        difficulty: 'difficile',
        prompt:
          'Un réservoir est rempli aux $\\frac{3}{5}$. On en retire $\\frac{1}{4}$ de sa capacité. Quelle fraction du réservoir reste-t-il ?',
        answer: '7/20',
        accept: ['7 / 20'],
        placeholder: '7/20',
        hint: 'Soustrais les fractions après les avoir mises au même dénominateur (20).',
        solution: [
          'On calcule $\\frac{3}{5} - \\frac{1}{4}$.',
          'Dénominateur commun : $5 \\times 4 = 20$.',
          '$\\frac{3}{5} = \\frac{12}{20}$ et $\\frac{1}{4} = \\frac{5}{20}$.',
          '$\\frac{12}{20} - \\frac{5}{20} = \\frac{7}{20}$. Il reste $\\frac{7}{20}$ du réservoir, soit 35 %.',
        ],
      },
    ],
  },
  {
    id: '1s-algebre-lettres',
    level: 1,
    category: 'algebre',
    title: 'Des lettres et des nombres',
    subtitle: 'Écrire, réduire et évaluer une expression littérale',
    duration: 25,
    intro:
      "L’algèbre consiste à utiliser des lettres pour représenter des nombres inconnus ou variables. Une expression comme $3x + 2$ décrit un calcul qui dépend de la valeur de $x$. Apprendre à la lire, à la réduire et à l’évaluer est la première étape vers les équations.",
    objectives: [
      'Traduire une phrase en expression littérale',
      'Réduire une expression',
      'Calculer la valeur d’une expression',
    ],
    sections: [
      {
        heading: 'Une lettre, c’est un nombre',
        body: [
          "Dans $5x$, le nombre 5 est le **coefficient** et $x$ la lettre. $5x$ signifie $5 \\times x$ : on omet le signe de multiplication devant une lettre.",
          "On peut additionner des termes qui ont la même lettre : $3x + 2x = 5x$, comme 3 stylos + 2 stylos = 5 stylos. En revanche $3x + 2$ ne se simplifie pas : ce sont des termes différents.",
        ],
      },
      {
        heading: 'Calculer la valeur d’une expression',
        body: [
          "Pour évaluer $4x + 3$ quand $x = 2$, on remplace $x$ par 2 : $4 \\times 2 + 3 = 8 + 3 = 11$.",
          "Attention à l’ordre des opérations : la multiplication se fait avant l’addition. Et si $x = -1$, on écrit $4 \\times (-1) + 3 = -1$.",
        ],
      },
    ],
    formulas: [
      { label: 'Termes semblables', latex: 'ax + bx = (a+b)x' },
      { label: 'Distributivité simple', latex: 'k(a+b) = ka + kb' },
      { label: 'Évaluer une expression', latex: '4x + 3 \\text{ pour } x = 2 \\Rightarrow 4 \\times 2 + 3 = 11' },
    ],
    examples: [
      {
        title: 'Réduire $4x + 7 - x + 2$',
        steps: [
          { text: 'On regroupe les termes en $x$ : $4x - x = 3x$.' },
          { text: 'On regroupe les nombres : $7 + 2 = 9$.' },
          { text: 'Résultat : $3x + 9$. On ne peut pas aller plus loin car $3x$ et 9 sont différents.' },
        ],
      },
      {
        title: 'Traduire une phrase',
        steps: [
          { text: '« Le double de $x$ augmenté de 3 » : le double de $x$ est $2x$.' },
          { text: '« Augmenté de 3 » signifie qu’on ajoute 3 : $2x + 3$.' },
          { text: 'Pour $x = 5$, cela vaut $2 \\times 5 + 3 = 13$.' },
        ],
      },
    ],
    keyPoints: [
      '$3x$ signifie $3 \\times x$.',
      'On ne peut réduire que les termes semblables.',
      'Remplacer une lettre par un nombre s’appelle évaluer l’expression.',
      'La multiplication est prioritaire sur l’addition.',
    ],
    exercises: [
      {
        id: '1s-al-ex1',
        type: 'qcm',
        difficulty: 'facile',
        prompt: 'Réduis l’expression $5x + 3x$.',
        choices: ['$8x$', '$15x$', '$8$', '$8x^2$'],
        correctIndex: 0,
        hint: 'On additionne les coefficients et on garde la lettre.',
        solution: [
          '$5x$ et $3x$ sont des termes semblables : ils ont la même lettre $x$.',
          'On additionne les coefficients : $5 + 3 = 8$.',
          'Résultat : $8x$.',
        ],
      },
      {
        id: '1s-al-ex2',
        type: 'calcul',
        difficulty: 'facile',
        prompt: 'Calcule la valeur de $3a + 4$ lorsque $a = 5$.',
        answer: 19,
        placeholder: 'Ta réponse',
        hint: 'Remplace $a$ par 5, puis effectue la multiplication avant l’addition.',
        solution: ['On remplace : $3 \\times 5 + 4$.', 'La multiplication est prioritaire : $15 + 4 = 19$.'],
      },
      {
        id: '1s-al-ex3',
        type: 'qcm',
        difficulty: 'moyen',
        prompt: 'Quelle expression correspond à « le double de $x$ augmenté de 3 » ?',
        choices: ['$2 + x + 3$', '$2x + 3$', '$2(x + 3)$', '$3x + 2$'],
        correctIndex: 1,
        hint: '« Le double de $x$ » se note $2x$.',
        solution: [
          'Le double de $x$ est $2 \\times x = 2x$.',
          'Augmenter de 3 revient à ajouter 3 : $2x + 3$.',
          '$2(x+3)$ serait « le double de la somme de $x$ et de 3 », ce qui est différent.',
        ],
      },
      {
        id: '1s-al-ex4',
        type: 'saisie',
        difficulty: 'moyen',
        prompt: 'Réduis l’expression $4x + 7 - x + 2$ (écris par exemple 3x+9).',
        answer: '3x+9',
        accept: ['3x + 9', '9+3x', '9 + 3x'],
        placeholder: '3x+9',
        hint: 'Regroupe les termes en $x$ d’un côté et les nombres de l’autre.',
        solution: [
          'Termes en $x$ : $4x - x = 3x$.',
          'Nombres : $7 + 2 = 9$.',
          'Expression réduite : $3x + 9$.',
        ],
      },
      {
        id: '1s-al-ex5',
        type: 'qcm',
        difficulty: 'difficile',
        prompt: 'Un stylo coûte $x$ euros. Un cahier coûte 2 €. Combien coûtent 3 stylos et 1 cahier ?',
        choices: ['$3x + 2$', '$3(x + 2)$', '$2x + 3$', '$6x$'],
        correctIndex: 0,
        hint: '3 stylos coûtent $3 \\times x$ euros.',
        solution: [
          '3 stylos coûtent $3 \\times x = 3x$ euros.',
          'On ajoute le cahier à 2 € : le total est $3x + 2$ euros.',
          'Si $x = 4$, le total vaut $3 \\times 4 + 2 = 14$ €.',
        ],
      },
    ],
  },
  {
    id: '1s-proportionnalite',
    level: 1,
    category: 'proportionnalite',
    title: 'La proportionnalité',
    subtitle: 'Tableaux, coefficient et produit en croix',
    duration: 25,
    intro:
      "Deux grandeurs sont proportionnelles lorsque l’une s’obtient en multipliant l’autre par un nombre fixe, appelé coefficient de proportionnalité. C’est l’outil des recettes, des prix au kilo et des échelles.",
    objectives: [
      'Reconnaître une situation de proportionnalité',
      'Calculer un coefficient et compléter un tableau',
      'Utiliser le produit en croix',
    ],
    sections: [
      {
        heading: 'Le coefficient de proportionnalité',
        body: [
          "Si 3 kg de pommes coûtent 6 €, alors 1 kg coûte $6 \\div 3 = 2$ €. Le prix est proportionnel à la masse, et le coefficient vaut 2 € par kg.",
          "Pour vérifier qu’un tableau est proportionnel, on divise chaque valeur de la seconde ligne par celle de la première : si tous les quotients sont égaux, c’est proportionnel.",
        ],
      },
      {
        heading: 'Le produit en croix',
        body: [
          "Dans une situation de proportionnalité, si $\\frac{a}{b} = \\frac{c}{d}$, alors $a \\times d = b \\times c$. Cela permet de trouver une quatrième valeur.",
          "Exemple : 4 croissants coûtent 5 €, combien coûtent 7 croissants ? On écrit $\\frac{4}{5} = \\frac{7}{x}$, donc $x = \\frac{5 \\times 7}{4} = 8{,}75$ €.",
        ],
      },
      {
        heading: 'Les échelles',
        body: [
          "Une échelle est un rapport de proportionnalité entre une distance sur le plan et la distance réelle. À l’échelle $\\frac{1}{200}$, 1 cm sur le plan représente 200 cm, soit 2 m, dans la réalité.",
        ],
      },
    ],
    formulas: [
      { label: 'Produit en croix', latex: '\\dfrac{a}{b} = \\dfrac{c}{d} \\iff a \\times d = b \\times c' },
      { label: 'Quatrième proportionnelle', latex: 'x = \\dfrac{b \\times c}{a}' },
      { label: 'Échelle', latex: '\\text{échelle} = \\dfrac{\\text{distance sur le plan}}{\\text{distance réelle}}' },
    ],
    examples: [
      {
        title: 'Compléter un tableau',
        steps: [
          { text: 'Masse (kg) : 3 → 7. Prix (€) : 6 → ?' },
          { text: 'Coefficient : $6 \\div 3 = 2$ € par kg.' },
          { text: 'Pour 7 kg : $7 \\times 2 = 14$ €.' },
          { text: 'Contrôle : $\\frac{3}{6} = \\frac{7}{14} = 0{,}5$ — le tableau est bien proportionnel.' },
        ],
      },
      {
        title: 'Utiliser une échelle',
        steps: [
          { text: 'Sur une carte à l’échelle $\\frac{1}{50\\,000}$, deux villages sont séparés de 4 cm.' },
          { text: '1 cm sur la carte représente 50 000 cm dans la réalité.' },
          { text: '$4 \\times 50\\,000 = 200\\,000$ cm, soit 2 000 m, c’est-à-dire 2 km.' },
        ],
      },
    ],
    keyPoints: [
      'Dans un tableau proportionnel, tous les quotients sont égaux.',
      'Le produit en croix permet de trouver une valeur manquante.',
      'Une échelle est un rapport sans unité.',
      'Attention : tous les tableaux ne sont pas proportionnels (par exemple l’âge et la taille).',
    ],
    exercises: [
      {
        id: '1s-pr-ex1',
        type: 'qcm',
        difficulty: 'facile',
        prompt: 'Quel est le coefficient de proportionnalité du tableau : 2 kg → 6 €, 5 kg → 15 € ?',
        choices: ['2', '3', '6', '15'],
        correctIndex: 1,
        hint: 'Divise le prix par la masse.',
        solution: ['$6 \\div 2 = 3$ et $15 \\div 5 = 3$.', 'Le coefficient est 3 € par kg.'],
      },
      {
        id: '1s-pr-ex2',
        type: 'calcul',
        difficulty: 'facile',
        prompt: '5 kg de pommes coûtent 12 €. Combien coûtent 8 kg ? (réponse en euros)',
        answer: 19.2,
        unit: '€',
        placeholder: 'Ta réponse',
        hint: 'Calcule d’abord le prix d’un kilogramme.',
        solution: [
          'Prix au kilo : $12 \\div 5 = 2{,}4$ €.',
          'Pour 8 kg : $8 \\times 2{,}4 = 19{,}2$ €.',
          'Par produit en croix : $\\frac{5}{12} = \\frac{8}{x} \\Rightarrow x = \\frac{12 \\times 8}{5} = 19{,}2$.',
        ],
      },
      {
        id: '1s-pr-ex3',
        type: 'saisie',
        difficulty: 'moyen',
        prompt: 'Complète : $\\frac{3}{4} = \\frac{x}{12}$. Quelle est la valeur de $x$ ?',
        answer: '9',
        accept: ['x=9', 'x = 9'],
        placeholder: 'x = …',
        hint: '4 × 3 = 12, donc on multiplie aussi 3 par 3.',
        solution: ['On passe de 4 à 12 en multipliant par 3.', 'On multiplie aussi le numérateur : $3 \\times 3 = 9$.', 'Donc $x = 9$.'],
      },
      {
        id: '1s-pr-ex4',
        type: 'calcul',
        difficulty: 'difficile',
        prompt:
          'Sur une carte à l’échelle 1/200 000, la distance entre deux villes est de 6,5 cm. Quelle est la distance réelle en kilomètres ?',
        answer: 13,
        unit: 'km',
        placeholder: 'Ta réponse',
        hint: '1 cm représente 200 000 cm ; convertis ensuite en km.',
        solution: [
          '$6{,}5 \\times 200\\,000 = 1\\,300\\,000$ cm.',
          '$1\\,300\\,000$ cm $= 13\\,000$ m $= 13$ km.',
          'La distance réelle est de 13 km.',
        ],
      },
    ],
  },
  {
    id: '1s-pourcentages',
    level: 1,
    category: 'pourcentages',
    title: 'Les pourcentages',
    subtitle: 'Prendre un pourcentage, calculer une proportion, appliquer une remise',
    duration: 25,
    intro:
      "Un pourcentage est une fraction de dénominateur 100 : $25\\,\\% = \\frac{25}{100} = 0{,}25$. On l’utilise partout : soldes, sondages, intérêts, statistiques. Savoir passer d’un pourcentage à un nombre et inversement est indispensable.",
    objectives: [
      'Calculer un pourcentage d’une quantité',
      'Exprimer une proportion en pourcentage',
      'Appliquer une augmentation ou une remise',
    ],
    sections: [
      {
        heading: 'Prendre un pourcentage',
        body: [
          "Prendre $p\\,\\%$ d’une quantité, c’est la multiplier par $\\frac{p}{100}$. Ainsi, 20 % de 150 vaut $150 \\times \\frac{20}{100} = 150 \\times 0{,}2 = 30$.",
          "Une remise de 30 % sur 80 € se calcule de deux façons : $80 \\times 0{,}3 = 24$ € de remise, donc on paie $80 - 24 = 56$ € ; ou directement $80 \\times 0{,}7 = 56$ €.",
        ],
      },
      {
        heading: 'Exprimer une proportion',
        body: [
          "Pour savoir quel pourcentage représente 15 sur 60, on calcule $\\frac{15}{60} = 0{,}25$, soit $0{,}25 \\times 100 = 25\\,\\%$.",
        ],
      },
      {
        heading: 'Augmentation et diminution',
        body: [
          "Augmenter de $p\\,\\%$ revient à multiplier par $1 + \\frac{p}{100}$ ; diminuer de $p\\,\\%$ revient à multiplier par $1 - \\frac{p}{100}$.",
          "Attention : une hausse de 10 % suivie d’une baisse de 10 % ne redonne pas le prix de départ, car les deux pourcentages ne s’appliquent pas au même montant.",
        ],
      },
    ],
    formulas: [
      { label: 'Pourcentage d’une quantité', latex: 'p\\,\\% \\text{ de } N = N \\times \\dfrac{p}{100}' },
      { label: 'Proportion en %', latex: '\\text{pourcentage} = \\dfrac{\\text{partie}}{\\text{tout}} \\times 100' },
      { label: 'Coefficient multiplicateur', latex: '+p\\,\\% \\rightarrow 1 + \\tfrac{p}{100} \\qquad -p\\,\\% \\rightarrow 1 - \\tfrac{p}{100}' },
    ],
    examples: [
      {
        title: 'Une remise en deux temps',
        steps: [
          { text: 'Un vélo coûte 240 €. Il est soldé à −25 %.' },
          { text: 'Remise : $240 \\times 0{,}25 = 60$ €.' },
          { text: 'Prix payé : $240 - 60 = 180$ €, ou $240 \\times 0{,}75 = 180$ €.' },
        ],
      },
      {
        title: 'Retrouver le prix initial',
        steps: [
          { text: 'Après une hausse de 20 %, un article coûte 96 €. Quel était son prix initial ?' },
          { text: 'Le prix final correspond à $1{,}2$ fois le prix initial.' },
          { text: 'Prix initial $= 96 \\div 1{,}2 = 80$ €.' },
          { text: 'Vérification : $80 \\times 1{,}2 = 96$ €.' },
        ],
      },
    ],
    keyPoints: [
      '$p\\,\\%$ signifie $\\frac{p}{100}$.',
      'Prendre un pourcentage, c’est multiplier par le coefficient décimal.',
      'Pour retrouver le prix initial, on divise par le coefficient multiplicateur.',
      'Deux variations successives ne s’additionnent pas : elles se multiplient.',
    ],
    exercises: [
      {
        id: '1s-pc-ex1',
        type: 'calcul',
        difficulty: 'facile',
        prompt: 'Combien vaut 20 % de 150 ?',
        answer: 30,
        placeholder: 'Ta réponse',
        hint: '20 % = 0,2 ; multiplie 150 par 0,2.',
        solution: ['$20\\,\\% = \\frac{20}{100} = 0{,}2$.', '$150 \\times 0{,}2 = 30$.'],
      },
      {
        id: '1s-pc-ex2',
        type: 'calcul',
        difficulty: 'facile',
        prompt: 'Un article coûte 80 €. Il est remisé de 25 %. Combien paie-t-on ? (en euros)',
        answer: 60,
        unit: '€',
        placeholder: 'Ta réponse',
        hint: 'Après une remise de 25 %, on paie 75 % du prix.',
        solution: [
          'Remise : $80 \\times 0{,}25 = 20$ €.',
          'Prix payé : $80 - 20 = 60$ €.',
          'Méthode directe : $80 \\times 0{,}75 = 60$ €.',
        ],
      },
      {
        id: '1s-pc-ex3',
        type: 'qcm',
        difficulty: 'moyen',
        prompt: 'Quel pourcentage de 60 représente 15 ?',
        choices: ['15 %', '20 %', '25 %', '40 %'],
        correctIndex: 2,
        hint: 'Calcule $\\frac{15}{60}$, puis multiplie par 100.',
        solution: ['$\\frac{15}{60} = 0{,}25$.', '$0{,}25 \\times 100 = 25\\,\\%$.'],
      },
      {
        id: '1s-pc-ex4',
        type: 'qcm',
        difficulty: 'difficile',
        prompt:
          'Un prix augmente de 10 %, puis baisse de 10 %. Par rapport au prix de départ, le prix final est :',
        choices: ['identique', 'plus élevé de 1 %', 'plus bas de 1 %', 'plus bas de 10 %'],
        correctIndex: 2,
        hint: 'Multiplie les coefficients : $1{,}1 \\times 0{,}9$.',
        solution: [
          'Hausse de 10 % : coefficient $1{,}1$. Baisse de 10 % : coefficient $0{,}9$.',
          '$1{,}1 \\times 0{,}9 = 0{,}99$, soit une baisse de 1 %.',
          'Sur 100 € : $100 \\times 1{,}1 = 110$ €, puis $110 \\times 0{,}9 = 99$ €.',
        ],
      },
    ],
  },
  {
    id: '1s-geometrie-aires',
    level: 1,
    category: 'geometrie',
    title: 'Périmètres et aires',
    subtitle: 'Mesurer le contour et la surface des figures usuelles',
    duration: 30,
    intro:
      "Le périmètre mesure la longueur du contour d’une figure, exprimée en unités de longueur (cm, m…). L’aire mesure la surface qu’elle occupe, exprimée en unités carrées (cm², m²…). Ce sont deux grandeurs différentes : un rectangle peut avoir un grand périmètre et une petite aire.",
    objectives: [
      'Distinguer périmètre et aire',
      'Calculer le périmètre et l’aire des figures usuelles',
      'Résoudre un problème concret de clôture ou de peinture',
    ],
    sections: [
      {
        heading: 'Périmètre : le tour de la figure',
        body: [
          "Pour un polygone, le périmètre est la somme des longueurs des côtés. Pour un rectangle de longueur $L$ et de largeur $l$ : $P = 2(L + l)$.",
          "Pour un cercle, on parle de **circonférence** : $P = 2\\pi r$ ou $\\pi d$, avec $\\pi \\approx 3{,}14159$.",
        ],
      },
      {
        heading: 'Aire : la surface intérieure',
        body: [
          "Rectangle : $A = L \\times l$. Triangle : $A = \\frac{b \\times h}{2}$. Disque : $A = \\pi r^2$.",
          "Les unités d’aire vont de 100 en 100 : $1\\ \\text{m}^2 = 100\\ \\text{dm}^2 = 10\\,000\\ \\text{cm}^2$.",
        ],
      },
    ],
    formulas: [
      { label: 'Rectangle', latex: 'P = 2(L + l) \\qquad A = L \\times l' },
      { label: 'Triangle', latex: 'A = \\dfrac{b \\times h}{2}' },
      { label: 'Cercle', latex: 'P = 2\\pi r \\qquad A = \\pi r^2' },
    ],
    examples: [
      {
        title: 'Le champ rectangulaire',
        steps: [
          { text: 'Un champ mesure 25 m de long et 12 m de large.' },
          { text: 'Périmètre : $2 \\times (25 + 12) = 2 \\times 37 = 74$ m.' },
          { text: 'Aire : $25 \\times 12 = 300\\ \\text{m}^2$.' },
          { text: 'Si on laisse une ouverture de 2 m dans la clôture, il faut $74 - 2 = 72$ m de clôture.' },
        ],
      },
      {
        title: 'Le disque',
        steps: [
          { text: 'Un disque a un rayon de 3 cm.' },
          { text: 'Circonférence : $2 \\times \\pi \\times 3 \\approx 18{,}85$ cm.' },
          { text: 'Aire : $\\pi \\times 3^2 = 9\\pi \\approx 28{,}27\\ \\text{cm}^2$.' },
        ],
      },
    ],
    keyPoints: [
      'Périmètre en cm, aire en cm² : ce ne sont pas les mêmes unités.',
      'L’aire d’un triangle est la moitié de celle du rectangle qui l’entoure.',
      '$\\pi$ est le rapport entre la circonférence et le diamètre d’un cercle.',
      'Dans un problème, identifie d’abord ce qu’on cherche : contour ou surface.',
    ],
    exercises: [
      {
        id: '1s-ge-ex1',
        type: 'calcul',
        difficulty: 'facile',
        prompt: 'Quelle est l’aire d’un rectangle de 7 cm de long et 4 cm de large ? (en cm²)',
        answer: 28,
        unit: 'cm²',
        figure: { kind: 'rectangle', width: '7 cm', height: '4 cm', caption: 'Rectangle de 7 cm sur 4 cm.' },
        placeholder: 'Ta réponse',
        hint: 'Aire du rectangle = longueur × largeur.',
        solution: ['$A = L \\times l = 7 \\times 4 = 28\\ \\text{cm}^2$.'],
      },
      {
        id: '1s-ge-ex2',
        type: 'qcm',
        difficulty: 'facile',
        prompt: 'Quelle est l’aire d’un triangle de base 8 cm et de hauteur 5 cm ?',
        choices: ['13 cm²', '20 cm²', '40 cm²', '80 cm²'],
        correctIndex: 1,
        figure: { kind: 'triangle', left: '—', bottom: '8 cm', right: '—', caption: 'La hauteur relative à la base mesure 5 cm.' },
        hint: 'L’aire d’un triangle est la moitié de base × hauteur.',
        solution: ['$A = \\frac{b \\times h}{2} = \\frac{8 \\times 5}{2} = \\frac{40}{2} = 20\\ \\text{cm}^2$.'],
      },
      {
        id: '1s-ge-ex3',
        type: 'calcul',
        difficulty: 'moyen',
        prompt: 'Quelle est la circonférence d’un cercle de rayon 3 cm ? (arrondis à 0,01 cm)',
        answer: 18.85,
        tolerance: 0.05,
        unit: 'cm',
        figure: { kind: 'circle', radius: '3 cm', caption: 'Cercle de rayon 3 cm.' },
        placeholder: 'Ta réponse',
        hint: '$P = 2\\pi r$.',
        solution: ['$P = 2 \\times \\pi \\times 3 = 6\\pi \\approx 18{,}85$ cm.'],
      },
      {
        id: '1s-ge-ex4',
        type: 'calcul',
        difficulty: 'difficile',
        prompt:
          'Un champ rectangulaire mesure 25 m sur 12 m. On veut l’entourer d’une clôture en laissant une ouverture de 2 m. Quelle longueur de clôture faut-il ? (en m)',
        answer: 72,
        unit: 'm',
        placeholder: 'Ta réponse',
        hint: 'Calcule le périmètre, puis retire l’ouverture.',
        solution: [
          '$P = 2 \\times (25 + 12) = 2 \\times 37 = 74$ m.',
          'On retire l’ouverture de 2 m : $74 - 2 = 72$ m.',
          'Il faut 72 m de clôture.',
        ],
      },
    ],
  },
  {
    id: '1s-statistiques-lecture',
    level: 1,
    category: 'statistiques',
    title: 'Lire et représenter des données',
    subtitle: 'Tableaux, diagrammes, moyenne et étendue',
    duration: 25,
    intro:
      "Les statistiques servent à résumer une série de données pour mieux la comprendre. On commence par organiser les données dans un tableau ou un graphique, puis on calcule des indicateurs comme la moyenne et l’étendue.",
    objectives: [
      'Lire un diagramme en bâtons',
      'Calculer une moyenne simple',
      'Calculer l’étendue d’une série',
    ],
    sections: [
      {
        heading: 'Organiser les données',
        body: [
          "Une série statistique est un ensemble de valeurs. On peut la représenter par un tableau d’effectifs (combien de fois chaque valeur apparaît) ou par un diagramme en bâtons.",
          "Le **caractère** est ce qu’on étudie (la note, la taille, le sport préféré) ; l’**effectif** est le nombre d’individus correspondant à une valeur.",
        ],
      },
      {
        heading: 'Moyenne et étendue',
        body: [
          "La moyenne s’obtient en additionnant toutes les valeurs puis en divisant par le nombre de valeurs.",
          "L’étendue est la différence entre la plus grande et la plus petite valeur : c’est un indicateur de dispersion.",
        ],
      },
    ],
    formulas: [
      { label: 'Moyenne', latex: '\\bar{x} = \\dfrac{\\text{somme des valeurs}}{\\text{nombre de valeurs}}' },
      { label: 'Étendue', latex: '\\text{étendue} = x_{\\max} - x_{\\min}' },
    ],
    examples: [
      {
        title: 'Moyenne de notes',
        steps: [
          { text: 'Notes : 12, 15, 9, 14.' },
          { text: 'Somme : $12 + 15 + 9 + 14 = 50$.' },
          { text: 'Nombre de notes : 4.' },
          { text: 'Moyenne : $50 \\div 4 = 12{,}5$.' },
        ],
      },
      {
        title: 'Étendue',
        steps: [
          { text: 'Série : 4 ; 11 ; 7 ; 9.' },
          { text: 'Valeur maximale : 11. Valeur minimale : 4.' },
          { text: 'Étendue : $11 - 4 = 7$.' },
        ],
      },
    ],
    keyPoints: [
      'La moyenne se calcule en divisant la somme par l’effectif total.',
      'L’étendue mesure la dispersion, pas la valeur centrale.',
      'Un diagramme en bâtons se lit en comparant les hauteurs.',
      'Une moyenne ne fait pas partie des valeurs : elle résume la série.',
    ],
    exercises: [
      {
        id: '1s-st-ex1',
        type: 'calcul',
        difficulty: 'facile',
        prompt: 'Quelle est la moyenne des notes 12, 15, 9 et 14 ?',
        answer: 12.5,
        placeholder: 'Ta réponse',
        figure: {
          kind: 'bars',
          values: [
            { label: 'Lundi', value: 12 },
            { label: 'Mardi', value: 15 },
            { label: 'Mercredi', value: 9 },
            { label: 'Jeudi', value: 14 },
          ],
          caption: 'Notes obtenues du lundi au jeudi.',
        },
        hint: 'Additionne les quatre notes, puis divise par 4.',
        solution: ['$12 + 15 + 9 + 14 = 50$.', '$50 \\div 4 = 12{,}5$.', 'La moyenne est 12,5.'],
      },
      {
        id: '1s-st-ex2',
        type: 'qcm',
        difficulty: 'facile',
        prompt: 'Quelle est l’étendue de la série 4 ; 11 ; 7 ; 9 ?',
        choices: ['4', '7', '9', '11'],
        correctIndex: 1,
        hint: 'Soustrais la plus petite valeur de la plus grande.',
        solution: ['Valeur maximale : 11 ; valeur minimale : 4.', '$11 - 4 = 7$. L’étendue vaut 7.'],
      },
      {
        id: '1s-st-ex3',
        type: 'calcul',
        difficulty: 'moyen',
        prompt: 'Quelle est la moyenne de 8, 12 et 16 ?',
        answer: 12,
        placeholder: 'Ta réponse',
        hint: 'La somme vaut 36 et il y a 3 valeurs.',
        solution: ['$8 + 12 + 16 = 36$.', '$36 \\div 3 = 12$.'],
      },
      {
        id: '1s-st-ex4',
        type: 'calcul',
        difficulty: 'difficile',
        prompt:
          'Un élève a obtenu 10, 14 et 11 à trois contrôles. Quelle note doit-il obtenir au quatrième contrôle pour avoir 12 de moyenne ?',
        answer: 13,
        placeholder: 'Ta réponse',
        hint: 'Quelle somme faut-il pour obtenir 12 de moyenne sur 4 notes ?',
        solution: [
          'Pour une moyenne de 12 sur 4 notes, il faut un total de $12 \\times 4 = 48$ points.',
          'Les trois premières notes donnent $10 + 14 + 11 = 35$ points.',
          'Il manque $48 - 35 = 13$ points. Il doit obtenir 13.',
        ],
      },
    ],
  },
];
