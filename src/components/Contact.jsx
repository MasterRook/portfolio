import { data } from '../data';
import styles from './Contact.module.css';

export default function Contact() {
  return (
    <section className="section" id="contact">
      <div className="container">
        <div className={styles.header}>
          <span className={styles.index}>05</span>
          <h2 className={styles.title}>Let's Talk</h2>
        </div>

        <div className={styles.inner}>
          <div className={styles.left}>
            <p className={styles.headline}>
              Open to full-time roles,<br />
              freelance, and <span className={styles.accent}>interesting problems.</span>
            </p>
            <p className={styles.sub}>
              Whether it's a product idea, a technical challenge, or just a hello — 
              my inbox is always open. I typically respond within 24 hours.
            </p>

            <div className={styles.links}>
              <a href={`mailto:${data.email}`} className={styles.linkRow}>
                <span className={styles.linkIcon}>✉</span>
                <span>{data.email}</span>
                <span className={styles.linkArrow}>↗</span>
              </a>
              <a href={data.github} target="_blank" rel="noreferrer" className={styles.linkRow}>
                <span className={styles.linkIcon}>&#123;&#125;</span>
                <span>GitHub</span>
                <span className={styles.linkArrow}>↗</span>
              </a>
              <a href={data.linkedin} target="_blank" rel="noreferrer" className={styles.linkRow}>
                <span className={styles.linkIcon}>in</span>
                <span>LinkedIn</span>
                <span className={styles.linkArrow}>↗</span>
              </a>
            </div>
          </div>

          <div className={styles.right}>
            <a href={`mailto:${data.email}`} className={styles.cta}>
              <span className={styles.ctaLabel}>Send a message</span>
              <span className={styles.ctaArrow}>→</span>
            </a>
          </div>
        </div>
      </div>

      <footer className={styles.footer}>
        <div className="container">
          <span className={styles.footerLeft}>
            Built with <span className={styles.accent}>Vite + React</span> · Deployed on Vercel
          </span>
          <span className={styles.footerRight}>
            © {new Date().getFullYear()} {data.name}
          </span>
        </div>
      </footer>
    </section>
  );
}
