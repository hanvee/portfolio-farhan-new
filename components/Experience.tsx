"use client";

import { useEffect, useRef } from "react";
import { experience } from "@/lib/content";
import { getGsap, prefersReducedMotion } from "@/lib/gsap";
import { Reveal } from "./Reveal";
import styles from "./Experience.module.css";

export function Experience() {
  const rootRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const { gsap, ScrollTrigger } = getGsap();
    if (prefersReducedMotion()) {
      gsap.set(`.${styles.lineFill}`, { scaleY: 1 });
      gsap.set(`.${styles.item}`, { opacity: 1, y: 0 });
      return;
    }

    const ctx = gsap.context(() => {
      gsap.fromTo(
        `.${styles.lineFill}`,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: "none",
          scrollTrigger: {
            trigger: `.${styles.timeline}`,
            start: "top 70%",
            end: "bottom 30%",
            scrub: true,
          },
        },
      );

      gsap.utils.toArray<HTMLElement>(`.${styles.item}`).forEach((item) => {
        gsap.fromTo(
          item,
          { y: 40, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.85,
            ease: "power3.out",
            scrollTrigger: {
              trigger: item,
              start: "top 85%",
              once: true,
            },
          },
        );
      });
    }, root);

    return () => {
      ctx.revert();
      ScrollTrigger.refresh();
    };
  }, []);

  return (
    <section className={`section ${styles.experience}`} id="experience" ref={rootRef}>
      <div className="container">
        <Reveal>
          <p className="section-label">Experience</p>
          <h2 className="section-title">Where I&apos;ve been building.</h2>
        </Reveal>

        <div className={styles.timeline}>
          <div className={styles.line} aria-hidden="true">
            <span className={styles.lineFill} />
          </div>

          {experience.map((job) => (
            <article key={`${job.company}-${job.date}`} className={styles.item}>
              <div className={styles.dot} aria-hidden="true" />
              <div className={styles.content}>
                <div className={styles.meta}>
                  <h3>{job.role}</h3>
                  <span>{job.date}</span>
                </div>
                <p className={styles.company}>{job.company}</p>
                <p className={styles.desc}>{job.description}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
