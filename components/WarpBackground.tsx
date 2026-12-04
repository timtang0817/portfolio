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
        speed={reduce ? 0 : 0.22}
        colors={[
          "hsl(0, 0%, 7%)",
          "hsl(0, 0%, 44%)",
          "hsl(0, 0%, 15%)",
          "hsl(0, 0%, 56%)",
        ]}
      />
      <div className={styles.blur} />
      <div className={styles.scrim} />
      <div className={styles.grain} />
    </div>
  );
}
