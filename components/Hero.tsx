"use client";

import { useEffect, useRef, useState } from "react";
import { projects, site } from "@/lib/content";
import { getGsap, prefersReducedMotion } from "@/lib/gsap";
import { useIsoLayoutEffect, useSectionMotion } from "@/lib/motion";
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
  const stageRef = useRef<HTMLDivElement>(null);
  const fanRef = useRef<HTMLDivElement>(null);
  const deckRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLButtonElement[]>([]);
  const progressRef = useRef<HTMLSpanElement>(null);
  const creditRef = useRef<HTMLParagraphElement>(null);
  const [active, setActive] = useState(0);
  const activeRef = useRef(0);
  const placedFor = useRef(0);
  const introDone = useRef(false);
  const visibleRef = useRef(true);
  const autoplayRef = useRef<gsap.core.Tween | null>(null);

  // Place the stack before paint so cards never flash in the wrong slot.
  useIsoLayoutEffect(() => {
    const { gsap } = getGsap();
    const slots = slotsForView();
    cardsRef.current.forEach((card, i) => {
      const slot = slots[(i - activeRef.current + projects.length) % projects.length];
      gsap.set(card, { x: slot.x, y: slot.y, z: slot.z, "--fog": slot.fog, opacity: 1 });
    });
  }, []);

  // Entrance, pointer tilt and scroll-driven parallax/fan. Skipped entirely for reduced motion.
  useSectionMotion(rootRef, ({ gsap, ScrollTrigger, root, mobile, fine }) => {
    const slots = slotsForView();
    const slotOf = (i: number) => (i - activeRef.current + projects.length) % projects.length;
    const q = (sel: string) => root.querySelectorAll(sel);

    if (!introDone.current) {
      const intro = gsap.timeline({ defaults: { ease: "power3.out" }, onComplete: () => (introDone.current = true) });
      intro.fromTo(`.${styles.sky}`, { scale: 1.14 }, { scale: 1, duration: 2.4, ease: "power2.out" }, 0);
      intro.fromTo(q(`.${styles.lineInner}`), { yPercent: 110 }, { yPercent: 0, duration: 0.9, stagger: 0.08 }, 0);
      intro.fromTo(
        q(`.${styles.lead}, .${styles.ctas}, .${styles.index}, .${styles.credit}, .${styles.name}, .${styles.loc}, .${styles.dots}`),
        { y: 18, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.7, stagger: 0.06, clearProps: "opacity,transform" },
        0.35,
      );
      // Back cards land first, the front card last.
      intro.fromTo(
        cardsRef.current,
        {
          z: (i: number) => slots[slotOf(i)].z - 900,
          x: (i: number) => slots[slotOf(i)].x + (mobile ? 50 : 110),
          opacity: 0,
        },
        {
          z: (i: number) => slots[slotOf(i)].z,
          x: (i: number) => slots[slotOf(i)].x,
          opacity: 1,
          duration: 1.2,
          ease: "expo.out",
          stagger: { each: 0.07, from: "end" },
        },
        0.15,
      );
    }

    // Scroll: the sky and stack drift at different speeds; on desktop the stack also fans open.
    const scrub = gsap.timeline({
      defaults: { ease: "none" },
      scrollTrigger: { trigger: root, start: "top top", end: "bottom top", scrub: true },
    });
    const from = { immediateRender: false };
    scrub.fromTo(`.${styles.sky}`, { y: 0 }, { y: mobile ? 30 : 50, ...from }, 0);
    scrub.fromTo(stageRef.current, { y: 0 }, { y: mobile ? 50 : 140, ...from }, 0);
    scrub.fromTo(`.${styles.title}`, { y: 0 }, { y: mobile ? -30 : -70, ...from }, 0);
    scrub.fromTo(q(`.${styles.lead}, .${styles.ctas}`), { y: 0, opacity: 1 }, { y: -30, opacity: 0, ...from }, 0);
    if (!mobile) {
      scrub.fromTo(fanRef.current, { rotationY: 0, scale: 1 }, { rotationY: -16, scale: 0.93, ...from }, 0);
    }

    // Autoplay only runs while the hero is on screen.
    const watch = ScrollTrigger.create({
      trigger: root,
      start: "top bottom",
      end: "bottom top",
      onToggle: (self) => {
        visibleRef.current = self.isActive;
        autoplayRef.current?.paused(!self.isActive);
      },
    });

    // Pointer tilt: fine pointers only, quickTo reuses one tween, rect is cached per hover.
    let cleanup: (() => void) | undefined;
    const stage = stageRef.current;
    const deck = deckRef.current;
    if (fine && stage && deck) {
      const rx = gsap.quickTo(deck, "rotationX", { duration: 0.6, ease: "power3.out" });
      const ry = gsap.quickTo(deck, "rotationY", { duration: 0.6, ease: "power3.out" });
      let rect = stage.getBoundingClientRect();
      const measure = () => (rect = stage.getBoundingClientRect());
      const onMove = (e: PointerEvent) => {
        ry(-26 + ((e.clientX - rect.left) / rect.width - 0.5) * 10);
        rx(6 + ((e.clientY - rect.top) / rect.height - 0.5) * -10);
      };
      const onLeave = () => {
        ry(-26);
        rx(6);
      };
      stage.addEventListener("pointerenter", measure);
      stage.addEventListener("pointermove", onMove);
      stage.addEventListener("pointerleave", onLeave);
      cleanup = () => {
        stage.removeEventListener("pointerenter", measure);
        stage.removeEventListener("pointermove", onMove);
        stage.removeEventListener("pointerleave", onLeave);
      };
    }

    return () => {
      cleanup?.();
      watch.kill();
    };
  });

  // Move the stack when the active card changes.
  useEffect(() => {
    activeRef.current = active;
    if (placedFor.current === active) return;
    placedFor.current = active;
    const { gsap } = getGsap();
    const slots = slotsForView();
    const reduce = prefersReducedMotion();
    cardsRef.current.forEach((card, i) => {
      const slot = slots[(i - active + projects.length) % projects.length];
      const to = { x: slot.x, y: slot.y, z: slot.z, "--fog": slot.fog, opacity: 1 };
      if (reduce) gsap.set(card, to);
      else gsap.to(card, { ...to, duration: 0.9, ease: "expo.out", overwrite: "auto" });
    });
    if (!reduce && creditRef.current) {
      gsap.fromTo(creditRef.current, { opacity: 0, y: 6 }, { opacity: 1, y: 0, duration: 0.5, ease: "power2.out", clearProps: "opacity,transform" });
    }
  }, [active]);

  // Autoplay progress bar; advances the stack every 5s, paused while off screen.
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
    tween.paused(!visibleRef.current);
    autoplayRef.current = tween;
    return () => {
      tween.kill();
      autoplayRef.current = null;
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

        <div className={styles.stage} ref={stageRef}>
          <div className={styles.fan} ref={fanRef}>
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
        <p className={styles.credit} ref={creditRef}>{current.heroCredit}</p>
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
