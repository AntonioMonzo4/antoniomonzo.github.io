import MorphText from '../MorphText/MorphText';
import styles from './Hero.module.css';

const facts = [
  { label: 'Rol', value: 'Full-Stack Developer' },
  { label: 'Ubicación', value: 'Madrid, España' },
  { label: 'Enfoque', value: 'Web · Cloud · IoT' },
  { label: 'Disponible', value: 'Sí, nuevos proyectos' },
];

function Hero() {
  return (
    <section id="hero" className={styles.hero}>
      <span className={styles.deco} aria-hidden="true" />

      <div className={`container ${styles.inner}`}>
        <div className={styles.layout}>
          <div className={styles.text}>
            <p className={styles.eyebrow}>
              <span className={styles.eyebrowTag}>Hola, soy</span>
              <span className={styles.eyebrowLine} />
            </p>

            <h1 className={styles.name}>
              <span className={styles.line}>Antonio</span>
              <span className={`${styles.line} ${styles.lineAccent}`}>Monzó</span>
            </h1>

            <div className={styles.morphBox}>
              <MorphText
                words={["FULL-STACK", "FRONTEND", "BACKEND", "CLOUD & IA", "IOT"]}
                interval={2500}
                fontSize="clamp(1.2rem, 3vw, 2rem)"
              />
            </div>

            <p className={styles.lead}>
              Diseño y desarrollo productos web completos: interfaces cuidadas,
              APIs sólidas y despliegues en la nube.
            </p>

            <div className={styles.buttons}>
              <a href="#projects" className={styles.btnPrimary}>
                Ver proyectos
              </a>
              <a
                href="/CV_Antonio_Monzo_Ansuategui.pdf"
                className={styles.btnSecondary}
                download
              >
                Descargar CV
              </a>
            </div>
          </div>

          <div className={styles.visual}>
            <div className={styles.imageBox}>
              <img
                src="/img/perfil.jpg"
                alt="Antonio Monzó sentado en una terraza nocturna, en blanco y negro"
                width="899"
                height="1599"
                fetchPriority="high"
                decoding="async"
              />
            </div>
            <span className={`${styles.sticker} ${styles.stickerTop}`}>
              Portfolio 2026
            </span>
            <span className={`${styles.sticker} ${styles.stickerBottom}`}>
              Abierto a trabajar
            </span>
          </div>
        </div>

        <dl className={styles.facts}>
          {facts.map((fact) => (
            <div className={styles.fact} key={fact.label}>
              <dt className={styles.factLabel}>{fact.label}</dt>
              <dd className={styles.factValue}>{fact.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

export default Hero;
