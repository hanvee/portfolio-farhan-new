"use client";

import { useEffect, useRef, useState } from "react";
import { projects, site } from "@/lib/content";
import { getGsap, prefersReducedMotion } from "@/lib/gsap";
import styles from "./Hero.module.css";

const SLOTS = [
  { x: 0, y: 190, z: 150, fog: 0 },
  { x: 112, y: 156, z: 10, fog: 0.14 },
  { x: 214, y: 122, z: -130, fog: 0.28 },
  { x: 308, y: 90, z: -270, fog: 0.4 },
  { x: 396, y: 60, z: -400, fog: 0.52 },
];

const MOBILE_SLOTS = [
  { x: 36, y: 58, z: 90, fog: 0 },
  { x: 150, y: 28, z: -60, fog: 0.22 },
  { x: 256, y: 4, z: -210, fog: 0.4 },
  { x: 350, y: -16, z: -340, fog: 0.55 },
  { x: 430, y: -32, z: -460, fog: 0.68 },
];

function isMobile() {
  return window.matchMedia("(max-width: 800px)").matches;
}

function slotsForView() {
  return isMobile() ? MOBILE_SLOTS : SLOTS;
}

export function Hero() {
  const rootRef = useRef<HTMLElement>(null);
  const deckRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLButtonElement[]>([]);
  const progressRef = useRef<HTMLSpanElement>(null);
  const [active, setActive] = useState(0);
  const activeRef = useRef(0);
  const reduce = useRef(false);

  useEffect(() => {
    reduce.current = prefersReducedMotion();
    const { gsap } = getGsap();
    const root = rootRef.current;
    if (!root) return;

    const slots = slotsForView();
    cardsRef.current.forEach((card, i) => {
      const slotIndex = (i - activeRef.current + projects.length) % projects.length;
      const slot = slots[slotIndex];
      gsap.set(card, {
        x: slot.x,
        y: slot.y,
        z: slot.z,
        "--fog": slot.fog,
        opacity: 1,
      });
    });

    if (reduce.current) return;

    const lines = root.querySelectorAll(`.${styles.lineInner}`);
    const intro = gsap.timeline({ defaults: { ease: "power3.out" } });
    intro.fromTo(lines, { yPercent: 110 }, { yPercent: 0, duration: 0.9, stagger: 0.08 }, 0);
    intro.fromTo(
      `.${styles.lead}, .${styles.ctas}, .${styles.index}, .${styles.credit}, .${styles.name}, .${styles.loc}, .${styles.dots}`,
      { y: 18, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.7, stagger: 0.06 },
      0.35,
    );
    intro.fromTo(
      cardsRef.current,
      { z: (i) => slots[(i - activeRef.current + projects.length) % projects.length].z - 800, opacity: 0 },
      { z: (i) => slots[(i - activeRef.current + projects.length) % projects.length].z, opacity: 1, duration: 1.1, stagger: 0.06, ease: "expo.out" },
      0.2,
    );

    const onMove = (e: PointerEvent) => {
      const stage = deckRef.current?.parentElement;
      if (!stage) return;
      const r = stage.getBoundingClientRect();
      const dx = ((e.clientX - r.left) / r.width - 0.5) * 10;
      const dy = ((e.clientY - r.top) / r.height - 0.5) * -10;
      gsap.to(deckRef.current, {
        rotateY: -26 + dx,
        rotateX: 6 + dy,
        duration: 0.6,
        ease: "power3.out",
        overwrite: "auto",
      });
    };
    const onLeave = () => {
      gsap.to(deckRef.current, { rotateY: -26, rotateX: 6, duration: 0.8, ease: "power3.out" });
    };
    const stage = deckRef.current?.parentElement;
    stage?.addEventListener("pointermove", onMove);
    stage?.addEventListener("pointerleave", onLeave);

    const onScroll = () => {
      const y = window.scrollY;
      gsap.set(deckRef.current, { y: y * 0.15 });
      gsap.set(root.querySelector(`.${styles.sky}`), { y: y * 0.08 });
    };
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      intro.kill();
      stage?.removeEventListener("pointermove", onMove);
      stage?.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  useEffect(() => {
    activeRef.current = active;
    const { gsap } = getGsap();
    const slots = slotsForView();
    if (reduce.current) {
      cardsRef.current.forEach((card, i) => {
        const slotIndex = (i - active + projects.length) % projects.length;
        const slot = slots[slotIndex];
        gsap.set(card, { x: slot.x, y: slot.y, z: slot.z, "--fog": slot.fog, opacity: 1 });
      });
      return;
    }
    cardsRef.current.forEach((card, i) => {
      const slotIndex = (i - active + projects.length) % projects.length;
      const slot = slots[slotIndex];
      gsap.to(card, {
        x: slot.x,
        y: slot.y,
        z: slot.z,
        "--fog": slot.fog,
        opacity: 1,
        duration: 0.9,
        ease: "expo.out",
        overwrite: "auto",
      });
    });
  }, [active]);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    const { gsap } = getGsap();
    const bar = progressRef.current;
    if (!bar) return;
    const tween = gsap.fromTo(
      bar,
      { width: "0%" },
      {
        width: "100%",
        duration: 5,
        ease: "none",
        onComplete: () => setActive((n) => (n + 1) % projects.length),
      },
    );
    return () => {
      tween.kill();
    };
  }, [active]);

  const current = projects[active];
  const titleLines = ["Software that", "runs the", "whole business."];

  return (
    <section className={styles.hero} id="home" ref={rootRef}>
      <div className={styles.frame}>
        <div className={styles.sky} aria-hidden="true" />
        <div className={styles.grain} aria-hidden="true" />
        <p className={styles.name}>{site.name}</p>
        <p className={styles.loc}>{site.locationShort}</p>
        <h1 className={styles.title}>
          {titleLines.map((line) => (
            <span className={styles.line} key={line}>
              <span className={styles.lineInner}>{line}</span>
            </span>
          ))}
        </h1>

        <div className={styles.stage}>
          <div className={styles.deck} ref={deckRef}>
            {projects.map((project, i) => {
              const slotIndex = (i - active + projects.length) % projects.length;
              return (
                <button
                  type="button"
                  key={project.id}
                  className={`${styles.card} ${slotIndex === 0 ? styles.cardFront : ""}`}
                  ref={(el) => {
                    if (el) cardsRef.current[i] = el;
                  }}
                  onClick={() => setActive(i)}
                  aria-label={`Show ${project.cardTitle}`}
                  style={{ zIndex: 10 - slotIndex }}
                >
                  <div
                    className={styles.vis}
                    style={{ backgroundImage: `url(${project.objectImage})` }}
                    aria-hidden="true"
                  />
                  <div className={styles.fog} aria-hidden="true" />
                  <div className={styles.cardMeta}>
                    <i>{String(i + 1).padStart(2, "0")}</i>
                    {project.cardMeta}
                  </div>
                  <div className={styles.cardTitle}>{project.cardTitle}</div>
                  <div className={styles.cardPitch}>{project.cardPitch}</div>
                </button>
              );
            })}
          </div>
        </div>

        <p className={styles.lead}>
          <b>{site.leadBold}</b> {site.lead}
        </p>
        <div className={styles.ctas}>
          <a href={`mailto:${site.email}`} className="btn btn-light">
            Email me
          </a>
          <a href="#work" className="btn btn-glass">
            See the work <span aria-hidden="true">↓</span>
          </a>
        </div>
        <div className={styles.rule} />
        <div className={styles.index}>
          {projects.map((project, i) => (
            <button
              type="button"
              key={project.id}
              className={`${styles.indexBtn} ${i === active ? styles.indexOn : ""}`}
              onClick={() => setActive(i)}
            >
              {i === active ? (
                <span className={styles.progress} aria-hidden="true">
                  <span ref={progressRef} />
                </span>
              ) : null}
              <i>{String(i + 1).padStart(2, "0")}</i>
              {project.cardTitle}
            </button>
          ))}
        </div>
        <p className={styles.credit}>{current.heroCredit}</p>
        <div className={styles.dots}>
          {projects.map((project, i) => (
            <button
              key={project.id}
              type="button"
              className={`${styles.dot} ${i === active ? styles.dotOn : ""}`}
              aria-label={project.cardTitle}
              onClick={() => setActive(i)}
            />
          ))}
          <span className={styles.dotsLabel}>
            {String(active + 1).padStart(2, "0")} / {String(projects.length).padStart(2, "0")} · {current.cardTitle}
          </span>
        </div>
      </div>
    </section>
  );
}
