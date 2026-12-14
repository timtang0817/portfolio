"use client";

import { createContext, useContext, useEffect, useRef, useState } from "react";
import { animate, motion, useDragControls, useMotionValue, useReducedMotion, useSpring, useTransform } from "framer-motion";
import { resumeLink, about, aboutCard, albums, albumShelf, caseStudies, coffeeShelf, playground, snapshots, type CaseStudy, type PlaygroundItem, type Snapshot } from "@/lib/desktop";
import { Dock } from "./Dock";
import { Intro } from "./Intro";
import { MenuBar } from "./MenuBar";
import { PixelCat } from "./PixelCat";
import styles from "./Desktop.module.css";

const EASE = [0.16, 1, 0.3, 1] as const;

function TrafficLights() {
  return (
    <span className={styles.lights} aria-hidden="true">
      <span style={{ background: "#FF5F57" }} />
      <span style={{ background: "#FEBC2E" }} />
      <span style={{ background: "#28C840" }} />
    </span>
  );
}

type View = "cases" | "playground" | "about";
type FolderRef = React.RefObject<HTMLDivElement | null>;

// Moves an element in and out of a desktop folder. While `shown`, it springs
// out of the folder to its place in the layout; when hidden, it shrinks back
// into the folder. Below 1024px (no visible folder) it just fades.
function useFolderFly(
  ref: React.RefObject<HTMLElement | null>,
  folder: FolderRef,
  shown: boolean,
  ready: boolean,
  order: number,
  lead: number,
) {
  const reduce = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const scale = useMotionValue(0.9);
  const opacity = useMotionValue(0);
  const firstShow = useRef(true);

  useEffect(() => {
    if (!ready) return;
    const el = ref.current;
    const fr = folder.current?.getBoundingClientRect();
    const fly = !!el && !!fr && fr.width > 0 && !reduce && window.matchMedia("(min-width: 1024px)").matches;
    // offset from the element's layout position to the folder centre
    // (scale is about the centre, so only the current x/y needs removing)
    const offset = () => {
      const r = el!.getBoundingClientRect();
      return {
        dx: fr!.left + fr!.width / 2 - (r.left + r.width / 2 - x.get()),
        dy: fr!.top + fr!.height / 2 - (r.top + r.height / 2 - y.get()),
      };
    };

    if (shown) {
      const initial = firstShow.current;
      firstShow.current = false;
      const delay = lead + order * 0.035;
      if (fly) {
        if (opacity.get() < 0.05) {
          const { dx, dy } = offset();
          x.set(dx);
          y.set(dy);
          scale.set(0.06);
        }
        const spring = { type: "spring" as const, stiffness: 140, damping: 20, mass: 0.9, delay };
        animate(x, 0, spring);
        animate(y, 0, spring);
        animate(scale, 1, spring);
        animate(opacity, 1, { duration: 0.25, delay });
      } else {
        x.set(0);
        y.set(0);
        scale.set(1);
        animate(opacity, 1, { duration: 0.35, delay: (initial && lead < 0.2 ? 0 : 0.05) + order * 0.04 });
      }
    } else if (!firstShow.current || opacity.get() > 0) {
      if (fly) {
        const { dx, dy } = offset();
        const delay = order * 0.03;
        const t = { duration: 0.36, ease: [0.5, 0, 0.75, 0] as const, delay };
        animate(x, dx, t);
        animate(y, dy, t);
        animate(scale, 0.06, t);
        animate(opacity, 0, { duration: 0.12, delay: delay + 0.26 });
      } else {
        animate(opacity, 0, { duration: 0.15 });
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ready, shown]);

  return { x, y, scale, opacity };
}

function CaseWindow({
  cs,
  order,
  z,
  onFocus,
  bounds,
  ready,
  shown,
  folder,
  lead,
}: {
  cs: CaseStudy;
  order: number;
  z: number;
  onFocus: () => void;
  bounds: React.RefObject<HTMLDivElement | null>;
  ready: boolean;
  shown: boolean;
  folder: FolderRef;
  lead: number;
}) {
  const controls = useDragControls();
  const [canDrag, setCanDrag] = useState(false);
  const ref = useRef<HTMLElement>(null);
  const { x, y, scale, opacity } = useFolderFly(ref, folder, shown, ready, order, lead);
  const reduceMotion = useReducedMotion();
  const hover = useSpring(1, { stiffness: 320, damping: 26 });
  const shownScale = useTransform([scale, hover], ([a, b]) => (a as number) * (b as number));

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px) and (pointer: fine)");
    const set = () => setCanDrag(mq.matches);
    set();
    mq.addEventListener("change", set);
    return () => mq.removeEventListener("change", set);
  }, []);

  return (
    <motion.article
      ref={ref}
      className={styles.window}
      style={{ zIndex: z, x, y, scale: shownScale, opacity }}
      onHoverStart={() => !reduceMotion && cs.href && hover.set(1.025)}
      onHoverEnd={() => hover.set(1)}
      drag={canDrag && shown}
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
          {cs.stats.length > 0 && (
            <dl className={styles.stats}>
              {cs.stats.map((st) => (
                <div key={st.label} className={styles.stat}>
                  <dt className={styles.statLabel}>{st.label}</dt>
                  <dd className={styles.statValue}>{st.value}</dd>
                </div>
              ))}
            </dl>
          )}
          {cs.href ? (
            <a href={cs.href} className={`${styles.link} ${styles.windowLink}`}>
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

type Spot = { x: number; y: number; w: number };
const spot = (p: Spot) =>
  ({ "--x": `${p.x}%`, "--y": `${p.y}%`, "--w": `${p.w}%` }) as React.CSSProperties;

// Layout edit mode (open the site with ?edit): drag pieces, drag the corner to resize, then copy the numbers.
type EditState = { on: boolean; spots: Record<string, Spot>; set: (id: string, s: Spot) => void };
const EditCtx = createContext<EditState>({ on: false, spots: {}, set: () => {} });
const r1 = (n: number) => Math.round(n * 2) / 2;

// A piece on a wall (Playground / About) that flies in and out of its folder.
function WallPiece({
  order,
  ready,
  shown,
  folder,
  lead,
  pos,
  pid,
  className,
  label,
  children,
}: {
  order: number;
  ready: boolean;
  shown: boolean;
  folder: FolderRef;
  lead: number;
  pos: Spot;
  pid: string;
  className?: string;
  label?: string;
  children: React.ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const edit = useContext(EditCtx);
  const { x, y, scale, opacity } = useFolderFly(ref, folder, shown, ready, order, lead);
  const p = (edit.on && edit.spots[pid]) || pos;

  const startDrag = (e: React.PointerEvent, mode: "move" | "size") => {
    if (!edit.on) return;
    e.preventDefault();
    e.stopPropagation();
    const wall = ref.current?.parentElement?.getBoundingClientRect();
    if (!wall) return;
    const sx = e.clientX;
    const sy = e.clientY;
    const start = { x: p.x, y: p.y, w: p.w };
    const move = (ev: PointerEvent) => {
      const dx = ((ev.clientX - sx) / wall.width) * 100;
      const dy = ((ev.clientY - sy) / wall.height) * 100;
      edit.set(
        pid,
        mode === "move"
          ? { ...start, x: r1(start.x + dx), y: r1(start.y + dy) }
          : { ...start, w: Math.max(4, r1(start.w + dx)) },
      );
    };
    const up = () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", up);
    };
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerup", up);
  };

  return (
    <motion.div
      ref={ref}
      className={`${styles.piece} ${className ?? ""} ${edit.on ? styles.pieceEdit : ""}`}
      style={{ ...spot(p), x, y, scale, opacity }}
      role={label ? "group" : undefined}
      aria-label={label}
      onPointerDown={(e) => startDrag(e, "move")}
    >
      {children}
      {edit.on && (
        <>
          <span className={styles.editTag}>
            {pid} · x {p.x} y {p.y} w {p.w}
          </span>
          <span className={styles.editHandle} onPointerDown={(e) => startDrag(e, "size")} />
        </>
      )}
    </motion.div>
  );
}

function EditPanel({ spots, reset }: { spots: Record<string, Spot>; reset: () => void }) {
  const [copied, setCopied] = useState(false);
  const text = Object.entries(spots)
    .map(([id, s]) => `${id}: x ${s.x}, y ${s.y}, w ${s.w}`)
    .join("\n");
  return (
    <div className={styles.editPanel}>
      <strong>Layout edit mode</strong>
      <span>Drag a piece to move it. Drag the blue corner to resize.</span>
      <textarea readOnly value={text || "(nothing moved yet)"} rows={3} />
      <div className={styles.editButtons}>
        <button
          type="button"
          onClick={() => {
            navigator.clipboard?.writeText(text).then(() => {
              setCopied(true);
              setTimeout(() => setCopied(false), 1500);
            });
          }}
        >
          {copied ? "Copied!" : "Copy layout"}
        </button>
        <button type="button" onClick={reset}>
          Reset
        </button>
      </div>
    </div>
  );
}

function FramedWork({ item }: { item: PlaygroundItem }) {
  return (
    <figure
      className={`${styles.framed} ${item.placeholder ? styles.framedEmpty : ""}`}
      tabIndex={item.href ? undefined : 0}
      aria-labelledby={`pg-${item.id}`}
      aria-describedby={`pg-${item.id}-line`}
    >
      <div className={styles.frame}>
        <div className={styles.art} style={{ aspectRatio: item.ratio, background: item.tint, color: item.ink }}>
          {item.image ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={item.image}
              alt=""
              className={styles.artImg}
              style={item.imagePosition ? { objectPosition: item.imagePosition } : undefined}
              loading="lazy"
            />
          ) : (
            <span className={styles.artMark} aria-hidden="true">
              {item.title}
            </span>
          )}
        </div>
      </div>
      <figcaption className={styles.plaque}>
        {item.href ? (
          <a
            id={`pg-${item.id}`}
            className={`${styles.plaqueTitle} ${styles.plaqueLink}`}
            href={item.href}
            target="_blank"
            rel="noopener noreferrer"
          >
            {item.title} <span aria-hidden="true">↗</span>
            <span className={styles.srOnly}> (opens in a new tab)</span>
          </a>
        ) : (
          <span id={`pg-${item.id}`} className={styles.plaqueTitle}>
            {item.title}
          </span>
        )}
        <span className={styles.plaqueMeta}>{item.tag}</span>
        <span id={`pg-${item.id}-line`} className={styles.plaqueLine}>
          {item.line}
        </span>
      </figcaption>
    </figure>
  );
}

function Shelf() {
  return <div className={styles.shelf} aria-hidden="true" />;
}

function AlbumShelf() {
  return (
    <>
      <ul className={styles.albums}>
        {albums.map((al, i) => (
          <li key={i} className={styles.album} style={{ background: al.tint, color: al.ink }} tabIndex={0}>
            {al.cover ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={al.cover} alt="" className={styles.artImg} />
            ) : (
              <span className={styles.albumMark} aria-hidden="true">
                <span>{al.artist}</span>
                <span>{al.title}</span>
              </span>
            )}
            <span className={styles.albumTip}>
              <strong>{al.title}</strong> {al.artist}
            </span>
            <span className={styles.srOnly}>
              {al.title} by {al.artist}
            </span>
          </li>
        ))}
      </ul>
      <Shelf />
      <span className={`${styles.snapNote} ${styles.albumNote}`}>my favorite albums!</span>
    </>
  );
}

// A small espresso machine and cup, drawn in SVG.
function CoffeeMachine() {
  return (
    <>
      <svg viewBox="0 0 200 150" className={styles.coffee} aria-hidden="true">
        <defs>
          <linearGradient id="cm-body" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#d9d7d2" />
            <stop offset=".45" stopColor="#f4f3f0" />
            <stop offset="1" stopColor="#c9c6c0" />
          </linearGradient>
          <linearGradient id="cm-dark" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#3a3a3a" />
            <stop offset="1" stopColor="#1c1c1c" />
          </linearGradient>
        </defs>
        {/* body */}
        <rect x="34" y="8" width="118" height="134" rx="14" fill="url(#cm-body)" />
        <rect x="34" y="8" width="118" height="30" rx="14" fill="#e9e7e2" />
        <rect x="34" y="30" width="118" height="2" fill="rgba(0,0,0,.06)" />
        {/* dial + buttons */}
        <circle cx="93" cy="56" r="13" fill="#fafafa" stroke="#bdbab4" />
        <line x1="93" y1="56" x2="100" y2="50" stroke="#2a2a2a" strokeWidth="2" strokeLinecap="round" />
        <circle cx="62" cy="56" r="5" fill="#e4572e" />
        <circle cx="124" cy="56" r="5" fill="#3a3a3a" />
        {/* group head + portafilter */}
        <rect x="74" y="76" width="38" height="12" rx="3" fill="url(#cm-dark)" />
        <rect x="80" y="88" width="26" height="7" rx="2" fill="#2a2a2a" />
        <rect x="104" y="89" width="46" height="5" rx="2.5" fill="#1f1f1f" />
        {/* drip tray */}
        <rect x="58" y="128" width="70" height="8" rx="3" fill="#2a2a2a" />
        {/* cup */}
        <path d="M80 108h26v10a8 8 0 0 1-8 8h-10a8 8 0 0 1-8-8z" fill="#fafafa" stroke="#cfcac2" />
        <path d="M106 111h4a4 4 0 0 1 0 8h-4" fill="none" stroke="#cfcac2" strokeWidth="2" />
        {/* steam */}
        <path d="M89 104c-3-4 3-6 0-10M97 104c-3-4 3-6 0-10" fill="none" stroke="rgba(255,255,255,.9)" strokeWidth="1.6" strokeLinecap="round" className={styles.steam} />
      </svg>
      <Shelf />
    </>
  );
}

function AboutCard() {
  return (
    <article className={styles.aboutCard} aria-labelledby="about-name">
      <div className={styles.titlebar}>
        <span className={styles.lights} aria-hidden="true">
          <span style={{ background: "#FF5F57" }} />
          <span style={{ background: "#FEBC2E" }} />
          <span style={{ background: "#28C840" }} />
        </span>
        <span className={styles.file}>About Me.txt</span>
      </div>
      <div className={styles.aboutBody}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={about.photo} alt={`Portrait of ${about.name}`} className={styles.aboutPhoto} />
        <div className={styles.aboutText}>
          <p className={styles.aboutRole}>{about.role}</p>
          <h2 id="about-name" className={styles.aboutName}>
            {about.name}
          </h2>
          {about.intro.map((t, i) => (
            <p key={i} className={styles.aboutIntro}>
              {t}
            </p>
          ))}
        </div>
        <dl className={styles.aboutFacts}>
          {about.facts.map((f) => (
            <div key={f.k}>
              <dt>{f.k}</dt>
              <dd>{f.v}</dd>
            </div>
          ))}
        </dl>
      </div>
    </article>
  );
}

function Polaroid({ shot }: { shot: Snapshot }) {
  const video = useRef<HTMLVideoElement>(null);
  const reduce = useReducedMotion();
  const play = () => {
    if (!reduce) video.current?.play().catch(() => {});
  };
  const stop = () => {
    const v = video.current;
    if (v) {
      v.pause();
      v.currentTime = 0;
    }
  };
  return (
    <figure
      className={`${styles.polaroid} ${shot.image ? "" : styles.polaroidEmpty}`}
      style={{ "--tilt": `${shot.tilt}deg` } as React.CSSProperties}
      tabIndex={0}
      aria-describedby={`snap-${shot.id}`}
      onMouseEnter={play}
      onMouseLeave={stop}
      onFocus={play}
      onBlur={stop}
    >
      <span className={styles.tape} aria-hidden="true" />
      <div className={styles.snap} style={{ background: shot.tint }}>
        {shot.video ? (
          <video
            ref={video}
            className={styles.artImg}
            src={shot.video}
            poster={shot.image}
            muted
            loop
            playsInline
            preload="none"
            aria-label={shot.caption}
          />
        ) : shot.image ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={shot.image} alt={shot.caption} className={styles.artImg} loading="lazy" />
        ) : (
          <span className={styles.snapHint} aria-hidden="true">photo</span>
        )}
      </div>
      <figcaption className={styles.snapCaption}>{shot.caption}</figcaption>
      <span id={`snap-${shot.id}`} className={styles.snapNote}>
        {shot.note}
      </span>
    </figure>
  );
}

function FolderGlyph({ kind }: { kind: View }) {
  // embossed symbol on the folder front, like macOS custom folders
  if (kind === "about")
    return (
      <path
        d="M32 23a4.2 4.2 0 1 1 0 8.4 4.2 4.2 0 0 1 0-8.4z M24.5 41c.8-4.6 3.8-7 7.5-7s6.7 2.4 7.5 7"
        fill="none"
        stroke="#2a7fd0"
        strokeOpacity=".55"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    );
  return kind === "cases" ? (
    <path d="M26 24h12l4 4v13H26z M38 24v4h4" fill="none" stroke="#2a7fd0" strokeOpacity=".55" strokeWidth="1.6" strokeLinejoin="round" />
  ) : (
    <path
      d="M32 23.5l2.3 5.4 5.7.5-4.4 3.8 1.4 5.6L32 35.8l-5 3 1.4-5.6-4.4-3.8 5.7-.5z"
      fill="none"
      stroke="#2a7fd0"
      strokeOpacity=".55"
      strokeWidth="1.6"
      strokeLinejoin="round"
    />
  );
}

function Folder({
  kind,
  label,
  active,
  pulse,
  onOpen,
  folderRef,
}: {
  kind: View;
  label: string;
  active: boolean;
  pulse: number;
  onOpen: () => void;
  folderRef: FolderRef;
}) {
  const reduce = useReducedMotion();
  return (
    <button
      type="button"
      className={`${styles.folder} ${active ? styles.folderActive : ""}`}
      aria-pressed={active}
      onClick={onOpen}
    >
      <motion.div
        key={pulse}
        ref={folderRef}
        className={styles.folderIcon}
        animate={pulse > 0 && !reduce ? { scale: [1, 1.12, 1] } : undefined}
        transition={{ duration: 0.45, ease: EASE, delay: 0.05 }}
      >
        <svg viewBox="0 0 64 52" width="64" height="52" aria-hidden="true">
          <defs>
            <linearGradient id={`fb-${kind}`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#7cc4fa" />
              <stop offset="1" stopColor="#3a96ec" />
            </linearGradient>
            <linearGradient id={`ff-${kind}`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#9fd5fd" />
              <stop offset="1" stopColor="#56acf3" />
            </linearGradient>
          </defs>
          <path d="M4 6a4 4 0 0 1 4-4h14l5 5h29a4 4 0 0 1 4 4v33a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4V6z" fill={`url(#fb-${kind})`} />
          <path d="M2 16a4 4 0 0 1 4-4h52a4 4 0 0 1 4 4v28a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4V16z" fill={`url(#ff-${kind})`} />
          <path d="M2 17h60" stroke="rgba(255,255,255,.55)" strokeWidth="1" />
          <FolderGlyph kind={kind} />
        </svg>
      </motion.div>
      <span className={styles.folderLabel}>{label}</span>
    </button>
  );
}

export function Desktop() {
  const bounds = useRef<HTMLDivElement>(null);
  const [ready, setReady] = useState(false);
  const [view, setView] = useState<View>("cases");
  const [editOn, setEditOn] = useState(false);
  const [spots, setSpots] = useState<Record<string, Spot>>({});
  useEffect(() => {
    const q = new URLSearchParams(location.search);
    if (q.has("edit")) {
      setEditOn(true);
      const v = q.get("edit");
      if (v === "about" || v === "playground") setView(v);
    }
  }, []);
  const editState: EditState = { on: editOn, spots, set: (id, sp) => setSpots((m) => ({ ...m, [id]: sp })) };
  const [pulse, setPulse] = useState({ cases: 0, playground: 0, about: 0 });
  const casesFolder = useRef<HTMLDivElement>(null);
  const playFolder = useRef<HTMLDivElement>(null);
  const aboutFolder = useRef<HTMLDivElement>(null);
  // window stacking: last focused is on top
  const [stack, setStack] = useState<string[]>(caseStudies.map((c) => c.id).reverse());
  const switched = useRef(false);
  const lead = switched.current ? 0.42 : 0.12;
  const focus = (id: string) => setStack((s) => [...s.filter((x) => x !== id), id]);

  useEffect(() => {
    if (ready) setPulse((p) => ({ ...p, cases: p.cases + 1 }));
  }, [ready]);

  const open = (next: View) => {
    if (!ready || next === view) return;
    // the folder that swallows the current items bounces, then the other one
    setPulse((p) => ({ ...p, [view]: p[view] + 1 }));
    setTimeout(() => setPulse((p) => ({ ...p, [next]: p[next] + 1 })), 380);
    switched.current = true;
    setView(next);
  };

  return (
    <EditCtx.Provider value={editState}>
    <div className={styles.screen}>
      {editOn && <EditPanel spots={spots} reset={() => setSpots({})} />}
      {/* Wallpaper: plaster wall, afternoon sun through blinds, film grain */}
      <div className={styles.wall} aria-hidden="true">
        <div className={styles.sun} />
        <div className={styles.grain} />
      </div>
      <div className={styles.blinds} aria-hidden="true">
        <div className={styles.slats} />
      </div>
      <Intro onDone={() => setReady(true)} />
      <MenuBar
        onFocusWindow={(id) => {
          open("cases");
          focus(id);
        }}
      />

      <main className={styles.desktop} ref={bounds} id="work">
        <h1 className={styles.srOnly}>Tim Tang, product designer: selected case studies, playground and about</h1>
        <nav className={styles.folders} aria-label="Desktop folders">
          <Folder
            kind="cases"
            label="Case Studies"
            active={view === "cases"}
            pulse={pulse.cases}
            onOpen={() => open("cases")}
            folderRef={casesFolder}
          />
          <Folder
            kind="playground"
            label="Playground"
            active={view === "playground"}
            pulse={pulse.playground}
            onOpen={() => open("playground")}
            folderRef={playFolder}
          />
          <Folder
            kind="about"
            label="About Me"
            active={view === "about"}
            pulse={pulse.about}
            onOpen={() => open("about")}
            folderRef={aboutFolder}
          />
          <a className={styles.folder} href={resumeLink} target="_blank" rel="noopener noreferrer">
            <div className={styles.folderIcon}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/dock/resume.svg" alt="" width={52} height={52} className={styles.fileIcon} />
            </div>
            <span className={styles.folderLabel}>
              Résumé.pdf<span className={styles.srOnly}> (opens in a new tab)</span>
            </span>
          </a>
        </nav>
        <div className={styles.stageWrap} data-view={view}>
          <div className={styles.stage} inert={view !== "cases"} aria-hidden={view !== "cases"}>
            {caseStudies.map((cs, i) => (
              <CaseWindow
                key={cs.id}
                cs={cs}
                order={i}
                z={10 + stack.indexOf(cs.id)}
                onFocus={() => focus(cs.id)}
                bounds={bounds}
                ready={ready}
                shown={view === "cases"}
                folder={casesFolder}
                lead={lead}
              />
            ))}
          </div>
          <section
            className={styles.gallery}
            inert={view !== "playground"}
            aria-hidden={view !== "playground"}
            aria-label="Playground"
          >
            {playground.map((item, i) => (
              <WallPiece
                key={item.id}
                order={i}
                ready={ready}
                shown={view === "playground"}
                folder={playFolder}
                lead={lead}
                pos={item}
                pid={item.id}
              >
                <FramedWork item={item} />
              </WallPiece>
            ))}
            <WallPiece
              order={playground.length}
              ready={ready}
              shown={view === "playground"}
              folder={playFolder}
              lead={lead}
              pos={coffeeShelf}
              pid="coffeeShelf"
              className={styles.shelfPiece}
              label="Coffee machine"
            >
              <CoffeeMachine />
            </WallPiece>
          </section>
          <section
            className={`${styles.gallery} ${styles.aboutWall}`}
            inert={view !== "about"}
            aria-hidden={view !== "about"}
            aria-label="About me"
          >
            <WallPiece
              order={0}
              ready={ready}
              shown={view === "about"}
              folder={aboutFolder}
              lead={lead}
              pos={aboutCard}
              pid="aboutCard"
              className={styles.aboutPiece}
            >
              <AboutCard />
            </WallPiece>
            {snapshots.map((shot, i) => (
              <WallPiece
                key={shot.id}
                order={i + 1}
                ready={ready}
                shown={view === "about"}
                folder={aboutFolder}
                lead={lead}
                pos={shot}
                pid={shot.id}
              >
                <Polaroid shot={shot} />
              </WallPiece>
            ))}
            <WallPiece
              order={snapshots.length + 1}
              ready={ready}
              shown={view === "about"}
              folder={aboutFolder}
              lead={lead}
              pos={albumShelf}
              pid="albumShelf"
              className={styles.shelfPiece}
              label="Albums on repeat"
            >
              <AlbumShelf />
            </WallPiece>
            <PixelCat active={ready && view === "about"} />
          </section>
        </div>
      </main>

      <Dock />
    </div>
    </EditCtx.Provider>
  );
}
