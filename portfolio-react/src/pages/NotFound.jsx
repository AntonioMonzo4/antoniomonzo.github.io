import { Link } from 'react-router-dom';
import styles from './pages.module.css';

function NotFound() {
  return (
    <div className={styles.page}>
      <header className={styles.topbar}>
        <div className="container">
          <div className={styles.topbarInner}>
            <Link to="/" className={styles.logo}>
              Antonio<span className={styles.logoDot}> Monzó</span>
            </Link>
            <Link to="/" className={styles.backLink}>
              Volver al inicio
            </Link>
          </div>
        </div>
      </header>

      <main className="container">
        <div className={styles.card}>
          <span className={styles.kicker}>Error 404</span>
          <h1 className={styles.title}>Página no encontrada</h1>
          <p className={styles.subtitle}>
            Este no es el portfolio que buscas: la página no existe o ha
            cambiado de dirección. Puedes volver al inicio o explorar los
            proyectos directamente.
          </p>

          <div className={styles.actions}>
            <Link to="/" className={styles.btnPrimary}>
              Volver al inicio
            </Link>
            <Link to="/#projects" className={styles.btnSecondary}>
              Ver proyectos
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}

export default NotFound;
