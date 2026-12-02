"use client";

import { useEffect, useRef, useState } from "react";
import { site, skillLayers, stats } from "@/lib/content";
import { getGsap, prefersReducedMotion } from "@/lib/gsap";
import { revealHead, useSectionMotion } from "@/lib/motion";
import { Words } from "@/components/Words";
import styles from "./About.module.css";

export function About() {
  const rootRef = useRef<HTMLElement>(null);
  const passRef = useRef<HTMLDivElement>(null);
  const [flipped, setFlipped] = useState(false);
  const [hot, setHot] = useState(0);

  // Reveals and scroll-linked motion. Nothing here touches the pass rotation, which is owned by the effects below.
  useSectionMotion(rootRef, ({ gsap, root, mobile }) => {
    revealHead({ gsap, mobile }, root.querySelector(`.${styles.head}`));

    const scene = root.querySelector(`.${styles.scene}`);
    const wraps = root.querySelectorAll(`.${styles.layWrap}`);
    const legend = root.querySelectorAll(`.${styles.lg}`);

    gsap.fromTo(
      `.${styles.passw}`,
      { y: mobile ? 28 : 56, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 1,
        ease: "power3.out",
        clearProps: "opacity,transform",
        scrollTrigger: { trigger: scene, start: "top 80%", once: true },
      },
    );

    if (mobile) {
      // Lighter on phones: one play-once reveal, no scrub.
      const tl = gsap.timeline({
        defaults: { ease: "power3.out" },
        scrollTrigger: { trigger: root.querySelector(`.${styles.iso}`), start: "top 85%", once: true },
      });
      tl.fromTo(wraps, { y: 40, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8, stagger: 0.08, clearProps: "opacity,transform" }, 0);
      tl.fromTo(legend, { y: 16, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6, stagger: 0.07, clearProps: "opacity,transform" }, 0.2);
    } else {
      // The skill layers fan out from a collapsed pile as the scene scrolls in, then the labels follow.
      const fan = gsap.timeline({
        defaults: { ease: "power2.out" },
        scrollTrigger: { trigger: scene, start: "top 78%", end: "top 28%", scrub: true },
      });
      fan.fromTo(
        wraps,
        { y: (i: number) => (2 - i) * 84, opacity: 0 },
        { y: 0, opacity: 1, stagger: { each: 0.1, from: "center" }, duration: 1 },
        0,
      );
      fan.fromTo(legend, { x: 28, opacity: 0 }, { x: 0, opacity: 1, stagger: 0.08, duration: 0.7 }, 0.7);
    }

    // Stat cards rise in and count up once.
    const stats = root.querySelectorAll<HTMLElement>(`.${styles.stat}`);
    const numbers = Array.from(root.querySelectorAll<HTMLElement>(`.${styles.stat} b`));
    const finals = numbers.map((el) => el.textContent ?? "");
    const counts = gsap.timeline({
      defaults: { ease: "power3.out" },
      scrollTrigger: { trigger: root.querySelector(`.${styles.stats}`), start: "top 90%", once: true },
    });
    counts.fromTo(stats, { y: 36, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8, stagger: 0.09, clearProps: "opacity,transform" }, 0);
    numbers.forEach((el, i) => {
      const match = finals[i].match(/^([\d,]+)(.*)$/);
      if (!match) return;
      const end = parseInt(match[1].replace(/,/g, ""), 10);
      const comma = match[1].includes(",");
      const counter = { v: 0 };
      counts.to(
        counter,
        {
          v: end,
          duration: 1.5,
          ease: "power2.out",
          onUpdate: () => {
            const n = Math.round(counter.v);
            el.textContent = (comma ? n.toLocaleString("en-US") : String(n)) + match[2];
          },
          onComplete: () => {
            el.textContent = finals[i];
          },
        },
        0.1 + i * 0.09,
      );
    });

    return () => {
      numbers.forEach((el, i) => (el.textContent = finals[i]));
    };
  });

  // Pointer tilt on the pass (fine pointers only; the rect is cached per hover).
  useEffect(() => {
    const pass = passRef.current;
    if (!pass) return;
    if (prefersReducedMotion() || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    const { gsap } = getGsap();
    let rect = pass.getBoundingClientRect();
    const onEnter = () => (rect = pass.getBoundingClientRect());
    const onMove = (e: PointerEvent) => {
      const dx = ((e.clientX - rect.left) / rect.width - 0.5) * 20;
      const dy = ((e.clientY - rect.top) / rect.height - 0.5) * -20;
      gsap.to(pass, { rotateY: (flipped ? 180 : 16) + dx, rotateX: 4 + dy, duration: 0.45, ease: "power3.out", overwrite: "auto" });
    };
    const onLeave = () => {
      gsap.to(pass, { rotateY: flipped ? 180 : 16, rotateX: 4, duration: 0.6, ease: "power3.out", overwrite: "auto" });
    };
    pass.addEventListener("pointerenter", onEnter);
    pass.addEventListener("pointermove", onMove);
    pass.addEventListener("pointerleave", onLeave);
    return () => {
      pass.removeEventListener("pointerenter", onEnter);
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
          <h2>
            <Words text={site.aboutHeading} />
          </h2>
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
                <div key={layer.name} className={styles.layWrap} style={{ top: `${i * 92 - 40}px` }}>
                  <div
                    className={`${styles.lay} ${hot === i ? styles.layHot : ""}`}
                    style={{ transform: `rotateX(60deg) rotateZ(-40deg) translateZ(${-i * 4}px)` }}
                  />
                </div>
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
