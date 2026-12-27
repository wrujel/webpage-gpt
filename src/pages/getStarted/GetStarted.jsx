import { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router";
import { FinishPicker, RobotLayout, TextField } from "../../components";
import { findFinish } from "../../components/finishPicker/finishes";
import { useUser } from "../../lib/accounts";
import {
  cancelReservation,
  findUse,
  getReservation,
  reserve,
  uses,
} from "../../lib/reservation";
import { useForm } from "../../lib/useForm";
import { usePageTitle } from "../../lib/usePageTitle";
import { checkEmail, checkName } from "../../lib/validation";
import "./GetStarted.css";

const steps = [
  { title: "Who is it for?", says: "Hi! First things first: who are you?" },
  { title: "Where will he help?", says: "Where will we be working?" },
  { title: "Which finish?", says: "Dress me up. I don't mind." },
];

const GetStarted = () => {
  const { state } = useLocation(); // the hero form sends { email }
  const user = useUser();
  const [reservation, setReservation] = useState(getReservation);
  const [step, setStep] = useState(0);
  const [use, setUse] = useState("home");
  const [finish, setFinish] = useState("aurora");
  const heading = useRef(null);
  const moved = useRef(false);
  usePageTitle("Get started");

  const goTo = (next) => {
    moved.current = true;
    setStep(next);
  };

  const details = useForm({
    initial: {
      name: user?.name ?? "",
      email: state?.email ?? user?.email ?? "",
    },
    checks: { name: checkName, email: checkEmail },
    onSubmit: () => goTo(1),
  });
  const finishing = useForm({
    initial: {},
    checks: {},
    onSubmit: () => {
      const { name, email } = details.values;
      setReservation(
        reserve({
          name: name.trim(),
          email: email.trim().toLowerCase(),
          use,
          finish,
        }),
      );
      goTo(0);
    },
  });

  // each step replaces the last one, so bring keyboard and screen reader along
  useEffect(() => {
    if (moved.current) heading.current.focus();
  }, [step, reservation]);

  if (reservation) {
    const { name, email, number } = reservation;
    const chosen = findFinish(reservation.finish);
    return (
      <RobotLayout
        title={`You're number ${number.toLocaleString("en-US")}`}
        intro={`Your place is saved, ${name}. This is a demo, so no email will arrive, and sadly no robot either.`}
        says={`See you soon, ${name}!`}
        filter={chosen.filter}
      >
        <div className="get-started__done">
          <h2 className="get-started__title" ref={heading} tabIndex={-1}>
            Your GPT-Bot
          </h2>
          <dl className="get-started__summary">
            <div>
              <dt>Finish</dt>
              <dd>{chosen.name}</dd>
            </div>
            <div>
              <dt>He will help</dt>
              <dd>{findUse(reservation.use).name}</dd>
            </div>
          </dl>
          {user ? (
            <Link to="/account" className="button">
              Go to your account
            </Link>
          ) : (
            <Link to="/sign-up" state={{ name, email }} className="button">
              Create an account
            </Link>
          )}
          <button
            type="button"
            className="button--quiet"
            onClick={() => {
              cancelReservation();
              setReservation(null);
            }}
          >
            Start over
          </button>
        </div>
      </RobotLayout>
    );
  }

  const back = (
    <button
      type="button"
      className="button--quiet"
      onClick={() => goTo(step - 1)}
    >
      Back
    </button>
  );

  return (
    <RobotLayout
      title="Save your place"
      intro="Three quick questions and you are on the list for early access."
      says={steps[step].says}
      filter={findFinish(finish).filter}
    >
      <div className="get-started__progress">
        <p>
          Step {step + 1} of {steps.length}
        </p>
        <div aria-hidden="true">
          <span style={{ scale: `${(step + 1) / steps.length} 1` }} />
        </div>
      </div>
      <h2 className="get-started__title" ref={heading} tabIndex={-1}>
        {steps[step].title}
      </h2>

      {step === 0 && (
        <form className="form" onSubmit={details.submit} noValidate>
          <TextField
            {...details.field("name")}
            label="Name"
            autoComplete="name"
          />
          <TextField
            {...details.field("email")}
            label="Email"
            type="email"
            autoComplete="email"
          />
          <button type="submit" className="button">
            Continue
          </button>
        </form>
      )}

      {step === 1 && (
        <form
          className="form"
          onSubmit={(event) => {
            event.preventDefault();
            goTo(2);
          }}
        >
          <fieldset className="get-started__uses">
            <legend>Pick the place he would spend most of his time.</legend>
            {uses.map(({ id, name, text }) => (
              <label key={id}>
                <input
                  type="radio"
                  name="use"
                  value={id}
                  checked={use === id}
                  onChange={() => setUse(id)}
                />
                <span>
                  <strong>{name}</strong>
                  {text}
                </span>
              </label>
            ))}
          </fieldset>
          <div className="get-started__actions">
            {back}
            <button type="submit" className="button">
              Continue
            </button>
          </div>
        </form>
      )}

      {step === 2 && (
        <form className="form" onSubmit={finishing.submit}>
          <FinishPicker value={finish} onChange={setFinish} />
          <p aria-live="polite">{findFinish(finish).text}</p>
          {finishing.formError && (
            <p className="form-error" role="alert">
              {finishing.formError}
            </p>
          )}
          <div className="get-started__actions">
            {back}
            <button type="submit" className="button">
              Save my place
            </button>
          </div>
        </form>
      )}
    </RobotLayout>
  );
};

export default GetStarted;
