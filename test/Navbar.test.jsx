import { describe, it, expect, vi, beforeEach } from "vitest";
import { screen, fireEvent } from "@testing-library/react";
import { renderAt } from "./helpers/renderAt.jsx";
import { gsap } from "../src/lib/gsapSetup.js";
import Navbar from "../src/components/navbar/Navbar.jsx";

// Capture the ScrollTrigger config so its onUpdate can be driven by hand —
// jsdom never really scrolls.
const { stCreate, stKill } = vi.hoisted(() => ({
  stCreate: vi.fn(),
  stKill: vi.fn(),
}));

vi.mock("../src/lib/gsapSetup.js", async (importOriginal) => {
  const actual = await importOriginal();
  return {
    ...actual,
    ScrollTrigger: {
      ...actual.ScrollTrigger,
      create: (config) => {
        stCreate(config);
        return { kill: stKill };
      },
    },
  };
});

const openMenu = () =>
  fireEvent.click(screen.getByRole("button", { name: "Open menu" }));

describe("Navbar", () => {
  beforeEach(() => {
    stCreate.mockClear();
    stKill.mockClear();
  });

  it("renders links and sign actions", () => {
    renderAt(<Navbar />);
    expect(screen.getByRole("link", { name: "Home" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Sign in" })).toHaveAttribute(
      "href",
      "/sign-in",
    );
    expect(screen.getByRole("link", { name: "Sign up" })).toHaveAttribute(
      "href",
      "/sign-up",
    );
    expect(stCreate).toHaveBeenCalledOnce();
  });

  it("hides on scroll down and reveals otherwise", () => {
    renderAt(<Navbar />);
    const { onUpdate } = stCreate.mock.calls[0][0];

    const tween = vi.spyOn(gsap, "to");

    onUpdate({ direction: 1, scroll: () => 50 }); // down, below threshold
    expect(tween).not.toHaveBeenCalled();

    onUpdate({ direction: 1, scroll: () => 200 }); // down, past threshold
    onUpdate({ direction: 1, scroll: () => 260 }); // still going: no new tween
    expect(tween).toHaveBeenCalledOnce();
    expect(tween.mock.lastCall[1].yPercent).toBe(-140);

    onUpdate({ direction: -1, scroll: () => 300 }); // up
    expect(tween).toHaveBeenCalledTimes(2);
    expect(tween.mock.lastCall[1].yPercent).toBe(0);
    tween.mockRestore();
  });

  it("toggles the mobile menu open and closed", () => {
    const { container } = renderAt(<Navbar />);

    openMenu();
    const mobile = container.querySelector(".navbar__mobile");
    expect(mobile).toBeInTheDocument();

    // close icon closes
    fireEvent.click(screen.getByRole("button", { name: "Close menu" }));
    expect(container.querySelector(".navbar__mobile")).not.toBeInTheDocument();

    // clicking the menu panel also closes
    openMenu();
    fireEvent.click(container.querySelector(".navbar__mobile > div"));
    expect(container.querySelector(".navbar__mobile")).not.toBeInTheDocument();
  });

  it("skips scroll and menu effects under reduced motion", () => {
    globalThis.__reducedMotion = true;
    const { container } = renderAt(<Navbar />);

    expect(stCreate).not.toHaveBeenCalled();
    openMenu();
    expect(container.querySelector(".navbar__mobile")).toBeInTheDocument();
  });

  it("kills the ScrollTrigger on unmount", () => {
    const { unmount } = renderAt(<Navbar />);
    unmount();
    expect(stKill).toHaveBeenCalledOnce();
  });
});
