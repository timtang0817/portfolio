import type { ReactNode } from "react";
import { Reveal } from "../Reveal";
import s from "./visuals.module.css";
import { CarouselClient } from "./CarouselClient";

/* ---------- Icons (simple 24px strokes) ---------- */
const paths: Record<string, ReactNode> = {
  clock: (<><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></>),
  palette: (<><path d="M12 3a9 9 0 1 0 0 18c1.1 0 1.5-.8 1.5-1.5 0-1.2-1-1.5-1-2.5s.8-1.5 2-1.5H17a4 4 0 0 0 4-4c0-4.7-4-8.5-9-8.5z" /><circle cx="7.5" cy="11" r="1" /><circle cx="10" cy="7" r="1" /><circle cx="14.5" cy="7" r="1" /></>),
  users: (<><circle cx="9" cy="8" r="3.5" /><path d="M2.5 20c.5-3.5 3.2-5.5 6.5-5.5s6 2 6.5 5.5" /><path d="M16 4.8a3.5 3.5 0 0 1 0 6.4M18 14.8c2 .8 3.2 2.6 3.5 5.2" /></>),
  scale: (<><path d="M12 4v16M7 20h10M5 7h14" /><path d="M5 7l-3 6a3 3 0 0 0 6 0L5 7zM19 7l-3 6a3 3 0 0 0 6 0l-3-6z" /></>),
  plug: (<><path d="M9 3v5M15 3v5M6 8h12v3a6 6 0 0 1-12 0V8zM12 17v4" /></>),
  unlink: (<><path d="M9.5 14.5l-2 2a3.5 3.5 0 0 1-5-5l2-2M14.5 9.5l2-2a3.5 3.5 0 0 1 5 5l-2 2" /><path d="M8 3v3M3 8h3M16 21v-3M21 16h-3" /></>),
  mail: (<><rect x="3" y="5" width="18" height="14" rx="2" /><path d="M3.5 6l8.5 7 8.5-7" /></>),
  grid: (<><rect x="3" y="4" width="18" height="16" rx="2" /><path d="M3 9.5h18M3 15h18M9 4v16M15 4v16" /></>),
  alert: (<><path d="M12 3.5l9.5 16.5h-19L12 3.5z" /><path d="M12 10v4.5M12 17.5v.01" /></>),
  eye: (<><path d="M2 12s3.6-6.5 10-6.5S22 12 22 12s-3.6 6.5-10 6.5S2 12 2 12z" /><circle cx="12" cy="12" r="3" /><path d="M4 20L20 4" /></>),
  checklist: (<><path d="M10 6h11M10 12h11M10 18h11" /><path d="M3 6l1.5 1.5L7 5M3 12l1.5 1.5L7 11" /><rect x="3" y="16.5" width="4" height="3" rx=".5" /></>),
  hourglass: (<><path d="M6 3h12M6 21h12M7 3c0 5 10 5 10 9s-10 4-10 9M17 3c0 5-10 5-10 9s10 4 10 9" /></>),
};

export function Icon({ name, size = 24 }: { name: string; size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      {paths[name]}
    </svg>
  );
}

/* ---------- Money flow: who passes money to whom ---------- */
export function MoneyFlow({
  nodes,
  caption,
}: {
  nodes: { name: string; note: string; tag?: string; current?: boolean }[];
  caption?: ReactNode;
}) {
  return (
    <Reveal as="figure" className={s.moneyFlow}>
      <ol className={s.mfRow}>
        {nodes.map((n) => (
          <li key={n.name} className={`${s.mfNode} ${n.current ? s.mfCurrent : ""}`}>
            {n.tag && <span className={s.mfTag}>{n.tag}</span>}
            <span className={s.mfName}>{n.name}</span>
            <span className={s.mfNote}>{n.note}</span>
          </li>
        ))}
      </ol>
      {caption && <figcaption className={s.figCaption}>{caption}</figcaption>}
    </Reveal>
  );
}

/* ---------- Priority tiers ---------- */
export function Tiers({
  title,
  tiers,
}: {
  title?: string;
  tiers: { level: string; strength: 1 | 2 | 3; items: string[] }[];
}) {
  return (
    <Reveal className={s.tiers}>
      {title && <h4 className={s.blockTitle}>{title}</h4>}
      <div className={s.tierCols}>
        {tiers.map((t) => (
          <div key={t.level} className={s.tier} data-strength={t.strength}>
            <div className={s.tierHead}>
              <span className={s.tierBars} aria-hidden>
                {[1, 2, 3].map((b) => (
                  <i key={b} className={b <= t.strength ? s.on : ""} />
                ))}
              </span>
              {t.level}
            </div>
            <ul>
              {t.items.map((it) => (
                <li key={it}>{it}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Reveal>
  );
}

/* ---------- Icon cards ---------- */
export function IconCards({
  items,
  cols = 3,
}: {
  items: { icon: string; title: string; body: ReactNode }[];
  cols?: 2 | 3;
}) {
  return (
    <div className={`${s.iconCards} ${cols === 2 ? s.cols2 : ""}`} data-n={items.length}>
      {items.map((it) => (
        <div key={it.title} className={s.iconCard}>
          <span className={s.iconBadge}>
            <Icon name={it.icon} />
          </span>
          <h4 className={s.icTitle}>{it.title}</h4>
          <p className={s.icBody}>{it.body}</p>
        </div>
      ))}
    </div>
  );
}

/* ---------- Phase grid (snake, 3 per row) ---------- */
export function PhaseGrid({
  phases,
  caption,
}: {
  phases: { name: string; note: string }[];
  caption?: ReactNode;
}) {
  return (
    <Reveal as="figure" className={s.phaseFig}>
      <ol className={s.phaseGrid}>
        {phases.map((p, i) => (
          <li key={p.name} className={s.phase}>
            <span className={s.phaseNum}>{i + 1}</span>
            <span>
              <span className={s.phaseName}>{p.name}</span>
              <span className={s.phaseNote}>{p.note}</span>
            </span>
          </li>
        ))}
      </ol>
      {caption && <figcaption className={s.figCaption}>{caption}</figcaption>}
    </Reveal>
  );
}

/* ---------- Pain point cards with "n of total" dots ---------- */
export function PainCards({
  total,
  items,
}: {
  total: number;
  items: { icon: string; title: string; count: number; body: ReactNode; to: ReactNode }[];
}) {
  return (
    <Reveal className={s.painGrid}>
      {items.map((it, i) => (
        <article key={it.title} className={s.pain}>
          <div className={s.painTop}>
            <span className={s.iconBadge}>
              <Icon name={it.icon} />
            </span>
            <span className={s.painNum}>{String(i + 1).padStart(2, "0")}</span>
          </div>
          <h4 className={s.painTitle}>{it.title}</h4>
          <div className={s.dots} role="img" aria-label={`${it.count} of ${total} participants`}>
            {Array.from({ length: total }, (_, k) => (
              <i key={k} className={k < it.count ? s.on : ""} />
            ))}
            <span className={s.dotLabel}>
              {it.count} of {total}
            </span>
          </div>
          <p className={s.painBody}>{it.body}</p>
          <p className={s.painTo}>
            <span aria-hidden>→</span> {it.to}
          </p>
        </article>
      ))}
    </Reveal>
  );
}

/* ---------- 9 phases merged into 7 modules ---------- */
export function ModuleMerge({
  rows,
  caption,
}: {
  rows: { phases: string[]; module: string; mine?: boolean }[];
  caption?: ReactNode;
}) {
  return (
    <Reveal as="figure" className={s.merge}>
      <div className={s.mergeHead} aria-hidden>
        <span>9 research phases</span>
        <span />
        <span>7 product modules</span>
      </div>
      <ol className={s.mergeRows}>
        {rows.map((r) => (
          <li key={r.module} className={`${s.mergeRow} ${r.mine ? s.mine : ""}`}>
            <span className={s.mergePhases}>
              {r.phases.map((p) => (
                <span key={p} className={s.mergeChip}>{p}</span>
              ))}
            </span>
            <span className={s.mergeArrow} aria-hidden>
              {r.phases.length > 1 ? "⟶ merged" : "⟶"}
            </span>
            <span className={s.mergeModule}>
              {r.module}
              {r.mine && <span className={s.mineTag}>Mine</span>}
            </span>
          </li>
        ))}
      </ol>
      {caption && <figcaption className={s.figCaption}>{caption}</figcaption>}
    </Reveal>
  );
}

/* ---------- Navigation before / after ---------- */
export function NavCompare({
  before,
  after,
}: {
  before: { label: string; caption: string };
  after: { label: string; caption: string };
}) {
  const grants = ["Grant A", "Grant B", "Grant C"];
  const feats = ["Budget", "Reports", "Documents", "Inbox"];
  return (
    <Reveal className={s.navCompare}>
      <figure className={s.navCard}>
        <span className={`${s.navBadge} ${s.badgeNo}`}>{before.label}</span>
        <div className={s.wire}>
          <div className={s.wireNav}>
            {feats.map((f) => (
              <span key={f}>{f}</span>
            ))}
          </div>
          <div className={s.wireCols}>
            {feats.map((f) => (
              <div key={f} className={s.wireCol}>
                {grants.map((g) => (
                  <span key={g} className={s.wireItem}>
                    {g}
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>
        <figcaption>{before.caption}</figcaption>
      </figure>
      <figure className={s.navCard}>
        <span className={`${s.navBadge} ${s.badgeYes}`}>{after.label}</span>
        <div className={s.wire}>
          <div className={s.wireNav}>
            <span className={s.wireActive}>Home</span>
            <span>Grant A</span>
          </div>
          <div className={s.wireGrant}>
            <span className={s.wireGrantName}>Grant A</span>
            <div className={s.wireTabs}>
              {feats.map((f, i) => (
                <span key={f} className={i === 0 ? s.wireActive : ""}>
                  {f}
                </span>
              ))}
            </div>
            <div className={s.wireBody} />
          </div>
        </div>
        <figcaption>{after.caption}</figcaption>
      </figure>
    </Reveal>
  );
}

/* ---------- Grant lifecycle ---------- */
export function Lifecycle({ caption }: { caption?: ReactNode }) {
  const stages = [
    { name: "Find Funding", note: "Drafted, scope still open", dashed: true },
    { name: "Pending grant", note: "Requirements, eligibility, budget, status", edge: "apply" },
    { name: "Active grant", note: "Budget, reports, payments, closeout", edge: "approved", focus: true },
    { name: "Finished grant", note: "Final report, audit export, reuse as template", edge: "closed out" },
  ];
  return (
    <Reveal as="figure" className={s.life}>
      <ol className={s.lifeRow}>
        {stages.map((st) => (
          <li
            key={st.name}
            className={`${s.lifeStage} ${st.dashed ? s.lifeDashed : ""} ${st.focus ? s.lifeFocus : ""}`}
          >
            {st.edge && <span className={s.lifeEdge}>{st.edge}</span>}
            <span className={s.lifeName}>{st.name}</span>
            <span className={s.lifeNote}>{st.note}</span>
          </li>
        ))}
      </ol>
      <div className={s.lifeProject}>
        <span className={s.lifeLink} aria-hidden>
          <i />
          <em>funds / funded by, many to many</em>
        </span>
        <div className={s.lifeStage}>
          <span className={s.lifeName}>Project</span>
          <span className={s.lifeNote}>Same tabs as a grant, plus its funding sources</span>
        </div>
      </div>
      {caption && <figcaption className={s.figCaption}>{caption}</figcaption>}
    </Reveal>
  );
}

/* ---------- Alternating screen + text rows ---------- */
export function Spotlights({
  items,
}: {
  items: { src: string; alt: string; kicker: string; title: string; body: ReactNode }[];
}) {
  return (
    <div className={s.spots}>
      {items.map((it, i) => (
        <Reveal key={it.src} className={`${s.spot} ${i % 2 ? s.spotFlip : ""}`}>
          <figure className={s.spotImg}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={it.src} alt={it.alt} loading="lazy" />
          </figure>
          <div className={s.spotText}>
            <span className={s.spotKicker}>{it.kicker}</span>
            <h4 className={s.spotTitle}>{it.title}</h4>
            <p className={s.spotBody}>{it.body}</p>
          </div>
        </Reveal>
      ))}
    </div>
  );
}

/* ---------- Timeline (done → next) ---------- */
export function Timeline({
  items,
}: {
  items: { when: string; status: "done" | "next"; title: string; points: ReactNode[] }[];
}) {
  return (
    <Reveal as="ol" className={s.timeline}>
      {items.map((it) => (
        <li key={it.when} className={`${s.tlItem} ${it.status === "done" ? s.tlDone : s.tlNext}`}>
          <span className={s.tlDot} aria-hidden />
          <span className={s.tlWhen}>
            {it.when} · {it.status === "done" ? "Done" : "Next"}
          </span>
          <h4 className={s.tlTitle}>{it.title}</h4>
          <ul>
            {it.points.map((p, k) => (
              <li key={k}>{p}</li>
            ))}
          </ul>
        </li>
      ))}
    </Reveal>
  );
}

/* ---------- Pull quote ---------- */
export function PullQuote({ children }: { children: ReactNode }) {
  return (
    <Reveal as="blockquote" className={s.pull}>
      {children}
    </Reveal>
  );
}

/* ---------- Image carousel with prev / next ---------- */
export function Carousel({
  title,
  slides,
}: {
  title?: string;
  slides: { src: string; alt: string; label: string; caption: ReactNode }[];
}) {
  return <CarouselClient title={title} slides={slides} />;
}
