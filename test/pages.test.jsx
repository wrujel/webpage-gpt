import { describe, it, expect, beforeEach } from "vitest";
import { screen, fireEvent, waitFor, within } from "@testing-library/react";
import { renderAt } from "./helpers/renderAt.jsx";
import App from "../src/App.jsx";
import { articles } from "../src/containers/blog/blog.data.js";

beforeEach(() => {
  globalThis.__reducedMotion = true; // reveals would hide targets at t=0
});

const nav = () => within(screen.getByRole("navigation"));

describe("navigation", () => {
  it.each([
    ["What is GPT-Bot", /look in the eye/],
    ["The Robot", /good manners/],
    ["Case Studies", /made himself useful/],
    ["Library", articles.at(-1).title],
  ])("opens %s from the navbar", async (name, heading) => {
    renderAt(<App />);
    fireEvent.click(nav().getByRole("link", { name }));

    expect(
      await screen.findByRole("heading", { level: 1, name: heading }),
    ).toBeInTheDocument();
    expect(nav().getByRole("link", { name })).toHaveAttribute(
      "aria-current",
      "page",
    );
    await waitFor(() => expect(document.title).toBe(`${name} — GPT-Bot`));
  });
});

describe("The Robot", () => {
  it("explains the part picked from the list or on the robot", async () => {
    const { container } = renderAt(<App />, "/robot");
    expect(await screen.findByText(/two depth cameras/)).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "Thrusters" }));
    expect(screen.getByText(/ducted ion thrusters/)).toBeInTheDocument();
    expect(screen.queryByText(/two depth cameras/)).not.toBeInTheDocument();

    fireEvent.click(container.querySelector(".robot__dot"));
    expect(screen.getByText(/droop a little/)).toBeInTheDocument();
  });

  it("shows the chosen finish on the robot", async () => {
    renderAt(<App />, "/robot");
    fireEvent.click(await screen.findByRole("radio", { name: "Graphite" }));

    const figure = screen.getByRole("img", { name: /Graphite finish/ });
    expect(figure.style.filter).toContain("grayscale");
    expect(screen.getByText(/No colour at all/)).toBeInTheDocument();
  });
});

describe("Library", () => {
  it("lists the newest article first and filters by topic", async () => {
    renderAt(<App />, "/library");
    const cards = await screen.findAllByRole("article");
    expect(cards).toHaveLength(articles.length);
    expect(cards[0]).toHaveTextContent("2026-07-29");

    fireEvent.click(screen.getByRole("button", { name: "Engineering" }));
    expect(screen.getAllByRole("article")).toHaveLength(2);
  });

  it("opens every article, and links on to the next one", async () => {
    const last = articles.at(-1);
    renderAt(<App />, `/library/${last.slug}`);
    expect(
      await screen.findByRole("heading", { level: 1, name: last.title }),
    ).toBeInTheDocument();
    expect(screen.getByText(/min read/)).toBeInTheDocument();

    // the last one wraps around to the first
    fireEvent.click(screen.getByRole("link", { name: articles[0].title }));
    expect(
      await screen.findByRole("heading", { level: 1, name: articles[0].title }),
    ).toBeInTheDocument();
  });

  it("shows the 404 page for an unknown article", async () => {
    renderAt(<App />, "/library/nope");
    expect(
      await screen.findByRole("heading", { name: /floated off/ }),
    ).toBeInTheDocument();
  });
});
