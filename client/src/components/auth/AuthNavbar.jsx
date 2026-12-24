import Logo from "../Logo.jsx";

const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "Find Medicines", href: "#find-medicines" },
  { label: "Nearby Pharmacies", href: "#nearby-pharmacies" },
  { label: "Prescription Scan", href: "#prescription-scan" },
  { label: "Pharmacy Portal", href: "#pharmacy-portal" },
];

function UserIcon() {
  return (
    <svg
      width="15"
      height="15"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <circle cx="12" cy="8" r="4" />
      <path d="M5 20c0-3.8 3.1-6.5 7-6.5s7 2.7 7 6.5" />
    </svg>
  );
}

export default function AuthNavbar({ activePage = "login" }) {
  const preventPlaceholderNav = (event) => {
    event.preventDefault();
  };

  return (
    <header className="sticky top-0 z-30 border-b border-line-subtle bg-surface">
      <div className="mx-auto flex h-16 max-w-[1280px] items-center justify-between gap-4 px-5 sm:px-8">
        <Logo href="#login" />

        <nav aria-label="Main navigation" className="hidden items-center gap-6 lg:flex">
          {NAV_LINKS.map((item) => (
            <a
              key={item.label}
              href={item.href}
              onClick={preventPlaceholderNav}
              className="whitespace-nowrap text-[13px] font-medium text-ink-secondary transition-colors hover:text-brand"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3 sm:gap-4">
          <a
            href="#login"
            aria-current={activePage === "login" ? "page" : undefined}
            className={`inline-flex items-center gap-1.5 text-[13px] font-medium transition-colors ${
              activePage === "login" ? "text-ink" : "text-ink-secondary hover:text-brand"
            }`}
          >
            <UserIcon />
            <span>Login</span>
          </a>

          <a
            href="#register"
            aria-current={activePage === "register" ? "page" : undefined}
            className="inline-flex items-center gap-1.5 rounded-lg bg-brand px-3.5 py-2 text-[13px] font-medium text-white shadow-[0_1px_2px_rgba(29,78,216,0.2)] transition-colors hover:bg-brand-hover"
          >
            <span>Sign Up</span>
            <span aria-hidden="true">&rarr;</span>
          </a>
        </div>
      </div>
    </header>
  );
}
