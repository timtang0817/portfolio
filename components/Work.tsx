"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { projects } from "@/lib/content";
import { Reveal } from "./Reveal";
import styles from "./Work.module.css";

const EASE = [0.16, 1, 0.3, 1] as const;

export function Work() {
  const [active, setActive] = useState<number | null>(null);
  const reduce = useReducedMotion();

  return (
    <section className={styles.section} id="work">
      <div className={`shell ${styles.head}`}>
        <Reveal className={styles.headLine}>
          <span className="mono">Selected work</span>
          <span className={styles.count}>{String(projects.length).padStart(2, "0")}</span>
        </Reveal>
        <Reveal delay={0.05} as="span">
          <h2 className={styles.title}>
            Projects at the seam of research and craft.
          </h2>
        </Reveal>
      </div>

      <div className={`shell ${styles.list}`} onMouseLeave={() => setActive(null)}>
        {projects.map((p, i) => (
          <motion.a
            key={p.id}
            href={p.href}
            className={`${styles.row} ${active !== null && active !== i ? styles.dim : ""}`}
            data-animate
            onMouseEnter={() => setActive(i)}
            onFocus={() => setActive(i)}
            initial={reduce ? { opacity: 0 } : { opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "0px 0px -10% 0px" }}
            transition={{ duration: 0.7, ease: EASE, delay: i * 0.06 }}
          >
            <span className={styles.index}>{String(i + 1).padStart(2, "0")}</span>

            <span className={styles.main}>
              <span className={styles.name}>
                {p.title}
                {p.wip && <span className={styles.wip}>WIP</span>}
              </span>
              <span className={styles.summary}>{p.summary}</span>
            </span>

            <span className={styles.tags}>
              {p.tags.map((t) => (
                <span key={t} className={styles.tag}>
                  {t}
                </span>
              ))}
            </span>

            <span className={styles.year}>{p.year}</span>

            <span className={styles.go} aria-hidden="true">
              ↗
            </span>
          </motion.a>
        ))}
      </div>
    </section>
  );
}
