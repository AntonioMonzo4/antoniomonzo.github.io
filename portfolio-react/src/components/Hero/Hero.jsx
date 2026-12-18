import MorphText from '../MorphText/MorphText';
import styles from './Hero.module.css';

function Hero() {
  return (
    <section id="hero" className={styles.hero}>
      <div className="container">
        <div className={styles.content}>
          <div className={styles.text}>
            <p className={styles.greeting}>HOLA, SOY</p>
            <h1 className={styles.name}>
              Antonio{' '}
              <span className={styles.highlight}>Monzó</span>
            </h1>

            <div className={styles.morphBox}>
              <MorphText
                words={["FULL-STACK", "FRONTEND", "BACKEND", "CLOUD & IA", "IOT"]}
                interval={2500}
                fontSize="clamp(1.5rem, 4vw, 2.8rem)"
              />
            </div>

            <div className={styles.buttons}>
              <a href="#projects" className={styles.btnPrimary}>
                VER PROYECTOS
              </a>
              <a
                href="/CV_Antonio_Monzo_Ansuategui.pdf"
                className={styles.btnSecondary}
                download
              >
                DESCARGAR CV
              </a>
            </div>
          </div>

          <div className={styles.imageBox}>
            <img src="/img/perfil.jpg" alt="Antonio Monzó" />
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
