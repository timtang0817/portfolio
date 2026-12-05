"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, animate, motion, useMotionValue, useReducedMotion, useTransform } from "framer-motion";
import { intro } from "@/lib/desktop";
import styles from "./Intro.module.css";

const SEEN_KEY = "tt-intro-seen";

/**
 * Boot screen: the bar races 0 → 99, holds for a beat, then snaps to 100
 * and the screen lifts away to reveal the desktop. Plays once per visit
 * (sessionStorage) so coming back from a case study goes straight in.
 */
export function Intro({ onDone }: { onDone: () => void }) {
  const reduce = useReducedMotion();
  const [show, setShow] = useState(true);
  const progress = useMotionValue(0);
  const pct = useTransform(progress, (v) => Math.round(v));
  const width = useTransform(progress, (v) => `${v}%`);
  const [label, setLabel] = useState(0);
  const [instant, setInstant] = useState(false);

  useEffect(() => pct.on("change", setLabel), [pct]);

  useEffect(() => {
    if (sessionStorage.getItem(SEEN_KEY)) {
      setInstant(true);
      setShow(false);
      onDone();
      return;
    }
    let cancelled = false;
    const run = async () => {
      if (reduce) {
        progress.set(100);
        await new Promise((r) => setTimeout(r, 700));
      } else {
        await animate(progress, 99, { duration: 1.1, ease: [0.22, 1, 0.36, 1] });
        await new Promise((r) => setTimeout(r, 750)); // the "stuck at 99" beat
        await animate(progress, 100, { duration: 0.18, ease: "easeOut" });
        await new Promise((r) => setTimeout(r, 250));
      }
      if (!cancelled) finish();
    };
    run();
    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const finish = () => {
    sessionStorage.setItem(SEEN_KEY, "1");
    setShow(false);
    onDone();
  };

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          className={styles.screen}
          onClick={finish}
          exit={reduce ? { opacity: 0 } : { opacity: 0, y: "-6%" }}
          transition={{ duration: instant ? 0 : 0.6, ease: [0.65, 0, 0.35, 1] }}
          role="status"
          aria-live="polite"
        >
          <div className={styles.inner}>
            <motion.p
              className={styles.hello}
              initial={reduce ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            >
              {intro.hello}
            </motion.p>
            <motion.p
              className={styles.slogan}
              initial={reduce ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1], delay: 0.12 }}
            >
              {intro.slogan}
            </motion.p>

            <div className={styles.barRow}>
              <div className={styles.track} aria-hidden="true">
                <motion.div className={styles.fill} style={{ width }} />
              </div>
              <span className={styles.pct}>{label}%</span>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
