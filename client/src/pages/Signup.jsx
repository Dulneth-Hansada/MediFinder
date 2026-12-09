import { useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";

import checkIcon from "../assets/icons/check.svg";
import AuthLayout, { AuthCard } from "../components/auth/AuthLayout.jsx";
import Button from "../components/Button.jsx";
import RoleToggle from "../components/RoleToggle.jsx";
import TextField from "../components/TextField.jsx";
import { register } from "../lib/api.js";
import useForm from "../lib/useForm.js";
import { PASSWORD_MIN_LENGTH, validators } from "../lib/validation.js";

const ROLES = [
  { value: "customer", label: "Customer" },
  { value: "pharmacy", label: "Pharmacy" },
];

const BENEFITS = [
  { title: "Save medicines", detail: "Get a note when the price drops or it’s back in stock nearby." },
  { title: "Keep prescriptions", detail: "Upload once, reuse for refills. Only you and the pharmacist see them." },
  { title: "For pharmacies", detail: "Update stock and prices from a phone in a few minutes a day." },
];

export default function Signup() {
  const navigate = useNavigate();
  const { values, setValues, field, handleSubmit, formError, submitting } = useForm({
    initialValues: { role: "customer", firstName: "", lastName: "", email: "", phone: "", password: "" },
    rules: {
      firstName: validators.firstName,
      lastName: validators.lastName,
      email: validators.email,
      phone: validators.phone,
      password: validators.newPassword,
    },
    onSubmit: async (data) => {
      await register(data);
      navigate("/");
    },
  });

  useEffect(() => {
    document.title = "Create account | MediFinder";
  }, []);

  const card = (
    <AuthCard
      title="Create account"
      subtitle="Free for customers and pharmacies."
      gap="gap-[18px]"
      footer={
        <>
          Already have an account?{" "}
          <Link to="/login" className="text-brand hover:underline">
            Log in
          </Link>
        </>
      }
    >
      <form onSubmit={handleSubmit} noValidate className="contents">
        <RoleToggle
          name="role"
          legend="Account type"
          options={ROLES}
          value={values.role}
          onChange={(role) => setValues((prev) => ({ ...prev, role }))}
        />

        <div className="flex flex-col gap-[18px] min-[401px]:flex-row min-[401px]:gap-3">
          <TextField label="First name" autoComplete="given-name" className="flex-1" {...field("firstName")} />
          <TextField label="Last name" autoComplete="family-name" className="flex-1" {...field("lastName")} />
        </div>
        <TextField
          label="Email"
          type="email"
          autoComplete="email"
          inputMode="email"
          placeholder="name@example.com"
          {...field("email")}
        />
        <TextField
          label="Phone"
          type="tel"
          autoComplete="tel"
          inputMode="tel"
          placeholder="+94 77 123 4567"
          {...field("phone")}
        />
        <TextField
          label="Password"
          type="password"
          autoComplete="new-password"
          minLength={PASSWORD_MIN_LENGTH}
          {...field("password")}
        />

        <p className="text-small text-muted">
          By signing up you agree to the{" "}
          <Link to="/terms" className="text-brand hover:underline">
            Terms
          </Link>{" "}
          and{" "}
          <Link to="/privacy" className="text-brand hover:underline">
            Privacy Policy
          </Link>
          .
        </p>

        {formError && (
          <p role="alert" className="text-small text-danger">
            {formError}
          </p>
        )}

        <Button type="submit" size="lg" block disabled={submitting}>
          {submitting ? "Creating account…" : "Create account"}
        </Button>
      </form>
    </AuthCard>
  );

  const aside = (
    <div className="flex flex-col gap-6">
      <h2 className="max-w-[300px] text-h1">One account for searching and saving.</h2>
      <ul className="rounded-xl border border-line bg-surface">
        {BENEFITS.map((benefit) => (
          <li key={benefit.title} className="flex flex-col gap-0.5 px-6 py-[18px] border-t border-line first:border-t-0">
            <span className="font-medium">{benefit.title}</span>
            <span className="text-small text-muted">{benefit.detail}</span>
          </li>
        ))}
      </ul>
      <p className="flex items-center gap-2 text-small text-muted">
        <img src={checkIcon} width="16" height="16" alt="" className="shrink-0" />
        Pharmacies are verified against the NMRA register before going live.
      </p>
    </div>
  );

  return <AuthLayout card={card} aside={aside} compact />;
}
