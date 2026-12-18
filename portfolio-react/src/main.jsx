import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App.jsx';
import './index.css';

// Hosts estáticos (GitHub Pages) resuelven las rutas profundas mediante
// 404.html, que las codifica como ?p=ruta. Aquí se restaura la URL real
// antes de montar React Router. En otros hosts no hace nada.
(function restorePath() {
  const params = new URLSearchParams(window.location.search);
  const encoded = params.get('p');
  if (!encoded) return;

  const path = '/' + decodeURIComponent(encoded).replace(/--/g, '/');
  window.history.replaceState(null, '', path + window.location.hash);
})();

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>
);
