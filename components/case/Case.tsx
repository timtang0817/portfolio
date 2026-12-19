"use client";

import { Children, isValidElement, useEffect, useRef, useState, type ReactNode } from "react";
import { Reveal } from "../Reveal";
import styles from "./case.module.css";

export function CaseHeader({
  tag,
  category,
  title,
  subtitle,
  meta,
  longTitle = false,
}: {
  tag?: string;
  category: string;
  longTitle?: boolean;
  title: string;
  subtitle: string;
  meta: { label: string; value: string }[];
}) {
  return (
    <header className={`${styles.col} ${styles.header}`}>
      <Reveal as="span">
        <a href="/#work" className={styles.back}>
          <span aria-hidden="true">←</span> Back to work
        </a>
      </Reveal>
      <Reveal delay={0.04}>
        <div className={styles.kicker}>
          {tag && <span className={styles.tag}>{tag}</span>}
          <span className={styles.cat}>{category}</span>
        </div>
      </Reveal>
      <Reveal delay={0.08} as="span">
        <h1 className={`${styles.title} ${longTitle ? styles.titleLong : ""}`}>{title}</h1>
      </Reveal>
      <Reveal delay={0.12} as="span">
        <p className={styles.subtitle}>{subtitle}</p>
      </Reveal>
      <Reveal delay={0.16}>
        <dl className={styles.meta}>
          {meta.map((m) => (
            <div key={m.label}>
              <dt>{m.label}</dt>
              <dd>{m.value}</dd>
            </div>
          ))}
        </dl>
      </Reveal>
    </header>
  );
}

export function Section({
  id,
  num,
  name,
  children,
}: {
  id?: string;
  num: string;
  name: string;
  children: ReactNode;
}) {
  return (
    <section id={id} className={`${styles.col} ${styles.section}`}>
      <Reveal>
        <div className={styles.sectionLabel}>
          <span className={styles.num}>{num}</span>
          <span className={styles.name}>{name}</span>
        </div>
      </Reveal>
      {children}
    </section>
  );
}

export function Heading({ children }: { children: ReactNode }) {
  return (
    <Reveal as="span">
      <h2 className={styles.heading}>{children}</h2>
    </Reveal>
  );
}

export function Lead({ children }: { children: ReactNode }) {
  return (
    <Reveal as="span">
      <p className={styles.lead}>{children}</p>
    </Reveal>
  );
}

export function Prose({ children }: { children: ReactNode }) {
  return (
    <Reveal>
      <div className={styles.prose}>{children}</div>
    </Reveal>
  );
}

export function MediaFrame({
  src,
  alt,
  label,
  caption,
  ratio = "16 / 10",
  bleed = false,
  narrow = false,
}: {
  src?: string;
  alt?: string;
  label: string;
  caption?: string;
  ratio?: string;
  bleed?: boolean;
  narrow?: boolean;
}) {
  return (
    <Reveal
      className={`${styles.media} ${bleed ? styles.bleed : ""} ${narrow ? styles.narrow : ""}`}
    >
      <div
        className={`${styles.mediaFrame} ${src ? styles.hasImage : ""}`}
        style={src ? undefined : { aspectRatio: ratio }}
      >
        {src ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={src} alt={alt ?? label} className={styles.img} loading="lazy" />
        ) : (
          <div className={styles.mediaInner}>
            <span className={styles.mediaTag}>Image</span>
            <span className={styles.mediaLabel}>{label}</span>
            <span className={styles.mediaSwap}>Replace with screenshot</span>
          </div>
        )}
      </div>
      {caption && <p className={styles.caption}>{caption}</p>}
    </Reveal>
  );
}

export function MediaPair({
  items,
}: {
  items: { src?: string; alt?: string; label: string; ratio?: string }[];
}) {
  return (
    <Reveal className={styles.pair}>
      {items.map((it, i) => (
        <div
          key={i}
          className={`${styles.mediaFrame} ${it.src ? styles.hasImage : ""}`}
          style={it.src ? undefined : { aspectRatio: it.ratio ?? "3 / 4" }}
        >
          {it.src ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={it.src} alt={it.alt ?? it.label} className={styles.img} loading="lazy" />
          ) : (
            <div className={styles.mediaInner}>
              <span className={styles.mediaTag}>Image</span>
              <span className={styles.mediaLabel}>{it.label}</span>
            </div>
          )}
        </div>
      ))}
    </Reveal>
  );
}

export function Metrics({
  items,
}: {
  items: { value: ReactNode; label: string }[];
}) {
  return (
    <div className={styles.metrics}>
      {items.map((m, i) => (
        <Reveal key={i} className={styles.metric} delay={i * 0.04}>
          <span className={styles.metricValue}>{m.value}</span>
          <span className={styles.metricLabel}>{m.label}</span>
        </Reveal>
      ))}
    </div>
  );
}

// `plain` renders a quiet inline quote (left rule, body size) instead of the big card.
export function Callout({ label, children, plain }: { label: string; children: ReactNode; plain?: boolean }) {
  if (plain) {
    return (
      <Reveal>
        <figure className={styles.quote}>
          <blockquote className={styles.quoteText}>{children}</blockquote>
          <figcaption className={styles.quoteBy}>{label}</figcaption>
        </figure>
      </Reveal>
    );
  }
  return (
    <Reveal className={styles.callout}>
      <span className={styles.calloutLabel}>{label}</span>
      <p className={styles.calloutText}>{children}</p>
    </Reveal>
  );
}

export function Rows({
  keyLabel,
  valLabel,
  items,
}: {
  keyLabel?: string;
  valLabel?: string;
  items: { key: string; val: ReactNode }[];
}) {
  return (
    <Reveal className={styles.rows}>
      {items.map((it, i) => (
        <div key={i} className={styles.row2}>
          <div className={styles.rowKey}>
            {i === 0 && keyLabel && <span className={styles.rowHint}>{keyLabel}</span>}
            {it.key}
          </div>
          <div className={styles.rowVal}>
            {i === 0 && valLabel && <span className={styles.rowHint}>{valLabel}</span>}
            {it.val}
          </div>
        </div>
      ))}
    </Reveal>
  );
}

export function Insights({ items }: { items: ReactNode[] }) {
  return (
    <div className={styles.insights}>
      {items.map((t, i) => (
        <Reveal key={i} className={styles.insight} delay={i * 0.04}>
          <p>{t}</p>
        </Reveal>
      ))}
    </div>
  );
}

export function Compare({
  items,
}: {
  items: { name: string; focus: string; strengths: string; gaps: string }[];
}) {
  return (
    <div className={styles.compare}>
      {items.map((c, i) => (
        <Reveal key={i} className={styles.compareRow} delay={i * 0.03}>
          <div className={styles.compareName}>{c.name}</div>
          <div className={styles.compareCol}>
            <span className={styles.colLabel}>Strengths</span>
            <p>{c.strengths}</p>
          </div>
          <div className={`${styles.compareCol} ${styles.gap}`}>
            <span className={styles.colLabel}>Gaps we target</span>
            <p>{c.gaps}</p>
          </div>
        </Reveal>
      ))}
    </div>
  );
}

export function Feature({
  title,
  children,
  level = 3,
}: {
  title: string;
  children: ReactNode;
  level?: 3 | 4;
}) {
  const H = level === 4 ? "h4" : "h3";
  return (
    <div className={styles.feature}>
      <Reveal as="span">
        <H className={styles.featureTitle}>{title}</H>
      </Reveal>
      <Prose>
        {Children.toArray(children).some(
          (c) => isValidElement(c) && c.type === "p",
        ) ? (
          children
        ) : (
          <p>{children}</p>
        )}
      </Prose>
    </div>
  );
}

export function NextProject({
  meta,
  name,
  href,
}: {
  meta: string;
  name: string;
  href: string;
}) {
  return (
    <div className={`${styles.col} ${styles.next}`}>
      <a href={href} className={styles.nextLink}>
        <span>
          <span className={styles.nextMeta}>{meta}</span>
          <span className={styles.nextName}>{name}</span>
        </span>
        <span className={styles.nextArrow} aria-hidden="true">↗</span>
      </a>
    </div>
  );
}

// Headline results, shown right under the case header.
export function Impact({
  items,
  note,
}: {
  items: { value: ReactNode; label: string }[];
  note?: ReactNode;
}) {
  return (
    <section className={`${styles.col} ${styles.impact}`} aria-label="Impact">
      <Reveal>
        <div className={styles.sectionLabel}>
          <span className={styles.num}>★</span>
          <span className={styles.name}>Impact</span>
        </div>
      </Reveal>
      <div className={styles.impactGrid} data-count={items.length}>
        {items.map((m, i) => (
          <Reveal key={i} className={styles.impactItem} delay={i * 0.04}>
            <span className={styles.impactValue}>{m.value}</span>
            <span className={styles.impactLabel}>{m.label}</span>
          </Reveal>
        ))}
      </div>
      {note && <p className={styles.impactNote}>{note}</p>}
    </section>
  );
}

export type FlowLane = {
  name: string;
  who?: string;
  mine?: boolean;
  /** Steps are options, not a sequence (no arrows). */
  set?: boolean;
  steps: string[];
  branches?: { label: string; steps: string[] }[];
};

/** A clean map of user flows: one lane per flow, steps in order. Lanes Tim owned are highlighted. */
export function FlowMap({ lanes }: { lanes: FlowLane[] }) {
  return (
    <Reveal className={styles.flowMap}>
      <p className={styles.flowLegend}>
        <span className={styles.flowLegendSwatch} aria-hidden /> Flows I owned
      </p>
      {lanes.map((lane) => (
        <section
          key={lane.name}
          className={`${styles.flowLane} ${lane.mine ? styles.flowLaneMine : ""}`}
          aria-label={`${lane.name} flow${lane.mine ? ", owned by me" : ""}`}
        >
          <header className={styles.flowLaneHead}>
            <h4 className={styles.flowLaneName}>{lane.name}</h4>
            {lane.who && <span className={styles.flowWho}>{lane.who}</span>}
            {lane.mine && <span className={styles.flowMine}>I owned this</span>}
          </header>
          <ol className={`${styles.flowSteps} ${lane.set ? styles.flowSet : ""}`}>
            {lane.steps.map((s, i) => (
              <li key={i} className={styles.flowStep}>{s}</li>
            ))}
          </ol>
          {lane.branches?.map((b) => (
            <div key={b.label} className={styles.flowBranch}>
              <span className={styles.flowBranchLabel}>{b.label}</span>
              <ol className={styles.flowSteps}>
                {b.steps.map((s, i) => (
                  <li key={i} className={styles.flowStep}>{s}</li>
                ))}
              </ol>
            </div>
          ))}
        </section>
      ))}
    </Reveal>
  );
}

/** Text on the left, a photo on the right (stacks on small screens). */
export function SideBySide({
  children,
  src,
  alt,
  credit,
}: {
  children: ReactNode;
  src: string;
  alt: string;
  credit?: ReactNode;
}) {
  return (
    <div className={styles.sideBySide}>
      <div>{children}</div>
      <Reveal>
        <figure className={styles.sidePhoto}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={src} alt={alt} loading="lazy" />
          {credit && <figcaption>{credit}</figcaption>}
        </figure>
      </Reveal>
    </div>
  );
}

/** A live, pannable FigJam/Figma embed with a link to open the file. */
export function FigmaEmbed({
  fileUrl,
  title,
  caption,
}: {
  fileUrl: string;
  title: string;
  caption?: ReactNode;
}) {
  const src = fileUrl.replace("https://www.figma.com/", "https://embed.figma.com/") +
    (fileUrl.includes("?") ? "&" : "?") + "embed-host=tim-portfolio";
  return (
    <Reveal>
      <figure className={styles.figmaEmbed}>
        <div className={styles.figmaFrame}>
          <iframe src={src} title={title} loading="lazy" allowFullScreen />
        </div>
        <figcaption>
          {caption}{" "}
          <a href={fileUrl} target="_blank" rel="noreferrer">
            Open in FigJam<span className={styles.srOnly}> (opens in a new tab)</span> ↗
          </a>
        </figcaption>
      </figure>
    </Reveal>
  );
}

// `flat` drops the card boxes and numbers: columns under a hairline instead.
export function Cards({
  items,
  flat,
}: {
  items: { title: string; body: ReactNode }[];
  flat?: boolean;
}) {
  return (
    <Reveal className={`${styles.cards} ${flat ? styles.cardsFlat : ""}`}>
      {items.map((it, i) => (
        <div key={it.title} className={styles.card}>
          {!flat && <span className={styles.cardNum}>{String(i + 1).padStart(2, "0")}</span>}
          <h3 className={styles.cardTitle}>{it.title}</h3>
          <p className={styles.cardBody}>{it.body}</p>
        </div>
      ))}
    </Reveal>
  );
}

export function Decision({
  num,
  title,
  children,
}: {
  num: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <div className={styles.decision}>
      <Reveal as="span">
        <span className={styles.decisionNum}>Decision {num}</span>
        <h3 className={styles.decisionTitle}>{title}</h3>
      </Reveal>
      {children}
    </div>
  );
}

export type FlowScreen = { src: string; name: string; alt: string; note: ReactNode };

export function FlowShowcase({
  title,
  intro,
  screens,
  desktop = false,
}: {
  title: string;
  intro: ReactNode;
  screens: FlowScreen[];
  /** Wide desktop screens: steps as a row above, one full-width screen below. */
  desktop?: boolean;
}) {
  const [i, setI] = useState(0);
  const n = screens.length;
  const phone = useRef<HTMLDivElement>(null);
  useEffect(() => {
    phone.current?.scrollTo({ top: 0 });
  }, [i]);
  const go = (d: number) => setI((v) => (v + d + n) % n);
  const s = screens[i];
  return (
    <Reveal className={`${styles.flow} ${desktop ? styles.flowDesk : ""}`}>
      <div className={styles.flowText}>
        <h3 className={styles.flowTitle}>{title}</h3>
        <p className={styles.flowIntro}>{intro}</p>
        <ol className={styles.flowSteps}>
          {screens.map((sc, k) => (
            <li key={sc.src}>
              <button
                type="button"
                className={`${styles.flowStep} ${k === i ? styles.flowStepOn : ""}`}
                aria-current={k === i ? "step" : undefined}
                onClick={() => setI(k)}
              >
                <span className={styles.flowStepNum}>{String(k + 1).padStart(2, "0")}</span>
                <span>
                  <span className={styles.flowStepName}>{sc.name}</span>
                  {k === i && !desktop && <span className={styles.flowStepNote}>{sc.note}</span>}
                </span>
              </button>
            </li>
          ))}
        </ol>
        {desktop && <p className={styles.flowDeskNote}>{s.note}</p>}
      </div>
      <div className={styles.flowStage}>
        <div
          className={desktop ? styles.flowScreen : styles.flowPhone}
          ref={phone}
          tabIndex={desktop ? undefined : 0}
          aria-label={desktop ? undefined : `${s.name} screen, scrolls if taller than the phone`}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img key={s.src} src={s.src} alt={s.alt} className={styles.flowImg} />
        </div>
        <div className={styles.flowControls}>
          <button type="button" className={styles.flowBtn} onClick={() => go(-1)} aria-label={`Previous screen in ${title}`}>
            ←
          </button>
          <span className={styles.flowCount} aria-live="polite">
            {i + 1} / {n} · {s.name}
          </span>
          <button type="button" className={styles.flowBtn} onClick={() => go(1)} aria-label={`Next screen in ${title}`}>
            →
          </button>
        </div>
      </div>
    </Reveal>
  );
}

export type IAArea = {
  name: string;
  note?: string;
  /** Drawn dashed: drafted but scope still open. */
  open?: boolean;
  groups?: { label?: string; items: string[] }[];
};

/** Information architecture: one root, the areas it leads to, and what sits inside each. */
export function IAMap({ root, rootNote, areas }: { root: string; rootNote?: string; areas: IAArea[] }) {
  return (
    <Reveal className={styles.ia}>
      <div className={styles.iaRoot}>
        <span className={styles.iaRootName}>{root}</span>
        {rootNote && <span className={styles.iaNote}>{rootNote}</span>}
      </div>
      <ul className={styles.iaAreas}>
        {areas.map((a) => (
          <li key={a.name} className={`${styles.iaArea} ${a.open ? styles.iaOpen : ""}`}>
            <span className={styles.iaAreaName}>{a.name}</span>
            {a.note && <span className={styles.iaNote}>{a.note}</span>}
            {a.groups?.map((g, k) => (
              <div key={k} className={styles.iaGroup}>
                {g.label && <span className={styles.iaGroupLabel}>{g.label}</span>}
                <ul>
                  {g.items.map((it) => (
                    <li key={it}>{it}</li>
                  ))}
                </ul>
              </div>
            ))}
          </li>
        ))}
      </ul>
    </Reveal>
  );
}

export type ProcessStep = { name: string; out: ReactNode };

/** Research process: numbered steps left to right, with what each produced, and an optional note under all of them. */
export function Process({ steps, note }: { steps: ProcessStep[]; note?: ReactNode }) {
  return (
    <Reveal className={styles.process}>
      <ol className={styles.processSteps} style={{ ["--n" as string]: steps.length }}>
        {steps.map((s, i) => (
          <li key={s.name} className={styles.processStep}>
            <span className={styles.processNum} aria-hidden>{i + 1}</span>
            <span className={styles.processName}>{s.name}</span>
            <span className={styles.processOut}>{s.out}</span>
          </li>
        ))}
      </ol>
      {note && <p className={styles.processNote}>{note}</p>}
    </Reveal>
  );
}
