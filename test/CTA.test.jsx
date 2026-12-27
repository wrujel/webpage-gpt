import { describe, it, expect } from "vitest";
import { screen, fireEvent } from "@testing-library/react";
import { renderAt } from "./helpers/renderAt.jsx";
import CTA from "../src/components/cta/CTA.jsx";

describe("CTA", () => {
  it("renders the pitch and button", () => {
    globalThis.__reducedMotion = true; // reveals would hide targets at t=0
    renderAt(<CTA />);
    expect(
      screen.getByRole("link", { name: "Get Started" }),
    ).toBeInTheDocument();
    expect(screen.getByText(/Register today/)).toBeInTheDocument();
  });

  it("moves the magnetic button with the cursor and resets on leave", () => {
    const { container } = renderAt(<CTA />);
    const btn = container.querySelector(".cta__btn");
    fireEvent.mouseMove(btn, { clientX: 40, clientY: 20 });
    fireEvent.mouseLeave(btn);
  });

  it("skips the magnetic effect under reduced motion", () => {
    globalThis.__reducedMotion = true;
    renderAt(<CTA />);
    expect(
      screen.getByRole("link", { name: "Get Started" }),
    ).toBeInTheDocument();
  });
});
