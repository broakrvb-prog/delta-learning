import { Link, Route, Routes } from 'react-router-dom';
import { Layout } from './components/Layout';
import { Assistant } from './pages/Assistant';
import { CourseDetail } from './pages/CourseDetail';
import { Courses } from './pages/Courses';
import { Dashboard } from './pages/Dashboard';
import { Exam } from './pages/Exam';
import { Favorites } from './pages/Favorites';
import { Home } from './pages/Home';
import { Login } from './pages/Login';
import { Practice } from './pages/Practice';
import { Profile } from './pages/Profile';
import { Register } from './pages/Register';

function NotFound() {
  return (
    <div className="container page-body">
      <div className="empty-state">
        <span className="empty-icon" aria-hidden="true">🧮</span>
        <h1>Page introuvable</h1>
        <p>Cette page n’existe pas (ou plus). Reviens à l’accueil pour continuer à réviser.</p>
        <Link className="btn btn-primary" to="/">Retour à l’accueil</Link>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/cours" element={<Courses />} />
        <Route path="/cours/:courseId" element={<CourseDetail />} />
        <Route path="/exercices" element={<Practice />} />
        <Route path="/tableau-de-bord" element={<Dashboard />} />
        <Route path="/examen" element={<Exam />} />
        <Route path="/assistant" element={<Assistant />} />
        <Route path="/connexion" element={<Login />} />
        <Route path="/inscription" element={<Register />} />
        <Route path="/profil" element={<Profile />} />
        <Route path="/favoris" element={<Favorites />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Layout>
  );
}
