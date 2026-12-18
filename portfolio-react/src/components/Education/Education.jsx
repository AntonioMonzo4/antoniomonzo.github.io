import SectionTitle from '../SectionTitle/SectionTitle';
import { education } from '../../data/education';
import styles from './Education.module.css';

function Education() {
  return (
    <section id="education" className={styles.education}>
      <div className="container">
        <SectionTitle number="04">Educación</SectionTitle>

        <div className={styles.timeline}>
          {education.map(item => (
            <div key={item.id} className={styles.item}>
              <div className={styles.line}>
                <div
                  className={styles.dot}
                  style={{ background: item.color }}
                />
              </div>
              <div className={styles.content}>
                <span className={styles.date}>{item.date}</span>
                <div className={styles.info}>
                  <h3 className={styles.title}>{item.title}</h3>
                  <p className={styles.place}>{item.place}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Education;
