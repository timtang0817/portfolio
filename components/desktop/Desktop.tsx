"use client";

import { useEffect, useRef, useState } from "react";
import { animate, motion, useDragControls, useMotionValue, useReducedMotion } from "framer-motion";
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
  order,
  z,
  onFocus,
  bounds,
  ready,
  folder,
}: {
  cs: CaseStudy;
  order: number;
  z: number;
  onFocus: () => void;
  bounds: React.RefObject<HTMLDivElement | null>;
  ready: boolean;
  folder: React.RefObject<HTMLDivElement | null>;
}) {
  const controls = useDragControls();
  const reduce = useReducedMotion();
  const [canDrag, setCanDrag] = useState(false);
  const ref = useRef<HTMLElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const scale = useMotionValue(0.9);
  const opacity = useMotionValue(0);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px) and (pointer: fine)");
    const set = () => setCanDrag(mq.matches);
    set();
    mq.addEventListener("change", set);
    return () => mq.removeEventListener("change", set);
  }, []);

  // Fly out of the desktop folder once the intro is done.
  useEffect(() => {
    if (!ready) return;
    const el = ref.current;
    const f = folder.current;
    const fr = f?.getBoundingClientRect();
    const visibleFolder = fr && fr.width > 0;
    if (el && visibleFolder && !reduce) {
      const r = el.getBoundingClientRect();
      x.set(fr.left + fr.width / 2 - (r.left + r.width / 2));
      y.set(fr.top + fr.height / 2 - (r.top + r.height / 2));
      scale.set(0.06);
      const delay = 0.12 + order * 0.035;
      const spring = { type: "spring" as const, stiffness: 140, damping: 20, mass: 0.9, delay };
      animate(x, 0, spring);
      animate(y, 0, spring);
      animate(scale, 1, spring);
      animate(opacity, 1, { duration: 0.25, delay });
    } else {
      x.set(0);
      y.set(0);
      scale.set(1);
      animate(opacity, 1, { duration: 0.4, delay: order * 0.05 });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ready]);

  return (
    <motion.article
      ref={ref}
      className={styles.window}
      style={{ zIndex: z, x, y, scale, opacity }}
      drag={canDrag}
      dragControls={controls}
      dragListener={false}
      dragMomentum={false}
      dragConstraints={bounds}
      dragElastic={0.04}
      onPointerDown={onFocus}
      aria-labelledby={`${cs.id}-title`}
    >
      <header
        className={styles.titlebar}
        onPointerDown={(e) => canDrag && controls.start(e)}
        style={{ cursor: canDrag ? "grab" : "default" }}
      >
        <TrafficLights />
        <span className={styles.file}>{cs.file}</span>
      </header>

      <div className={styles.body}>
        <div className={styles.cover} style={{ background: cs.accent, color: cs.accentInk }}>
          {cs.cover ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={cs.cover} alt="" className={styles.coverImg} />
          ) : (
            <span className={styles.coverMark}>{cs.title}</span>
          )}
        </div>
        <div className={styles.text}>
          <p className={styles.kicker}>
            <span>{cs.index}</span> · {cs.kicker}
          </p>
          <h2 id={`${cs.id}-title`} className={styles.title}>
            {cs.title}
          </h2>
          <p className={styles.summary}>{cs.headline}</p>
          {cs.href ? (
            <a href={cs.href} className={styles.link}>
              Read case study <span aria-hidden="true">→</span>
            </a>
          ) : (
            <span className={styles.soon}>Case study coming soon</span>
          )}
        </div>
      </div>
    </motion.article>
  );
}

function Folder({ open, folderRef }: { open: boolean; folderRef: React.RefObject<HTMLDivElement | null> }) {
  const reduce = useReducedMotion();
  return (
    <a href="#work" className={styles.folder} aria-label="Case studies folder">
      <motion.div
        ref={folderRef}
        className={styles.folderIcon}
        animate={open && !reduce ? { scale: [1, 1.12, 1] } : undefined}
        transition={{ duration: 0.45, ease: EASE, delay: 0.05 }}
      >
        <svg viewBox="0 0 64 52" width="64" height="52" aria-hidden="true">
          <defs>
            <linearGradient id="fb" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#7cc4fa" />
              <stop offset="1" stopColor="#3a96ec" />
            </linearGradient>
            <linearGradient id="ff" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#9fd5fd" />
              <stop offset="1" stopColor="#56acf3" />
            </linearGradient>
          </defs>
          <path d="M4 6a4 4 0 0 1 4-4h14l5 5h29a4 4 0 0 1 4 4v33a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4V6z" fill="url(#fb)" />
          <path d="M2 16a4 4 0 0 1 4-4h52a4 4 0 0 1 4 4v28a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4V16z" fill="url(#ff)" />
          <path d="M2 17h60" stroke="rgba(255,255,255,.55)" strokeWidth="1" />
        </svg>
      </motion.div>
      <span className={styles.folderLabel}>Case Studies</span>
    </a>
  );
}

export function Desktop() {
  const bounds = useRef<HTMLDivElement>(null);
  const [ready, setReady] = useState(false);
  const folder = useRef<HTMLDivElement>(null);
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
        <Folder open={ready} folderRef={folder} />
        <div className={styles.stage}>
          {caseStudies.map((cs, i) => (
            <CaseWindow
              key={cs.id}
              cs={cs}
              order={i}
              z={10 + stack.indexOf(cs.id)}
              onFocus={() => focus(cs.id)}
              bounds={bounds}
              ready={ready}
              folder={folder}
            />
          ))}
        </div>
      </main>

      <Dock />
    </div>
  );
}
