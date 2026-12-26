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

// Easter eggs para quien abra la consola (DevTools)
console.log(
  '%c⚔️  Modo Jedi disponible: escribe la secuencia ↑ ↑ ↓ ↓ ← → ← → B A',
  'color: #7CFF6B; font-size: 13px; font-weight: bold;'
);
console.log(
  '%c🏴‍☠️  Gomu Gomu no…: escribe "gomu" en la página y estírate un poco.',
  'color: #FF8C42; font-size: 13px; font-weight: bold;'
);

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>
);
