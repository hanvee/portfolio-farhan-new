"use client";

import { useEffect, useRef } from "react";
import { site } from "@/lib/content";
import { getGsap, prefersReducedMotion } from "@/lib/gsap";
import { getLenis } from "./SmoothScroll";
import styles from "./Marquee.module.css";

export function Marquee() {
  const rowRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const row = rowRef.current;
    if (!row) return;
    const { gsap } = getGsap();
    const reduce = prefersReducedMotion();
    let x = 0;
    let base = reduce ? 0 : 0.6;
    let dir = 1;
    let raf = 0;

    const tick = () => {
      const lenis = getLenis();
      if (lenis && !reduce) {
        const v = lenis.velocity;
        dir = v > 0.4 ? 1 : v < -0.4 ? -1 : dir;
        base = 0.55 + Math.min(2.2, Math.abs(v) * 0.08);
      }
      const width = row.scrollWidth / 2;
      x -= base * dir;
      if (x <= -width) x += width;
      if (x > 0) x -= width;
      gsap.set(row, { x });
      raf = requestAnimationFrame(tick);
    };

    if (!reduce) raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  const items = [...site.marquee, ...site.marquee];

  return (
    <div className={styles.band} aria-hidden="true">
      <div className={styles.row} ref={rowRef}>
        {items.map((text, i) => (
          <span className={styles.item} key={`${text}-${i}`}>
            {text}
            <span className={styles.sep} />
          </span>
        ))}
      </div>
    </div>
  );
}
