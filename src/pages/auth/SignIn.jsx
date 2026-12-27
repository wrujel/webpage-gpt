import { Link, Navigate, useLocation } from "react-router";
import { TextField } from "../../components";
import { signIn, useUser } from "../../lib/accounts";
import { useForm } from "../../lib/useForm";
import { usePageTitle } from "../../lib/usePageTitle";
import { checkEmail, checkPassword } from "../../lib/validation";
import AuthLayout from "./AuthLayout";

const SignIn = () => {
  const { state } = useLocation();
  const user = useUser();
  const { field, submit, pending, formError } = useForm({
    initial: { email: "", password: "" },
    checks: { email: checkEmail, password: checkPassword },
    onSubmit: signIn,
  });
  usePageTitle("Sign in");

  if (user) return <Navigate to={state?.from ?? "/account"} replace />;

  return (
    <AuthLayout
      title="Welcome back"
      intro={
        <>
          New here?{" "}
          <Link to="/sign-up" state={state}>
            Create an account
          </Link>
        </>
      }
      says="There you are. I kept your spot warm."
    >
      <form className="auth__form" onSubmit={submit} noValidate>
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
          autoComplete="current-password"
        />
        {formError && (
          <p className="form-error" role="alert">
            {formError}
          </p>
        )}
        <button type="submit" className="button" disabled={pending}>
          Sign in
        </button>
      </form>
    </AuthLayout>
  );
};

export default SignIn;
