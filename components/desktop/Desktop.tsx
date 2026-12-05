"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useDragControls, useReducedMotion } from "framer-motion";
import { caseStudies, type CaseStudy } from "@/lib/desktop";
import { Dock } from "./Dock";
import { Intro } from "./Intro";
import styles from "./Desktop.module.css";

const EASE = [0.16, 1, 0.3, 1] as const;

function Clock() {
  const [now, setNow] = useState<string>("");
  useEffect(() => {
    const fmt = () =>
      new Date().toLocaleString("en-US", {
        weekday: "short",
        month: "short",
        day: "numeric",
        hour: "numeric",
        minute: "2-digit",
        timeZone: "America/New_York",
      });
    setNow(fmt());
    const t = setInterval(() => setNow(fmt()), 30_000);
    return () => clearInterval(t);
  }, []);
  return <span suppressHydrationWarning>{now}</span>;
}

function TrafficLights() {
  return (
    <span className={styles.lights} aria-hidden="true">
      <span style={{ background: "#FF5F57" }} />
      <span style={{ background: "#FEBC2E" }} />
      <span style={{ background: "#28C840" }} />
    </span>
  );
}

function CaseWindow({
  cs,
  featured,
  order,
  z,
  onFocus,
  bounds,
  ready,
}: {
  ready: boolean;
  cs: CaseStudy;
  featured: boolean;
  order: number;
  z: number;
  onFocus: () => void;
  bounds: React.RefObject<HTMLDivElement | null>;
}) {
  const controls = useDragControls();
  const reduce = useReducedMotion();
  const [canDrag, setCanDrag] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px) and (pointer: fine)");
    const set = () => setCanDrag(mq.matches);
    set();
    mq.addEventListener("change", set);
    return () => mq.removeEventListener("change", set);
  }, []);

  const cover = (
    <div
      className={styles.cover}
      style={{ background: cs.accent, color: cs.accentInk }}
    >
      {cs.cover ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={cs.cover} alt="" className={styles.coverImg} />
      ) : (
        <span className={styles.coverMark}>{cs.title}</span>
      )}
    </div>
  );

  return (
    <motion.article
      className={`${styles.window} ${featured ? styles.featured : styles.small}`}
      style={{ zIndex: z }}
      drag={canDrag}
      dragControls={controls}
      dragListener={false}
      dragMomentum={false}
      dragConstraints={bounds}
      dragElastic={0.04}
      onPointerDown={onFocus}
      initial={reduce ? { opacity: 0 } : { opacity: 0, y: 24, scale: 0.97 }}
      animate={ready ? { opacity: 1, y: 0, scale: 1 } : undefined}
      transition={{ duration: 0.7, ease: EASE, delay: 0.05 + order * 0.08 }}
      aria-labelledby={`${cs.id}-title`}
    >
      <header
        className={styles.titlebar}
        onPointerDown={(e) => canDrag && controls.start(e)}
        style={{ cursor: canDrag ? "grab" : "default" }}
      >
        <TrafficLights />
        <span className={styles.file}>{cs.file}</span>
        {featured && <span className={styles.badge}>Featured</span>}
      </header>

      <div className={styles.body}>
        {cover}
        <div className={styles.text}>
          <p className={styles.kicker}>
            <span>{cs.index}</span> · {cs.kicker}
          </p>
          <h2 id={`${cs.id}-title`} className={styles.title}>
            {featured ? (
              <>
                {cs.title}: <span className={styles.titleSoft}>{cs.headline}</span>
              </>
            ) : (
              cs.title
            )}
          </h2>
          <p className={styles.summary}>{featured ? cs.summary : cs.headline}</p>
          {featured && (
            <ul className={styles.meta}>
              {cs.meta.map((m) => (
                <li key={m}>{m}</li>
              ))}
            </ul>
          )}
          {cs.href ? (
            <a href={cs.href} className={featured ? styles.cta : styles.link}>
              Read case study <span aria-hidden="true">→</span>
            </a>
          ) : (
            <span className={featured ? `${styles.cta} ${styles.ctaSoon}` : styles.soon}>
              Case study coming soon
            </span>
          )}
        </div>
      </div>
    </motion.article>
  );
}

export function Desktop() {
  const bounds = useRef<HTMLDivElement>(null);
  const [ready, setReady] = useState(false);
  // window stacking: last focused is on top
  const [stack, setStack] = useState<string[]>(caseStudies.map((c) => c.id).reverse());
  const focus = (id: string) =>
    setStack((s) => [...s.filter((x) => x !== id), id]);

  return (
    <div className={styles.screen}>
      <Intro onDone={() => setReady(true)} />
      <div className={styles.menubar}>
        <span className={styles.menuName}>Tim Tang</span>
        <a href="#work">Work</a>
        <a
          href="https://drive.google.com/file/d/1nJ_cswhpZr2LMx86PCvLeYIpsVRl-HBA/view?usp=drive_link"
          target="_blank"
          rel="noreferrer"
        >
          Résumé
        </a>
        <span className={styles.menuRight}>
          <span className={styles.status}>
            <span className={styles.dot} aria-hidden="true" />
            Open to Product Design roles
          </span>
          <Clock />
        </span>
      </div>

      <main className={styles.desktop} ref={bounds} id="work">
        <h1 className={styles.srOnly}>Tim Tang, product designer: selected case studies</h1>
        <div className={styles.stage}>
          {caseStudies.map((cs, i) => (
            <CaseWindow
              key={cs.id}
              cs={cs}
              featured={i === 0}
              order={i}
              z={10 + stack.indexOf(cs.id)}
              onFocus={() => focus(cs.id)}
              bounds={bounds}
              ready={ready}
            />
          ))}
        </div>
      </main>

      <Dock />
    </div>
  );
}
