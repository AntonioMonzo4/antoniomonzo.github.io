import { Link } from 'react-router-dom';
import styles from './pages.module.css';

function Privacy() {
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
        <article className={`${styles.card} ${styles.doc}`}>
          <span className={styles.kicker}>Legal</span>
          <h1 className={styles.title}>Política de privacidad</h1>
          <span className={styles.updated}>Última actualización: 18 de diciembre de 2026</span>

          <p>
            Esta política describe cómo se tratan los datos personales en el
            sitio web <strong>antoniomonzo.is-a.dev</strong>, titularidad
            personal de Antonio Monzó, desarrollador Full-Stack con sede en
            Madrid (España).
          </p>

          <h2>1. Responsable del tratamiento</h2>
          <ul>
            <li><strong>Responsable:</strong> Antonio Monzó</li>
            <li><strong>Ubicación:</strong> Madrid, España</li>
            <li>
              <strong>Contacto:</strong>{' '}
              <a href="mailto:monzoantonio42@gmail.com">monzoantonio42@gmail.com</a>
            </li>
          </ul>

          <h2>2. Datos que se recogen</h2>
          <p>
            Este sitio es un portfolio personal estático. <strong>No</strong>{' '}
            dispone de formularios de registro, base de datos ni paneles de
            administración, por lo que no recoge datos de navegación por medio
            propio.
          </p>
          <p>Los únicos datos que facilitas de forma voluntaria son:</p>
          <ul>
            <li>
              Los que incluyas al escribir al correo electrónico o al teléfono
              indicados en la sección de contacto.
            </li>
            <li>
              Los que decidas compartir al contactar a través de los perfiles
              externos enlazados (LinkedIn, GitHub).
            </li>
          </ul>

          <h2>3. Finalidad y base jurídica</h2>
          <p>
            Los datos que recibes se utilizan exclusivamente para responder a
            tu consulta o solicitud. La base jurídica es tu consentimiento
            expreso al iniciar el contacto, conforme al artículo 6.1.a del
            RGPD.
          </p>

          <h2>4. Conservación</h2>
          <p>
            Los datos de contacto se conservan durante el tiempo necesario para
            atender tu solicitud y, posteriormente, durante los plazos legales
            de prescripción. Puedes solicitar su supresión en cualquier
            momento.
          </p>

          <h2>5. Destinatarios y transferencias</h2>
          <p>
            No se ceden datos a terceros salvo obligación legal. El correo
            electrónico, la alojación web y las redes sociales enlazadas
            actúan como proveedores externos y aplican sus propias políticas
            de privacidad.
          </p>

          <h2>6. Tus derechos</h2>
          <p>
            Puedes ejercer los derechos de acceso, rectificación, supresión,
            oposición, limitación y portabilidad escribiendo al correo de
            contacto. Asimismo, puedes presentar una reclamación ante la
            Agencia Española de Protección de Datos ({' '}
            <a
              href="https://www.aepd.es"
              target="_blank"
              rel="noopener noreferrer"
            >
              www.aepd.es
            </a>
            ).
          </p>

          <h2>7. Cookies</h2>
          <p>
            Este sitio no instala cookies publicitarias ni de analítica. Solo
            se emplean recursos técnicos estrictamente necesarios para el
            funcionamiento de la página. No existe, por tanto, ningún banner
            de consentimiento que mostrar.
          </p>

          <span className={styles.pending}>
            Pendiente de completar por el titular: razón social o denominación
            completa si se trata de un ejercicio empresarial, número de
            identificación fiscal y dirección postal. Estos datos deben
            verificarse con asesoría jurídica antes de publicar la versión
            definitiva.
          </span>
        </article>
      </main>
    </div>
  );
}

export default Privacy;
