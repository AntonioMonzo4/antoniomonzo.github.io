import { useEffect } from 'react';

const SITE_URL = 'https://antoniomonzo.is-a.dev';

/**
 * Establece title, description, canonical y Open Graph de cada ruta.
 * Evita dependencias externas: solo manipula los metadatos del documento.
 */
function usePageMeta({ title, description, path = '/', image = '/img/perfil.jpg' }) {
  useEffect(() => {
    const url = `${SITE_URL}${path}`;
    const fullImage = image.startsWith('http') ? image : `${SITE_URL}${image}`;
    const previousTitle = document.title;

    document.title = title;

    const setMeta = (selector, attr, key, content) => {
      let el = document.head.querySelector(selector);
      if (!el) {
        el = document.createElement('meta');
        el.setAttribute(attr, key);
        document.head.appendChild(el);
      }
      el.setAttribute('content', content);
      return el;
    };

    setMeta('meta[name="description"]', 'name', 'description', description);
    setMeta('meta[property="og:title"]', 'property', 'og:title', title);
    setMeta('meta[property="og:description"]', 'property', 'og:description', description);
    setMeta('meta[property="og:url"]', 'property', 'og:url', url);
    setMeta('meta[property="og:image"]', 'property', 'og:image', fullImage);
    setMeta('meta[name="twitter:title"]', 'name', 'twitter:title', title);
    setMeta('meta[name="twitter:description"]', 'name', 'twitter:description', description);
    setMeta('meta[name="twitter:image"]', 'name', 'twitter:image', fullImage);

    let canonical = document.head.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      document.head.appendChild(canonical);
    }
    canonical.setAttribute('href', url);

    let robots = document.head.querySelector('meta[name="robots"]');
    if (!robots) {
      robots = document.createElement('meta');
      robots.setAttribute('name', 'robots');
      document.head.appendChild(robots);
    }
    // Las páginas 404 no deben indexarse
    robots.setAttribute('content', path === '/404' ? 'noindex, nofollow' : 'index, follow');

    return () => {
      document.title = previousTitle;
    };
  }, [title, description, path, image]);
}

export default usePageMeta;
