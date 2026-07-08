"use client";

import { useEffect, useState } from "react";
import styles from "./CaseNav.module.css";

export type CaseSection = { id: string; label: string };

export function CaseNav({ items }: { items: CaseSection[] }) {
  const [active, setActive] = useState<string>(items[0]?.id ?? "");
  const [showTop, setShowTop] = useState(false);

  // Scroll-spy: the section crossing a thin band near the top is "active".
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { rootMargin: "-38% 0px -55% 0px", threshold: 0 }
    );
    items.forEach((it) => {
      const el = document.getElementById(it.id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, [items]);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 700);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const go = (e: React.MouseEvent, id: string) => {
    e.preventDefault();
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
      history.replaceState(null, "", `#${id}`);
    }
  };

  const toTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  return (
    <>
      <nav className={styles.nav} aria-label="On this page">
        <ul className={styles.list}>
          {items.map((it) => {
            const isActive = active === it.id;
            return (
              <li key={it.id}>
                <a
                  href={`#${it.id}`}
                  onClick={(e) => go(e, it.id)}
                  className={`${styles.link} ${isActive ? styles.active : ""}`}
                  aria-current={isActive ? "true" : undefined}
                >
                  <span className={styles.hook} aria-hidden="true">
                    ↳
                  </span>
                  <span className={styles.label}>{it.label}</span>
                </a>
              </li>
            );
          })}
        </ul>
      </nav>

      <button
        type="button"
        onClick={toTop}
        className={`${styles.toTop} ${showTop ? styles.toTopVisible : ""}`}
        aria-label="Back to top"
      >
        ↑
      </button>
    </>
  );
}
