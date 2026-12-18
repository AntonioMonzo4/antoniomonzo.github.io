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
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLinkClick = () => setIsOpen(false);

  return (
    <header className={`${styles.header} ${scrolled ? styles.scrolled : ''}`}>
      <div className="container">
        <nav className={styles.nav}>
          <a href="#hero" className={styles.logo}>
            Antonio<span className={styles.logoDot}> Monzó</span>
          </a>

          <div className={`${styles.links} ${isOpen ? styles.open : ''}`}>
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
            className={styles.hamburger}
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Menú"
          >
            {isOpen ? '✕' : '☰'}
          </button>
        </nav>
      </div>
    </header>
  );
}

export default Navbar;
