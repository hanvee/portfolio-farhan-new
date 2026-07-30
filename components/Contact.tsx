"use client";

import type { ReactNode } from "react";
import { site } from "@/lib/content";
import { Magnetic } from "./Magnetic";
import { Reveal } from "./Reveal";
import styles from "./Contact.module.css";

function GitHubIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
    </svg>
  );
}

function LinkedInIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect x="2" y="9" width="4" height="12" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

function XIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M4 4l11.733 16h4.267l-11.733-16zM4 20l6.768-6.768M15.268 4L20 4" />
    </svg>
  );
}

const icons: Record<string, () => ReactNode> = {
  GitHub: GitHubIcon,
  LinkedIn: LinkedInIcon,
  X: XIcon,
};

export function Contact() {
  return (
    <section className={`section ${styles.contact}`} id="contact">
      <div className="container">
        <Reveal>
          <p className="section-label">Contact</p>
          <h2 className="section-title">Let&apos;s build something sharp.</h2>
          <p className={styles.subtitle}>
            Have a project in mind or just want to say hi? I&apos;m always open to
            discussing new opportunities and creative ideas.
          </p>
        </Reveal>

        <Reveal className={styles.ctaWrap} delay={0.1}>
          <Magnetic strength={0.2}>
            <a href={`mailto:${site.email}`} className={styles.mailto}>
              {site.email}
            </a>
          </Magnetic>
          <p className={styles.location}>{site.location}</p>
        </Reveal>

        <Reveal className={styles.socials} stagger="a" delay={0.15}>
          {site.socials.map((social) => {
            const Icon = icons[social.label] ?? GitHubIcon;
            return (
              <Magnetic key={social.label} strength={0.4}>
                <a
                  href={social.href}
                  className={styles.social}
                  aria-label={social.label}
                  target={social.href.startsWith("http") ? "_blank" : undefined}
                  rel={social.href.startsWith("http") ? "noopener noreferrer" : undefined}
                >
                  <Icon />
                  <span>{social.label}</span>
                </a>
              </Magnetic>
            );
          })}
        </Reveal>
      </div>
    </section>
  );
}
