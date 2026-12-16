"use client";

import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";
import styles from "./Desktop.module.css";

// Wully, a pixel brown tabby who wanders along the bottom of the About Me wall.
const PAL: Record<string, string> = {
  K: "#2b241d",
  O: "#9a8468",
  D: "#4a3d30",
  W: "#c9b69b",
  P: "#c98a7a",
  E: "#6b8a3a",
};
const BODY = [
  ".K..................",
  "KOK............K..K.",
  "KDK...........KOKKOK",
  ".KDK..........KOOOOK",
  ".KOK.........KOEOOEK",
  "..KDK........KOOPOOK",
  "..KOKKKKKKKKKKOWWWK.",
  "..KOODOODOODOOKWWK..",
  "..KOODOODOODOOOKK...",
  "..KOOOOOOOOOOOOK....",
  "..KWWWWWWWWWWWWK....",
];
const LEGS = {
  a: ["..KOK.KOK..KOK.KOK..", "..KK..KK...KK..KK..."],
  b: ["...KOKKOK.KOKKOK....", "...KK..KK.KK..KK...."],
  sit: ["..KOOKKK..KOKKOK....", "..KKKK....KKK.KK...."],
};
type Pose = keyof typeof LEGS;

function Sprite({ pose }: { pose: Pose }) {
  const rows = [...BODY, ...LEGS[pose]];
  const rects: React.ReactNode[] = [];
  rows.forEach((row, y) => {
    let x = 0;
    while (x < row.length) {
      const ch = row[x];
      let run = 1;
      while (row[x + run] === ch) run++;
      if (PAL[ch]) rects.push(<rect key={`${x}-${y}`} x={x} y={y} width={run} height={1} fill={PAL[ch]} />);
      x += run;
    }
  });
  return (
    <svg viewBox={`0 0 20 ${rows.length}`} width="100%" shapeRendering="crispEdges" aria-hidden="true">
      {rects}
    </svg>
  );
}

export function PixelCat({ active }: { active: boolean }) {
  const reduce = useReducedMotion();
  const [x, setX] = useState(30); // % of the wall width
  const [dir, setDir] = useState(1);
  const [pose, setPose] = useState<Pose>("a");
  const [hover, setHover] = useState(false);
  const st = useRef({ x: 30, dir: 1, sitUntil: 0, nextSit: 0, step: 0 });

  useEffect(() => {
    if (!active || reduce) {
      setPose("sit");
      return;
    }
    let raf = 0;
    let last = performance.now();
    st.current.nextSit = last + 4000 + Math.random() * 5000;
    const tick = (now: number) => {
      const dt = Math.min(64, now - last);
      last = now;
      const s = st.current;
      if (hover || now < s.sitUntil) {
        setPose("sit");
      } else if (now > s.nextSit) {
        s.sitUntil = now + 1800 + Math.random() * 2500;
        s.nextSit = s.sitUntil + 5000 + Math.random() * 7000;
        if (Math.random() < 0.35) s.dir *= -1;
      } else {
        s.x += s.dir * dt * 0.0045; // ≈ 4.5% of the wall per second
        if (s.x > 92) (s.x = 92), (s.dir = -1);
        if (s.x < 0) (s.x = 0), (s.dir = 1);
        s.step += dt;
        setPose(Math.floor(s.step / 170) % 2 ? "b" : "a");
        setX(s.x);
        setDir(s.dir);
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [active, reduce, hover]);

  return (
    <div
      className={`${styles.cat} ${active ? styles.catOn : ""}`}
      style={{ left: `${x}%` }}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      onFocus={() => setHover(true)}
      onBlur={() => setHover(false)}
      tabIndex={active ? 0 : -1}
      role="img"
      aria-label="Wully, Tim's tabby cat"
    >
      <div className={styles.catSprite} style={{ transform: dir < 0 ? "scaleX(-1)" : undefined }}>
        <Sprite pose={pose} />
      </div>
      <span className={styles.catNote}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/about/wully.jpg" alt="" className={styles.catPhoto} loading="lazy" />
        This is my cat, Wully!
      </span>
    </div>
  );
}
