"use client";

import { site, skills } from "@/lib/content";
import { Reveal } from "./Reveal";
import styles from "./About.module.css";

export function About() {
  return (
    <section className={`section ${styles.about}`} id="about">
      <div className="container">
        <Reveal>
          <p className="section-label">About</p>
          <h2 className="section-title">Building systems that feel effortless.</h2>
        </Reveal>

        <div className={styles.grid}>
          <Reveal className={styles.copy} delay={0.05}>
            {site.about.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </Reveal>

          <Reveal className={styles.skills} stagger="[data-skill]" delay={0.1}>
            {Object.entries(skills).map(([category, items]) => (
              <div key={category} className={styles.group}>
                <h3>{category}</h3>
                <ul>
                  {items.map((skill) => (
                    <li key={skill} data-skill>
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
