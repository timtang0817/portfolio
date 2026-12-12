"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, animate, motion, useMotionValue, useReducedMotion, useTransform } from "framer-motion";
import { intro } from "@/lib/desktop";
import styles from "./Intro.module.css";

const SEEN_KEY = "tt-intro-seen";
const HELLO_MS = 55; // per character
const SLOGAN_MS = 22;
const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

/** Text that types itself in; space for the full text is reserved so nothing jumps. */
function Typed({ text, shown, caret }: { text: string; shown: number; caret: boolean }) {
  return (
    <span className={styles.typed}>
      <span className={styles.ghost} aria-hidden="true">{text}</span>
      <span className={styles.live} aria-hidden="true">
        {text.slice(0, shown)}
        {caret && <span className={styles.caret} />}
      </span>
      <span className={styles.srOnly}>{text}</span>
    </span>
  );
}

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
  const [helloN, setHelloN] = useState(0);
  const [sloganN, setSloganN] = useState(0);

  useEffect(() => pct.on("change", setLabel), [pct]);

  useEffect(() => {
    if (sessionStorage.getItem(SEEN_KEY)) {
      setInstant(true); // hide on the next render, with no exit animation
      return;
    }
    let cancelled = false;
    const type = async (text: string, ms: number, set: (n: number) => void) => {
      for (let i = 1; i <= text.length && !cancelled; i++) {
        set(i);
        await sleep(ms);
      }
    };
    const run = async () => {
      if (reduce) {
        setHelloN(intro.hello.length);
        setSloganN(intro.slogan.length);
        progress.set(100);
        await sleep(2500);
      } else {
        await sleep(250);
        // bar races to 99 while the greeting types out
        const bar = new Promise<void>((done) =>
          animate(progress, 99, { duration: 1.4, ease: [0.22, 1, 0.36, 1], onComplete: done }),
        );
        await type(intro.hello, HELLO_MS, setHelloN);
        await sleep(250);
        await type(intro.slogan, SLOGAN_MS, setSloganN);
        await bar;
        await sleep(900); // hold at 99 so the line can be read
        await animate(progress, 100, { duration: 0.18, ease: "easeOut" });
        await sleep(300);
      }
      if (!cancelled) finish();
    };
    run();
    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (!instant) return;
    setShow(false);
    onDone();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [instant]);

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
          exit={
            instant
              ? { opacity: 0, transition: { duration: 0 } }
              : reduce
                ? { opacity: 0 }
                : { opacity: 0, y: "-6%" }
          }
          transition={{ duration: instant ? 0 : 0.6, ease: [0.65, 0, 0.35, 1] }}
          role="status"
          aria-live="polite"
        >
          <div className={styles.inner}>
            <p className={styles.hello}>
              <Typed
                text={intro.hello}
                shown={helloN}
                caret={helloN < intro.hello.length || sloganN === 0}
              />
            </p>
            <p className={styles.slogan}>
              <Typed text={intro.slogan} shown={sloganN} caret={sloganN > 0} />
            </p>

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
