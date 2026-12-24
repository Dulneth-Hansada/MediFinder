import { useState } from "react";

import Button from "../Button.jsx";
import Checkbox from "../Checkbox.jsx";
import TextField from "../TextField.jsx";
import useForm from "../../utils/useForm.js";
import { validators } from "../../utils/validation.js";

function SectionTitle({ title }) {
  return (
    <div className="flex items-center gap-2">
      <h2 className="text-[11.5px] font-semibold tracking-[0.02em] text-brand-navy uppercase">
        {title}
      </h2>
      <span className="h-px flex-1 bg-line-subtle" aria-hidden="true" />
    </div>
  );
}

export default function PharmacyRegisterForm() {
  const [acceptedTerms, setAcceptedTerms] = useState(false);
  const [statusMessage, setStatusMessage] = useState("");

  const { field, handleSubmit, formError, submitting } = useForm({
    initialValues: {
      fullName: "",
      email: "",
      phone: "",
      password: "",
      confirmPassword: "",
      role: "pharmacy_user",
      pharmacyName: "",
      registrationNumber: "",
      pharmacyEmail: "",
      pharmacyPhone: "",
      address: "",
      city: "",
      registrationStatus: "pending",
    },
    rules: {
      fullName: validators.fullName,
      email: validators.email,
      phone: validators.phone,
      password: validators.newPassword,
      confirmPassword: validators.confirmPassword,
      pharmacyName: validators.pharmacyName,
      registrationNumber: validators.registrationNumber,
      pharmacyEmail: validators.pharmacyEmail,
      pharmacyPhone: validators.pharmacyPhone,
      address: validators.address,
      city: validators.city,
    },
    onSubmit: async (data) => {
      // Structured to align with MediFinder Users & Pharmacies collections.
      // ownerId, status, and password hashing remain backend responsibilities.
      const pharmacyRegistrationPayload = {
        user: {
          fullName: data.fullName.trim(),
          email: data.email.trim(),
          password: data.password,
          phone: data.phone.trim(),
          role: "pharmacy_user",
        },
        pharmacy: {
          pharmacyName: data.pharmacyName.trim(),
          registrationNumber: data.registrationNumber.trim(),
          address: data.address.trim(),
          city: data.city.trim(),
          phone: data.pharmacyPhone.trim(),
          email: data.pharmacyEmail.trim(),
          registrationStatus: "pending",
        },
      };

      setStatusMessage(
        `Pharmacy registration validated locally for ${pharmacyRegistrationPayload.pharmacy.pharmacyName} (role: ${pharmacyRegistrationPayload.user.role}, status: ${pharmacyRegistrationPayload.pharmacy.registrationStatus}). Backend registration is not connected yet.`
      );
    },
  });

  const fullNameField = field("fullName");
  const emailField = field("email");
  const phoneField = field("phone");
  const passwordField = field("password");
  const confirmPasswordField = field("confirmPassword");
  const pharmacyNameField = field("pharmacyName");
  const registrationNumberField = field("registrationNumber");
  const pharmacyEmailField = field("pharmacyEmail");
  const pharmacyPhoneField = field("pharmacyPhone");
  const addressField = field("address");
  const cityField = field("city");

  const handleFieldChange = (originalOnChange) => (event) => {
    if (statusMessage) setStatusMessage("");
    originalOnChange(event);
  };

  const preventPlaceholderNav = (event) => {
    event.preventDefault();
  };

  return (
    <form onSubmit={handleSubmit} noValidate className="mt-3 flex flex-col gap-3">
      {/* A. Account Information */}
      <fieldset className="flex flex-col gap-2">
        <SectionTitle title="Account Information" />

        <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
          <TextField
            size="sm"
            label="Full Name"
            type="text"
            autoComplete="name"
            placeholder="Full name"
            {...fullNameField}
            onChange={handleFieldChange(fullNameField.onChange)}
          />

          <TextField
            size="sm"
            label="Email Address"
            type="email"
            autoComplete="email"
            inputMode="email"
            placeholder="Account email"
            {...emailField}
            onChange={handleFieldChange(emailField.onChange)}
          />

          <TextField
            size="sm"
            label="Phone Number"
            type="tel"
            autoComplete="tel"
            inputMode="tel"
            placeholder="Phone number"
            {...phoneField}
            onChange={handleFieldChange(phoneField.onChange)}
          />
        </div>

        <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
          <TextField
            size="sm"
            label="Password"
            type="password"
            autoComplete="new-password"
            placeholder="Create password"
            {...passwordField}
            onChange={handleFieldChange(passwordField.onChange)}
          />

          <TextField
            size="sm"
            label="Confirm Password"
            type="password"
            autoComplete="new-password"
            placeholder="Confirm password"
            {...confirmPasswordField}
            onChange={handleFieldChange(confirmPasswordField.onChange)}
          />
        </div>
      </fieldset>

      {/* B. Pharmacy Information */}
      <fieldset className="flex flex-col gap-2">
        <SectionTitle title="Pharmacy Information" />

        <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
          <TextField
            size="sm"
            label="Pharmacy Name"
            type="text"
            autoComplete="organization"
            placeholder="Pharmacy name"
            {...pharmacyNameField}
            onChange={handleFieldChange(pharmacyNameField.onChange)}
          />

          <TextField
            size="sm"
            label="Registration Number"
            type="text"
            placeholder="e.g., NMRA-PH-12345"
            {...registrationNumberField}
            onChange={handleFieldChange(registrationNumberField.onChange)}
          />
        </div>

        <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
          <TextField
            size="sm"
            label="Pharmacy Email"
            type="email"
            inputMode="email"
            placeholder="pharmacy@example.com"
            {...pharmacyEmailField}
            onChange={handleFieldChange(pharmacyEmailField.onChange)}
          />

          <TextField
            size="sm"
            label="Pharmacy Contact"
            type="tel"
            inputMode="tel"
            placeholder="+94 11 234 5678"
            {...pharmacyPhoneField}
            onChange={handleFieldChange(pharmacyPhoneField.onChange)}
          />
        </div>
      </fieldset>

      {/* C. Pharmacy Location */}
      <fieldset className="flex flex-col gap-2">
        <SectionTitle title="Pharmacy Location" />

        <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
          <TextField
            size="sm"
            label="Address"
            type="text"
            autoComplete="street-address"
            placeholder="Street address"
            className="sm:col-span-2"
            {...addressField}
            onChange={handleFieldChange(addressField.onChange)}
          />

          <TextField
            size="sm"
            label="City"
            type="text"
            autoComplete="address-level2"
            placeholder="City"
            {...cityField}
            onChange={handleFieldChange(cityField.onChange)}
          />
        </div>
      </fieldset>

      <div className="flex flex-wrap items-center justify-between gap-2 pt-0.5">
        <Checkbox
          name="acceptedTerms"
          checked={acceptedTerms}
          onChange={(event) => setAcceptedTerms(event.target.checked)}
          label={
            <span className="text-[11.5px] text-muted">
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
        <span className="text-[11px] text-muted">Verification: pending approval</span>
      </div>

      {formError && (
        <p role="alert" className="text-[12px] text-danger">
          {formError}
        </p>
      )}

      {statusMessage && (
        <p
          role="status"
          className="rounded-lg border border-brand/20 bg-brand-soft px-3 py-1.5 text-[12px] text-brand-navy"
        >
          {statusMessage}
        </p>
      )}

      <Button type="submit" variant="primary" shape="pill" size="sm" disabled={submitting}>
        <span>{submitting ? "Submitting Registration..." : "Sign Up"}</span>
      </Button>

      <p className="text-center text-[12px] text-muted">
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
