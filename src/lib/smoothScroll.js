import Lenis from "lenis";
import "lenis/dist/lenis.css";
import { gsap, ScrollTrigger, isReducedMotion } from "./gsapSetup";

let lenis = null;
let locked = false;

/**
 * Starts eased wheel scrolling on GSAP's own ticker, so pinned scenes and the
 * page move on the same frame. Returns a cleanup function.
 * Under reduced motion the browser's native scroll is left alone.
 */
export function startSmoothScroll() {
  // routes restore their own position (see RouteScroll); going through
  // ScrollTrigger because it resets history.scrollRestoration on refresh
  ScrollTrigger.clearScrollMemory("manual");
  if (isReducedMotion()) return () => {};

  const instance = new Lenis({ lerp: 0.11 });
  const raf = (time) => instance.raf(time * 1000);

  lenis = instance;
  if (locked) instance.stop();
  instance.on("scroll", ScrollTrigger.update);
  gsap.ticker.add(raf);
  gsap.ticker.lagSmoothing(0);

  return () => {
    gsap.ticker.remove(raf);
    gsap.ticker.lagSmoothing(500, 33); // GSAP's defaults
    instance.destroy();
    lenis = null;
  };
}

/** Scrolls to a document position, eased unless `immediate`. */
export function scrollToY(y, { immediate = false } = {}) {
  if (!lenis) {
    window.scrollTo({ top: y, behavior: "instant" });
    return;
  }
  lenis.resize(); // the page may have just changed height
  lenis.scrollTo(y, { immediate, force: true, duration: 1.2 });
}

/**
 * Document position of a section. A pinned section moves with the viewport,
 * so its spacer is what marks where it really starts.
 */
export function sectionTop(el) {
  const box = el.closest(".pin-spacer") ?? el;
  return box.getBoundingClientRect().top + window.scrollY;
}

/** Blocks user scrolling until the returned function is called. */
export function lockScroll() {
  locked = true;
  lenis?.stop();
  document.documentElement.classList.add("scroll-locked");

  return () => {
    locked = false;
    lenis?.start();
    document.documentElement.classList.remove("scroll-locked");
  };
}
