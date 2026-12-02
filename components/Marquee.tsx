"use client";

import { useRef } from "react";
import { site } from "@/lib/content";
import { useSectionMotion } from "@/lib/motion";
import styles from "./Marquee.module.css";

export function Marquee() {
  const bandRef = useRef<HTMLDivElement>(null);
  const rowRef = useRef<HTMLDivElement>(null);

  // One looping tween instead of a per-frame loop. It only runs while the band is on screen,
  // and scroll speed/direction nudge its timeScale.
  useSectionMotion(bandRef, ({ gsap, ScrollTrigger, root, mobile }) => {
    const row = rowRef.current;
    if (!row) return;

    const duration = mobile ? 22 : 38;
    const loop = gsap.to(row, { xPercent: -50, duration, ease: "none", repeat: -1 });
    // Start many laps in so scrolling up can run the loop backwards without hitting time 0.
    loop.totalTime(duration * 50).pause();

    ScrollTrigger.create({
      trigger: root,
      start: "top bottom",
      end: "bottom top",
      onToggle: (self) => (self.isActive ? loop.play() : loop.pause()),
      onUpdate: (self) => {
        const boost = Math.min(3.5, Math.abs(self.getVelocity()) / 500);
        const dir = self.direction;
        gsap.to(loop, {
          timeScale: dir * (1 + boost),
          duration: 0.25,
          overwrite: true,
          onComplete: () => {
            gsap.to(loop, { timeScale: dir, duration: 1.2, ease: "power2.out", overwrite: true });
          },
        });
      },
    });
  });

  const items = [...site.marquee, ...site.marquee];

  return (
    <div className={styles.band} aria-hidden="true" ref={bandRef}>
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
