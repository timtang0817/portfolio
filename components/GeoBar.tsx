"use client";

import { useEffect, useState } from "react";
import { profile } from "@/lib/content";
import styles from "./GeoBar.module.css";

/**
 * Live location / time / timezone / coordinates cluster.
 * Time + offset are computed client-side after mount to avoid hydration
 * mismatch; static parts render immediately.
 */
export function GeoBar({ className = "" }: { className?: string }) {
  const [time, setTime] = useState<string | null>(null);
  const [offset, setOffset] = useState<string>("");

  useEffect(() => {
    const update = () => {
      const d = new Date();
      setTime(
        new Intl.DateTimeFormat("en-US", {
          timeZone: profile.timezone,
          hour: "numeric",
          minute: "2-digit",
          hour12: true,
        }).format(d)
      );
      const parts = new Intl.DateTimeFormat("en-US", {
        timeZone: profile.timezone,
        timeZoneName: "shortOffset",
      }).formatToParts(d);
      setOffset(parts.find((p) => p.type === "timeZoneName")?.value ?? "GMT");
    };
    update();
    const id = setInterval(update, 30_000);
    return () => clearInterval(id);
  }, []);

  return (
    <div className={`${styles.geo} ${className}`}>
      <span className={styles.item}>
        <span className={styles.dot} aria-hidden="true" />
        {profile.place}
      </span>
      <span className={`${styles.item} ${styles.time}`} suppressHydrationWarning>
        {time ?? "—:—"}
      </span>
      <span className={`${styles.item} ${styles.offset}`} suppressHydrationWarning>
        {offset || "GMT"}
      </span>
      <span className={`${styles.item} ${styles.coords}`}>{profile.coords}</span>
    </div>
  );
}
