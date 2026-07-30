"use client";

import { useEffect, useRef, useState } from "react";
import { site } from "@/lib/content";
import { Magnetic } from "./Magnetic";
import styles from "./Navbar.module.css";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);
  const lastY = useRef(0);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 40);
      setHidden(y > lastY.current && y > 120 && !open);
      lastY.current = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [open]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={`${styles.header} ${scrolled ? styles.scrolled : ""} ${hidden ? styles.hidden : ""}`}
    >
      <div className={`container ${styles.inner}`}>
        <Magnetic strength={0.25}>
          <a href="#home" className={styles.logo} onClick={() => setOpen(false)}>
            {site.shortName}
          </a>
        </Magnetic>

        <nav className={styles.desktopNav} aria-label="Primary">
          {site.nav.map((item) => (
            <a key={item.href} href={item.href} className={styles.link}>
              {item.label}
            </a>
          ))}
        </nav>

        {site.resumeUrl ? (
          <Magnetic strength={0.2}>
            <a
              href={site.resumeUrl}
              className={`btn btn-ghost ${styles.resume}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              Resume
            </a>
          </Magnetic>
        ) : (
          <span className={styles.resumeSpacer} aria-hidden="true" />
        )}

        <button
          className={`${styles.burger} ${open ? styles.burgerOpen : ""}`}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          <span />
          <span />
        </button>
      </div>

      <div className={`${styles.mobile} ${open ? styles.mobileOpen : ""}`}>
        <nav className={styles.mobileNav} aria-label="Mobile">
          {site.nav.map((item, i) => (
            <a
              key={item.href}
              href={item.href}
              className={styles.mobileLink}
              style={{ transitionDelay: open ? `${0.08 + i * 0.05}s` : "0s" }}
              onClick={() => setOpen(false)}
            >
              {item.label}
            </a>
          ))}
          {site.resumeUrl ? (
            <a
              href={site.resumeUrl}
              className={`btn btn-primary ${styles.mobileResume}`}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setOpen(false)}
            >
              Resume
            </a>
          ) : null}
        </nav>
      </div>
    </header>
  );
}
