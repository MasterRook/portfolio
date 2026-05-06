import { data } from '../data';
import styles from './Experience.module.css';

export default function Experience() {
  return (
    <section className="section" id="experience">
      <div className="container">
        <div className={styles.header}>
          <span className={styles.index}>04</span>
          <h2 className={styles.title}>Experience</h2>
        </div>

        <div className={styles.timeline}>
          {data.experience.map((job, i) => (
            <div key={job.company} className={styles.item}>
              <div className={styles.line}>
                <div className={styles.node} />
                {i < data.experience.length - 1 && <div className={styles.connector} />}
              </div>

              <div className={styles.body}>
                <div className={styles.meta}>
                  <span className={styles.period}>{job.period}</span>
                  <span className={styles.company}>{job.company}</span>
                </div>
                <h3 className={styles.role}>{job.role}</h3>
                <p className={styles.desc}>{job.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
