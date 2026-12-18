import { useEffect, useState } from 'react';
import styles from './MorphText.module.css';

/**
 * Rotador de palabras: solo una palabra está activa a la vez.
 * El cambio se hace con un fundido corto (opacity + blur + scale),
 * de modo que nunca se solapan varias palabras a la vez.
 */
function MorphText({
  words = ['CREAR', 'DISEÑAR', 'DESARROLLAR'],
  interval = 3000,
  fontSize = 'clamp(1.8rem, 5vw, 3.5rem)',
}) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (words.length < 2) return undefined;

    const id = setInterval(() => {
      setIndex((prev) => (prev + 1) % words.length);
    }, interval);

    return () => clearInterval(id);
  }, [words.length, interval]);

  return (
    <div className={styles.root}>
      <div className={styles.box}>
        <div
          className={styles.rotator}
          style={{ height: '1.3em', minWidth: '16ch' }}
        >
          {words.map((word, i) => {
            const isActive = i === index;
            return (
              <span
                key={`${word}-${i}`}
                className={`${styles.word} ${isActive ? styles.active : ''}`}
                style={{ fontSize }}
                aria-hidden={isActive ? undefined : 'true'}
              >
                {word}
              </span>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export default MorphText;
