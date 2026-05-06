import { useEffect, useState } from 'react';
import { data } from '../data';
import styles from './Hero.module.css';

function TypeWriter({ text, delay = 0 }) {
  const [displayed, setDisplayed] = useState('');
  const [started, setStarted] = useState(false);

  useEffect(() => {
    const timeout = setTimeout(() => setStarted(true), delay);
    return () => clearTimeout(timeout);
  }, [delay]);

  useEffect(() => {
    if (!started) return;
    let i = 0;
    const interval = setInterval(() => {
      setDisplayed(text.slice(0, i + 1));
      i++;
      if (i >= text.length) clearInterval(interval);
    }, 40);
    return () => clearInterval(interval);
  }, [started, text]);

  return (
    <span>
      {displayed}
      {displayed.length < text.length && started && <span className={styles.cursor} />}
    </span>
  );
}

export default function Hero() {
  return (
    <section className={styles.hero} id="about">
      <div className={styles.grid}>
        <div className={styles.gridLine} style={{ left: '33%' }} />
        <div className={styles.gridLine} style={{ left: '66%' }} />
      </div>

      <div className="container">
        <div className={styles.content}>
          <p className={styles.label} style={{ animationDelay: '0.1s' }}>
            <span className={styles.dot} />
            Available for opportunities
          </p>

          <h1 className={styles.name} style={{ animationDelay: '0.2s' }}>
            {data.name}
          </h1>

          <div className={styles.roleRow} style={{ animationDelay: '0.35s' }}>
            <span className={styles.roleAccent}>&lt;</span>
            <span className={styles.role}>
              <TypeWriter text={data.role} delay={600} />
            </span>
            <span className={styles.roleAccent}>/&gt;</span>
          </div>

          <p className={styles.tagline} style={{ animationDelay: '0.5s' }}>
            {data.tagline}
          </p>

          <p className={styles.about} style={{ animationDelay: '0.65s' }}>
            {data.about}
          </p>

          <div className={styles.actions} style={{ animationDelay: '0.8s' }}>
            <a href={`mailto:${data.email}`} className={styles.btnPrimary}>
              Get in touch
            </a>
            <button
              className={styles.btnGhost}
              onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}
            >
              View work ↓
            </button>
          </div>

          <div className={styles.meta} style={{ animationDelay: '0.95s' }}>
            <span className={styles.metaItem}>
              <span className={styles.metaDot} />
              {data.location}
            </span>
            <span className={styles.metaSep}>·</span>
            <a href={data.github} target="_blank" rel="noreferrer" className={styles.metaLink}>GitHub</a>
            <span className={styles.metaSep}>·</span>
            <a href={data.linkedin} target="_blank" rel="noreferrer" className={styles.metaLink}>LinkedIn</a>
          </div>
        </div>

        <div className={styles.visual}>
          <div className={styles.codeBlock}>
            <div className={styles.codeHeader}>
              <span className={styles.codeDot} style={{ background: '#ff5f57' }} />
              <span className={styles.codeDot} style={{ background: '#febc2e' }} />
              <span className={styles.codeDot} style={{ background: '#28c840' }} />
              <span className={styles.codeFilename}>about.ts</span>
            </div>
            <pre className={styles.code}>{`const developer = {
  name: "${data.name}",
  stack: [
    "React", "Node.js",
    "PostgreSQL", "AWS"
  ],
  status: "open_to_work",
  passion: "elegant systems",
  coffees: Infinity,
};

export default developer;`}</pre>
          </div>
        </div>
      </div>

      <div className={styles.scroll}>
        <div className={styles.scrollLine} />
        <span className={styles.scrollLabel}>scroll</span>
      </div>
    </section>
  );
}
