import { useLayoutEffect, useRef } from "react";
import { useLocation, useNavigationType } from "react-router";
import { ScrollTrigger } from "../../lib/gsapSetup";
import { scrollToY, sectionTop } from "../../lib/smoothScroll";

const positions = new Map();

/**
 * Owns the scroll position for the page it is mounted next to: new pages open
 * at the top (or at their #hash), Back and Forward return to where you were.
 * Must be rendered after the page, so the page's pins exist when it measures.
 */
const RouteScroll = () => {
  const { key, pathname, hash } = useLocation();
  const navigationType = useNavigationType();
  const mountKey = useRef(key);
  // the first entry of a visit is always called "default", so key alone would
  // confuse it with a #hash typed into the address bar
  const entry = `${key}:${pathname}${hash}`;

  useLayoutEffect(() => {
    const arriving = mountKey.current === key;
    const goingBack = navigationType === "POP";
    if (arriving) ScrollTrigger.refresh();

    const section = hash && document.getElementById(hash.slice(1));
    const start = section ? sectionTop(section) : 0;
    const y = goingBack ? (positions.get(entry) ?? start) : start;
    scrollToY(y, { immediate: arriving || goingBack });

    const save = () => positions.set(entry, window.scrollY);
    window.addEventListener("scroll", save, { passive: true });
    return () => window.removeEventListener("scroll", save);
  }, [key, hash, entry, navigationType]);

  return null;
};

export default RouteScroll;
