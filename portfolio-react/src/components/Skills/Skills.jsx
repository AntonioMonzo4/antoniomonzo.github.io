import SectionTitle from '../SectionTitle/SectionTitle';
import { skillCategories } from '../../data/skills';
import styles from './Skills.module.css';

function Skills() {
  return (
    <section id="skills" className={styles.skills}>
      <div className="container">
        <SectionTitle number="05">Habilidades</SectionTitle>

        <div className={styles.list}>
          {skillCategories.map(cat => (
            <div key={cat.id} className={styles.row}>
              <span
                className={styles.label}
                style={{ background: cat.color }}
              >
                {cat.title}
              </span>
              <div className={styles.pills}>
                {cat.items.map((item, i) => (
                  <span key={i} className={styles.pill}>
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

export default Skills;
