"use client";

import { useEffect, useRef, useState } from "react";
import { site } from "@/lib/content";
import { getGsap, prefersReducedMotion } from "@/lib/gsap";
import styles from "./Contact.module.css";

const [local, domain] = site.email.split("@");

export function Contact() {
  const rootRef = useRef<HTMLElement>(null);
  const sunRef = useRef<HTMLDivElement>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const root = rootRef.current;
    const sun = sunRef.current;
    if (!root || !sun) return;
    const { gsap } = getGsap();
    if (prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        sun,
        { y: 80, opacity: 0.2 },
        {
          y: 0,
          opacity: 0.92,
          ease: "none",
          scrollTrigger: {
            trigger: root,
            start: "top 80%",
            end: "top 20%",
            scrub: true,
          },
        },
      );
    }, root);
    return () => ctx.revert();
  }, []);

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
          Tell me what your
          <br />
          business runs on.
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
