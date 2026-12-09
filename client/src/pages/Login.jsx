import { useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";

import AuthLayout, { AuthCard } from "../components/auth/AuthLayout.jsx";
import PriceRangeCard from "../components/auth/PriceRangeCard.jsx";
import Button from "../components/Button.jsx";
import Checkbox from "../components/Checkbox.jsx";
import TextField from "../components/TextField.jsx";
import { login } from "../lib/api.js";
import useForm from "../lib/useForm.js";
import { validators } from "../lib/validation.js";

// Example shown in the marketing panel (from the Figma design). Swap for live data from the API.
const SAMPLE_PRICES = {
  medicine: "Paracetamol 500mg",
  packInfo: "Card of 10, 9 pharmacies in Kandy",
  dateLabel: "Today",
  prices: [40, 79.9, 82, 84.8, 86.2, 88.3, 91.8, 95.3, 110],
  cheapest: { name: "Lakmini Pharmacy", detail: "0.7 km, in stock", price: 40 },
};

const POINTS = [
  { title: "Search", detail: "by brand or generic" },
  { title: "Compare", detail: "stock, price, distance" },
  { title: "Verify", detail: "prescriptions with a pharmacist" },
];

export default function Login() {
  const navigate = useNavigate();
  const { values, setValues, field, handleSubmit, formError, submitting } = useForm({
    initialValues: { email: "", password: "", remember: true },
    rules: { email: validators.email, password: validators.loginPassword },
    onSubmit: async (data) => {
      await login(data);
      navigate("/");
    },
  });

  useEffect(() => {
    document.title = "Log in | MediFinder";
  }, []);

  const card = (
    <AuthCard
      title="Log in"
      subtitle="Welcome back to MediFinder."
      footer={
        <>
          Don’t have an account?{" "}
          <Link to="/signup" className="text-brand hover:underline">
            Sign up
          </Link>
        </>
      }
    >
      <form onSubmit={handleSubmit} noValidate className="contents">
        <TextField
          label="Email"
          type="email"
          autoComplete="email"
          inputMode="email"
          placeholder="name@example.com"
          {...field("email")}
        />
        <TextField label="Password" type="password" autoComplete="current-password" {...field("password")} />

        <div className="flex items-center gap-2">
          <Checkbox
            label="Remember me"
            name="remember"
            checked={values.remember}
            onChange={(event) => setValues((prev) => ({ ...prev, remember: event.target.checked }))}
          />
          {/* TODO: route to the password reset screen once it is designed. */}
          <Link to="/forgot-password" className="ml-auto text-small text-brand hover:underline">
            Forgot password?
          </Link>
        </div>

        {formError && (
          <p role="alert" className="text-small text-danger">
            {formError}
          </p>
        )}

        <Button type="submit" size="lg" block disabled={submitting}>
          {submitting ? "Logging in…" : "Log in"}
        </Button>
        {/* TODO: start the Google OAuth flow from the Express server. */}
        <Button variant="secondary" size="lg" block>
          Continue with Google
        </Button>
      </form>
    </AuthCard>
  );

  const aside = (
    <div className="flex flex-col gap-4">
      <h2 className="max-w-[470px] text-h1">The same medicine costs different amounts at every pharmacy.</h2>
      <p className="text-muted">MediFinder shows you the whole range before you leave home.</p>
      <PriceRangeCard {...SAMPLE_PRICES} />
      <ul className="flex flex-col gap-3 sm:flex-row sm:gap-4">
        {POINTS.map((point) => (
          <li key={point.title} className="flex flex-1 flex-col gap-0.5 border-t border-line-strong pt-2.5">
            <span className="text-label">{point.title}</span>
            <span className="text-small text-muted">{point.detail}</span>
          </li>
        ))}
      </ul>
    </div>
  );

  return <AuthLayout card={card} aside={aside} />;
}
