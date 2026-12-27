import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { act, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { renderAt } from "./helpers/renderAt.jsx";
import App from "../src/App.jsx";

const ada = {
  name: "Ada",
  email: "ada@example.com",
  password: "correct horse",
};

const heading = (name) => screen.findByRole("heading", { level: 1, name });
const button = (name) => screen.getByRole("button", { name });
const navbar = () => within(screen.getByRole("navigation"));

const fill = async (user, values) => {
  for (const [label, value] of Object.entries(values)) {
    const input = screen.getByLabelText(label);
    await user.clear(input);
    if (value) await user.type(input, value);
  }
};

const signUpAda = async (user) => {
  await heading("Create your account");
  await fill(user, {
    Name: ada.name,
    Email: ada.email,
    Password: ada.password,
  });
  await user.click(button("Create account"));
  await heading("Hi, Ada");
};

let user;
beforeEach(() => {
  globalThis.__reducedMotion = true;
  user = userEvent.setup();
});
afterEach(() => {
  vi.restoreAllMocks();
});

describe("sign up", () => {
  it("creates an account and never stores the password itself", async () => {
    renderAt(<App />, "/sign-up");
    await signUpAda(user);

    expect(screen.getByText(ada.email)).toBeInTheDocument();
    expect(JSON.stringify({ ...localStorage })).not.toContain(ada.password);
  });

  it("points at every field that needs fixing, first one focused", async () => {
    renderAt(<App />, "/sign-up");
    await heading("Create your account");
    await fill(user, { Email: "ada@", Password: "short" });
    await user.click(button("Create account"));

    expect(screen.getByLabelText("Name")).toHaveFocus();
    expect(screen.getByLabelText("Name")).toHaveAccessibleDescription(
      "Enter your name.",
    );
    expect(screen.getByLabelText("Email")).toBeInvalid();
    expect(screen.getByLabelText("Password")).toHaveAccessibleDescription(
      "Use at least 8 characters.",
    );

    // the message goes away as soon as the field changes
    await user.type(screen.getByLabelText("Name"), "A");
    expect(screen.getByLabelText("Name")).toBeValid();
  });

  it("refuses an email that is already registered", async () => {
    renderAt(<App />, "/sign-up");
    await signUpAda(user);
    await user.click(button("Sign out"));
    await heading("Welcome back");
    await user.click(screen.getByRole("link", { name: "Create an account" }));
    await heading("Create your account");
    await fill(user, {
      Name: "Imposter",
      Email: " ADA@example.com",
      Password: "another one",
    });
    await user.click(button("Create account"));

    await waitFor(() =>
      expect(screen.getByLabelText("Email")).toHaveAccessibleDescription(
        /already an account/,
      ),
    );
    expect(screen.getByLabelText("Email")).toHaveFocus();
  });

  it("says so when the browser can't store anything", async () => {
    renderAt(<App />, "/sign-up");
    await heading("Create your account");
    vi.spyOn(Storage.prototype, "setItem").mockImplementation(() => {
      throw new Error("QuotaExceededError");
    });
    await fill(user, {
      Name: ada.name,
      Email: ada.email,
      Password: ada.password,
    });
    await user.click(button("Create account"));
    expect(await screen.findByRole("alert")).toHaveTextContent(
      /couldn't save/,
    );
  });
});

describe("sign in", () => {
  it("rejects a wrong password, then lets the right one in", async () => {
    renderAt(<App />, "/sign-up");
    await signUpAda(user);
    await user.click(button("Sign out"));
    await heading("Welcome back");

    await fill(user, { Email: ada.email, Password: "wrong" });
    await user.click(button("Sign in"));
    expect(await screen.findByRole("alert")).toHaveTextContent(/don't match/);

    await fill(user, { Password: ada.password });
    await user.click(button("Sign in"));
    expect(await heading("Hi, Ada")).toBeInTheDocument();
  });

  it("gives the same answer for an unknown email", async () => {
    renderAt(<App />, "/sign-in");
    await heading("Welcome back");
    await user.click(button("Sign in"));
    expect(screen.getByLabelText("Email")).toHaveAccessibleDescription(
      "Enter your email address.",
    );
    expect(screen.getByLabelText("Password")).toHaveAccessibleDescription(
      "Enter your password.",
    );

    await fill(user, { Email: "nobody@example.com", Password: "whatever" });
    await user.click(button("Sign in"));
    expect(await screen.findByRole("alert")).toHaveTextContent(/don't match/);
  });

  it("skips the form when already signed in", async () => {
    renderAt(<App />, "/sign-up");
    await signUpAda(user);
    await user.click(navbar().getByRole("link", { name: "Home" }));
    await user.click(screen.getByRole("link", { name: "GPT-Bot login" }));
    expect(await heading("Hi, Ada")).toBeInTheDocument();
  });

  it("can show and hide the password", async () => {
    renderAt(<App />, "/sign-in");
    await heading("Welcome back");
    const password = screen.getByLabelText("Password");
    expect(password).toHaveAttribute("type", "password");
    await user.click(button("Show password"));
    expect(password).toHaveAttribute("type", "text");
    await user.click(button("Hide password"));
    expect(password).toHaveAttribute("type", "password");
  });
});

describe("account", () => {
  it("asks visitors to sign in first", async () => {
    renderAt(<App />, "/account");
    expect(await heading("Welcome back")).toBeInTheDocument();
  });

  it("deletes the account only after a second click", async () => {
    renderAt(<App />, "/sign-up");
    await signUpAda(user);

    await user.click(button("Delete account"));
    await user.click(button("Keep it"));
    expect(localStorage.getItem("gptbot.accounts")).toContain(ada.email);

    await user.click(button("Delete account"));
    await user.click(button("Yes, delete it"));
    expect(await heading("Welcome back")).toBeInTheDocument();
    expect(localStorage.getItem("gptbot.accounts")).not.toContain(ada.email);
  });

  it("follows a sign-out from another tab, and survives broken storage", async () => {
    renderAt(<App />, "/sign-up");
    await signUpAda(user);
    localStorage.setItem("gptbot.session", "{not json");
    act(() => window.dispatchEvent(new Event("storage")));
    expect(await heading("Welcome back")).toBeInTheDocument();
  });
});

describe("navbar when signed in", () => {
  it("opens a menu that closes on Escape, outside clicks and navigation", async () => {
    renderAt(<App />, "/sign-up");
    await signUpAda(user);
    const trigger = navbar().getByRole("button", { name: "Ada" });
    const item = () => navbar().queryByRole("link", { name: "Your account" });

    await user.click(trigger);
    expect(item()).toBeInTheDocument();
    await user.keyboard("a");
    expect(item()).toBeInTheDocument();
    await user.keyboard("{Escape}");
    expect(item()).not.toBeInTheDocument();
    expect(trigger).toHaveFocus();

    await user.click(trigger);
    await user.click(screen.getByRole("heading", { level: 1 }));
    expect(item()).not.toBeInTheDocument();

    await user.click(trigger);
    await user.click(item());
    expect(item()).not.toBeInTheDocument();
  });

  it("offers account and sign out in the mobile menu", async () => {
    const { container } = renderAt(<App />, "/sign-up");
    await signUpAda(user);
    await user.click(button("Open menu"));
    const mobile = within(container.querySelector(".navbar__mobile"));
    expect(
      mobile.getByRole("link", { name: "Your account" }),
    ).toBeInTheDocument();

    await user.click(mobile.getByRole("button", { name: "Sign out" }));
    expect(
      await navbar().findByRole("link", { name: "Sign in" }),
    ).toBeInTheDocument();
  });
});
