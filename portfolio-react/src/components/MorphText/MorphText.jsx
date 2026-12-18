import styles from './MorphText.module.css';

function MorphText({
  words = ["CREAR", "DISEÑAR", "DESARROLLAR"],
  interval = 3000,
  fontSize = "clamp(1.8rem, 5vw, 3.5rem)",
}) {
  const totalDuration = (interval / 1000) * words.length;
  const wordDuration = interval / 1000;

  return (
    <div className={styles.root}>
      <div className={styles.box}>
        <div
          className={styles.rotator}
          style={{ height: "1.3em", minWidth: "16ch" }}
        >
          {words.map((word, i) => (
            <span
              key={`${word}-${i}`}
              className={styles.word}
              style={{
                fontSize,
                animationDelay: `${i * wordDuration}s`,
                animationDuration: `${totalDuration}s`,
              }}
            >
              {word}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

export default MorphText;
