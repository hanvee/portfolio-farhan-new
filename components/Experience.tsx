"use client";

import { useEffect, useRef, useState } from "react";
import { experience, site, timelineEnd, timelineYears } from "@/lib/content";
import { getGsap, prefersReducedMotion } from "@/lib/gsap";
import styles from "./Experience.module.css";

function pct(n: number) {
  return `${(n / timelineEnd) * 100}%`;
}

export function Experience() {
  const rootRef = useRef<HTMLElement>(null);
  const [lit, setLit] = useState<string | null>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const { gsap } = getGsap();
    const reduce = prefersReducedMotion();

    const ctx = gsap.context(() => {
      if (reduce) return;
      gsap.fromTo(
        `.${styles.seg}`,
        { scaleX: 0 },
        {
          scaleX: 1,
          duration: 1.1,
          stagger: 0.12,
          ease: "power3.out",
          scrollTrigger: { trigger: `.${styles.span}`, start: "top 80%", once: true },
        },
      );
      gsap.fromTo(
        `.${styles.role}`,
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.85,
          stagger: 0.08,
          ease: "power3.out",
          scrollTrigger: { trigger: `.${styles.roles}`, start: "top 82%", once: true },
        },
      );
    }, root);

    return () => ctx.revert();
  }, []);

  return (
    <section id="experience" ref={rootRef}>
      <div className={styles.head}>
        <div>
          <p className={styles.kicker}>{site.experienceIntro.label}</p>
          <h2>{site.experienceIntro.heading}</h2>
        </div>
        <p>{site.experienceIntro.body}</p>
      </div>

      <div className={styles.exp}>
        <div className={styles.span} aria-hidden="true">
          <div className={styles.bar} />
          {experience
            .slice()
            .reverse()
            .map((role) => (
              <div
                key={role.id}
                className={`${styles.seg} ${role.current ? styles.segNow : ""}`}
                style={{
                  left: pct(role.barStart),
                  width: `calc(${pct(role.barEnd - role.barStart)} - 6px)`,
                }}
                onMouseEnter={() => setLit(role.id)}
                onMouseLeave={() => setLit(null)}
              >
                <b>{role.barLabel}</b>
              </div>
            ))}
          {timelineYears.map((y) => (
            <span key={y.year}>
              <span className={styles.tick} style={{ left: pct(y.at) }} />
              <span className={styles.yr} style={{ left: pct(y.at) }}>
                {y.year}
              </span>
            </span>
          ))}
        </div>

        <div className={styles.roles}>
          {experience.map((role) => (
            <article
              key={role.id}
              className={`${styles.role} ${role.current ? styles.cur : ""} ${lit === role.id ? styles.lit : ""}`}
              onMouseEnter={() => setLit(role.id)}
              onMouseLeave={() => setLit(null)}
            >
              <div className={styles.when}>
                <b>{role.when}</b>
                {role.dates}
                {role.place ? (
                  <>
                    <br />
                    {role.place}
                  </>
                ) : null}
                {role.current ? (
                  <>
                    <br />
                    <span className={styles.now}>Now</span>
                  </>
                ) : null}
              </div>
              <div>
                <h3>{role.title}</h3>
                <p className={styles.co}>{role.company}</p>
                <ul>
                  {role.bullets.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
              </div>
              <div className={styles.side}>
                {role.stat ? (
                  <>
                    <div className={styles.big}>{role.stat}</div>
                    <div className={styles.bl}>{role.statLabel}</div>
                  </>
                ) : null}
                {role.stack ? (
                  <div className={styles.stackl}>
                    <b>Tech stack</b>
                    {role.stack}
                  </div>
                ) : null}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
