"use client";

import { useRef, useState } from "react";
import { site } from "@/lib/content";
import { useSectionMotion, wordsOf } from "@/lib/motion";
import { Words } from "@/components/Words";
import styles from "./Contact.module.css";

const [local, domain] = site.email.split("@");

export function Contact() {
  const rootRef = useRef<HTMLElement>(null);
  const sunRef = useRef<HTMLDivElement>(null);
  const [copied, setCopied] = useState(false);

  useSectionMotion(rootRef, ({ gsap, root, mobile }) => {
    // The sun rises as the section arrives (scrubbed, transform + opacity only).
    gsap.fromTo(
      sunRef.current,
      { y: mobile ? 50 : 80, opacity: 0.2 },
      {
        y: 0,
        opacity: 0.92,
        ease: "none",
        scrollTrigger: { trigger: root, start: "top 80%", end: "top 20%", scrub: true },
      },
    );

    // Closing statement: headline words, line, buttons, address, footer links.
    const inner = root.querySelector(`.${styles.inner}`);
    const tl = gsap.timeline({
      defaults: { ease: "power3.out" },
      scrollTrigger: { trigger: inner, start: "top 78%", once: true },
    });
    tl.fromTo(
      wordsOf(root),
      { yPercent: 70, rotate: 4, opacity: 0, transformOrigin: "0% 100%" },
      { yPercent: 0, rotate: 0, opacity: 1, duration: 0.9, stagger: mobile ? 0.04 : 0.07, clearProps: "opacity,transform" },
      0,
    );
    tl.fromTo(`.${styles.inner} > p`, { y: 18, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7, clearProps: "opacity,transform" }, 0.35);
    tl.fromTo(`.${styles.ctas} > a`, { y: 22, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7, stagger: 0.09, clearProps: "opacity,transform" }, 0.5);
    tl.fromTo(`.${styles.mail}`, { y: 18, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7, clearProps: "opacity,transform" }, 0.75);
    tl.fromTo(`.${styles.links}`, { opacity: 0 }, { opacity: 1, duration: 0.8, clearProps: "opacity" }, 0.95);
  });

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(site.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1500);
    } catch {
      window.location.href = `mailto:${site.email}`;
    }
  }

  const linkedin = site.socials.find((s) => s.label === "LinkedIn");
  const github = site.socials.find((s) => s.label === "GitHub");

  return (
    <section className={styles.contact} id="contact" ref={rootRef}>
      <div className={styles.sky} aria-hidden="true" />
      <div className={styles.sunglow} aria-hidden="true" />
      <div className={styles.sun} ref={sunRef} aria-hidden="true" />
      <div className={styles.sunpath} aria-hidden="true" />
      <div className={styles.inner}>
        <h2>
          <Words text="Tell me what your" />
          <br />
          <Words text="business runs on." />
        </h2>
        <p>{site.contactLine}</p>
        <div className={styles.ctas}>
          <a href={`mailto:${site.email}`} className="btn btn-light">
            Email me
          </a>
          {linkedin ? (
            <a href={linkedin.href} className="btn btn-glass" target="_blank" rel="noopener noreferrer">
              LinkedIn <span aria-hidden="true">↗</span>
            </a>
          ) : null}
          {github ? (
            <a href={github.href} className="btn btn-glass" target="_blank" rel="noopener noreferrer">
              GitHub <span aria-hidden="true">↗</span>
            </a>
          ) : null}
        </div>
        <button type="button" className={styles.mail} onClick={copyEmail} aria-label={`Copy ${site.email}`}>
          {local}
          <span>@</span>
          {domain}
        </button>
        {copied ? <span className={styles.copied}>Copied</span> : null}
      </div>
      <div className={styles.links}>
        <span>{site.locationShort}</span>
        <div className={styles.right}>
          {linkedin ? (
            <a href={linkedin.href} target="_blank" rel="noopener noreferrer">
              linkedin.com/in/farhanram
            </a>
          ) : null}
          {github ? (
            <a href={github.href} target="_blank" rel="noopener noreferrer">
              github.com/hanvee
            </a>
          ) : null}
        </div>
      </div>
    </section>
  );
}
