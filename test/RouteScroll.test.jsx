import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { act, screen, fireEvent } from "@testing-library/react";
import { Link, useLocation, useNavigate } from "react-router";
import { renderAt } from "./helpers/renderAt.jsx";
import RouteScroll from "../src/components/routeScroll/RouteScroll.jsx";
import * as smoothScroll from "../src/lib/smoothScroll.js";

const Site = () => {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  return (
    <div key={pathname}>
      <Link to="/">Home</Link>
      <Link to="/#blog">Blog</Link>
      <Link to="/about">About</Link>
      <button onClick={() => navigate(-1)}>Back</button>
      <section id="blog" />
      <RouteScroll />
    </div>
  );
};

let scrollTo;
const click = (name) => fireEvent.click(screen.getByText(name));
const userScrollsTo = (y) => {
  window.scrollY = y;
  act(() => window.dispatchEvent(new Event("scroll")));
};

beforeEach(() => {
  window.scrollY = 0;
  scrollTo = vi.spyOn(smoothScroll, "scrollToY").mockImplementation(() => {});
  vi.spyOn(smoothScroll, "sectionTop").mockReturnValue(5910);
});

afterEach(() => {
  vi.restoreAllMocks();
});

describe("RouteScroll", () => {
  it("opens a new page at the top, without easing", () => {
    renderAt(<Site />);
    click("About");
    expect(scrollTo).toHaveBeenLastCalledWith(0, { immediate: true });
  });

  it("eases to the top when the current page is opened again", () => {
    renderAt(<Site />);
    userScrollsTo(900);
    click("Home");
    expect(scrollTo).toHaveBeenLastCalledWith(0, { immediate: false });
  });

  it("goes to a #hash section, and ignores unknown ones", () => {
    renderAt(<Site />, "/#nothing-here");
    expect(scrollTo).toHaveBeenLastCalledWith(0, { immediate: true });
    click("Blog");
    expect(scrollTo).toHaveBeenLastCalledWith(5910, { immediate: false });
  });

  it("returns to the previous position on Back", () => {
    renderAt(<Site />);
    userScrollsTo(1234);
    click("About");
    userScrollsTo(80);
    click("Back");
    expect(scrollTo).toHaveBeenLastCalledWith(1234, { immediate: true });
  });
});
