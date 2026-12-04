"use client";

import { useCallback, useEffect, useLayoutEffect, useMemo, useRef } from "react";
import { profile, projects } from "@/lib/content";
import styles from "./Hero.module.css";

const HEADLINE = "Ship Real Things";
const ICONS = [
  "s-instax", "s-ramen", "s-golf", "s-vinyl", "s-cat", "s-torii",
  "s-mahjong", "s-cursor", "s-volleyball", "s-drums", "s-laptop", "s-phone",
];

// Card tilt + placeholder thumbnails (TODO: swap in real project cover art)
const CARD_ROT = ["-16deg", "-8deg", "1deg", "9deg", "19deg"];
const CARD_THUMB = [
  "linear-gradient(160deg,#8FE0BE,#FFF6E8)",
  "linear-gradient(160deg,#FFD3B8,#FFF6E8)",
  "linear-gradient(160deg,#FFF6E8,#E7E4DF)",
  "linear-gradient(160deg,#C7EFDC,#FFF6E8)",
  "linear-gradient(160deg,#FFE2AE,#FFF6E8)",
];

/* Raw sticker <defs> from the design brief. Injected as-is so we don't have to
   hand-convert every SVG attribute to JSX. Static, trusted markup. */
const STICKER_DEFS = `
<svg width="0" height="0" style="position:absolute" aria-hidden="true">
  <defs>
    <filter id="diecut" x="-25%" y="-25%" width="150%" height="150%">
      <feMorphology in="SourceAlpha" operator="dilate" radius="2.6" result="fat"/>
      <feFlood flood-color="#FFFFFF" result="white"/>
      <feComposite in="white" in2="fat" operator="in" result="border"/>
      <feMerge><feMergeNode in="border"/><feMergeNode in="SourceGraphic"/></feMerge>
    </filter>
    <g id="s-instax">
      <rect x="8" y="12" width="48" height="34" rx="8" fill="var(--cream)" stroke="var(--ink)" stroke-width="3.4"/>
      <circle cx="32" cy="29" r="10" fill="#fff" stroke="var(--ink)" stroke-width="3.2"/>
      <circle cx="32" cy="29" r="4.5" fill="var(--tang)"/>
      <rect x="45" y="17" width="7" height="5" rx="2" fill="var(--mint)" stroke="var(--ink)" stroke-width="2.4"/>
      <rect x="20" y="46" width="24" height="14" rx="2.5" fill="#fff" stroke="var(--ink)" stroke-width="3"/>
      <path d="M29 54c1.4-2.6 4.4-2.6 6 0 -1 2.4-3 3.8-3 3.8s-2-1.4-3-3.8Z" fill="var(--tang)"/>
    </g>
    <g id="s-ramen">
      <path d="M8 30 h48 c0 14 -9 23 -24 23 s-24 -9 -24 -23Z" fill="var(--tang)" stroke="var(--ink)" stroke-width="3.4" stroke-linejoin="round"/>
      <path d="M12 38 h40" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".85"/>
      <path d="M14 30 q5 -6 10 0 q5 -6 10 0 q5 -6 10 0 q5 -6 8 0" fill="none" stroke="var(--ink)" stroke-width="2.6" stroke-linecap="round"/>
      <path d="M20 26 L46 6 M26 27 L52 9" stroke="var(--ink)" stroke-width="3" stroke-linecap="round"/>
      <path d="M28 16 q2 -5 -1 -8 M36 15 q2 -5 -1 -8" fill="none" stroke="#9b968c" stroke-width="2.4" stroke-linecap="round"/>
    </g>
    <g id="s-golf">
      <path d="M30 8 v34" stroke="var(--ink)" stroke-width="3.2" stroke-linecap="round"/>
      <path d="M30 9 l17 6 -17 6Z" fill="var(--tang)" stroke="var(--ink)" stroke-width="2.8" stroke-linejoin="round"/>
      <ellipse cx="32" cy="52" rx="20" ry="6" fill="var(--mint)" stroke="var(--ink)" stroke-width="3"/>
      <circle cx="17" cy="43" r="6.5" fill="#fff" stroke="var(--ink)" stroke-width="3"/>
      <circle cx="15" cy="41.5" r="1" fill="#c9c4ba"/><circle cx="19" cy="43" r="1" fill="#c9c4ba"/><circle cx="16.5" cy="45" r="1" fill="#c9c4ba"/>
    </g>
    <g id="s-vinyl">
      <circle cx="32" cy="32" r="24" fill="var(--ink)" stroke="var(--ink)" stroke-width="3"/>
      <circle cx="32" cy="32" r="18" fill="none" stroke="#4a463f" stroke-width="1.6"/>
      <circle cx="32" cy="32" r="13" fill="none" stroke="#4a463f" stroke-width="1.6"/>
      <circle cx="32" cy="32" r="8" fill="var(--tang)" stroke="#fff" stroke-width="2.6"/>
      <circle cx="32" cy="32" r="2" fill="var(--ink)"/>
      <path d="M50 10 q3 4 0 8 M55 8 q4 6 0 12" fill="none" stroke="var(--ink)" stroke-width="2.6" stroke-linecap="round"/>
    </g>
    <g id="s-cat">
      <path d="M15 24 q-4 -12 2 -15 q6 -1 9 8 Z" fill="var(--cream)" stroke="var(--ink)" stroke-width="3" stroke-linejoin="round"/>
      <path d="M49 24 q4 -12 -2 -15 q-6 -1 -9 8 Z" fill="var(--cream)" stroke="var(--ink)" stroke-width="3" stroke-linejoin="round"/>
      <path d="M18 21 q-1.5 -6 1.5 -8" fill="none" stroke="var(--tang)" stroke-width="2.4" stroke-linecap="round"/>
      <ellipse cx="32" cy="37" rx="21" ry="19" fill="var(--cream)" stroke="var(--ink)" stroke-width="3.4"/>
      <circle cx="24.5" cy="35" r="3.4" fill="var(--ink)"/>
      <circle cx="39.5" cy="35" r="3.4" fill="var(--ink)"/>
      <circle cx="25.7" cy="33.8" r="1.1" fill="#fff"/>
      <circle cx="40.7" cy="33.8" r="1.1" fill="#fff"/>
      <path d="M32 40 l-1.6 2 q1.6 1.4 3.2 0 Z" fill="var(--tang)" stroke="var(--ink)" stroke-width="1.6" stroke-linejoin="round"/>
      <path d="M28 44 q2 2 4 0 q2 2 4 0" fill="none" stroke="var(--ink)" stroke-width="2.2" stroke-linecap="round"/>
      <circle cx="18" cy="42" r="3.2" fill="var(--tang)" opacity=".55"/>
      <circle cx="46" cy="42" r="3.2" fill="var(--tang)" opacity=".55"/>
      <path d="M8 34 h7 M8 39 l7 -1 M56 34 h-7 M56 39 l-7 -1" stroke="var(--ink)" stroke-width="2" stroke-linecap="round"/>
      <path d="M50 14 l1.5 3.5 3.5 1.5 -3.5 1.5 -1.5 3.5 -1.5 -3.5 -3.5 -1.5 3.5 -1.5Z" fill="var(--mint)" stroke="var(--ink)" stroke-width="1.8" stroke-linejoin="round"/>
    </g>
    <g id="s-torii">
      <path d="M6 16 q26 -7 52 0 l-2 7 h-48 Z" fill="var(--tang)" stroke="var(--ink)" stroke-width="3.2" stroke-linejoin="round"/>
      <rect x="14" y="27" width="36" height="5" rx="2" fill="var(--tang)" stroke="var(--ink)" stroke-width="2.8"/>
      <path d="M18 23 l2 33 h6 l1 -33 M46 23 l-2 33 h-6 l-1 -33" fill="var(--cream)" stroke="var(--ink)" stroke-width="3" stroke-linejoin="round"/>
      <circle cx="32" cy="44" r="3" fill="var(--mint)"/>
    </g>
    <g id="s-mahjong">
      <rect x="16" y="8" width="32" height="46" rx="6" fill="#fff" stroke="var(--ink)" stroke-width="3.4"/>
      <path d="M48 12 q6 3 6 10 v28 q0 7 -8 8" fill="none" stroke="var(--ink)" stroke-width="2.6" stroke-linecap="round" opacity=".35"/>
      <rect x="25" y="22" width="14" height="11" rx="1.5" fill="none" stroke="var(--tang)" stroke-width="3.4"/>
      <path d="M32 15 v33" stroke="var(--tang)" stroke-width="3.6" stroke-linecap="round"/>
      <circle cx="21" cy="13" r="1.6" fill="var(--mint)"/>
    </g>
    <g id="s-cursor">
      <path d="M22 14 l24 22 -11 2 6 13 -7 3 -6 -13 -8 8 Z" fill="var(--cream)" stroke="var(--ink)" stroke-width="3.2" stroke-linejoin="round"/>
      <path d="M14 8 l4 4 M10 20 h6 M20 4 v6" stroke="var(--tang)" stroke-width="3" stroke-linecap="round"/>
      <circle cx="48" cy="48" r="3" fill="var(--mint)"/>
    </g>
    <clipPath id="vbClip"><circle cx="32" cy="32" r="21"/></clipPath>
    <g id="s-volleyball">
      <circle cx="32" cy="32" r="22" fill="var(--cream)" stroke="var(--ink)" stroke-width="3.4"/>
      <g clip-path="url(#vbClip)" fill="none" stroke-linecap="round">
        <path d="M32 10 C32 23 24 31 10 31" stroke="var(--ink)" stroke-width="2.8"/>
        <path d="M32 10 C43 18 48 32 44 53" stroke="var(--ink)" stroke-width="2.8"/>
        <path d="M10 31 C23 34 36 43 44 53" stroke="var(--ink)" stroke-width="2.8"/>
        <path d="M21 8 C22 19 16 26 5 27" stroke="var(--ink)" stroke-width="2" opacity=".55"/>
        <path d="M11 12 C13 18 10 22 3 23" stroke="var(--ink)" stroke-width="2" opacity=".55"/>
        <path d="M42 9 C50 17 54 27 53 37" stroke="var(--ink)" stroke-width="2" opacity=".55"/>
        <path d="M51 15 C56 21 58 28 58 33" stroke="var(--ink)" stroke-width="2" opacity=".55"/>
        <path d="M8 40 C20 42 31 50 37 58" stroke="var(--ink)" stroke-width="2" opacity=".55"/>
        <path d="M12 48 C21 50 28 55 32 60" stroke="var(--ink)" stroke-width="2" opacity=".55"/>
      </g>
      <path d="M57 8 l4 -4 M60 16 l5 -2" stroke="var(--tang)" stroke-width="2.8" stroke-linecap="round"/>
    </g>
    <g id="s-drums">
      <path d="M9 24 v34" stroke="var(--ink)" stroke-width="2.4" stroke-linecap="round"/>
      <ellipse cx="9" cy="21" rx="8" ry="2.4" fill="var(--mint)" stroke="var(--ink)" stroke-width="2.4"/>
      <ellipse cx="9" cy="25" rx="8" ry="2.4" fill="var(--mint)" stroke="var(--ink)" stroke-width="2.4"/>
      <path d="M55 18 v40" stroke="var(--ink)" stroke-width="2.4" stroke-linecap="round"/>
      <ellipse cx="55" cy="15" rx="9" ry="2.6" fill="var(--mint)" stroke="var(--ink)" stroke-width="2.4" transform="rotate(-8 55 15)"/>
      <path d="M60 6 l3 -3 M63 12 l4 -1" stroke="var(--tang)" stroke-width="2.4" stroke-linecap="round"/>
      <rect x="18" y="16" width="13" height="11" rx="2.5" fill="var(--tang)" stroke="var(--ink)" stroke-width="2.8" transform="rotate(-5 24 21)"/>
      <rect x="33" y="16" width="13" height="11" rx="2.5" fill="var(--tang)" stroke="var(--ink)" stroke-width="2.8" transform="rotate(5 40 21)"/>
      <path d="M19 20 l12 -1 M34 19 l12 1" stroke="#fff" stroke-width="2" stroke-linecap="round" opacity=".85"/>
      <circle cx="32" cy="42" r="15" fill="var(--cream)" stroke="var(--ink)" stroke-width="3.4"/>
      <circle cx="32" cy="42" r="10.5" fill="none" stroke="var(--ink)" stroke-width="1.8" opacity=".3"/>
      <circle cx="32" cy="42" r="4.5" fill="var(--mint)" stroke="var(--ink)" stroke-width="2.2"/>
      <path d="M20 52 l-5 7 M44 52 l5 7" stroke="var(--ink)" stroke-width="2.6" stroke-linecap="round"/>
    </g>
    <g id="s-laptop">
      <rect x="12" y="10" width="40" height="28" rx="4" fill="var(--cream)" stroke="var(--ink)" stroke-width="3.2"/>
      <rect x="17" y="15" width="30" height="18" rx="2" fill="var(--ink)"/>
      <path d="M25 21 l-4 3 4 3 M39 21 l4 3 -4 3 M34 19 l-4 10" fill="none" stroke="var(--mint)" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M8 38 h48 l4 8 q0 3 -3 3 h-50 q-3 0 -3 -3 Z" fill="#fff" stroke="var(--ink)" stroke-width="3.2" stroke-linejoin="round"/>
      <rect x="26" y="41" width="12" height="4" rx="2" fill="var(--tang)"/>
    </g>
    <g id="s-phone">
      <rect x="19" y="6" width="26" height="52" rx="7" fill="var(--cream)" stroke="var(--ink)" stroke-width="3.4"/>
      <rect x="27" y="9" width="10" height="3.5" rx="1.75" fill="var(--ink)"/>
      <circle cx="32" cy="32" r="9" fill="var(--mint)" stroke="var(--ink)" stroke-width="2.8"/>
      <path d="M28 32 l3 3 5 -6" fill="none" stroke="var(--ink)" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M27 50 h10" stroke="var(--ink)" stroke-width="2.4" stroke-linecap="round"/>
      <path d="M50 16 l1.5 3.5 3.5 1.5 -3.5 1.5 -1.5 3.5 -1.5 -3.5 -3.5 -1.5 3.5 -1.5Z" fill="var(--tang)" stroke="var(--ink)" stroke-width="1.8" stroke-linejoin="round"/>
    </g>
  </defs>
</svg>`;

export function Hero() {
  const rootRef = useRef<HTMLElement>(null);
  const timers = useRef<number[]>([]);
  const N = useMemo(() => [...HEADLINE].filter((c) => c !== " ").length, []);

  const clearTimers = useCallback(() => {
    timers.current.forEach((t) => clearTimeout(t));
    timers.current = [];
  }, []);

  const play = useCallback(() => {
    const root = rootRef.current;
    if (!root) return;
    clearTimers();
    [
      styles.cardsIn, styles.planeGo, styles.stickersIn,
      styles.flipOn, styles.collapsed, styles.done,
    ].forEach((c) => root.classList.remove(c));
    root.classList.add(styles.anim);
    // force reflow so re-added phase classes restart transitions/animations
    void root.offsetWidth;

    const add = (cls: string, t: number) =>
      timers.current.push(window.setTimeout(() => root.classList.add(cls), t));

    add(styles.cardsIn, 150);
    add(styles.planeGo, 900);
    add(styles.stickersIn, 1500);
    const flipStart = 1500 + (N - 1) * 95 + 700;
    add(styles.flipOn, flipStart);
    const collapseAt = flipStart + (N - 1) * 105 + 520;
    add(styles.collapsed, collapseAt);
    add(styles.done, collapseAt + 650);
  }, [N, clearTimers]);

  useLayoutEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    play();
    return clearTimers;
  }, [play, clearTimers]);

  // Words keep their letters together (no mid-word wrap); the headline only
  // wraps at the spaces between words. `k` is the global left-to-right stagger.
  let k = -1;
  const words = HEADLINE.split(" ").map((word, w) => (
    <span key={w} className={styles.word} aria-hidden="true">
      {[...word].map((ch, ci) => {
        k += 1;
        const icon = ICONS[k % ICONS.length];
        return (
          <span
            key={ci}
            className={styles.tile}
            style={{ "--i": k } as React.CSSProperties}
            aria-hidden="true"
          >
            <span className={styles.pop}>
              <span className={styles.flip3d}>
                <span className={styles.letterFace}>{ch}</span>
                <svg className={`${styles.sticker} ${styles.stickerFace}`} viewBox="0 0 64 64" aria-hidden="true">
                  <use href={`#${icon}`} />
                </svg>
              </span>
            </span>
          </span>
        );
      })}
    </span>
  ));
  // interleave a gap between words
  const tiles = words.flatMap((el, i) =>
    i === 0 ? [el] : [<span key={`g${i}`} className={styles.gap} aria-hidden="true" />, el]
  );

  return (
    <section className={styles.hero} id="top" ref={rootRef}>
      <div
        className={styles.defs}
        aria-hidden="true"
        dangerouslySetInnerHTML={{ __html: STICKER_DEFS }}
      />

      <p className={styles.eyebrow}>
        <strong>{profile.name}</strong> — {profile.roles[0]}, building calmer software
      </p>

      <h1 className={styles.headline} aria-label={HEADLINE}>
        {tiles}
      </h1>

      {/* Paper airplane sweep */}
      <svg className={styles.plane} viewBox="0 0 48 48" aria-hidden="true" fill="none">
        <path d="M44 6 L6 22 L20 26 L24 42 L30 28 L44 6 Z" fill="var(--cream)" stroke="currentColor" strokeWidth="2.6" strokeLinejoin="round" />
        <path d="M44 6 L20 26" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
      </svg>

      {/* Bottom project cards */}
      <div className={styles.cards} aria-hidden="true">
        {projects.slice(0, 5).map((p, i) => (
          <a
            key={p.id}
            href={p.href}
            className={styles.card}
            style={{ "--rot": CARD_ROT[i], "--i": i } as React.CSSProperties}
            tabIndex={-1}
          >
            {/* TODO: replace cardThumb gradient with real project cover art */}
            <span className={styles.cardThumb} style={{ "--thumb": CARD_THUMB[i] } as React.CSSProperties} />
            <span className={styles.cardName}>{p.title}</span>
            <span className={styles.cardTag}>{p.tags[0]}</span>
          </a>
        ))}
      </div>

      <button type="button" className={styles.replay} onClick={play}>
        ↻ Replay
      </button>

      <div className={styles.scrollHint} aria-hidden="true">
        <span className="mono">Scroll</span>
      </div>
    </section>
  );
}
