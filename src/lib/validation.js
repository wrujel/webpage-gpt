export const MIN_PASSWORD = 8;

const required = (message) => (value) => (value.trim() ? "" : message);

export const checkName = required("Enter your name.");

export const checkEmail = (value) => {
  if (!value.trim()) return "Enter your email address.";
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim())
    ? ""
    : "Enter an email address like name@example.com.";
};

export const checkPassword = required("Enter your password.");

export const checkNewPassword = (value) =>
  value.length >= MIN_PASSWORD
    ? ""
    : `Use at least ${MIN_PASSWORD} characters.`;
