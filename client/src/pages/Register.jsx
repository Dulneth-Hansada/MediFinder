import { useEffect, useState } from "react";

import AuthNavbar from "../components/auth/AuthNavbar.jsx";
import AuthPhotoPanel from "../components/auth/AuthPhotoPanel.jsx";
import CustomerRegisterForm from "../components/auth/CustomerRegisterForm.jsx";
import PharmacyRegisterForm from "../components/auth/PharmacyRegisterForm.jsx";
import { LogoMark } from "../components/Logo.jsx";

const USER_ROLES = [
  {
    id: "customer",
    label: "Customer",
    description: "Search and scan",
    hash: "#register",
  },
  {
    id: "pharmacy_user",
    label: "Pharmacy User",
    description: "Manage stock",
    hash: "#register-pharmacy",
  },
];

export default function Register({ initialRole = "customer", animateImageFromLeft = false }) {
  const [selectedRole, setSelectedRole] = useState(initialRole);

  useEffect(() => {
    document.title =
      selectedRole === "pharmacy_user"
        ? "Pharmacy Sign Up | MediFinder"
        : "Sign Up | MediFinder";
  }, [selectedRole]);

  const isPharmacy = selectedRole === "pharmacy_user";

  const handleSelectRole = (role) => {
    setSelectedRole(role.id);
    if (window.location.hash.toLowerCase() !== role.hash) {
      window.history.replaceState(null, "", role.hash);
    }
  };

  return (
    <div className="flex min-h-screen flex-col bg-page-bg">
      <AuthNavbar activePage="register" />

      <main className="flex flex-1 items-center justify-center px-4 py-4 sm:px-6 lg:px-8">
        <div className="grid w-full max-w-[920px] grid-cols-1 overflow-hidden rounded-[20px] bg-surface shadow-[0_20px_55px_-18px_rgba(15,23,42,0.12)] md:grid-cols-[1.15fr_0.85fr]">
          {/* Left White Registration Panel */}
          <section
            aria-label={isPharmacy ? "Pharmacy sign up" : "Customer sign up"}
            className={`relative z-10 flex flex-col justify-center bg-surface px-6 sm:px-8 ${
              isPharmacy ? "py-5" : "py-6 sm:py-7"
            }`}
          >
            <div className="flex items-center gap-2.5">
              <LogoMark size={22} />
              <div>
                <h1 className="text-[22px] leading-[1.15] font-bold tracking-[-0.02em] text-ink">
                  Sign Up
                </h1>
              </div>
            </div>
            <p className="mt-1 text-[12.5px] text-muted">
              {isPharmacy
                ? "Register your pharmacy partner account with MediFinder."
                : "Create your account to get started with MediFinder."}
            </p>

            {/* Role Selector */}
            <div
              role="radiogroup"
              aria-label="Select user role"
              className="mt-3 grid grid-cols-2 gap-2.5"
            >
              {USER_ROLES.map((role) => {
                const active = selectedRole === role.id;
                return (
                  <button
                    key={role.id}
                    type="button"
                    role="radio"
                    aria-checked={active}
                    onClick={() => handleSelectRole(role)}
                    className={`flex cursor-pointer flex-col items-start rounded-xl px-3.5 py-2 text-left transition-colors ${
                      active
                        ? "border-[1.5px] border-brand bg-brand-soft"
                        : "border border-line bg-surface hover:border-line-input"
                    }`}
                  >
                    <span className="text-[12.5px] font-semibold text-ink">{role.label}</span>
                    <span className="text-[11px] text-muted">{role.description}</span>
                  </button>
                );
              })}
            </div>

            {isPharmacy ? <PharmacyRegisterForm /> : <CustomerRegisterForm />}
          </section>

          {/* Right Photo & Brand Panel */}
          <AuthPhotoPanel
            animateFromLeft={animateImageFromLeft}
            taglineLines={[
              "Compare recorded medicine prices, locate nearby pharmacies, and scan prescriptions safely.",
            ]}
          />
        </div>
      </main>
    </div>
  );
}
