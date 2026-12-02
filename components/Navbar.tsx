"use client";

import { useEffect, useRef, useState } from "react";
import { site } from "@/lib/content";
import { useSectionMotion } from "@/lib/motion";
import styles from "./Navbar.module.css";

const SECTION_IDS = ["work", "experience", "about", "contact"];

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string>("");
  const headerRef = useRef<HTMLElement>(null);

  // The bar settles in just after the hero intro starts.
  useSectionMotion(headerRef, ({ gsap, root }) => {
    gsap.fromTo(
      root.firstElementChild,
      { y: -18, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.8, delay: 0.5, ease: "power3.out", clearProps: "opacity,transform" },
    );
  });

  useEffect(() => {
    const els = SECTION_IDS.map((id) => document.getElementById(id)).filter(
      (el): el is HTMLElement => Boolean(el),
    );
    if (!els.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible?.target.id) setActive(visible.target.id);
      },
      { rootMargin: "-30% 0px -50% 0px", threshold: [0, 0.25, 0.5] },
    );
    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header className={styles.header} ref={headerRef}>
      <nav className={styles.nav} aria-label="Primary">
        <a href="#home" className={styles.mark} onClick={() => setOpen(false)}>
          {site.shortName}
        </a>
        <div className={styles.desktop}>
          {site.nav.map((item) => {
            const on = active === item.href.slice(1);
            return (
              <a
                key={item.href}
                href={item.href}
                className={`${styles.link} ${on ? styles.linkOn : ""}`}
              >
                {item.label}
              </a>
            );
          })}
        </div>
        <a href={site.cta.href} className={styles.cta} onClick={() => setOpen(false)}>
          {site.cta.label}
        </a>
        <button
          className={styles.menuBtn}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
            {open ? <path d="M4 4l10 10M14 4L4 14" /> : <path d="M3 6.5h12M3 11.5h12" />}
          </svg>
        </button>
        {open ? (
          <div className={styles.mobilePanel}>
            {site.nav.map((item) => (
              <a key={item.href} href={item.href} onClick={() => setOpen(false)}>
                {item.label}
              </a>
            ))}
          </div>
        ) : null}
      </nav>
    </header>
  );
}
