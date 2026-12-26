import SectionTitle from '../SectionTitle/SectionTitle';
import styles from './About.module.css';

function About() {
  return (
    <section id="about" className={styles.about}>
      <div className="container">
        <SectionTitle number="01">Sobre mí</SectionTitle>

        <div className={styles.grid}>
          <div className={styles.imageBox}>
            <img
              src="/img/perfil2.jpg"
              alt="Antonio Monzó, desarrollador Full-Stack, en blanco y negro"
              width="1536"
              height="1536"
              loading="lazy"
              decoding="async"
            />
          </div>

          <div className={styles.content}>
            <p className={styles.text}>
              Desarrollador <strong>Full-Stack</strong> con experiencia en
              desarrollo y mantenimiento de aplicaciones web, sitios
              corporativos y proyectos personalizados.
            </p>
            <p className={styles.text}>
              Con conocimientos en <mark>frontend</mark>, <mark>backend</mark>,{' '}
              <mark>bases de datos</mark>, <mark>Docker</mark> y{' '}
              <mark>AWS</mark>. Orientado al aprendizaje continuo, la
              resolución de problemas y el trabajo en equipo.
            </p>

            <div className={styles.details}>
              <div className={styles.detail}>
                <span className={styles.label}>Ubicación</span>
                <span className={styles.value}>Madrid, España</span>
              </div>
              <div className={styles.detail}>
                <span className={styles.label}>Email</span>
                <span className={styles.value}>monzoantonio42@gmail.com</span>
              </div>
              <div className={styles.detail}>
                <span className={styles.label}>Teléfono</span>
                <span className={styles.value}>+34 626 087 620</span>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
