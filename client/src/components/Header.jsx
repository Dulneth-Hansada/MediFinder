import { Link, useLocation } from "react-router-dom";

import Button from "./Button.jsx";
import Logo from "./Logo.jsx";

// Public role nav. These routes are the next screens in the Figma file.
const publicNav = [
  { label: "Medicines", to: "/medicines" },
  { label: "Pharmacies", to: "/pharmacies" },
  { label: "Prescriptions", to: "/prescriptions" },
  { label: "For pharmacies", to: "/for-pharmacies" },
];

/** Figma component "Header": one 64px header for every MediFinder screen. */
export default function Header() {
  const { pathname } = useLocation();

  return (
    <header className="border-b border-line bg-surface">
      <div className="mx-auto flex h-16 max-w-[1440px] items-center gap-4 px-5 sm:px-12 md:gap-8 xl:px-[120px]">
        <Logo />

        <nav aria-label="Main" className="hidden items-center gap-1 lg:flex">
          {publicNav.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className="whitespace-nowrap rounded-md px-3 py-2 text-body text-ink-secondary hover:bg-canvas hover:text-ink"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="ml-auto flex items-center gap-1 sm:gap-3">
          <Button variant="ghost" to="/login" aria-current={pathname === "/login" ? "page" : undefined}>
            Log in
          </Button>
          <Button to="/signup" aria-current={pathname === "/signup" ? "page" : undefined}>
            Sign up
          </Button>
        </div>
      </div>
    </header>
  );
}
