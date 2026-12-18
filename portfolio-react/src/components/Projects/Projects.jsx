import SectionTitle from '../SectionTitle/SectionTitle';
import { projects } from '../../data/projects';
import styles from './Projects.module.css';

function Projects() {
  return (
    <section id="projects" className={styles.projects}>
      <div className="container">
        <SectionTitle number="03">Proyectos</SectionTitle>

        <div className={styles.list}>
          {projects.map((project, index) => (
            <a
              key={project.id}
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              className={`${styles.row} ${index % 2 !== 0 ? styles.reversed : ''}`}
            >
              <div className={styles.imageBox}>
                <img src={project.image} alt={project.title} />
              </div>
              <div className={styles.info}>
                <span
                  className={styles.number}
                  style={{ background: project.color }}
                >
                  {String(project.id).padStart(2, '0')}
                </span>
                <h3 className={styles.title}>{project.title}</h3>
                <p className={styles.description}>{project.description}</p>
                <div className={styles.tech}>
                  {project.tech.map(t => (
                    <span key={t} className={styles.tag}>{t}</span>
                  ))}
                </div>
                <span className={styles.link}>Ver proyecto →</span>
              </div>
            </a>
          ))}
        </div>

        <div className={styles.more}>
          <a
            href="https://github.com/AntonioMonzo4"
            target="_blank"
            rel="noopener noreferrer"
            className={styles.moreBtn}
          >
            Ver más en GitHub →
          </a>
        </div>
      </div>
    </section>
  );
}

export default Projects;
