import { useState } from "react";

import Button from "../Button.jsx";
import Checkbox from "../Checkbox.jsx";
import TextField from "../TextField.jsx";
import useForm from "../../utils/useForm.js";
import { validators } from "../../utils/validation.js";

export default function CustomerRegisterForm() {
  const [acceptedTerms, setAcceptedTerms] = useState(false);
  const [statusMessage, setStatusMessage] = useState("");

  const { field, handleSubmit, formError, submitting } = useForm({
    initialValues: {
      fullName: "",
      email: "",
      phone: "",
      password: "",
      confirmPassword: "",
      role: "customer",
    },
    rules: {
      fullName: validators.fullName,
      email: validators.email,
      phone: validators.phone,
      password: validators.newPassword,
      confirmPassword: validators.confirmPassword,
    },
    onSubmit: async (data) => {
      setStatusMessage(
        `Account details validated locally for ${data.fullName.trim()} (Customer). Backend registration is not connected yet.`
      );
    },
  });

  const fullNameField = field("fullName");
  const emailField = field("email");
  const phoneField = field("phone");
  const passwordField = field("password");
  const confirmPasswordField = field("confirmPassword");

  const handleFieldChange = (originalOnChange) => (event) => {
    if (statusMessage) setStatusMessage("");
    originalOnChange(event);
  };

  const preventPlaceholderNav = (event) => {
    event.preventDefault();
  };

  return (
    <form onSubmit={handleSubmit} noValidate className="mt-4 flex flex-col gap-3">
      <TextField
        label="Full Name"
        type="text"
        autoComplete="name"
        placeholder="Enter your full name"
        {...fullNameField}
        onChange={handleFieldChange(fullNameField.onChange)}
      />

      <TextField
        label="Email"
        type="email"
        autoComplete="email"
        inputMode="email"
        placeholder="Enter your email"
        {...emailField}
        onChange={handleFieldChange(emailField.onChange)}
      />

      <TextField
        label="Phone Number"
        type="tel"
        autoComplete="tel"
        inputMode="tel"
        placeholder="Enter your phone number"
        {...phoneField}
        onChange={handleFieldChange(phoneField.onChange)}
      />

      <TextField
        label="Password"
        type="password"
        autoComplete="new-password"
        placeholder="Create a password"
        {...passwordField}
        onChange={handleFieldChange(passwordField.onChange)}
      />

      <TextField
        label="Confirm Password"
        type="password"
        autoComplete="new-password"
        placeholder="Confirm your password"
        {...confirmPasswordField}
        onChange={handleFieldChange(confirmPasswordField.onChange)}
      />

      <div className="pt-0.5">
        <Checkbox
          name="acceptedTerms"
          checked={acceptedTerms}
          onChange={(event) => setAcceptedTerms(event.target.checked)}
          label={
            <span className="text-[12px] text-muted">
              I accept the{" "}
              <a
                href="#terms"
                onClick={preventPlaceholderNav}
                className="font-medium text-brand hover:underline"
              >
                Terms of Use
              </a>{" "}
              and{" "}
              <a
                href="#privacy"
                onClick={preventPlaceholderNav}
                className="font-medium text-brand hover:underline"
              >
                Privacy Policy
              </a>
            </span>
          }
        />
      </div>

      {formError && (
        <p role="alert" className="text-[12.5px] text-danger">
          {formError}
        </p>
      )}

      {statusMessage && (
        <p
          role="status"
          className="rounded-lg border border-brand/20 bg-brand-soft px-3 py-2 text-[12.5px] text-brand-navy"
        >
          {statusMessage}
        </p>
      )}

      <div className="mt-1">
        <Button type="submit" variant="primary" shape="pill" disabled={submitting}>
          <span>{submitting ? "Signing Up..." : "Sign Up"}</span>
        </Button>
      </div>

      <p className="mt-1.5 text-center text-[12.5px] text-muted">
        Already have an account?{" "}
        <a
          href="#login"
          className="font-semibold text-brand transition-colors hover:text-brand-hover hover:underline"
        >
          Login
        </a>
      </p>
    </form>
  );
}
