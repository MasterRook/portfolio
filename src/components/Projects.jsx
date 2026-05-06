import { useRef } from 'react';
import { data } from '../data';
import styles from './Projects.module.css';

export default function Projects() {
  return (
    <section className="section" id="projects">
      <div className="container">
        <div className={styles.header}>
          <span className={styles.index}>02</span>
          <h2 className={styles.title}>Selected Work</h2>
        </div>

        <div className={styles.grid}>
          {data.projects.map((project, i) => (
            <ProjectCard key={project.title} project={project} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

function ProjectCard({ project, index }) {
  return (
    <a
      href={project.link}
      target="_blank"
      rel="noreferrer"
      className={styles.card}
      style={{ '--card-accent': project.accent }}
    >
      <div className={styles.cardTop}>
        <span className={styles.year}>{project.year}</span>
        <span className={styles.arrow}>↗</span>
      </div>

      <div className={styles.cardGlow} />

      <h3 className={styles.cardTitle}>{project.title}</h3>

      <p className={styles.cardDesc}>{project.description}</p>

      <div className={styles.tech}>
        {project.tech.map((t) => (
          <span key={t} className={styles.tag}>{t}</span>
        ))}
      </div>
    </a>
  );
}
