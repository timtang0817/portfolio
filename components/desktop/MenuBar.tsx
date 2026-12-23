"use client";

import { useEffect, useRef, useState } from "react";
import { caseStudies, contactItems, resumeLink } from "@/lib/desktop";
import styles from "./MenuBar.module.css";

type Item =
  | { kind: "sep" }
  | { kind: "item"; label: string; shortcut?: string; href?: string; onSelect?: () => void; disabled?: boolean };

type Menu = { id: string; label: React.ReactNode; aria: string; bold?: boolean; href?: string; items: Item[] };

const email = contactItems.find((c) => c.label === "Email")?.href ?? "mailto:";
const linkedin = contactItems.find((c) => c.label === "LinkedIn")?.href ?? "#";
const resume = resumeLink;

// Wully (Tim's tabby) as a pixel head, in place of the Apple logo
const WULLY = [
  "X.......X",
  "XX.....XX",
  "XXXX.XXXX",
  "XXXXXXXXX",
  "XX.XXX.XX",
  "XXXXXXXXX",
  "XXXX.XXXX",
  ".XXXXXXX.",
  "..XXXXX..",
];
function TimLogo() {
  return (
    <svg viewBox="0 0 9 9" width="15" height="15" aria-hidden="true" shapeRendering="crispEdges">
      {WULLY.flatMap((row, y) =>
        [...row].map((c, x) => (c === "X" ? <rect key={`${x}-${y}`} x={x} y={y} width="1" height="1" fill="currentColor" /> : null)),
      )}
    </svg>
  );
}

function Clock() {
  const [now, setNow] = useState({ date: "", time: "" });
  useEffect(() => {
    const fmt = () => {
      const d = new Date();
      const opts = { timeZone: "America/New_York" } as const;
      return {
        date: d.toLocaleDateString("en-US", { ...opts, weekday: "short", month: "short", day: "numeric" }),
        time: d.toLocaleTimeString("en-US", { ...opts, hour: "numeric", minute: "2-digit" }),
      };
    };
    setNow(fmt());
    const t = setInterval(() => setNow(fmt()), 30_000);
    return () => clearInterval(t);
  }, []);
  return (
    <span className={styles.clock} suppressHydrationWarning>
      <span className={styles.clockDate}>{now.date}</span> {now.time}
    </span>
  );
}

// On the desktop home page, onFocusWindow raises a case-study window. On other
// pages (case studies) it is omitted and the Window menu navigates instead.
export function MenuBar({ onFocusWindow }: { onFocusWindow?: (id: string) => void }) {
  const [open, setOpen] = useState<string | null>(null);
  const [toast, setToast] = useState<string | null>(null);
  const barRef = useRef<HTMLDivElement>(null);

  const flash = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 1800);
  };

  const showWindow = (id: string) => {
    if (!onFocusWindow) return;
    onFocusWindow(id);
    document.getElementById(`${id}-title`)?.closest("article")?.scrollIntoView({ block: "nearest", behavior: "smooth" });
  };

  const menus: Menu[] = [
    {
      id: "apple",
      label: <TimLogo />,
      aria: "Home",
      href: "/",
      items: [],
    },
    {
      id: "app",
      label: "Tim Tang",
      aria: "Tim Tang menu",
      bold: true,
      items: [
        { kind: "item", label: "About This Portfolio", onSelect: () => flash("Designed & built by Tim Tang · Next.js, Claude Code & Vercel") },
        { kind: "sep" },
        { kind: "item", label: "Contact Tim…", href: email },
        { kind: "item", label: "Download Résumé", href: resume },
        { kind: "sep" },
        { kind: "item", label: "Replay Intro", onSelect: () => { sessionStorage.removeItem("tt-intro-seen"); if (onFocusWindow) location.reload(); else location.href = "/"; } },
      ],
    },
    {
      id: "file",
      label: "File",
      aria: "File menu",
      items: [
        ...caseStudies.map<Item>((c) => ({
          kind: "item",
          label: `Open ${c.title}`,
          href: c.href ?? undefined,
          disabled: !c.href,
        })),
        { kind: "sep" },
        { kind: "item", label: "Download Résumé", shortcut: "⌘R", href: resume },
        {
          kind: "item",
          label: "Share Portfolio",
          shortcut: "⇧⌘C",
          onSelect: async () => {
            try {
              await navigator.clipboard.writeText(location.origin);
              flash("Link copied");
            } catch {
              flash(location.origin);
            }
          },
        },
      ],
    },
    {
      id: "window",
      label: "Window",
      aria: "Window menu",
      items: onFocusWindow
        ? caseStudies.map<Item>((c) => ({ kind: "item", label: c.file, onSelect: () => showWindow(c.id) }))
        : [
            { kind: "item", label: "Desktop", shortcut: "⌘D", href: "/" },
            { kind: "sep" },
            ...caseStudies.map<Item>((c) => ({
              kind: "item",
              label: c.file,
              href: c.href ?? undefined,
              disabled: !c.href,
            })),
          ],
    },
    {
      id: "help",
      label: "Help",
      aria: "Help menu",
      items: [
        { kind: "item", label: "Email Tim", href: email },
        { kind: "item", label: "Connect on LinkedIn", href: linkedin },
      ],
    },
  ];

  // close on outside click / Escape
  useEffect(() => {
    if (!open) return;
    const onDown = (e: PointerEvent) => {
      if (!barRef.current?.contains(e.target as Node)) setOpen(null);
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(null);
    document.addEventListener("pointerdown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div className={styles.bar} ref={barRef}>
      <nav className={styles.left} aria-label="Menu bar">
        {menus.map((m) => (
          <div key={m.id} className={`${styles.menuWrap} ${["file", "window", "help"].includes(m.id) ? styles.desktopOnly : ""}`}>
            {m.href ? (
              <a href={m.href} className={`${styles.trigger} ${styles.apple}`} aria-label={m.aria}>
                {m.label}
              </a>
            ) : (
            <button
              type="button"
              className={`${styles.trigger} ${m.bold ? styles.bold : ""} ${open === m.id ? styles.active : ""} ${m.id === "apple" ? styles.apple : ""}`}
              aria-haspopup="menu"
              aria-expanded={open === m.id}
              aria-label={m.id === "apple" ? m.aria : undefined}
              onClick={() => setOpen(open === m.id ? null : m.id)}
              onMouseEnter={() => open && setOpen(m.id)}
            >
              {m.label}
            </button>
            )}
            {open === m.id && (
              <div className={styles.menu} role="menu" aria-label={m.aria}>
                {m.items.map((it, i) =>
                  it.kind === "sep" ? (
                    <div key={i} className={styles.sep} role="separator" />
                  ) : it.href && !it.disabled ? (
                    <a
                      key={i}
                      role="menuitem"
                      className={styles.item}
                      href={it.href}
                      target={it.href.startsWith("http") ? "_blank" : undefined}
                      rel={it.href.startsWith("http") ? "noreferrer" : undefined}
                      onClick={() => setOpen(null)}
                    >
                      <span>{it.label}</span>
                      {it.shortcut && <span className={styles.shortcut}>{it.shortcut}</span>}
                    </a>
                  ) : (
                    <button
                      key={i}
                      type="button"
                      role="menuitem"
                      className={styles.item}
                      disabled={it.disabled}
                      onClick={() => {
                        setOpen(null);
                        it.onSelect?.();
                      }}
                    >
                      <span>{it.label}</span>
                      {it.shortcut && <span className={styles.shortcut}>{it.shortcut}</span>}
                      {it.disabled && !it.shortcut && <span className={styles.shortcut}>Soon</span>}
                    </button>
                  ),
                )}
              </div>
            )}
          </div>
        ))}
      </nav>

      <div className={styles.right}>
        <span className={styles.status}>
          <span className={styles.dot} aria-hidden="true" />
          Open to full-time roles · May 2027
        </span>
        <a href={linkedin} target="_blank" rel="noreferrer" className={styles.icon} aria-label="LinkedIn">
          <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true">
            <rect width="16" height="16" rx="3" fill="currentColor" />
            <path fill="var(--bar-bg, #F4F1EC)" d="M3.6 6.2h1.9V12H3.6zM4.55 3.3a1.1 1.1 0 1 1 0 2.2 1.1 1.1 0 0 1 0-2.2zM6.7 6.2h1.8V7c.3-.5.9-1 1.9-1 2 0 2.3 1.3 2.3 3V12h-1.9V9.4c0-.6 0-1.5-.9-1.5s-1.1.7-1.1 1.4V12H6.7z" />
          </svg>
        </a>
        <span className={styles.icon} aria-hidden="true">
          <svg viewBox="0 0 18 14" width="16" height="13" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round">
            <path d="M1.3 4.9a11 11 0 0 1 15.4 0" />
            <path d="M4 7.7a7.1 7.1 0 0 1 10 0" />
            <path d="M6.7 10.4a3.3 3.3 0 0 1 4.6 0" />
            <circle cx="9" cy="12.6" r="0.6" fill="currentColor" />
          </svg>
        </span>
        <span className={styles.battery} aria-hidden="true">
          <span className={styles.batteryFill} />
        </span>
        <Clock />
      </div>

      {toast && (
        <div className={styles.toast} role="status">
          {toast}
        </div>
      )}
    </div>
  );
}
