"use client";

import { motion, useReducedMotion } from "framer-motion";
import { profile } from "@/lib/content";
import { WarpBackground } from "./WarpBackground";
import { Avatar } from "./Avatar";
import styles from "./Hero.module.css";

const EASE = [0.16, 1, 0.3, 1] as const;

function AnimatedLine({
  text,
  delay,
  className,
}: {
  text: string;
  delay: number;
  className?: string;
}) {
  const reduce = useReducedMotion();
  const words = text.split(" ");

  return (
    <span className={className} aria-label={text}>
      {words.map((word, i) => (
        <span key={i} className={styles.wordMask} aria-hidden="true">
          <motion.span
            className={styles.word}
            data-animate
            initial={reduce ? { opacity: 0 } : { y: "110%" }}
            animate={reduce ? { opacity: 1 } : { y: "0%" }}
            transition={{
              duration: 0.9,
              ease: EASE,
              delay: delay + i * 0.05,
            }}
          >
            {word}
          </motion.span>
        </span>
      ))}
    </span>
  );
}

export function Hero() {
  const reduce = useReducedMotion();

  return (
    <section className={styles.hero} id="top">
      <WarpBackground />
      <div className={`shell ${styles.inner}`}>
        <motion.div
          className={styles.intro}
          data-animate
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.15 }}
        >
          <Avatar
            src="/tim.jpg"
            alt={`${profile.name}, ${profile.roles[0]}`}
            size={128}
            initials="TT"
            objectPosition="60% 49%"
            zoom={3.5}
          />
          <span className={styles.availPill}>
            <span className={styles.availDot} aria-hidden="true" />
            {profile.available ? "Available for new work" : "Currently building"}
          </span>
        </motion.div>

        <h1 className={styles.title}>
          <span className={styles.row}>
            <AnimatedLine text="UX designer" delay={0.25} />
            <AnimatedLine
              text="building calmer,"
              delay={0.42}
              className={styles.italic}
            />
          </span>
          <AnimatedLine text="more human software." delay={0.62} className={styles.lead} />
        </h1>

        <motion.p
          className={styles.tagline}
          data-animate
          initial={reduce ? { opacity: 0 } : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: EASE, delay: 0.9 }}
        >
          {profile.tagline}
        </motion.p>

        <motion.div
          className={styles.meta}
          data-animate
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: EASE, delay: 1.05 }}
        >
          <span className={styles.status}>{profile.status}</span>
          <div className={styles.actions}>
            <a href="#work" className={styles.primary}>
              View selected work
              <span aria-hidden="true">↓</span>
            </a>
            <a href={`mailto:${profile.email}`} className="link">
              {profile.email}
            </a>
          </div>
        </motion.div>
      </div>

      <motion.div
        className={styles.scrollHint}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.4 }}
        aria-hidden="true"
      >
        <span className="mono">Scroll</span>
        <span className={styles.scrollLine} />
      </motion.div>
    </section>
  );
}
