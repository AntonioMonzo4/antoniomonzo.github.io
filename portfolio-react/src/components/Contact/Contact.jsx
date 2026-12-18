import SectionTitle from '../SectionTitle/SectionTitle';
import styles from './Contact.module.css';

function Contact() {
  return (
    <section id="contact" className={styles.contact}>
      <div className="container">
        <SectionTitle number="06">Contacto</SectionTitle>

        <div className={styles.banner}>
          <h3 className={styles.title}>
            ¿Hablamos?
          </h3>
          <p className={styles.subtitle}>
            Estoy disponible para oportunidades freelance y colaboraciones.
          </p>

          <div className={styles.actions}>
            <a href="mailto:monzoantonio42@gmail.com" className={styles.email}>
              monzoantonio42@gmail.com
            </a>

            <div className={styles.socials}>
              <a
                href="https://linkedin.com/in/antonio-monzó"
                target="_blank"
                rel="noopener noreferrer"
                className={styles.social}
              >
                LinkedIn
              </a>
              <a
                href="https://github.com/AntonioMonzo4"
                target="_blank"
                rel="noopener noreferrer"
                className={styles.social}
              >
                GitHub
              </a>
              <a href="tel:+34626087620" className={styles.social}>
                +34 626 087 620
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Contact;
