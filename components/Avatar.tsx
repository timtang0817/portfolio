"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./Avatar.module.css";

export function Avatar({
  src,
  alt,
  size = 46,
  initials = "TT",
  status = false,
  objectPosition = "center 30%",
  zoom = 1,
}: {
  src: string;
  alt: string;
  size?: number;
  initials?: string;
  status?: boolean;
  objectPosition?: string;
  /** Scale the photo up to enlarge the subject inside the circle. */
  zoom?: number;
}) {
  const [failed, setFailed] = useState(false);
  const imgRef = useRef<HTMLImageElement>(null);

  // Catch images that 404'd before hydration attached the onError handler.
  useEffect(() => {
    const img = imgRef.current;
    if (img && img.complete && img.naturalWidth === 0) setFailed(true);
  }, []);

  return (
    <span className={styles.avatar} style={{ width: size, height: size }}>
      <span className={styles.ring}>
        {failed ? (
          <span className={styles.initials}>{initials}</span>
        ) : (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            ref={imgRef}
            src={src}
            alt={alt}
            className={styles.img}
            style={{
              objectPosition,
              transform: zoom !== 1 ? `scale(${zoom})` : undefined,
              transformOrigin: objectPosition,
            }}
            onError={() => setFailed(true)}
            loading="eager"
            decoding="async"
          />
        )}
      </span>
      {status && (
        <span className={styles.status} aria-hidden="true">
          <span className={styles.statusDot} />
        </span>
      )}
    </span>
  );
}
