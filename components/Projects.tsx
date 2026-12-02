"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { projects, site } from "@/lib/content";
import { revealHead, useSectionMotion } from "@/lib/motion";
import { Words } from "@/components/Words";
import styles from "./Projects.module.css";

const SCENE_CLASS: Record<(typeof projects)[number]["scene"], string> = {
  arch: styles.arch,
  ai: styles.ai,
  inv: styles.inv,
  noz: styles.noz,
  sharp: styles.sharp,
};

function FactIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
      <path d="M3 8a5 5 0 0 1 8.6-3.5L13 6M13 2.5V6H9.5M13 8a5 5 0 0 1-8.6 3.5L3 10M3 13.5V10h3.5" />
    </svg>
  );
}

export function Projects() {
  const rootRef = useRef<HTMLElement>(null);
  const sceneRefs = useRef<HTMLElement[]>([]);
  const pinRefs = useRef<HTMLDivElement[]>([]);
  const [stepByScene, setStepByScene] = useState<number[]>(() => projects.map(() => 0));

  useSectionMotion(rootRef, ({ gsap, ScrollTrigger, root, mobile }) => {
    revealHead({ gsap, mobile }, root.querySelector(`.${styles.intro}`));

    sceneRefs.current.forEach((scene, i) => {
      const pin = pinRefs.current[i];
      if (!pin) return;
      const sel = (cls: string) => scene.querySelectorAll(`.${cls}`);

      // Content lands as the scene arrives: slabs slide in, copy and steps stagger up.
      const enter = gsap.timeline({
        defaults: { ease: "power3.out" },
        scrollTrigger: { trigger: pin, start: mobile ? "top 85%" : "top 70%", once: true },
      });
      enter.fromTo(sel(styles.slabs), { x: mobile ? 0 : 90, opacity: 0 }, { x: 0, opacity: 1, duration: 1, clearProps: "opacity" }, 0);
      enter.fromTo(
        scene.querySelectorAll(`.${styles.txt} > *`),
        { y: 26, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8, stagger: 0.07, clearProps: "opacity,transform" },
        0.1,
      );
      enter.fromTo(
        scene.querySelectorAll(`.${styles.steps} > span`),
        { y: 12, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.6, stagger: 0.08, clearProps: "opacity,transform" },
        0.45,
      );
      enter.fromTo(
        scene.querySelectorAll(`.${styles.credit}, .${styles.note}`),
        { opacity: 0 },
        { opacity: 1, duration: 0.8, clearProps: "opacity" },
        0.6,
      );

      ScrollTrigger.create({
        trigger: pin,
        start: "top top",
        end: "bottom top",
        onUpdate: (self) => {
          const step = Math.min(2, Math.floor(self.progress * 3));
          setStepByScene((prev) => {
            if (prev[i] === step) return prev;
            const next = [...prev];
            next[i] = step;
            return next;
          });
        },
      });

      // Mobile scenes are not stacked or pinned, so the scroll-linked depth below stays desktop only.
      if (mobile) return;

      const slabWrap = scene.querySelector(`.${styles.slabWrap}`);
      gsap.fromTo(
        slabWrap,
        { y: 40, rotateY: i === 1 ? -24 : 34 },
        {
          y: 0,
          rotateY: i === 1 ? -14 : 22,
          ease: "none",
          scrollTrigger: { trigger: scene, start: "top 80%", end: "top 35%", scrub: true },
        },
      );
      // Slabs drift up slowly while the scene is pinned, for a little depth against the backdrop.
      gsap.fromTo(
        sel(styles.slabs),
        { y: 0 },
        { y: -36, ease: "none", immediateRender: false, scrollTrigger: { trigger: pin, start: "top top", end: "bottom top", scrub: true } },
      );

      // The scene underneath recedes and dims (overlay opacity, not a filter) as the next one covers it.
      const prev = sceneRefs.current[i - 1];
      if (prev) {
        const range = { trigger: pin, start: "top 80%", end: "top 84px", scrub: true };
        gsap.fromTo(prev, { scale: 1 }, { scale: 0.955, ease: "none", scrollTrigger: range });
        gsap.fromTo(prev.querySelector(`.${styles.dim}`), { opacity: 0 }, { opacity: 0.5, ease: "none", scrollTrigger: range });
      }
    });
  });

  return (
    <section className={styles.work} id="work" ref={rootRef}>
      <div className={styles.intro}>
        <div>
          <p className={styles.kicker}>{site.workIntro.label}</p>
          <h2>
            <Words text={site.workIntro.heading} />
            <br />
            <Words text={site.workIntro.headingLine} />
          </h2>
        </div>
        <p>{site.workIntro.body}</p>
      </div>

      <div className={styles.stack}>
        {projects.map((project, index) => (
          <div
            className={styles.pin}
            key={project.id}
            ref={(el) => {
              if (el) pinRefs.current[index] = el;
            }}
          >
            <article
              className={`${styles.scene} ${SCENE_CLASS[project.scene]}`}
              ref={(el) => {
                if (el) sceneRefs.current[index] = el;
              }}
            >
              <div className={styles.bg} aria-hidden="true" />
              <div className={styles.hz} aria-hidden="true">
                <div className={styles.hzBl} />
                <div className={styles.hzLn} />
              </div>
              <div className={styles.glowfloor} aria-hidden="true" />

              <div className={styles.slabs} aria-hidden="true">
                <div className={styles.slabWrap}>
                  {project.slabImages.length > 1 ? (
                    <div className={`${styles.slab} ${styles.slabB}`}>
                      <Image
                        src={project.slabImages[1]}
                        alt=""
                        width={760}
                        height={500}
                        sizes="380px"
                      />
                    </div>
                  ) : null}
                  <div className={`${styles.slab} ${styles.slabA}`}>
                    <Image
                      src={project.slabImages[0]}
                      alt=""
                      width={1080}
                      height={700}
                      sizes="(max-width: 700px) 80vw, 540px"
                    />
                  </div>
                </div>
              </div>

              <p className={styles.credit}>{project.credit}</p>

              <div className={styles.txt}>
                <div className={styles.meta}>
                  <b>
                    {String(index + 1).padStart(2, "0")} / {String(projects.length).padStart(2, "0")}
                  </b>
                  {project.meta.map((item) => (
                    <span key={item}>
                      <span className={styles.dot} /> {item}
                    </span>
                  ))}
                  {project.status ? <span className={styles.status}>{project.status}</span> : null}
                </div>
                <h3 className={`${styles.name} ${project.title.length > 12 ? styles.nameLong : ""}`}>
                  {project.title}
                </h3>
                <p className={styles.pitch}>{project.pitch}</p>
                <p className={styles.fact}>
                  <span className={styles.ic}>
                    <FactIcon />
                  </span>
                  {project.fact}
                </p>
                <div className={styles.btns}>
                  {project.buttons.map((btn) => (
                    <a
                      key={btn.label}
                      href={btn.href}
                      className={`btn ${btn.primary ? "btn-light" : "btn-glass"}`}
                      target={btn.external ? "_blank" : undefined}
                      rel={btn.external ? "noopener noreferrer" : undefined}
                    >
                      {btn.label}
                      {btn.external || btn.href.startsWith("mailto:") ? <span aria-hidden="true">↗</span> : null}
                    </a>
                  ))}
                </div>
              </div>

              <div className={styles.steps}>
                {project.steps.map((label, stepIndex) => (
                  <span key={label} style={{ display: "inline-flex", alignItems: "center" }}>
                    {stepIndex > 0 ? <span className={styles.ln} /> : null}
                    <span className={`${styles.step} ${stepIndex <= stepByScene[index] ? styles.stepOn : ""}`}>
                      <span className={styles.num}>{stepIndex + 1}</span>
                      {label}
                    </span>
                  </span>
                ))}
              </div>
              {project.note ? <p className={styles.note}>{project.note}</p> : null}
              <div className={styles.dim} aria-hidden="true" />
            </article>
          </div>
        ))}
      </div>
    </section>
  );
}
