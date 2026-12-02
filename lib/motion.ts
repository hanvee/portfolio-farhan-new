"use client";

import { useEffect, useLayoutEffect, type RefObject } from "react";
import type gsapType from "gsap";
import type { ScrollTrigger as ScrollTriggerType } from "gsap/ScrollTrigger";
import { getGsap } from "@/lib/gsap";

/** Layout effect on the client, plain effect during SSR (avoids the server warning). */
export const useIsoLayoutEffect = typeof window !== "undefined" ? useLayoutEffect : useEffect;

/**
 * Media conditions shared by every section.
 * - motion: the visitor has not asked for reduced motion
 * - mobile / desktop: split at the same 800px used by the layout
 * - fine: a real mouse/trackpad (pointer tilt makes no sense on touch)
 */
export const MQ = {
  motion: "(prefers-reduced-motion: no-preference)",
  mobile: "(max-width: 800px)",
  desktop: "(min-width: 801px)",
  fine: "(hover: hover) and (pointer: fine)",
};

export type MotionArgs = {
  gsap: typeof gsapType;
  ScrollTrigger: typeof ScrollTriggerType;
  root: HTMLElement;
  mobile: boolean;
  fine: boolean;
};

/**
 * Runs `setup` inside gsap.matchMedia scoped to `rootRef`.
 * Everything GSAP creates inside is reverted on unmount, on breakpoint change,
 * and when the visitor flips prefers-reduced-motion. `setup` may return a cleanup
 * function for non-GSAP resources such as event listeners.
 * Does nothing when reduced motion is requested, so content stays at rest.
 */
export function useSectionMotion<T extends HTMLElement>(
  rootRef: RefObject<T | null>,
  setup: (args: MotionArgs) => void | (() => void),
) {
  useIsoLayoutEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const { gsap, ScrollTrigger } = getGsap();
    const mm = gsap.matchMedia(root);
    mm.add(MQ, (context) => {
      const c = context.conditions as Record<keyof typeof MQ, boolean>;
      if (!c.motion) return;
      return setup({ gsap, ScrollTrigger, root, mobile: Boolean(c.mobile), fine: Boolean(c.fine) });
    });
    return () => mm.revert();
    // setup closes over refs and module constants only; run once per mount
  }, []);
}

/** Heading words, in DOM order. */
export function wordsOf(scope: ParentNode, selector = "[data-w]") {
  return Array.from(scope.querySelectorAll<HTMLElement>(selector));
}

/**
 * Section heading reveal: kicker, words, then body copy. Plays once when the head scrolls in.
 * Expects `<div><p kicker/><h2><Words/></h2></div><p body/>` inside `head`.
 */
export function revealHead(
  { gsap, mobile }: Pick<MotionArgs, "gsap" | "mobile">,
  head: Element | null,
) {
  if (!head) return;
  const words = wordsOf(head);
  const kicker = head.querySelector(":scope > div > p");
  const body = head.querySelector(":scope > p");
  const tl = gsap.timeline({
    defaults: { ease: "power3.out" },
    scrollTrigger: { trigger: head, start: "top 88%", once: true },
  });
  if (kicker) tl.fromTo(kicker, { y: 14, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6, clearProps: "opacity,transform" }, 0);
  if (words.length) {
    tl.fromTo(
      words,
      { yPercent: 70, rotate: 4, opacity: 0, transformOrigin: "0% 100%" },
      { yPercent: 0, rotate: 0, opacity: 1, duration: 0.85, stagger: mobile ? 0.03 : 0.055, clearProps: "opacity,transform" },
      0.08,
    );
  }
  if (body) tl.fromTo(body, { y: 16, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7, clearProps: "opacity,transform" }, 0.3);
}
