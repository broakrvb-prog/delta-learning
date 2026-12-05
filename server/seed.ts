import { addFavorite, createUser, getUserByEmail, recordAttempt, saveExam } from './db.js';
import { hashPassword } from './auth.js';
import { EXERCISES } from './content/index.js';

const EMAIL = 'demo@mathfacile.be';
const PASSWORD = 'demo1234';

if (getUserByEmail(EMAIL)) {
  console.log(`Le compte de démonstration existe déjà : ${EMAIL} (mot de passe : ${PASSWORD})`);
  process.exit(0);
}

const { hash, salt } = hashPassword(PASSWORD);
const user = createUser(EMAIL, 'Élève Démo', hash, salt, 3);

const demoExercises = EXERCISES.filter((exercise) => exercise.level === 3).slice(0, 6);
demoExercises.forEach((exercise, index) => {
  recordAttempt({
    userId: user.id,
    exerciseId: exercise.id,
    courseId: exercise.courseId,
    level: exercise.level,
    category: exercise.category,
    difficulty: exercise.difficulty,
    correct: index % 3 !== 2,
    answer: String(exercise.type === 'qcm' ? 'A' : 'réponse'),
  });
});

addFavorite(user.id, '3s-geometrie-pythagore-thales');
addFavorite(user.id, '3s-algebre-developper-factoriser');

saveExam({
  userId: user.id,
  level: 3,
  categories: [],
  difficulty: 'tous',
  questionCount: 5,
  correctCount: 4,
  score: 16,
  durationSeconds: 420,
  details: [],
});

console.log('Base de démonstration prête.');
console.log(`Connexion : ${EMAIL} / ${PASSWORD}`);
