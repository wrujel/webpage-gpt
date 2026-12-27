import { describe, it, expect } from "vitest";
import { screen, fireEvent } from "@testing-library/react";
import { renderAt } from "./helpers/renderAt.jsx";
import App from "../src/App.jsx";

describe("App", () => {
  it("renders every section once the preloader reveals", () => {
    globalThis.__reducedMotion = true; // preloader finishes instantly
    renderAt(<App />);

    // preloader unmounted itself
    expect(screen.queryByText("Initializing GPT-Bot")).not.toBeInTheDocument();

    // navbar, hero and footer landmarks
    expect(screen.getByRole("link", { name: "GPT-Bot" })).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: /Say hi to GPT-Bot/i }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: "Request Early Access" }),
    ).toBeInTheDocument();
    expect(document.title).toBe("GPT-Bot — Your Floating AI Assistant");
  });

  it("shows the 404 page for unknown addresses, without the preloader", () => {
    globalThis.__reducedMotion = true;
    renderAt(<App />, "/nope");

    expect(screen.queryByText("Initializing GPT-Bot")).not.toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: /floated off/ }),
    ).toBeInTheDocument();
    expect(document.title).toBe("Page not found — GPT-Bot");

    fireEvent.click(screen.getByRole("link", { name: /Back to the home/ }));
    expect(
      screen.getByRole("heading", { name: /Say hi to GPT-Bot/i }),
    ).toBeInTheDocument();
  });
});
