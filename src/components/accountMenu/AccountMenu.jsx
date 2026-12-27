import { useEffect, useRef, useState } from "react";
import PropTypes from "prop-types";
import { Link } from "react-router";
import { signOut } from "../../lib/accounts";
import "./AccountMenu.css";

/** The signed-in corner of the navbar: a name that opens a small menu. */
const AccountMenu = ({ user }) => {
  const [open, setOpen] = useState(false);
  const root = useRef(null);
  const trigger = useRef(null);

  useEffect(() => {
    if (!open) return;
    const onPointer = (event) => {
      if (!root.current.contains(event.target)) setOpen(false);
    };
    const onKey = (event) => {
      if (event.key !== "Escape") return;
      setOpen(false);
      trigger.current.focus();
    };
    document.addEventListener("pointerdown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div className="account-menu" ref={root}>
      <button
        type="button"
        className="account-menu__trigger"
        aria-expanded={open}
        ref={trigger}
        onClick={() => setOpen(!open)}
      >
        <span className="account-menu__avatar" aria-hidden="true">
          {user.name[0]}
        </span>
        <span className="account-menu__name">{user.name}</span>
      </button>
      {open && (
        <ul className="account-menu__list">
          <li>
            <Link to="/account" onClick={() => setOpen(false)}>
              Your account
            </Link>
          </li>
          <li>
            <button type="button" onClick={signOut}>
              Sign out
            </button>
          </li>
        </ul>
      )}
    </div>
  );
};

AccountMenu.propTypes = {
  user: PropTypes.shape({ name: PropTypes.string.isRequired }).isRequired,
};

export default AccountMenu;
