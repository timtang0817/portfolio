"use client";

import { profile } from "@/lib/content";
import { Marquee } from "./Marquee";
import { GeoBar } from "./GeoBar";
import styles from "./Footer.module.css";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "Work", href: "/#work" },
  { label: "About", href: "/#about" },
  { label: "Resume", href: profile.resume },
];

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className={styles.footer} id="contact">
      <div className={`shell ${styles.top}`}>
        <div className={styles.col}>
          <span className={styles.colLabel}>(Follow)</span>
          <ul className={styles.list}>
            {profile.socials.map((s) => (
              <li key={s.label}>
                <a
                  href={s.href}
                  className={styles.bigLink}
                  target={s.href.startsWith("http") ? "_blank" : undefined}
                  rel={s.href.startsWith("http") ? "noreferrer" : undefined}
                >
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <a href="#top" className={styles.toTop}>
          Back to top
        </a>

        <div className={`${styles.col} ${styles.right}`}>
          <span className={styles.colLabel}>(Navigation)</span>
          <ul className={styles.list}>
            {navLinks.map((l) => {
              const external = l.href.startsWith("http");
              return (
                <li key={l.label}>
                  <a
                    href={l.href}
                    className={styles.bigLink}
                    target={external ? "_blank" : undefined}
                    rel={external ? "noreferrer" : undefined}
                  >
                    {l.label}
                  </a>
                </li>
              );
            })}
          </ul>
        </div>
      </div>

      <Marquee text="Let’s talk" href={`mailto:${profile.email}`} />

      <div className={`shell ${styles.bottom}`}>
        <GeoBar />
        <span className={styles.copy}>
          © {year} {profile.name} · All rights reserved
        </span>
      </div>
    </footer>
  );
}
