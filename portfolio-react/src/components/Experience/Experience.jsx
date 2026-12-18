import SectionTitle from '../SectionTitle/SectionTitle';
import { experience } from '../../data/experience';
import styles from './Experience.module.css';

function Experience() {
  return (
    <section id="experience" className={styles.experience}>
      <div className="container">
        <SectionTitle number="02">Experiencia</SectionTitle>

        <div className={styles.timeline}>
          {experience.map((job, index) => (
            <div
              key={job.id}
              className={`${styles.item} ${index % 2 !== 0 ? styles.right : ''}`}
            >
              <div className={styles.dot} style={{ background: job.color }} />
              <div className={styles.card}>
                <span className={styles.period}>{job.period}</span>
                <h3 className={styles.title}>{job.title}</h3>
                <p className={styles.company}>{job.company}</p>
                <p className={styles.description}>{job.description}</p>
                <div className={styles.tech}>
                  {job.tech.map(t => (
                    <span key={t} className={styles.tag}>{t}</span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Experience;
