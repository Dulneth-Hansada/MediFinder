import { useEffect, useState } from "react";

import LoginVisualPanel from "../components/auth/LoginVisualPanel.jsx";
import Button from "../components/Button.jsx";
import Checkbox from "../components/Checkbox.jsx";
import Logo from "../components/Logo.jsx";
import TextField from "../components/TextField.jsx";
import useForm from "../utils/useForm.js";
import { validators } from "../utils/validation.js";

function ArrowRightIcon() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M4.5 10h11" />
      <path d="m11 5.5 4.5 4.5-4.5 4.5" />
    </svg>
  );
}

function GoogleIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
      <path
        d="M17.64 9.205c0-.639-.057-1.252-.164-1.841H9v3.481h4.844a4.14 4.14 0 0 1-1.796 2.716v2.259h2.908c1.702-1.567 2.684-3.875 2.684-6.615Z"
        fill="#4285F4"
      />
      <path
        d="M9 18c2.43 0 4.467-.806 5.956-2.18l-2.908-2.259c-.806.54-1.837.86-3.048.86-2.344 0-4.328-1.584-5.036-3.711H.957v2.332A8.997 8.997 0 0 0 9 18Z"
        fill="#34A853"
      />
      <path
        d="M3.964 10.71A5.41 5.41 0 0 1 3.682 9c0-.593.102-1.17.282-1.71V4.958H.957A8.997 8.997 0 0 0 0 9c0 1.452.348 2.827.957 4.042l3.007-2.332Z"
        fill="#FBBC05"
      />
      <path
        d="M9 3.58c1.321 0 2.508.454 3.44 1.345l2.582-2.58C13.463.891 11.426 0 9 0A8.997 8.997 0 0 0 .957 4.958L3.964 7.29C4.672 5.163 6.656 3.58 9 3.58Z"
        fill="#EA4335"
      />
    </svg>
  );
}

export default function Login() {
  const [statusMessage, setStatusMessage] = useState("");

  const { values, setValues, field, handleSubmit, formError, submitting } = useForm({
    initialValues: { email: "", password: "", remember: false },
    rules: {
      email: validators.email,
      password: validators.loginPassword,
    },
    onSubmit: async (data) => {
      setStatusMessage(
        `Logged in locally as ${data.email.trim()}. Backend authentication is not connected yet.`
      );
    },
  });

  useEffect(() => {
    document.title = "Login | MediFinder";
  }, []);

  const emailField = field("email");
  const passwordField = field("password");

  const handleFieldChange = (originalOnChange) => (event) => {
    if (statusMessage) setStatusMessage("");
    originalOnChange(event);
  };

  const handlePlaceholderLink = (event) => {
    event.preventDefault();
  };

  return (
    <main className="flex min-h-screen w-full items-center justify-center bg-page-bg px-4 py-8 sm:px-6 lg:px-8">
      <div className="relative flex w-full max-w-[820px] flex-col overflow-hidden rounded-[20px] bg-[#173c99] shadow-[0_24px_60px_-15px_rgba(30,58,138,0.16)] md:flex-row">
        {/* Left White Authentication Panel */}
        <section
          aria-label="Login"
          className="relative z-10 flex w-full flex-col justify-center rounded-[20px] bg-surface px-7 py-9 sm:px-11 sm:py-11 md:w-[56%] md:shrink-0"
        >
          <Logo />

          <div className="mt-7">
            <h1 className="text-[28px] leading-[1.2] font-bold tracking-[-0.02em] text-ink">
              Welcome Back
            </h1>
            <p className="mt-1.5 text-[13.5px] text-muted">
              Log in to your MediFinder account
            </p>
          </div>

          <form onSubmit={handleSubmit} noValidate className="mt-6 flex flex-col gap-3.5">
            <TextField
              label="Email Address"
              type="email"
              autoComplete="email"
              inputMode="email"
              placeholder="Email Address"
              {...emailField}
              onChange={handleFieldChange(emailField.onChange)}
            />

            <TextField
              label="Password"
              type="password"
              autoComplete="current-password"
              placeholder="Password"
              {...passwordField}
              onChange={handleFieldChange(passwordField.onChange)}
            />

            <div className="flex items-center justify-between pt-0.5">
              <Checkbox
                label="Remember me"
                name="remember"
                checked={values.remember}
                onChange={(event) => {
                  if (statusMessage) setStatusMessage("");
                  setValues((prev) => ({ ...prev, remember: event.target.checked }));
                }}
              />
              <a
                href="#forgot-password"
                onClick={handlePlaceholderLink}
                className="text-[13px] text-brand underline underline-offset-2 transition-colors hover:text-brand-hover"
              >
                Forgot password?
              </a>
            </div>

            {formError && (
              <p role="alert" className="text-[12.5px] text-danger">
                {formError}
              </p>
            )}

            {statusMessage && (
              <p
                role="status"
                className="rounded-lg border border-brand/20 bg-brand/5 px-3 py-2 text-[12.5px] text-brand-navy"
              >
                {statusMessage}
              </p>
            )}

            <div className="mt-1.5">
              <Button type="submit" variant="primary" disabled={submitting}>
                <span>{submitting ? "Logging in..." : "Login"}</span>
                {!submitting && <ArrowRightIcon />}
              </Button>
            </div>

            <div className="my-1 flex items-center gap-3">
              <span className="h-px flex-1 bg-line" aria-hidden="true" />
              <span className="text-[12.5px] italic text-muted">or</span>
              <span className="h-px flex-1 bg-line" aria-hidden="true" />
            </div>

            <Button
              variant="secondary"
              onClick={() =>
                setStatusMessage("Google login will be connected once backend OAuth is ready.")
              }
            >
              <GoogleIcon />
              <span>Continue with Google</span>
            </Button>

            <p className="mt-2.5 text-center text-[13px] text-ink-secondary">
              Don&apos;t have an account?{" "}
              <a
                href="#register"
                className="font-medium text-brand hover:underline"
              >
                Register
              </a>
            </p>
          </form>
        </section>

        {/* Right Photo & Glassmorphism Feature Panel */}
        <LoginVisualPanel />
      </div>
    </main>
  );
}
