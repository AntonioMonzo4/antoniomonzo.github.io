import SectionTitle from '../SectionTitle/SectionTitle';
import { projects } from '../../data/projects';
import styles from './Projects.module.css';

function Projects() {
  return (
    <section id="projects" className={styles.projects}>
      <div className="container">
        <SectionTitle number="03">Proyectos</SectionTitle>

        <div className={styles.grid}>
          {projects.map((project, index) => (
            <a
              key={project.id}
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              className={`${styles.card} ${index === 0 ? styles.featured : ''}`}
            >
              <div className={styles.cardTop}>
                <span
                  className={styles.number}
                  style={{ background: project.color }}
                >
                  {String(project.id).padStart(2, '0')}
                </span>
                <span className={styles.arrow} aria-hidden="true">↗</span>
              </div>

              <h3 className={styles.title}>{project.title}</h3>
              <p className={styles.description}>{project.description}</p>

              <div className={styles.cardFoot}>
                <div className={styles.tech}>
                  {project.tech.map(t => (
                    <span key={t} className={styles.tag}>{t}</span>
                  ))}
                </div>
                <span className={styles.link}>{project.linkLabel} →</span>
              </div>
            </a>
          ))}
        </div>

        <p className={styles.notice}>
          <strong>¿No puedes visualizar algún proyecto?</strong> Escríbeme en
          privado a{' '}
          <a href="mailto:monzoantonio42@gmail.com">monzoantonio42@gmail.com</a>{' '}
          o contáctame por{' '}
          <a
            href="https://github.com/AntonioMonzo4"
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub
          </a>
          : estaré encantado de contarte cómo funcionan.
        </p>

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
