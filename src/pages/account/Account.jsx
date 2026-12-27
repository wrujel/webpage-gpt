import { useState } from "react";
import { Navigate } from "react-router";
import { deleteAccount, signOut, useUser } from "../../lib/accounts";
import { usePageTitle } from "../../lib/usePageTitle";
import "./Account.css";

const formatDate = (iso) =>
  new Date(iso).toLocaleDateString("en-GB", { dateStyle: "long" });

const Account = () => {
  const user = useUser();
  const [confirming, setConfirming] = useState(false);
  usePageTitle("Your account");

  if (!user)
    return <Navigate to="/sign-in" state={{ from: "/account" }} replace />;

  return (
    <section className="account section__padding">
      <h1 className="display-heading">Hi, {user.name}</h1>

      <div className="account__grid">
        <div className="account__card">
          <h2>Your details</h2>
          <dl>
            <div>
              <dt>Name</dt>
              <dd>{user.name}</dd>
            </div>
            <div>
              <dt>Email</dt>
              <dd>{user.email}</dd>
            </div>
            <div>
              <dt>Member since</dt>
              <dd>{formatDate(user.createdAt)}</dd>
            </div>
          </dl>
          <button type="button" className="button--quiet" onClick={signOut}>
            Sign out
          </button>
        </div>
      </div>

      <div className="account__danger">
        <p>
          This account exists only in this browser. Deleting it removes it for
          good.
        </p>
        {confirming ? (
          <div className="account__confirm">
            <button
              type="button"
              className="button--quiet button--danger"
              onClick={deleteAccount}
            >
              Yes, delete it
            </button>
            <button
              type="button"
              className="button--quiet"
              onClick={() => setConfirming(false)}
            >
              Keep it
            </button>
          </div>
        ) : (
          <button
            type="button"
            className="button--quiet"
            onClick={() => setConfirming(true)}
          >
            Delete account
          </button>
        )}
      </div>
    </section>
  );
};

export default Account;
