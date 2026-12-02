"use client";

import { useRef, useState } from "react";
import { experience, site, timelineEnd, timelineYears } from "@/lib/content";
import { revealHead, useSectionMotion } from "@/lib/motion";
import { Words } from "@/components/Words";
import styles from "./Experience.module.css";

function pct(n: number) {
  return `${(n / timelineEnd) * 100}%`;
}

export function Experience() {
  const rootRef = useRef<HTMLElement>(null);
  const [lit, setLit] = useState<string | null>(null);

  useSectionMotion(rootRef, ({ gsap, root, mobile }) => {
    revealHead({ gsap, mobile }, root.querySelector(`.${styles.head}`));

    // Timeline: rail draws in, role bars grow from the left, labels and years follow.
    const tl = gsap.timeline({
      defaults: { ease: "power3.out" },
      scrollTrigger: { trigger: root.querySelector(`.${styles.span}`), start: "top 88%", once: true },
    });
    tl.fromTo(`.${styles.bar}`, { scaleX: 0, transformOrigin: "0% 50%" }, { scaleX: 1, duration: 1, clearProps: "transform" }, 0);
    tl.fromTo(`.${styles.seg}`, { scaleX: 0 }, { scaleX: 1, duration: 1.1, stagger: 0.12, clearProps: "transform" }, 0.1);
    tl.fromTo(`.${styles.seg} b`, { opacity: 0 }, { opacity: 1, duration: 0.6, stagger: 0.12, clearProps: "opacity" }, 0.6);
    tl.fromTo(
      `.${styles.tick}, .${styles.yr}`,
      { opacity: 0 },
      { opacity: 1, duration: 0.6, stagger: 0.04, clearProps: "opacity" },
      0.4,
    );

    // Each role reveals on its own when it reaches the viewport, not all at once.
    root.querySelectorAll<HTMLElement>(`.${styles.role}`).forEach((role) => {
      const card = gsap.timeline({
        defaults: { ease: "power3.out" },
        scrollTrigger: { trigger: role, start: "top 88%", once: true },
      });
      card.fromTo(role, { y: mobile ? 28 : 48, opacity: 0 }, { y: 0, opacity: 1, duration: 0.9, clearProps: "opacity,transform" }, 0);
      card.fromTo(
        role.querySelectorAll(":scope > div"),
        { y: 18, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.7, stagger: 0.09, clearProps: "opacity,transform" },
        0.12,
      );
      card.fromTo(
        role.querySelectorAll("li"),
        { x: -14, opacity: 0 },
        { x: 0, opacity: 1, duration: 0.6, stagger: 0.08, clearProps: "opacity,transform" },
        0.3,
      );
    });
  });

  return (
    <section id="experience" ref={rootRef}>
      <div className={styles.head}>
        <div>
          <p className={styles.kicker}>{site.experienceIntro.label}</p>
          <h2>
            <Words text={site.experienceIntro.heading} />
          </h2>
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
