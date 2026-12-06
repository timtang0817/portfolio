"use client";

import { useEffect, useRef, useState } from "react";
import { animate, motion, useDragControls, useMotionValue, useReducedMotion } from "framer-motion";
import { caseStudies, playground, type CaseStudy, type PlaygroundItem } from "@/lib/desktop";
import { Dock } from "./Dock";
import { Intro } from "./Intro";
import { MenuBar } from "./MenuBar";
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

type View = "cases" | "playground";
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
      style={{ zIndex: z, x, y, scale, opacity }}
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

function PlaygroundTile({
  item,
  order,
  ready,
  shown,
  folder,
  lead,
}: {
  item: PlaygroundItem;
  order: number;
  ready: boolean;
  shown: boolean;
  folder: FolderRef;
  lead: number;
}) {
  const ref = useRef<HTMLElement>(null);
  const { x, y, scale, opacity } = useFolderFly(ref, folder, shown, ready, order, lead);
  return (
    <motion.article
      ref={ref}
      className={`${styles.tile} ${item.placeholder ? styles.tilePlaceholder : ""}`}
      style={{ gridArea: item.area, x, y, scale, opacity, background: item.tint, color: item.ink }}
      tabIndex={0}
      aria-labelledby={`pg-${item.id}`}
      aria-describedby={`pg-${item.id}-line`}
    >
      {item.image ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={item.image}
          alt=""
          className={styles.tileImg}
          style={item.imagePosition ? { objectPosition: item.imagePosition } : undefined}
          loading="lazy"
        />
      ) : (
        <span className={styles.tileMark} aria-hidden="true">
          {item.title}
        </span>
      )}
      <div className={styles.tileCaption}>
        <p className={styles.tileTag}>{item.tag}</p>
        <h3 id={`pg-${item.id}`} className={styles.tileTitle}>
          {item.title}
        </h3>
        <p id={`pg-${item.id}-line`} className={styles.tileLine}>
          {item.line}
        </p>
      </div>
    </motion.article>
  );
}

function FolderGlyph({ kind }: { kind: View }) {
  // embossed symbol on the folder front, like macOS custom folders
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
  const [pulse, setPulse] = useState({ cases: 0, playground: 0 });
  const casesFolder = useRef<HTMLDivElement>(null);
  const playFolder = useRef<HTMLDivElement>(null);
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
    <div className={styles.screen}>
      <Intro onDone={() => setReady(true)} />
      <MenuBar
        onFocusWindow={(id) => {
          open("cases");
          focus(id);
        }}
      />

      <main className={styles.desktop} ref={bounds} id="work">
        <h1 className={styles.srOnly}>Tim Tang, product designer: selected case studies and playground</h1>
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
            className={styles.bento}
            inert={view !== "playground"}
            aria-hidden={view !== "playground"}
            aria-label="Playground"
          >
            {playground.map((item, i) => (
              <PlaygroundTile
                key={item.id}
                item={item}
                order={i}
                ready={ready}
                shown={view === "playground"}
                folder={playFolder}
                lead={lead}
              />
            ))}
          </section>
        </div>
      </main>

      <Dock />
    </div>
  );
}
