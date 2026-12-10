import { useEffect, useState } from "react";

import RegisterVisualPanel from "../components/auth/RegisterVisualPanel.jsx";
import Button from "../components/Button.jsx";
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

function CustomerRoleIcon({ active }) {
  return (
    <span
      className={`inline-flex size-8 items-center justify-center rounded-full transition-colors ${
        active ? "bg-[#e0f4f8] text-[#0891b2]" : "bg-[#f1f5f9] text-[#64748b]"
      }`}
    >
      <svg
        width="18"
        height="18"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <circle cx="9.5" cy="7.5" r="3.5" />
        <path d="M3.5 19.5c0-3.3 2.7-5.5 6-5.5 1.1 0 2.1.25 3 .7" />
        <circle cx="16.5" cy="15.5" r="3" />
        <path d="m18.8 17.8 2.2 2.2" />
      </svg>
    </span>
  );
}

function PharmacyRoleIcon({ active }) {
  return (
    <span
      className={`inline-flex size-8 items-center justify-center rounded-full transition-colors ${
        active ? "bg-[#e0f4f8] text-[#0891b2]" : "bg-[#f1f5f9] text-[#64748b]"
      }`}
    >
      <svg
        width="18"
        height="18"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M4 9.5 5.4 5h13.2L20 9.5" />
        <path d="M4 9.5a2.5 2.5 0 0 0 5 0 2.5 2.5 0 0 0 5 0 2.5 2.5 0 0 0 5 0" />
        <path d="M5.5 11.8V19h13v-7.2" />
        <path d="M10 19v-4h4v4" />
      </svg>
    </span>
  );
}

const USER_ROLES = [
  { id: "customer", label: "Customer", Icon: CustomerRoleIcon },
  { id: "pharmacy", label: "Pharmacy User", Icon: PharmacyRoleIcon },
];

export default function Register() {
  const [statusMessage, setStatusMessage] = useState("");

  const { values, setValues, field, handleSubmit, formError, submitting } = useForm({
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
      const roleLabel = data.role === "pharmacy" ? "Pharmacy User" : "Customer";
      setStatusMessage(
        `Account details validated locally for ${data.fullName.trim()} (${roleLabel}). Backend registration is not connected yet.`
      );
    },
  });

  useEffect(() => {
    document.title = "Create Your Account | MediFinder";
  }, []);

  const fullNameField = field("fullName");
  const emailField = field("email");
  const phoneField = field("phone");
  const passwordField = field("password");
  const confirmPasswordField = field("confirmPassword");

  const handleFieldChange = (originalOnChange) => (event) => {
    if (statusMessage) setStatusMessage("");
    originalOnChange(event);
  };

  return (
    <main className="flex min-h-screen w-full items-center justify-center bg-page-bg px-4 py-8 sm:px-6 lg:px-8">
      <div className="relative flex w-full max-w-[820px] flex-col overflow-hidden rounded-[20px] bg-[#173c99] pb-6 shadow-[0_24px_60px_-15px_rgba(30,58,138,0.16)] md:flex-row md:pb-0">
        {/* Left White Registration Panel */}
        <section
          aria-label="Create your account"
          className="relative z-10 flex w-full flex-col justify-center rounded-[20px] bg-surface px-7 py-8 sm:px-10 sm:py-9 md:mb-7 md:w-[56%] md:shrink-0"
        >
          <Logo href="#login" />

          <div className="mt-6">
            <h1 className="text-[26px] leading-[1.2] font-bold tracking-[-0.02em] text-ink sm:text-[27px]">
              Create Your Account
            </h1>
            <p className="mt-1.5 text-[13.5px] text-muted">
              Fill in your details to get started.
            </p>
          </div>

          <form onSubmit={handleSubmit} noValidate className="mt-5 flex flex-col gap-3">
            <TextField
              label="Full Name"
              type="text"
              autoComplete="name"
              placeholder="Full Name"
              {...fullNameField}
              onChange={handleFieldChange(fullNameField.onChange)}
            />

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
              label="Phone Number"
              type="tel"
              autoComplete="tel"
              inputMode="tel"
              placeholder="Phone Number"
              {...phoneField}
              onChange={handleFieldChange(phoneField.onChange)}
            />

            <TextField
              label="Password"
              type="password"
              autoComplete="new-password"
              placeholder="Password"
              showPasswordToggle={false}
              {...passwordField}
              onChange={handleFieldChange(passwordField.onChange)}
            />

            <TextField
              label="Confirm Password"
              type="password"
              autoComplete="new-password"
              placeholder="Confirm Password"
              showPasswordToggle={false}
              {...confirmPasswordField}
              onChange={handleFieldChange(confirmPasswordField.onChange)}
            />

            <div className="mt-1.5">
              <p id="select-user-role-label" className="text-[13.5px] font-semibold text-ink">
                Select User Role
              </p>

              <div
                role="radiogroup"
                aria-labelledby="select-user-role-label"
                className="mt-2.5 grid grid-cols-2 gap-3"
              >
                {USER_ROLES.map(({ id, label, Icon }) => {
                  const selected = values.role === id;
                  return (
                    <button
                      key={id}
                      type="button"
                      role="radio"
                      aria-checked={selected}
                      onClick={() => {
                        if (statusMessage) setStatusMessage("");
                        setValues((prev) => ({ ...prev, role: id }));
                      }}
                      className={`flex cursor-pointer flex-col items-start gap-2.5 rounded-xl bg-surface px-3.5 py-3.5 text-left transition-colors ${
                        selected
                          ? "border-[1.8px] border-[#22b8cf] shadow-[0_0_0_2px_rgba(34,184,207,0.12)]"
                          : "border border-line hover:border-line-input"
                      }`}
                    >
                      <Icon active={selected} />
                      <span className="text-[13.5px] font-medium text-ink">{label}</span>
                    </button>
                  );
                })}
              </div>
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

            <div className="mt-2">
              <Button type="submit" variant="primary" disabled={submitting}>
                <span>{submitting ? "Creating Account..." : "Create Account"}</span>
                {!submitting && <ArrowRightIcon />}
              </Button>
            </div>
          </form>
        </section>

        {/* Right Photo & Glassmorphism Feature Panel */}
        <RegisterVisualPanel />
      </div>
    </main>
  );
}
