import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter, HashRouter } from 'react-router-dom';
import 'katex/dist/katex.min.css';
import './index.css';
import App from './App';
import { AuthProvider } from './lib/auth';
import { MetaProvider } from './lib/meta';

// GitHub Pages ne peut pas réécrire les URL : la démo statique utilise donc le
// fragment (#/cours) pour que chaque page reste accessible après un rechargement.
const Router = import.meta.env.VITE_DEMO === 'true' ? HashRouter : BrowserRouter;

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Router>
      <MetaProvider>
        <AuthProvider>
          <App />
        </AuthProvider>
      </MetaProvider>
    </Router>
  </StrictMode>
);
