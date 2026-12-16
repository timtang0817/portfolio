"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { contactItems, toolGroups, type DockGroup, type DockItem } from "@/lib/desktop";
import styles from "./Dock.module.css";

const img = (item: DockItem) => (
  // eslint-disable-next-line @next/next/no-img-element
  <img src={item.icon} alt="" className={styles.img} draggable={false} />
);

// One kind of work: a single icon in the dock; hover (or focus / tap) opens the rest to the right.
function ToolGroup({ group }: { group: DockGroup }) {
  const [open, setOpen] = useState(false);
  const [hover, setHover] = useState<string | null>(null);
  const reduce = useReducedMotion();
  const ref = useRef<HTMLLIElement>(null);
  const [lead, ...rest] = group.items;
  const ease = { duration: reduce ? 0 : 0.32, ease: [0.22, 1, 0.36, 1] as const };

  return (
    <li
      ref={ref}
      className={`${styles.cat} ${open ? styles.catOpen : ""}`}
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => {
        setOpen(false);
        setHover(null);
      }}
      onFocus={() => setOpen(true)}
      onBlur={(e) => {
        if (!ref.current?.contains(e.relatedTarget as Node)) setOpen(false);
      }}
    >
      <AnimatePresence>
        {open && (
          <motion.div
            className={styles.caption}
            role="status"
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 4 }}
            transition={{ duration: reduce ? 0 : 0.18 }}
          >
            <span className={styles.captionHead}>
              {group.name}
              {hover && <span className={styles.captionTool}> · {hover}</span>}
            </span>
            <span className={styles.captionUse}>{group.use}</span>
          </motion.div>
        )}
      </AnimatePresence>

      <button
        type="button"
        className={styles.icon}
        aria-expanded={open}
        aria-label={`${group.name}: ${group.items.map((i) => i.label).join(", ")}`}
        onClick={() => setOpen((o) => !o)}
        onMouseEnter={() => setHover(lead.label)}
      >
        {img(lead)}
      </button>

      <motion.ul
        className={styles.tray}
        aria-label={`More ${group.name} tools`}
        initial={false}
        animate={{ width: open ? "auto" : 0, opacity: open ? 1 : 0 }}
        transition={ease}
      >
        {rest.map((it, i) => (
          <motion.li
            key={it.label}
            className={styles.icon}
            aria-label={it.label}
            onMouseEnter={() => setHover(it.label)}
            initial={false}
            animate={{ scale: open ? 1 : 0.6 }}
            transition={{ ...ease, delay: open && !reduce ? 0.03 * i : 0 }}
          >
            {img(it)}
          </motion.li>
        ))}
      </motion.ul>
    </li>
  );
}

export function Dock() {
  // Pin the dock's left edge where the closed dock sits, so opening a group
  // grows it to the right and the icon under the cursor stays put.
  const dockRef = useRef<HTMLDivElement>(null);
  const [left, setLeft] = useState<number | null>(null);
  useEffect(() => {
    const el = dockRef.current;
    if (!el) return;
    const closed = el.offsetWidth;
    const place = () => setLeft(Math.max(10, (window.innerWidth - closed) / 2));
    place();
    window.addEventListener("resize", place);
    return () => window.removeEventListener("resize", place);
  }, []);

  return (
    <nav className={styles.wrap} aria-label="Tools and contact">
      <div
        ref={dockRef}
        className={styles.dock}
        style={left === null ? undefined : { marginLeft: left, marginRight: "auto" }}
      >
        <span className={styles.hint} aria-hidden="true">This is my toolkit! <span className={styles.hintSub}>(hover to see more)</span></span>
        <ul className={styles.group} aria-label="Tools">
          {toolGroups.map((g) => (
            <ToolGroup key={g.name} group={g} />
          ))}
        </ul>

        <span className={styles.divider} aria-hidden="true" />

        <ul className={styles.group} aria-label="Contact">
          {contactItems.map((it) => {
            const external = it.href?.startsWith("http");
            return (
              <li key={it.label} className={styles.contactSlot}>
                <a
                  href={it.href}
                  className={styles.icon}
                  aria-label={it.label}
                  target={external ? "_blank" : undefined}
                  rel={external ? "noreferrer" : undefined}
                >
                  {img(it)}
                  <span className={styles.label}>{it.label}</span>
                </a>
              </li>
            );
          })}
        </ul>
      </div>
    </nav>
  );
}
