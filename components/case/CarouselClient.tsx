"use client";

import { useState, type ReactNode } from "react";
import s from "./visuals.module.css";

export function CarouselClient({
  title,
  slides,
}: {
  title?: string;
  slides: { src: string; alt: string; label: string; caption: ReactNode }[];
}) {
  const [i, setI] = useState(0);
  const n = slides.length;
  const go = (d: number) => setI((v) => (v + d + n) % n);
  const cur = slides[i];
  return (
    <figure
      className={s.carousel}
      aria-roledescription="carousel"
      aria-label={title ?? "Image carousel"}
      onKeyDown={(e) => {
        if (e.key === "ArrowLeft") go(-1);
        if (e.key === "ArrowRight") go(1);
      }}
    >
      <div className={s.carHead}>
        {title && <span className={s.carTitle}>{title}</span>}
        <ol className={s.carTabs}>
          {slides.map((sl, k) => (
            <li key={sl.src}>
              <button
                type="button"
                className={k === i ? s.carTabOn : ""}
                aria-current={k === i ? "step" : undefined}
                onClick={() => setI(k)}
              >
                <span>{k + 1}</span> {sl.label}
              </button>
            </li>
          ))}
        </ol>
      </div>
      <div className={s.carStage}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img key={cur.src} src={cur.src} alt={cur.alt} className={s.carImg} />
        <button type="button" className={`${s.carBtn} ${s.carPrev}`} onClick={() => go(-1)} aria-label="Previous image">
          ←
        </button>
        <button type="button" className={`${s.carBtn} ${s.carNext}`} onClick={() => go(1)} aria-label="Next image">
          →
        </button>
      </div>
      <figcaption className={s.carCaption} aria-live="polite">
        <span className={s.carCount}>
          {i + 1} / {n}
        </span>
        {cur.caption}
      </figcaption>
    </figure>
  );
}
