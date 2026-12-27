import { useState } from "react";
import { Navigate } from "react-router";
import { ArrowLink } from "../../components";
import { findFinish } from "../../components/finishPicker/finishes";
import { deleteAccount, signOut, useUser } from "../../lib/accounts";
import {
  cancelReservation,
  findUse,
  getReservation,
} from "../../lib/reservation";
import { usePageTitle } from "../../lib/usePageTitle";
import robot from "../../assets/ai_robot.png";
import "./Account.css";

const formatDate = (iso) =>
  new Date(iso).toLocaleDateString("en-GB", { dateStyle: "long" });

const Account = () => {
  const user = useUser();
  const [confirming, setConfirming] = useState(false);
  usePageTitle("Your account");

  if (!user)
    return <Navigate to="/sign-in" state={{ from: "/account" }} replace />;

  // someone else may have reserved in this browser
  const saved = getReservation();
  const reservation = saved?.email === user.email ? saved : null;
  const finish = reservation && findFinish(reservation.finish);

  const remove = () => {
    if (reservation) cancelReservation();
    deleteAccount();
  };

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

        <div className="account__card">
          <h2>Your GPT-Bot</h2>
          {reservation ? (
            <>
              <dl>
                <div>
                  <dt>Place on the list</dt>
                  <dd>{reservation.number.toLocaleString("en-US")}</dd>
                </div>
                <div>
                  <dt>Finish</dt>
                  <dd>{finish.name}</dd>
                </div>
                <div>
                  <dt>He will help</dt>
                  <dd>{findUse(reservation.use).name}</dd>
                </div>
              </dl>
              <img
                className="account__robot"
                src={robot}
                alt={`GPT-Bot in the ${finish.name} finish`}
                style={{ filter: finish.filter }}
              />
            </>
          ) : (
            <>
              <p>You haven&apos;t saved a place on the list yet.</p>
              <ArrowLink to="/get-started">Save your place</ArrowLink>
            </>
          )}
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
              onClick={remove}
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
