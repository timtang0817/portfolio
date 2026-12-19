import { profile } from "@/lib/content";
import { resumeLink } from "@/lib/desktop";
import styles from "./Footer.module.css";

// Quiet sign-off at the end of every case study, in the same type and
// hairline language as the case pages (no marquee, no all-caps link wall).
export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className={styles.footer} id="contact">
      <div className={styles.inner}>
        <div className={styles.signoff}>
          <p className={styles.title}>Thanks for reading.</p>
          <p className={styles.lede}>
            I’m looking for product design roles. If this project sounds like
            something your team needs, I’d love to hear from you.
          </p>
        </div>

        <ul className={styles.links}>
          <li>
            <span className={styles.label}>Email</span>
            <a href={`mailto:${profile.email}`} className={styles.link}>
              {profile.email}
            </a>
          </li>
          <li>
            <span className={styles.label}>LinkedIn</span>
            <a href={profile.linkedin} className={styles.link} target="_blank" rel="noreferrer">
              in/tzutingtang <span aria-hidden="true">↗</span>
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          </li>
          <li>
            <span className={styles.label}>Résumé</span>
            <a href={resumeLink} className={styles.link} target="_blank" rel="noreferrer">
              View PDF <span aria-hidden="true">↗</span>
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          </li>
        </ul>

        <div className={styles.bottom}>
          <span>© {year} {profile.name}</span>
          <nav aria-label="Footer" className={styles.bottomNav}>
            <a href="/" className={styles.small}>Back to desktop</a>
            <a href="#top" className={styles.small}>Back to top ↑</a>
          </nav>
        </div>
      </div>
    </footer>
  );
}
