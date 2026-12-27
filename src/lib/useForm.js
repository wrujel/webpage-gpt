import { useState } from "react";
import { AccountError } from "./accounts";

/**
 * Form state for TextField: spread `field("email")` onto one and pass `submit`
 * to the form. `checks` maps field names to functions returning a message, or
 * "" when the value is fine.
 */
export function useForm({ initial, checks, onSubmit }) {
  const [values, setValues] = useState(initial);
  const [errors, setErrors] = useState({});
  const [pending, setPending] = useState(false);

  const field = (name) => ({
    name,
    value: values[name],
    error: errors[name],
    onChange: (event) => {
      setValues({ ...values, [name]: event.target.value });
      setErrors({ ...errors, [name]: "" });
    },
  });

  const submit = async (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    const fail = (name, message) => {
      setErrors({ [name]: message });
      const input = form.elements[name];
      input?.focus();
      // it may already have had focus, and then focusing doesn't scroll
      input?.scrollIntoView({ block: "nearest" });
    };

    const found = Object.entries(checks)
      .map(([name, check]) => [name, check(values[name])])
      .filter(([, message]) => message);
    if (found.length) {
      fail(...found[0]);
      setErrors(Object.fromEntries(found));
      return;
    }

    setPending(true);
    try {
      await onSubmit(values);
    } catch (error) {
      if (error instanceof AccountError) fail(error.field, error.message);
      else fail("form", "This browser couldn't save that. Please try again.");
    }
    setPending(false);
  };

  return { field, submit, pending, values, formError: errors.form };
}
