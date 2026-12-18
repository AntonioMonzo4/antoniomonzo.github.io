import { useState, useEffect } from 'react';
import styles from './Navbar.module.css';

const links = [
  { href: '#hero', label: 'Inicio' },
  { href: '#about', label: 'Sobre mí' },
  { href: '#experience', label: 'Experiencia' },
  { href: '#projects', label: 'Proyectos' },
  { href: '#education', label: 'Educación' },
  { href: '#skills', label: 'Habilidades' },
  { href: '#contact', label: 'Contacto' }
];

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Cierra el menú con Escape y devuelve el foco al botón
  useEffect(() => {
    if (!isOpen) return;

    const handleKey = (event) => {
      if (event.key === 'Escape') setIsOpen(false);
    };

    document.addEventListener('keydown', handleKey);
    return () => document.removeEventListener('keydown', handleKey);
  }, [isOpen]);

  // Bloquea el scroll del fondo con el menú móvil abierto
  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  const handleLinkClick = () => setIsOpen(false);

  return (
    <header className={`${styles.header} ${scrolled ? styles.scrolled : ''}`}>
      <div className="container">
        <nav className={styles.nav} aria-label="Navegación principal">
          <a href="#hero" className={styles.logo}>
            Antonio<span className={styles.logoDot}> Monzó</span>
          </a>

          <div
            id="primary-menu"
            className={`${styles.links} ${isOpen ? styles.open : ''}`}
          >
            {links.map(link => (
              <a
                key={link.href}
                href={link.href}
                className={styles.link}
                onClick={handleLinkClick}
              >
                {link.label}
              </a>
            ))}
          </div>

          <button
            type="button"
            className={styles.hamburger}
            onClick={() => setIsOpen(!isOpen)}
            aria-expanded={isOpen}
            aria-controls="primary-menu"
            aria-label={isOpen ? 'Cerrar menú' : 'Abrir menú'}
          >
            {isOpen ? '✕' : '☰'}
          </button>
        </nav>
      </div>
    </header>
  );
}

export default Navbar;
