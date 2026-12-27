import { Link, Navigate, useLocation } from "react-router";
import { TextField } from "../../components";
import { signUp, useUser } from "../../lib/accounts";
import { useForm } from "../../lib/useForm";
import { usePageTitle } from "../../lib/usePageTitle";
import {
  MIN_PASSWORD,
  checkEmail,
  checkName,
  checkNewPassword,
} from "../../lib/validation";
import AuthLayout from "./AuthLayout";

const SignUp = () => {
  // other pages can hand over details they already have
  const { state } = useLocation();
  const user = useUser();
  const { field, submit, pending, formError } = useForm({
    initial: {
      name: state?.name ?? "",
      email: state?.email ?? "",
      password: "",
    },
    checks: {
      name: checkName,
      email: checkEmail,
      password: checkNewPassword,
    },
    onSubmit: signUp,
  });
  usePageTitle("Sign up");

  if (user) return <Navigate to={state?.from ?? "/account"} replace />;

  return (
    <AuthLayout
      title="Create your account"
      intro={
        <>
          Already have one?{" "}
          <Link to="/sign-in" state={state}>
            Sign in
          </Link>
        </>
      }
      says="Nice to meet you. What should I call you?"
    >
      <form className="auth__form" onSubmit={submit} noValidate>
        <TextField {...field("name")} label="Name" autoComplete="name" />
        <TextField
          {...field("email")}
          label="Email"
          type="email"
          autoComplete="email"
        />
        <TextField
          {...field("password")}
          label="Password"
          type="password"
          autoComplete="new-password"
          hint={`At least ${MIN_PASSWORD} characters.`}
        />
        {formError && (
          <p className="form-error" role="alert">
            {formError}
          </p>
        )}
        <button type="submit" className="button" disabled={pending}>
          Create account
        </button>
        <p className="auth__note">
          This is a demo. Your account stays in this browser, so please
          don&apos;t use a password you use elsewhere.
        </p>
      </form>
    </AuthLayout>
  );
};

export default SignUp;
