import styles from './Footer.module.css';

function Footer() {
  return (
    <footer className={styles.footer}>
      <div className="container">
        <p className={styles.text}>
          Diseñado y desarrollado por <strong>Antonio Monzó</strong>
        </p>
        <p className={styles.copy}>© 2026 Todos los derechos reservados</p>
      </div>
    </footer>
  );
}

export default Footer;
