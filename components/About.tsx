"use client";

import { profile } from "@/lib/content";
import { Reveal } from "./Reveal";
import styles from "./About.module.css";

export function About() {
  return (
    <section className={styles.section} id="about">
      <div className={`shell ${styles.grid}`}>
        <div className={styles.aside}>
          <Reveal className={styles.label}>
            <span className="mono">About</span>
          </Reveal>
          <Reveal delay={0.05} className={styles.facts}>
            <dl>
              <div>
                <dt>Now</dt>
                <dd>{profile.status}</dd>
              </div>
              <div>
                <dt>Based in</dt>
                <dd>{profile.location}</dd>
              </div>
              <div>
                <dt>Focus</dt>
                <dd>UX Design · Research · Accessibility</dd>
              </div>
            </dl>
          </Reveal>
        </div>

        <div className={styles.body}>
          {profile.about.map((para, i) => (
            <Reveal key={i} delay={0.06 * i} as="span">
              <p className={styles.para}>{para}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
