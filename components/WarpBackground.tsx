"use client";

import { Warp } from "@paper-design/shaders-react";
import { useReducedMotion } from "framer-motion";
import styles from "./WarpBackground.module.css";

/**
 * Animated WebGL shader used as the hero backdrop.
 * Rendered behind the hero content; a scrim (in CSS) keeps text readable.
 * Honors prefers-reduced-motion by freezing the shader (speed 0).
 */
export function WarpBackground() {
  const reduce = useReducedMotion();

  return (
    <div className={styles.wrap} aria-hidden="true">
      <Warp
        style={{ height: "100%", width: "100%" }}
        proportion={0.45}
        softness={1}
        distortion={0.25}
        swirl={0.8}
        swirlIterations={10}
        shape="checks"
        shapeScale={0.1}
        scale={1}
        rotation={0}
        speed={reduce ? 0 : 0.28}
        colors={[
          "hsl(200, 90%, 12%)",
          "hsl(170, 80%, 55%)",
          "hsl(185, 85%, 22%)",
          "hsl(165, 90%, 62%)",
        ]}
      />
      <div className={styles.blur} />
      <div className={styles.scrim} />
      <div className={styles.grain} />
    </div>
  );
}
