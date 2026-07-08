import styles from "./Marquee.module.css";

/**
 * Infinite horizontal marquee. Two identical groups translated -50% give a
 * seamless loop; honors prefers-reduced-motion (freezes) via CSS.
 */
export function Marquee({
  text,
  href,
  separator = "✦",
  repeat = 5,
}: {
  text: string;
  href?: string;
  separator?: string;
  repeat?: number;
}) {
  const group = (
    <div className={styles.group}>
      {Array.from({ length: repeat }).map((_, i) => (
        <span className={styles.item} key={i}>
          {text}
          <span className={styles.sep} aria-hidden="true">
            {separator}
          </span>
        </span>
      ))}
    </div>
  );

  const inner = (
    <div className={styles.track} aria-hidden="true">
      {group}
      {group}
    </div>
  );

  return href ? (
    <a className={styles.marquee} href={href} aria-label={text}>
      {inner}
    </a>
  ) : (
    <div className={styles.marquee}>{inner}</div>
  );
}
