import { describe, it, expect } from "vitest";
import { screen } from "@testing-library/react";
import { renderAt } from "./helpers/renderAt.jsx";
import Article from "../src/components/article/Article.jsx";
import Feature from "../src/components/feature/Feature.jsx";

describe("Article", () => {
  it("renders image, date and title", () => {
    const { container } = renderAt(
      <Article
        slug="hello-bot"
        imgUrl="/img.webp"
        date="2026-07-08"
        title="Hello bot"
      />,
    );
    expect(container.querySelector("img")).toHaveAttribute("src", "/img.webp");
    expect(screen.getByRole("link", { name: "Hello bot" })).toHaveAttribute(
      "href",
      "/library/hello-bot",
    );
    expect(screen.getByText("2026-07-08")).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: "Hello bot" }),
    ).toBeInTheDocument();
    expect(screen.getByText(/Read Full Article/)).toBeInTheDocument();
  });
});

describe("Feature", () => {
  it("renders title and text", () => {
    renderAt(<Feature title="Floats" text="He really does." />);
    expect(screen.getByRole("heading", { name: "Floats" })).toBeInTheDocument();
    expect(screen.getByText("He really does.")).toBeInTheDocument();
  });
});
