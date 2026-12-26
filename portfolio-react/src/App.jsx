import { lazy, Suspense } from 'react';
import { Routes, Route } from 'react-router-dom';
import HomePage from './pages/HomePage';
import EasterEggs from './components/EasterEggs/EasterEggs';

const NotFound = lazy(() => import('./pages/NotFound'));
const Privacy = lazy(() => import('./pages/Privacy'));
const Terms = lazy(() => import('./pages/Terms'));
const Thanks = lazy(() => import('./pages/Thanks'));

function App() {
  return (
    <Suspense fallback={null}>
      <EasterEggs />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/privacidad" element={<Privacy />} />
        <Route path="/terminos" element={<Terms />} />
        <Route path="/gracias" element={<Thanks />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Suspense>
  );
}

export default App;
