import { useEffect, useRef, useState } from 'react';
import styles from './EasterEggs.module.css';

/**
 * Easter eggs del portfolio (ocultos a propósito):
 * - Konami Code (↑ ↑ ↓ ↓ ← → ← → B A) → Modo Jedi
 * - Escribir "gomu" → efecto elástico de One Piece
 * - Mensajes en la consola (ver main.jsx)
 */

const KONAMI = [
  'ArrowUp', 'ArrowUp',
  'ArrowDown', 'ArrowDown',
  'ArrowLeft', 'ArrowRight',
  'ArrowLeft', 'ArrowRight',
  'b', 'a',
];

const TOAST_DURATION = 4200;
const GOMU_DURATION = 1600;

function EasterEggs() {
  const [toast, setToast] = useState(null); // { text, variant }
  const [jedi, setJedi] = useState(false);
  const toastTimer = useRef(null);

  const showToast = (text, variant) => {
    clearTimeout(toastTimer.current);
    setToast({ text, variant });
    toastTimer.current = setTimeout(() => setToast(null), TOAST_DURATION);
  };

  useEffect(() => {
    const sequence = [];
    let typed = '';

    const handleKeyDown = (event) => {
      const target = event.target;
      const typing =
        target instanceof HTMLElement &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.isContentEditable);
      if (typing) return;

      // --- Konami Code → Modo Jedi ---
      sequence.push(event.key);
      if (sequence.length > KONAMI.length) sequence.shift();

      if (sequence.join('|') === KONAMI.join('|')) {
        sequence.length = 0;
        setJedi((prev) => {
          const next = !prev;
          document.body.classList.toggle('jedi-mode', next);
          showToast(
            next ? '⚔️ Modo Jedi activado — que la Fuerza te acompañe' : '💤 Modo Jedi desactivado',
            'jedi'
          );
          return next;
        });
        return;
      }

      // --- Escribir "gomu" → efecto One Piece ---
      if (event.key.length === 1 && /[a-z]/i.test(event.key)) {
        typed = (typed + event.key.toLowerCase()).slice(-4);
        if (typed === 'gomu') {
          typed = '';
          document.body.classList.add('gomu-mode');
          showToast('🏴‍☠️ ¡Gomu Gomu no…! El tesoro estaba en el camino', 'onepiece');
          setTimeout(() => document.body.classList.remove('gomu-mode'), GOMU_DURATION);
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      clearTimeout(toastTimer.current);
      document.body.classList.remove('jedi-mode', 'gomu-mode');
    };
  }, []);

  return (
    <>
      {jedi && <span className={styles.jediGlow} aria-hidden="true" />}

      {toast && (
        <div
          className={`${styles.toast} ${styles[toast.variant]}`}
          role="status"
          aria-live="polite"
        >
          {toast.text}
        </div>
      )}
    </>
  );
}

export default EasterEggs;
