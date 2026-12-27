import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, SplitText, useGSAP);

export const isReducedMotion = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/**
 * Generic scroll reveals driven by data attributes:
 *  [data-split]        — line-masked SplitText heading reveal
 *  [data-reveal]       — single element fade/slide up
 *  [data-reveal-group] — children stagger in
 */
export function reveals(root) {
  if (isReducedMotion() || !root) return;
  const q = gsap.utils.selector(root);

  gsap.utils.toArray(q("[data-split]")).forEach((el) => {
    const split = SplitText.create(el, { type: "lines", mask: "lines" });
    gsap.from(split.lines, {
      yPercent: 115,
      duration: 0.9,
      ease: "power4.out",
      stagger: 0.09,
      scrollTrigger: { trigger: el, start: "top 88%" },
      // plain text again, so the heading re-wraps when the window resizes
      onComplete: () => split.revert(),
    });
  });

  gsap.utils.toArray(q("[data-reveal]")).forEach((el) => {
    gsap.from(el, {
      y: 40,
      autoAlpha: 0,
      duration: 0.8,
      ease: "power3.out",
      scrollTrigger: { trigger: el, start: "top 88%" },
    });
  });

  gsap.utils.toArray(q("[data-reveal-group]")).forEach((group) => {
    gsap.from(group.children, {
      y: 48,
      autoAlpha: 0,
      duration: 0.8,
      ease: "power3.out",
      stagger: 0.12,
      scrollTrigger: { trigger: group, start: "top 88%" },
    });
  });
}

// Recalculate pin distances once assets and fonts settle
if (typeof window !== "undefined") {
  window.addEventListener("load", () => ScrollTrigger.refresh());
  if (document.fonts?.ready) {
    document.fonts.ready.then(() => ScrollTrigger.refresh());
  }

  // A refresh takes pinned sections out of the page and puts them back, which
  // blurs whatever is focused inside — like the hero's email field when an
  // on-screen keyboard resizes the window.
  let focused = null;
  ScrollTrigger.addEventListener("refreshInit", () => {
    focused = document.activeElement;
  });
  ScrollTrigger.addEventListener("refresh", () => {
    if (focused !== document.activeElement) {
      focused.focus({ preventScroll: true });
    }
  });
}

export { gsap, ScrollTrigger, SplitText, useGSAP };
