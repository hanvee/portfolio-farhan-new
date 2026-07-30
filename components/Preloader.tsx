"use client";

import { useEffect, useRef, useState } from "react";
import { getGsap, prefersReducedMotion } from "@/lib/gsap";
import { site } from "@/lib/content";
import styles from "./Preloader.module.css";

type PreloaderProps = {
  onComplete: () => void;
};

export function Preloader({ onComplete }: PreloaderProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (prefersReducedMotion()) {
      onComplete();
      setDone(true);
      return;
    }

    const { gsap } = getGsap();
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        onComplete: () => {
          setDone(true);
          onComplete();
        },
      });

      tl.fromTo(
        `.${styles.mark}`,
        { y: 40, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.7, ease: "power3.out" },
      )
        .fromTo(
          `.${styles.barFill}`,
          { scaleX: 0 },
          { scaleX: 1, duration: 1.1, ease: "power2.inOut" },
          "-=0.2",
        )
        .to(`.${styles.inner}`, {
          y: -40,
          opacity: 0,
          duration: 0.45,
          ease: "power2.in",
        })
        .to(rootRef.current, {
          yPercent: -100,
          duration: 0.8,
          ease: "power4.inOut",
        });
    }, rootRef);

    return () => ctx.revert();
  }, [onComplete]);

  if (done) return null;

  return (
    <div className={styles.root} ref={rootRef} aria-hidden="true">
      <div className={styles.inner}>
        <span className={styles.mark}>{site.shortName}</span>
        <div className={styles.bar}>
          <span className={styles.barFill} />
        </div>
      </div>
    </div>
  );
}
