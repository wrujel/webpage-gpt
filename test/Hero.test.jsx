import { describe, it, expect, vi } from "vitest";
import { fireEvent, screen, waitFor } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import { renderAt } from "./helpers/renderAt.jsx";
import { ScrollTrigger } from "../src/lib/gsapSetup.js";
import Main from "../src/containers/main/Main.jsx";

vi.mock("ogl", async () => await import("./helpers/oglMock.js"));

describe("Main (hero)", () => {
  it("renders the hero without booting", () => {
    renderAt(<Main booted={false} />);
    expect(
      screen.getByRole("heading", { name: /Say hi to GPT-Bot/ }),
    ).toBeInTheDocument();
    expect(document.querySelector(".hero__aurora")).toBeInTheDocument();
    expect(screen.getByLabelText("Email address")).toBeInTheDocument();
    expect(screen.getByText(/1,600 people/)).toBeInTheDocument();
  });

  it("plays the intro and cycles bubble phrases once booted", async () => {
    const { rerender } = renderAt(<Main booted={false} />);
    rerender(
      <MemoryRouter>
        <Main booted={true} />
      </MemoryRouter>,
    );

    const bubbleText = document.querySelector(".hero__bubble-text");
    await waitFor(
      () => expect(bubbleText.textContent).toBe("Yes, I float. It's faster."),
      { timeout: 12000 },
    );
  });

  it("stays static under reduced motion", () => {
    globalThis.__reducedMotion = true;
    renderAt(<Main booted={true} />);

    // no aurora canvas, bubble keeps its initial phrase
    expect(document.querySelector(".hero__aurora")).not.toBeInTheDocument();
    expect(document.querySelector(".hero__bubble-text").textContent).toBe(
      "Hi, I'm GPT-Bot — your new assistant.",
    );
  });

  it("keeps the email field focused when the pinned scene refreshes", () => {
    renderAt(<Main booted={false} />);
    const input = screen.getByLabelText("Email address");
    input.focus();
    ScrollTrigger.refresh();
    expect(input).toHaveFocus();
  });

  it("asks for a proper email address before moving on", async () => {
    renderAt(<Main booted={false} />);
    ScrollTrigger.refresh(); // RouteScroll does this in the app
    const input = screen.getByLabelText("Email address");
    fireEvent.change(input, { target: { value: "ada@" } });
    fireEvent.submit(document.querySelector(".hero__form"));

    await waitFor(() =>
      expect(input).toHaveAccessibleDescription(/like name@example.com/),
    );
    expect(input).toHaveFocus();
  });
});
