import { useSyncExternalStore } from "react";

/**
 * Simulated accounts. Everything stays in this browser's localStorage and
 * nothing is sent anywhere. Passwords are only ever stored as a salted hash.
 */
const ACCOUNTS_KEY = "gptbot.accounts";
const SESSION_KEY = "gptbot.session";

/** A problem the visitor can fix; `field` is the input it belongs to. */
export class AccountError extends Error {
  constructor(field, message) {
    super(message);
    this.field = field;
  }
}

const read = (key) => {
  try {
    return JSON.parse(localStorage.getItem(key));
  } catch {
    return null; // storage blocked, or edited by hand
  }
};
const readAccounts = () => read(ACCOUNTS_KEY) ?? {};
const write = (key, value) => localStorage.setItem(key, JSON.stringify(value));

const loadUser = () => {
  const account = readAccounts()[read(SESSION_KEY)];
  if (!account) return null;
  const { name, email, createdAt } = account;
  return { name, email, createdAt };
};

let user = loadUser();
const listeners = new Set();
const refresh = () => {
  user = loadUser();
  listeners.forEach((listener) => listener());
};
const subscribe = (listener) => {
  listeners.add(listener);
  return () => listeners.delete(listener);
};

// signing in or out in another tab applies here too
window.addEventListener("storage", refresh);

/** The signed-in user (`{ name, email, createdAt }`), or null. */
export const useUser = () => useSyncExternalStore(subscribe, () => user);

const toHex = (bytes) =>
  Array.from(new Uint8Array(bytes), (b) => b.toString(16).padStart(2, "0")).join(
    "",
  );

const hashPassword = async (password, salt) => {
  const encoder = new TextEncoder();
  const key = await crypto.subtle.importKey(
    "raw",
    encoder.encode(password),
    "PBKDF2",
    false,
    ["deriveBits"],
  );
  const bits = await crypto.subtle.deriveBits(
    {
      name: "PBKDF2",
      hash: "SHA-256",
      salt: encoder.encode(salt),
      iterations: 200_000,
    },
    key,
    256,
  );
  return toHex(bits);
};

const normalize = (email) => email.trim().toLowerCase();

/** Creates an account and signs it in. */
export async function signUp({ name, email, password }) {
  const id = normalize(email);
  if (readAccounts()[id]) {
    throw new AccountError(
      "email",
      "There is already an account with this email. Sign in instead.",
    );
  }
  const salt = toHex(crypto.getRandomValues(new Uint8Array(16)));
  const hash = await hashPassword(password, salt);
  const createdAt = new Date().toISOString();

  write(ACCOUNTS_KEY, {
    ...readAccounts(),
    [id]: { name: name.trim(), email: id, salt, hash, createdAt },
  });
  write(SESSION_KEY, id);
  refresh();
}

export async function signIn({ email, password }) {
  const id = normalize(email);
  const account = readAccounts()[id];
  const matches =
    account && (await hashPassword(password, account.salt)) === account.hash;
  if (!matches) {
    // doesn't say which of the two is wrong
    throw new AccountError("form", "That email and password don't match.");
  }
  write(SESSION_KEY, id);
  refresh();
}

export function signOut() {
  localStorage.removeItem(SESSION_KEY);
  refresh();
}

/** Deletes the signed-in account from this browser. */
export function deleteAccount() {
  const accounts = readAccounts();
  delete accounts[user.email];
  write(ACCOUNTS_KEY, accounts);
  signOut();
}
