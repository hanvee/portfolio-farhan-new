"use client";

import { useEffect, useRef, useState } from "react";
import { site, skillLayers, stats } from "@/lib/content";
import { getGsap, prefersReducedMotion } from "@/lib/gsap";
import styles from "./About.module.css";

export function About() {
  const rootRef = useRef<HTMLElement>(null);
  const passRef = useRef<HTMLDivElement>(null);
  const [flipped, setFlipped] = useState(false);
  const [hot, setHot] = useState(0);

  useEffect(() => {
    const root = rootRef.current;
    const pass = passRef.current;
    if (!root || !pass) return;
    const { gsap } = getGsap();
    const reduce = prefersReducedMotion();

    const ctx = gsap.context(() => {
      if (reduce) return;
      const layers = root.querySelectorAll(`.${styles.lay}`);
      layers.forEach((layer, i) => {
        gsap.fromTo(
          layer,
          { y: 0 },
          {
            y: 0,
            duration: 0.9,
            scrollTrigger: { trigger: `.${styles.scene}`, start: "top 75%", once: true },
          },
        );
        // spread is handled by CSS top; just fade/rise the stack
        void i;
      });
      gsap.fromTo(
        `.${styles.passw}`,
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.9,
          ease: "power3.out",
          scrollTrigger: { trigger: `.${styles.scene}`, start: "top 80%", once: true },
        },
      );
    }, root);

    const onMove = (e: PointerEvent) => {
      if (reduce) return;
      const r = pass.getBoundingClientRect();
      const dx = ((e.clientX - r.left) / r.width - 0.5) * 20;
      const dy = ((e.clientY - r.top) / r.height - 0.5) * -20;
      gsap.to(pass, {
        rotateY: (flipped ? 180 : 16) + dx,
        rotateX: 4 + dy,
        duration: 0.45,
        ease: "power3.out",
        overwrite: "auto",
      });
    };
    const onLeave = () => {
      gsap.to(pass, {
        rotateY: flipped ? 180 : 16,
        rotateX: 4,
        duration: 0.6,
        ease: "power3.out",
      });
    };
    if (!reduce) {
      pass.addEventListener("pointermove", onMove);
      pass.addEventListener("pointerleave", onLeave);
    }

    return () => {
      ctx.revert();
      pass.removeEventListener("pointermove", onMove);
      pass.removeEventListener("pointerleave", onLeave);
    };
  }, [flipped]);

  useEffect(() => {
    const { gsap } = getGsap();
    const pass = passRef.current;
    if (!pass) return;
    if (prefersReducedMotion()) {
      gsap.set(pass, { rotateY: flipped ? 180 : 16, rotateX: 4 });
      return;
    }
    gsap.to(pass, { rotateY: flipped ? 180 : 16, rotateX: 4, duration: 0.6, ease: "power3.inOut" });
  }, [flipped]);

  return (
    <section id="about" ref={rootRef}>
      <div className={styles.head}>
        <div>
          <p className={styles.kicker}>About</p>
          <h2>{site.aboutHeading}</h2>
        </div>
        <p>{site.aboutBody}</p>
      </div>

      <div className={styles.scene}>
        <div className={styles.bg} aria-hidden="true" />
        <div className={styles.passw}>
          <div
            className={styles.pass}
            ref={passRef}
            role="button"
            tabIndex={0}
            aria-pressed={flipped}
            onClick={() => setFlipped((v) => !v)}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                setFlipped((v) => !v);
              }
            }}
          >
            <div className={`${styles.face} ${styles.front}`}>
              <div className={styles.top}>
                <span className={styles.mark}>{site.shortName}</span>
                <span>{site.location}</span>
              </div>
              <div className={site.photo ? styles.photo : styles.photoEmpty}>
                {site.photo ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={site.photo} alt={`${site.name}`} />
                ) : (
                  <div>
                    Photo slot
                    <small>Farhan&apos;s own photo goes here</small>
                  </div>
                )}
              </div>
              <div className={styles.nm}>{site.name}</div>
              <div className={styles.rl}>{site.role}</div>
              <div className={styles.edu}>
                {site.education.school}
                <span>{site.education.extra}</span>
              </div>
            </div>
            <div className={`${styles.face} ${styles.back}`}>
              <p>{site.passBack}</p>
            </div>
          </div>
          <p className={styles.flip}>
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true">
              <path d="M2.5 8a5.5 5.5 0 0 1 9.6-3.6M13.5 8a5.5 5.5 0 0 1-9.6 3.6M12.5 1.8v2.8H9.7M3.5 14.2v-2.8h2.8" />
            </svg>
            Tap to flip
          </p>
        </div>

        <div className={styles.stk}>
          <div className={styles.iso} aria-hidden="true">
            <div className={styles.layers}>
              {skillLayers.map((layer, i) => (
                <div
                  key={layer.name}
                  className={`${styles.lay} ${hot === i ? styles.layHot : ""}`}
                  style={{ top: `${i * 92 - 40}px`, transform: `rotateX(60deg) rotateZ(-40deg) translateZ(${-i * 4}px)` }}
                />
              ))}
            </div>
          </div>
          <div className={styles.legend}>
            {skillLayers.map((layer, i) => (
              <div
                key={layer.name}
                className={`${styles.lg} ${hot === i ? styles.lgHot : ""}`}
                style={{ top: `${i * 92 + 70}px` }}
                onMouseEnter={() => setHot(i)}
              >
                <h4>{layer.name}</h4>
                <p>{layer.items}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className={styles.stats}>
        {stats.map((stat) => (
          <div className={styles.stat} key={stat.label}>
            <b>{stat.value}</b>
            <span>{stat.label}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
