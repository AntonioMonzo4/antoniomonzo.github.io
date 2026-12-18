import { Link } from 'react-router-dom';
import styles from './pages.module.css';

function Terms() {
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
          <h1 className={styles.title}>Términos y condiciones</h1>
          <span className={styles.updated}>Última actualización: 18 de diciembre de 2026</span>

          <p>
            El acceso y uso de este sitio web implica la aceptación de las
            condiciones aquí descritas. Si no estás de acuerdo, te pedimos que
            no utilices el sitio.
          </p>

          <h2>1. Objeto</h2>
          <p>
            El sitio presenta el portfolio profesional de Antonio Monzó,
            incluyendo experiencia, formación, habilidades y proyectos
            personales o profesionales.
          </p>

          <h2>2. Propiedad intelectual</h2>
          <p>
            El diseño, el código, los textos y los recursos gráficos propios
            del sitio están protegidos por la normativa de propiedad
            intelectual e industrial. Las marcas, logotipos, nombres de
            producto y tecnología de terceros que aparecen mencionados
            pertenecen a sus respectivos titulares.
          </p>
          <p>
            Queda permitida la cita y el enlace al sitio siempre que se
            identifique la fuente y no se produzca reproducción total o
            parcial con fines comerciales.
          </p>

          <h2>3. Uso del sitio</h2>
          <p>El usuario se compromete a:</p>
          <ul>
            <li>Hacer un uso lícito y respetuoso del sitio.</li>
            <li>No intentar introducir código malicioso ni alterar el servicio.</li>
            <li>No suplantar la identidad del titular ni usar sus datos de contacto de forma abusiva.</li>
          </ul>

          <h2>4. Enlaces a terceros</h2>
          <p>
            El sitio contiene enlaces a páginas externas (GitHub, LinkedIn y
            otros recursos). No se ejerce control sobre sus contenidos ni sus
            políticas, y la inclusión de un enlace implica únicamente
            referencia, no respaldo.
          </p>

          <h2>5. Exclusión de garantías</h2>
          <p>
            Se presta el servicio «tal cual», sin garantías de disponibilidad
            ininterrumpida ni de ausencia total de errores. El titular no se
            responsabiliza de interrupciones derivadas del proveedor de
            alojamiento o de causas ajenas a su control.
          </p>

          <h2>6. Responsabilidad</h2>
          <p>
            El titular no será responsable de daños derivados de un uso
            indebido del sitio o de decisiones tomadas a partir de la
            información publicada, que tiene carácter informativo.
          </p>

          <h2>7. Modificaciones</h2>
          <p>
            Estos términos pueden actualizarse para reflejar cambios legales
            o funcionales. La versión publicada en el sitio es la vigente en
            cada momento.
          </p>

          <h2>8. Legislación aplicable</h2>
          <p>
            La relación entre el titular y el usuario se rige por la
            legislación española. Para cualquier controversia, las partes se
            someten a los juzgados y tribunales que correspondan conforme a la
            normativa de consumidores y usuarios.
          </p>

          <span className={styles.pending}>
            Pendiente de revisión jurídica: este documento se ha redactado como
            texto base razonado y no sustituye el asesoramiento de un
            profesional del derecho. Debe validarse antes de su publicación
            definitiva.
          </span>
        </article>
      </main>
    </div>
  );
}

export default Terms;
