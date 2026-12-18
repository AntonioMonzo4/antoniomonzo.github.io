import styles from './Marquee.module.css';

const technologies = [
  "React", "Python", "FastAPI", "TypeScript", "AWS", "Docker",
  "PHP", "Java", "MySQL", "Git", "JavaScript", "REST APIs",
  "React Native", "JWT", "GitHub"
];

function Marquee() {
  const items = [...technologies, ...technologies];

  return (
    <div className={styles.wrapper} aria-hidden="true">
      <div className={styles.track}>
        {items.map((tech, index) => (
          <span key={index} className={styles.item}>
            {tech}
            <span className={styles.dot}>◆</span>
          </span>
        ))}
      </div>
    </div>
  );
}

export default Marquee;
