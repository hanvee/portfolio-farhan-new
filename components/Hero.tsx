"use client";

import { useEffect, useRef } from "react";
import { site } from "@/lib/content";
import { getGsap, prefersReducedMotion } from "@/lib/gsap";
import { Magnetic } from "./Magnetic";
import styles from "./Hero.module.css";

type HeroProps = {
  ready: boolean;
};

export function Hero({ ready }: HeroProps) {
  const rootRef = useRef<HTMLElement>(null);
  const nameRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    if (!ready || !rootRef.current) return;

    const { gsap, SplitText } = getGsap();
    const ctx = gsap.context(() => {
      if (prefersReducedMotion()) {
        gsap.set(
          [
            `.${styles.greeting}`,
            nameRef.current,
            `.${styles.role}`,
            `.${styles.bio}`,
            `.${styles.actions}`,
            `.${styles.meta}`,
          ],
          { opacity: 1, y: 0 },
        );
        return;
      }

      const split = new SplitText(nameRef.current, {
        type: "chars,words",
        charsClass: styles.char,
      });

      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

      tl.fromTo(
        `.${styles.greeting}`,
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.7 },
      )
        .fromTo(
          split.chars,
          { yPercent: 120, opacity: 0 },
          {
            yPercent: 0,
            opacity: 1,
            duration: 0.9,
            stagger: 0.028,
            ease: "power4.out",
          },
          "-=0.35",
        )
        .fromTo(
          `.${styles.role}`,
          { y: 24, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.65 },
          "-=0.45",
        )
        .fromTo(
          `.${styles.bio}`,
          { y: 24, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.65 },
          "-=0.4",
        )
        .fromTo(
          `.${styles.actions} > *`,
          { y: 20, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.55, stagger: 0.1 },
          "-=0.35",
        )
        .fromTo(
          `.${styles.meta}`,
          { opacity: 0 },
          { opacity: 1, duration: 0.6 },
          "-=0.2",
        );

      gsap.to(`.${styles.orb}`, {
        y: 40,
        duration: 6,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });
    }, rootRef);

    return () => ctx.revert();
  }, [ready]);

  return (
    <section className={styles.hero} id="home" ref={rootRef}>
      <div className={styles.atmosphere} aria-hidden="true">
        <div className={`${styles.orb} ${styles.orbOne}`} />
        <div className={`${styles.orb} ${styles.orbTwo}`} />
        <div className={styles.grid} />
      </div>

      <div className={`container ${styles.content}`}>
        <p className={styles.greeting}>Hi, I&apos;m</p>
        <h1 className={styles.name} ref={nameRef}>
          {site.name}
        </h1>
        <p className={styles.role}>{site.role}</p>
        <p className={styles.bio}>{site.bio}</p>
        <div className={styles.actions}>
          <Magnetic strength={0.3}>
            <a href="#projects" className="btn btn-primary">
              View My Work
            </a>
          </Magnetic>
          <Magnetic strength={0.3}>
            <a href="#contact" className="btn btn-ghost">
              Get In Touch
            </a>
          </Magnetic>
        </div>
        <p className={styles.meta}>{site.location}</p>
      </div>

      <a href="#about" className={styles.scrollHint} aria-label="Scroll to about">
        <span />
        Scroll
      </a>
    </section>
  );
}
