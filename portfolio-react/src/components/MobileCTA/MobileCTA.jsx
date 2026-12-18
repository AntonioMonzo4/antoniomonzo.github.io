import { useEffect, useState } from 'react';
import styles from './MobileCTA.module.css';

/**
 * CTA fijo solo en móvil. Se oculta automáticamente cuando la sección de
 * contacto está visible para no tapar el formulario, y reserva espacio en
 * el footer para no cubrir contenido.
 */
function MobileCTA() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const mobile = window.matchMedia('(max-width: 767px)');

    const update = () => {
      const contact = document.getElementById('contact');
      const contactVisible = contact
        ? contact.getBoundingClientRect().top < window.innerHeight * 0.85
        : false;

      setVisible(mobile.matches && !contactVisible);
    };

    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);

    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, []);

  return (
    <div className={`${styles.wrap} ${visible ? styles.visible : ''}`} aria-hidden={!visible}>
      <a
        href="#contact"
        className={styles.cta}
        tabIndex={visible ? 0 : -1}
      >
        ¿Hablamos? <span aria-hidden="true">→</span>
      </a>
    </div>
  );
}

export default MobileCTA;
