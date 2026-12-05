"use client";

import { useRef } from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { contactItems, toolGroups, type DockItem } from "@/lib/desktop";
import styles from "./Dock.module.css";

const BASE = 50; // px, resting icon size
const MAX = 74; // px, size right under the pointer
const RANGE = 150; // px, how far the magnification reaches

function DockIcon({
  item,
  mouseX,
  magnify,
}: {
  item: DockItem;
  mouseX: MotionValue<number>;
  magnify: boolean;
}) {
  const ref = useRef<HTMLElement>(null);

  const distance = useTransform(mouseX, (x) => {
    const r = ref.current?.getBoundingClientRect();
    if (!r || x === Infinity) return RANGE + 1;
    return x - (r.left + r.width / 2);
  });
  const target = useTransform(distance, [-RANGE, 0, RANGE], [BASE, MAX, BASE]);
  const size = useSpring(target, { mass: 0.1, stiffness: 170, damping: 14 });

  const style = magnify ? { width: size, height: size } : undefined;
  const img = (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={item.icon} alt="" className={styles.img} draggable={false} />
  );
  const label = <span className={styles.label}>{item.label}</span>;

  if (item.href) {
    const external = item.href.startsWith("http");
    return (
      <motion.a
        ref={ref as React.Ref<HTMLAnchorElement>}
        href={item.href}
        className={styles.icon}
        style={style}
        aria-label={item.label}
        target={external ? "_blank" : undefined}
        rel={external ? "noreferrer" : undefined}
      >
        {img}
        {label}
      </motion.a>
    );
  }
  return (
    <motion.li
      ref={ref as React.Ref<HTMLLIElement>}
      className={styles.icon}
      style={style}
      tabIndex={0}
      aria-label={item.label}
    >
      {img}
      {label}
    </motion.li>
  );
}

export function Dock() {
  const mouseX = useMotionValue(Infinity);
  const reduce = useReducedMotion();
  const magnify = !reduce;

  return (
    <nav className={styles.wrap} aria-label="Tools and contact">
      <motion.div
        className={styles.dock}
        onMouseMove={(e) => mouseX.set(e.clientX)}
        onMouseLeave={() => mouseX.set(Infinity)}
      >
        {toolGroups.map((g) => (
          <ul key={g.name} className={`${styles.group} ${styles.tools}`} aria-label={g.name}>
            {g.items.map((it) => (
              <DockIcon key={it.label} item={it} mouseX={mouseX} magnify={magnify} />
            ))}
          </ul>
        ))}

        <span className={styles.divider} aria-hidden="true" />

        <ul className={styles.group} aria-label="Contact">
          {contactItems.map((it) => (
            <li key={it.label} className={styles.contactSlot}>
              <DockIcon item={it} mouseX={mouseX} magnify={magnify} />
            </li>
          ))}
        </ul>
      </motion.div>
    </nav>
  );
}
