import { Link } from 'react-router-dom';
import styles from './Footer.module.css';

function Footer() {
  return (
    <footer className={styles.footer}>
      <div className="container">
        <div className={styles.top}>
          <p className={styles.text}>
            Diseñado y desarrollado por <strong>Antonio Monzó</strong>
          </p>

          <nav className={styles.legal} aria-label="Enlaces legales">
            <Link to="/privacidad">Privacidad</Link>
            <Link to="/terminos">Términos</Link>
            <a href="mailto:monzoantonio42@gmail.com">Contacto</a>
          </nav>
        </div>

        <p className={styles.copy}>© 2026 Todos los derechos reservados</p>

        <p className={styles.tagline}>
          Impulsado por la Fuerza, las telarañas, los goles y un sueño
          llamado One Piece
        </p>
      </div>
    </footer>
  );
}

export default Footer;
