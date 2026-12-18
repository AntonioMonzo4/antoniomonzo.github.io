import SectionTitle from '../SectionTitle/SectionTitle';
import { techStack } from '../../data/techStack';
import styles from './TechStack.module.css';

function TechStack() {
  return (
    <section id="stack" className={styles.stack}>
      <div className="container">
        <SectionTitle number="06">Tech Stack</SectionTitle>

        <div className={styles.grid}>
          {techStack.map((group, index) => (
            <div
              key={index}
              className={styles.card}
              style={{ background: group.color }}
            >
              <h3 className={styles.title}>{group.title}</h3>
              <div className={styles.tags}>
                {group.items.map((item, i) => (
                  <span key={i} className={styles.tag}>
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default TechStack;
