import { useId, useState } from "react";
import PropTypes from "prop-types";
import "./TextField.css";

/** Labelled input with a hint, an error message and, for passwords, a reveal button. */
const TextField = ({ label, hint, error, type = "text", ...input }) => {
  const id = useId();
  const [revealed, setRevealed] = useState(false);
  const isPassword = type === "password";
  const note = error || hint;

  return (
    <div className={`text-field${error ? " text-field--invalid" : ""}`}>
      <label htmlFor={id}>{label}</label>
      <div className="text-field__control">
        <input
          {...input}
          id={id}
          type={isPassword && revealed ? "text" : type}
          aria-invalid={Boolean(error)}
          aria-describedby={note ? `${id}-note` : undefined}
        />
        {isPassword && (
          <button
            type="button"
            aria-label={revealed ? "Hide password" : "Show password"}
            onClick={() => setRevealed(!revealed)}
          >
            {revealed ? "Hide" : "Show"}
          </button>
        )}
      </div>
      {note && (
        <p className="text-field__note" id={`${id}-note`}>
          {note}
        </p>
      )}
    </div>
  );
};

TextField.propTypes = {
  label: PropTypes.string.isRequired,
  hint: PropTypes.string,
  error: PropTypes.string,
  type: PropTypes.string,
};

export default TextField;
