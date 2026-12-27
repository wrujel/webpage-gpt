/** Parsed value from localStorage, or null if missing, blocked or broken. */
export const readJson = (key) => {
  try {
    return JSON.parse(localStorage.getItem(key));
  } catch {
    return null;
  }
};

export const writeJson = (key, value) =>
  localStorage.setItem(key, JSON.stringify(value));
