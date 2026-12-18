import { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import SectionTitle from '../SectionTitle/SectionTitle';
import styles from './Contact.module.css';

const EMAIL = 'monzoantonio42@gmail.com';

const initialState = { name: '', email: '', message: '' };

function validate(values) {
  const errors = {};

  if (!values.name.trim()) {
    errors.name = 'Indica tu nombre para saber cómo dirigirme a ti.';
  }

  if (!values.email.trim()) {
    errors.email = 'Necesito un correo para poder responderte.';
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(values.email.trim())) {
    errors.email = 'El formato del correo no parece válido.';
  }

  if (!values.message.trim()) {
    errors.message = 'Cuéntame brevemente en qué puedo ayudarte.';
  } else if (values.message.trim().length < 10) {
    errors.message = 'Escribe al menos 10 caracteres para que pueda responderte.';
  }

  return errors;
}

function Contact() {
  const [values, setValues] = useState(initialState);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // idle | sending | error
  const [touched, setTouched] = useState({});
  const formRef = useRef(null);
  const navigate = useNavigate();

  const handleChange = (event) => {
    const { name, value } = event.target;
    setValues((prev) => ({ ...prev, [name]: value }));

    // Si el campo ya tenía error, revalida en vivo para que desaparezca
    if (errors[name]) {
      const next = validate({ ...values, [name]: value });
      setErrors((prev) => {
        const copy = { ...prev };
        if (next[name]) copy[name] = next[name];
        else delete copy[name];
        return copy;
      });
    }
  };

  const handleBlur = (event) => {
    const { name } = event.target;
    setTouched((prev) => ({ ...prev, [name]: true }));

    const next = validate(values);
    setErrors((prev) => {
      const copy = { ...prev };
      if (next[name]) copy[name] = next[name];
      else delete copy[name];
      return copy;
    });
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    const found = validate(values);
    setErrors(found);
    setTouched({ name: true, email: true, message: true });

    if (Object.keys(found).length > 0) {
      // Mantiene los datos introducidos y focusa el primer error
      const firstField = formRef.current?.querySelector('[aria-invalid="true"]');
      firstField?.focus();
      return;
    }

    setStatus('sending');

    try {
      // Sin backend: se abre el cliente de correo con el mensaje preparado.
      // La entrega depende del cliente de correo del usuario.
      const subject = encodeURIComponent(`Contacto desde el portfolio — ${values.name.trim()}`);
      const body = encodeURIComponent(
        `${values.message.trim()}\n\n—\n${values.name.trim()}\n${values.email.trim()}`
      );
      const href = `mailto:${EMAIL}?subject=${subject}&body=${body}`;

      const opened = window.location.href.startsWith('mailto:')
        ? false
        : Boolean(window.open(href, '_self'));

      if (!opened) throw new Error('No se pudo abrir el cliente de correo');

      // Solo se confirma si el envío se ha iniciado correctamente
      navigate('/gracias');
    } catch {
      setStatus('error');
    }
  };

  const isSending = status === 'sending';

  return (
    <section id="contact" className={styles.contact}>
      <div className="container">
        <SectionTitle number="06">Contacto</SectionTitle>

        <div className={styles.banner}>
          <div className={styles.intro}>
            <h3 className={styles.title}>¿Hablamos?</h3>
            <p className={styles.subtitle}>
              Estoy disponible para oportunidades freelance y colaboraciones.
              Rellena el formulario o escríbeme directamente.
            </p>

            <div className={styles.actions}>
              <a href={`mailto:${EMAIL}`} className={styles.email}>
                {EMAIL}
              </a>

              <div className={styles.socials}>
                <a
                  href="https://linkedin.com/in/antonio-monz%C3%B3"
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

          <form
            ref={formRef}
            className={styles.form}
            onSubmit={handleSubmit}
            noValidate
            aria-labelledby="contact-form-title"
          >
            <h4 id="contact-form-title" className={styles.formTitle}>
              Envíame un mensaje
            </h4>

            <div className={styles.field}>
              <label htmlFor="contact-name">Nombre</label>
              <input
                id="contact-name"
                name="name"
                type="text"
                autoComplete="name"
                value={values.name}
                onChange={handleChange}
                onBlur={handleBlur}
                placeholder="Tu nombre"
                aria-invalid={touched.name && errors.name ? 'true' : 'false'}
                aria-describedby={errors.name ? 'contact-name-error' : undefined}
              />
              {touched.name && errors.name && (
                <span id="contact-name-error" className={styles.error} role="alert">
                  {errors.name}
                </span>
              )}
            </div>

            <div className={styles.field}>
              <label htmlFor="contact-email">Correo electrónico</label>
              <input
                id="contact-email"
                name="email"
                type="email"
                autoComplete="email"
                value={values.email}
                onChange={handleChange}
                onBlur={handleBlur}
                placeholder="tu@correo.com"
                aria-invalid={touched.email && errors.email ? 'true' : 'false'}
                aria-describedby={errors.email ? 'contact-email-error' : undefined}
              />
              {touched.email && errors.email && (
                <span id="contact-email-error" className={styles.error} role="alert">
                  {errors.email}
                </span>
              )}
            </div>

            <div className={styles.field}>
              <label htmlFor="contact-message">Mensaje</label>
              <textarea
                id="contact-message"
                name="message"
                rows={4}
                value={values.message}
                onChange={handleChange}
                onBlur={handleBlur}
                placeholder="Cuéntame en qué puedo ayudarte"
                aria-invalid={touched.message && errors.message ? 'true' : 'false'}
                aria-describedby={errors.message ? 'contact-message-error' : undefined}
              />
              {touched.message && errors.message && (
                <span id="contact-message-error" className={styles.error} role="alert">
                  {errors.message}
                </span>
              )}
            </div>

            {status === 'error' && (
              <p className={styles.formError} role="alert">
                No se ha podido abrir el cliente de correo. Escríbeme directamente
                a <a href={`mailto:${EMAIL}`}>{EMAIL}</a>.
              </p>
            )}

            <button
              type="submit"
              className={styles.submit}
              disabled={isSending}
              aria-busy={isSending}
            >
              {isSending ? 'Abriendo tu correo…' : 'Enviar mensaje'}
            </button>

            <p className={styles.hint}>
              Al enviar se abrirá tu aplicación de correo con el mensaje
              preparado; no se almacena ningún dato en este sitio.
            </p>
          </form>
        </div>
      </div>
    </section>
  );
}

export default Contact;
