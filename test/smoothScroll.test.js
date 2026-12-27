import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { gsap, ScrollTrigger } from "../src/lib/gsapSetup.js";
import {
  startSmoothScroll,
  scrollToY,
  sectionTop,
  lockScroll,
} from "../src/lib/smoothScroll.js";

const { instances } = vi.hoisted(() => ({ instances: [] }));

vi.mock("lenis", () => ({
  default: class {
    constructor(options) {
      this.options = options;
      instances.push(this);
    }
    on = vi.fn();
    raf = vi.fn();
    stop = vi.fn();
    start = vi.fn();
    resize = vi.fn();
    scrollTo = vi.fn();
    destroy = vi.fn();
  },
}));

let stop;

beforeEach(() => {
  instances.length = 0;
  stop = () => {};
  vi.spyOn(window, "scrollTo").mockImplementation(() => {});
});

afterEach(() => {
  stop();
  vi.restoreAllMocks();
});

describe("startSmoothScroll", () => {
  it("runs Lenis on GSAP's ticker and tears it down", () => {
    const add = vi.spyOn(gsap.ticker, "add");
    const remove = vi.spyOn(gsap.ticker, "remove");
    stop = startSmoothScroll();

    const [lenis] = instances;
    expect(lenis.on).toHaveBeenCalledWith("scroll", ScrollTrigger.update);
    const raf = add.mock.lastCall[0];
    raf(2);
    expect(lenis.raf).toHaveBeenLastCalledWith(2000); // seconds → ms

    stop();
    expect(remove).toHaveBeenCalledWith(raf);
    expect(lenis.destroy).toHaveBeenCalledOnce();
  });

  it("leaves native scrolling alone under reduced motion", () => {
    globalThis.__reducedMotion = true;
    stop = startSmoothScroll();
    expect(instances).toHaveLength(0);
  });
});

describe("scrollToY", () => {
  it("jumps natively when Lenis is off", () => {
    scrollToY(300);
    expect(window.scrollTo).toHaveBeenCalledWith({
      top: 300,
      behavior: "instant",
    });
  });

  it("goes through Lenis when it is on", () => {
    stop = startSmoothScroll();
    const [lenis] = instances;

    scrollToY(300);
    expect(lenis.resize).toHaveBeenCalledOnce();
    expect(lenis.scrollTo.mock.lastCall).toMatchObject([
      300,
      { immediate: false, force: true },
    ]);

    scrollToY(0, { immediate: true });
    expect(lenis.scrollTo.mock.lastCall).toMatchObject([
      0,
      { immediate: true },
    ]);
  });
});

describe("sectionTop", () => {
  const at = (el, top) => {
    el.getBoundingClientRect = () => ({ top });
    return el;
  };

  it("measures a plain section directly", () => {
    expect(sectionTop(at(document.createElement("section"), 240))).toBe(240);
  });

  it("measures a pinned section by its spacer", () => {
    const spacer = at(document.createElement("div"), -1149);
    spacer.className = "pin-spacer";
    const section = at(document.createElement("section"), 0);
    spacer.append(section);
    expect(sectionTop(section)).toBe(-1149);
  });
});

describe("lockScroll", () => {
  const isLocked = () =>
    document.documentElement.classList.contains("scroll-locked");

  it("stops a running Lenis and starts it again", () => {
    stop = startSmoothScroll();
    const unlock = lockScroll();
    expect(instances[0].stop).toHaveBeenCalledOnce();
    expect(isLocked()).toBe(true);

    unlock();
    expect(instances[0].start).toHaveBeenCalledOnce();
    expect(isLocked()).toBe(false);
  });

  it("also holds a Lenis that starts while locked", () => {
    const unlock = lockScroll();
    stop = startSmoothScroll();
    expect(instances[0].stop).toHaveBeenCalledOnce();
    unlock();
  });
});
