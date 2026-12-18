import { Link } from 'react-router-dom';
import styles from './pages.module.css';

function Thanks() {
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
        <div className={`${styles.card} ${styles.center}`}>
          <div className={styles.check} aria-hidden="true">✓</div>
          <span className={styles.kicker}>Mensaje enviado</span>
          <h1 className={styles.title}>¡Gracias por escribir!</h1>
          <p className={styles.subtitle}>
            He recibido tu mensaje y te responderé lo antes posible, normalmente
            en menos de 24 horas laborables.
          </p>

          <div className={styles.actions} style={{ justifyContent: 'center' }}>
            <Link to="/" className={styles.btnPrimary}>
              Volver al inicio
            </Link>
            <a
              href="mailto:monzoantonio42@gmail.com"
              className={styles.btnSecondary}
            >
              Enviar otro correo
            </a>
          </div>
        </div>
      </main>
    </div>
  );
}

export default Thanks;
