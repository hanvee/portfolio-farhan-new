"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { projects } from "@/lib/content";
import { getGsap, prefersReducedMotion } from "@/lib/gsap";
import { Reveal } from "./Reveal";
import styles from "./Projects.module.css";

export function Projects() {
  const rootRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const { gsap } = getGsap();
    if (prefersReducedMotion()) {
      gsap.set(`.${styles.mask}`, { clipPath: "inset(0% 0% 0% 0%)" });
      gsap.set(`.${styles.info}`, { opacity: 1, y: 0 });
      return;
    }

    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>(`.${styles.card}`).forEach((card) => {
        const mask = card.querySelector(`.${styles.mask}`);
        const img = card.querySelector("img");
        const info = card.querySelector(`.${styles.info}`);

        gsap.fromTo(
          mask,
          { clipPath: "inset(18% 12% 18% 12%)" },
          {
            clipPath: "inset(0% 0% 0% 0%)",
            ease: "none",
            scrollTrigger: {
              trigger: card,
              start: "top 80%",
              end: "top 30%",
              scrub: true,
            },
          },
        );

        if (img) {
          gsap.fromTo(
            img,
            { scale: 1.18, yPercent: -4 },
            {
              scale: 1,
              yPercent: 0,
              ease: "none",
              scrollTrigger: {
                trigger: card,
                start: "top 85%",
                end: "bottom 20%",
                scrub: true,
              },
            },
          );
        }

        gsap.fromTo(
          info,
          { y: 36, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.85,
            ease: "power3.out",
            scrollTrigger: {
              trigger: card,
              start: "top 70%",
              once: true,
            },
          },
        );
      });
    }, root);

    return () => ctx.revert();
  }, []);

  return (
    <section className={`section ${styles.projects}`} id="projects" ref={rootRef}>
      <div className="container">
        <Reveal>
          <p className="section-label">Projects</p>
          <h2 className="section-title">Selected work.</h2>
        </Reveal>

        <div className={styles.list}>
          {projects.map((project, index) => (
            <article key={project.title} className={styles.card}>
              <div className={styles.media}>
                <div className={styles.mask}>
                  <Image
                    src={project.image}
                    alt={project.title}
                    width={1470}
                    height={956}
                    sizes="(max-width: 900px) 100vw, 70vw"
                    quality={75}
                    priority={index === 0}
                    className={styles.image}
                  />
                </div>
                <span className={styles.index}>
                  {String(index + 1).padStart(2, "0")}
                </span>
              </div>
              <div className={styles.info}>
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <ul className={styles.tech}>
                  {project.tech.map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
                {project.url ? (
                  <a
                    href={project.url}
                    className={styles.link}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Visit site
                    <span aria-hidden="true">↗</span>
                  </a>
                ) : null}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
