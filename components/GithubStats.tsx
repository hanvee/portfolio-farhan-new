"use client";

import { useRef } from "react";
import stats from "@/lib/github-stats.json";
import { useSectionMotion } from "@/lib/motion";
import styles from "./GithubStats.module.css";

const SIZE = 520;
const C = SIZE / 2;
const R0 = 108; // inner radius: the "sun" disc the rays start from
const R_MAX = 128; // longest ray
const CAP = 45; // days above this share the longest ray so one outlier does not flatten the rest

const fmt = (n: number) => n.toLocaleString("en-US");

const asOfLabel = new Intl.DateTimeFormat("en-US", {
  month: "short",
  day: "numeric",
  year: "numeric",
  timeZone: "UTC",
}).format(new Date(`${stats.asOf}T00:00:00Z`));

/** One ray per day, clockwise from 12 o'clock, split into three paths by activity level. */
const rays = (() => {
  const counts = stats.daily.counts;
  const levels = ["", "", "", ""];
  counts.forEach((n, i) => {
    const a = -Math.PI / 2 + (i / counts.length) * Math.PI * 2;
    const len = n === 0 ? 3 : 5 + R_MAX * Math.sqrt(Math.min(n, CAP) / CAP);
    const level = n === 0 ? 0 : n < 5 ? 1 : n < 15 ? 2 : 3;
    const cos = Math.cos(a);
    const sin = Math.sin(a);
    const f = (v: number) => v.toFixed(1);
    levels[level] += `M${f(C + cos * R0)} ${f(C + sin * R0)}L${f(C + cos * (R0 + len))} ${f(C + sin * (R0 + len))}`;
  });
  return levels;
})();

const cards = [
  { value: fmt(stats.allTime.pullRequestsMerged), label: "pull requests merged", note: "all time, private repos included" },
  { value: fmt(stats.allTime.repositoriesOwned), label: "repositories owned", note: `${stats.allTime.repositoriesPublic} public` },
  { value: fmt(stats.allTime.repositoriesContributedTo), label: "repos contributed to", note: "organizations included" },
  { value: fmt(stats.allTime.organizations), label: "GitHub organizations", note: "member of" },
  { value: fmt(stats.contributions.activeDays), label: "active days", note: "in the last 12 months" },
  { value: fmt(stats.contributions.longestStreak), label: "day longest streak", note: "in the last 12 months" },
];

export function GithubStats() {
  const rootRef = useRef<HTMLDivElement>(null);

  useSectionMotion(rootRef, ({ gsap, root, mobile }) => {
    const total = root.querySelector<HTMLElement>("[data-count]");
    const finalText = total?.textContent ?? "";
    const counter = { v: 0 };

    const tl = gsap.timeline({
      defaults: { ease: "power3.out" },
      scrollTrigger: { trigger: root, start: "top 80%", once: true },
    });
    tl.fromTo(`.${styles.copy} > *`, { y: 22, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8, stagger: 0.09, clearProps: "opacity,transform" }, 0);
    // The ray burst blooms out from the centre; transform + opacity on a single element.
    tl.fromTo(
      `.${styles.burst}`,
      { scale: 0.55, rotate: -28, opacity: 0, transformOrigin: "50% 50%" },
      { scale: 1, rotate: 0, opacity: 1, duration: 1.5, ease: "power4.out", clearProps: "opacity,transform" },
      0.05,
    );
    tl.fromTo(`.${styles.card}`, { y: 24, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7, stagger: 0.07, clearProps: "opacity,transform" }, 0.5);
    if (total) {
      tl.to(
        counter,
        {
          v: stats.contributions.total,
          duration: 1.6,
          ease: "power2.out",
          onUpdate: () => {
            total.textContent = fmt(Math.round(counter.v));
          },
          onComplete: () => {
            total.textContent = finalText;
          },
        },
        0.1,
      );
    }

    // Slow scroll-linked turn of the whole burst (desktop only, one transform on one element).
    if (!mobile) {
      gsap.fromTo(
        `.${styles.turn}`,
        { rotate: -10 },
        {
          rotate: 14,
          ease: "none",
          immediateRender: false,
          scrollTrigger: { trigger: root, start: "top bottom", end: "bottom top", scrub: true },
        },
      );
    }

    return () => {
      if (total) total.textContent = finalText;
    };
  });

  return (
    <div className={styles.panel} ref={rootRef}>
      <div className={styles.top}>
        <div className={styles.copy}>
          <a className={styles.handle} href={`https://github.com/${stats.login}`} target="_blank" rel="noopener noreferrer">
            GitHub · @{stats.login} <span aria-hidden="true">↗</span>
          </a>
          <div className={styles.big} data-count="">
            {fmt(stats.contributions.total)}
          </div>
          <p className={styles.cap}>contributions in the last 12 months</p>
          <p className={styles.langs}>
            Most used in my public repos:{" "}
            {stats.languages
              .slice(0, 4)
              .map((l) => l.name)
              .join(", ")}
          </p>
          <p className={styles.asof}>
            As of {asOfLabel}. Counts match my GitHub profile, including {fmt(stats.contributions.private)} private contributions (
            {fmt(stats.contributions.public)} public).
          </p>
        </div>

        <div className={styles.turn}>
          <svg
            className={styles.burst}
            viewBox={`0 0 ${SIZE} ${SIZE}`}
            role="img"
            aria-label={`Daily GitHub contributions over the last 12 months, drawn as rays around a circle. ${fmt(stats.contributions.total)} in total.`}
          >
            <defs>
              <radialGradient id="gh-glow" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#f2a964" stopOpacity="0.34" />
                <stop offset="55%" stopColor="#2462d2" stopOpacity="0.16" />
                <stop offset="100%" stopColor="#2462d2" stopOpacity="0" />
              </radialGradient>
            </defs>
            <circle cx={C} cy={C} r={R0 + R_MAX * 0.55} fill="url(#gh-glow)" />
            <circle cx={C} cy={C} r={R0 - 14} fill="none" stroke="rgba(214,226,245,0.14)" strokeWidth="1" />
            <g strokeLinecap="round" fill="none" strokeWidth="1.6">
              <path d={rays[0]} stroke="rgba(160,190,235,0.2)" />
              <path d={rays[1]} stroke="#5e8fe0" />
              <path d={rays[2]} stroke="#bcd3fb" />
              <path d={rays[3]} stroke="#f2a964" />
            </g>
          </svg>
        </div>
      </div>

      <div className={styles.cards}>
        {cards.map((card) => (
          <div className={styles.card} key={card.label}>
            <b>{card.value}</b>
            <span>{card.label}</span>
            <small>{card.note}</small>
          </div>
        ))}
      </div>
    </div>
  );
}
