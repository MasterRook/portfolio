import { data } from '../data';
import styles from './Skills.module.css';

export default function Skills() {
  return (
    <section className="section" id="skills">
      <div className="container">
        <div className={styles.header}>
          <span className={styles.index}>03</span>
          <h2 className={styles.title}>Stack & Skills</h2>
        </div>

        <div className={styles.grid}>
          {data.skills.map((group) => (
            <div key={group.category} className={styles.group}>
              <h3 className={styles.category}>{group.category}</h3>
              <ul className={styles.list}>
                {group.items.map((skill) => (
                  <li key={skill} className={styles.skill}>
                    <span className={styles.skillDot} />
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className={styles.bar}>
          <div className={styles.barLabel}>
            <span>5+ years experience</span>
            <span className={styles.barNote}>constantly learning</span>
          </div>
          <div className={styles.barTrack}>
            <div className={styles.barFill} style={{ '--fill': '82%' }} />
          </div>
        </div>
      </div>
    </section>
  );
}
