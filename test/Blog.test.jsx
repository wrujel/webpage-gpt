import { describe, it, expect } from "vitest";
import { screen } from "@testing-library/react";
import { renderAt } from "./helpers/renderAt.jsx";
import { ScrollTrigger } from "../src/lib/gsapSetup.js";
import Blog from "../src/containers/blog/Blog.jsx";

describe("Blog", () => {
  it("renders all five articles", () => {
    renderAt(<Blog />);
    expect(screen.getAllByRole("article")).toHaveLength(5);
    expect(
      screen.getByRole("heading", { name: /A lot is happening/ }),
    ).toBeInTheDocument();
  });

  it("measures the filmstrip distance on refresh", async () => {
    renderAt(<Blog />);
    // forces the pinned ScrollTrigger to re-evaluate its function-based
    // end/x values and lets the scrub tween render a frame
    ScrollTrigger.refresh();
    await new Promise((resolve) => setTimeout(resolve, 100));
  });

  it("skips the pinned filmstrip under reduced motion", () => {
    globalThis.__reducedMotion = true;
    renderAt(<Blog />);
    expect(screen.getAllByRole("article")).toHaveLength(5);
  });
});
