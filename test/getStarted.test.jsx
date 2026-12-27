import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { renderAt } from "./helpers/renderAt.jsx";
import App from "../src/App.jsx";

const heading = (name, level = 2) =>
  screen.findByRole("heading", { level, name });
const click = (role, name) => user.click(screen.getByRole(role, { name }));

let user;
beforeEach(() => {
  globalThis.__reducedMotion = true;
  user = userEvent.setup();
});
afterEach(() => {
  vi.restoreAllMocks();
});

// from the hero to the last step, as Ada
const walkToFinish = async () => {
  await user.type(
    screen.getByLabelText("Email address"),
    " Ada@example.com{Enter}",
  );
  await heading("Who is it for?");
  await user.type(screen.getByLabelText("Name"), "Ada");
  await click("button", "Continue");
  await heading("Where will he help?");
  await click("radio", /At school/);
  await click("button", "Continue");
  await heading("Which finish?");
  await click("radio", "Tide");
};

describe("Get started", () => {
  it("goes from the hero form to an account with the place on it", async () => {
    renderAt(<App />);
    await walkToFinish();
    await click("button", "Save my place");

    const title = await heading(/You're number [12],\d{3}/, 1);
    const place = title.textContent.match(/[\d,]+/)[0];
    expect(screen.getByRole("heading", { name: "Your GPT-Bot" })).toHaveFocus();
    expect(screen.getByText("Tide")).toBeInTheDocument();
    expect(screen.getByText("At school")).toBeInTheDocument();

    // name and email carry over to the sign-up form
    await click("link", "Create an account");
    await heading("Create your account", 1);
    expect(screen.getByLabelText("Name")).toHaveValue("Ada");
    expect(screen.getByLabelText("Email")).toHaveValue("ada@example.com");
    await user.type(screen.getByLabelText("Password"), "correct horse");
    await click("button", "Create account");

    await heading("Hi, Ada", 1);
    expect(screen.getByText(place)).toBeInTheDocument();
    expect(screen.getByRole("img", { name: /Tide finish/ })).toBeVisible();

    // coming back shows the saved place, not the questions
    await click("link", "Request Early Access");
    await heading(`You're number ${place}`, 1);
    await click("link", "Go to your account");
    await heading("Hi, Ada", 1);

    // the place goes away with the account
    await click("button", "Delete account");
    await click("button", "Yes, delete it");
    await heading("Welcome back", 1);
    expect(localStorage.getItem("gptbot.reservation")).toBeNull();
  });

  it("checks the details, and Back keeps the answers", async () => {
    renderAt(<App />, "/get-started");
    await heading("Who is it for?");
    await click("button", "Continue");
    expect(screen.getByLabelText("Name")).toHaveFocus();
    expect(screen.getByLabelText("Email")).toBeInvalid();

    await user.type(screen.getByLabelText("Name"), "Ada");
    await user.type(screen.getByLabelText("Email"), "ada@example.com");
    await click("button", "Continue");
    expect(await heading("Where will he help?")).toHaveFocus();
    await click("button", "Back");
    await heading("Who is it for?");
    expect(screen.getByLabelText("Name")).toHaveValue("Ada");
  });

  it("can start over", async () => {
    renderAt(<App />);
    await walkToFinish();
    await click("button", "Save my place");
    await heading(/You're number/, 1);
    await click("button", "Start over");
    await heading("Save your place", 1);
    expect(localStorage.getItem("gptbot.reservation")).toBeNull();
  });

  it("says so when the place can't be saved", async () => {
    renderAt(<App />);
    await walkToFinish();
    vi.spyOn(Storage.prototype, "setItem").mockImplementation(() => {
      throw new Error("QuotaExceededError");
    });
    await click("button", "Save my place");
    expect(await screen.findByRole("alert")).toHaveTextContent(/couldn't save/);
  });

  it("starts with the details of a signed-in visitor", async () => {
    renderAt(<App />, "/sign-up");
    await heading("Create your account", 1);
    await user.type(screen.getByLabelText("Name"), "Ada");
    await user.type(screen.getByLabelText("Email"), "ada@example.com");
    await user.type(screen.getByLabelText("Password"), "correct horse");
    await click("button", "Create account");
    await heading("Hi, Ada", 1);

    await click("link", "Save your place");
    await heading("Who is it for?");
    expect(screen.getByLabelText("Name")).toHaveValue("Ada");
    expect(screen.getByLabelText("Email")).toHaveValue("ada@example.com");
  });
});
