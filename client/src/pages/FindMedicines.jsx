import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import MedicineCard from "../components/MedicineCard.jsx";

const NAV_ITEMS = [
  { label: "Home", href: "#home", active: false },
  { label: "Find Medicines", href: "#find-medicines", active: true },
  { label: "Nearby Pharmacies", href: "#nearby-pharmacies", active: false },
  { label: "Prescription Scan", href: "#prescription-scan", active: false },
  { label: "Pharmacy Portal", href: "#pharmacy-portal", active: false },
];

const CATEGORIES = [
  "All",
  "Analgesics",
  "Antibiotics",
  "Antidiabetics",
  "Antihypertensives",
];

const MEDICINES = [
  {
    id: "panadol-500",
    brandName: "Panadol 500mg",
    genericName: "Paracetamol 500mg",
    category: "Analgesics",
    packTheme: "blue",
    listings: [
      {
        pharmacyName: "Uva Care Pharmacy",
        price: 72,
        stockStatus: "In stock",
        source: "Real",
        updatedAgo: "12 min ago",
        outdated: false,
      },
      {
        pharmacyName: "State Osu Sala",
        price: 74,
        stockStatus: "In stock",
        source: "Prototype",
        updatedAgo: "2 h ago",
        outdated: false,
      },
      {
        pharmacyName: "Kandy City Chemists",
        price: 80,
        stockStatus: "Low stock",
        source: "Synthetic",
        updatedAgo: "18 days ago",
        outdated: true,
      },
    ],
  },
  {
    id: "augmentin-625",
    brandName: "Augmentin 625mg",
    genericName: "Amoxicillin + Clavulanic acid",
    category: "Antibiotics",
    packTheme: "teal",
    listings: [
      {
        pharmacyName: "Uva Care Pharmacy",
        price: 920,
        stockStatus: "In stock",
        source: "Real",
        updatedAgo: "25 min ago",
        outdated: false,
      },
      {
        pharmacyName: "Negombo Health Plus",
        price: 950,
        stockStatus: "In stock",
        source: "Prototype",
        updatedAgo: "4 h ago",
        outdated: false,
      },
    ],
  },
  {
    id: "glucophage-500",
    brandName: "Glucophage 500mg",
    genericName: "Metformin hydrochloride",
    category: "Antidiabetics",
    packTheme: "slate",
    listings: [
      {
        pharmacyName: "State Osu Sala",
        price: 540,
        stockStatus: "In stock",
        source: "Real",
        updatedAgo: "9 min ago",
        outdated: false,
      },
      {
        pharmacyName: "Uva Care Pharmacy",
        price: 575,
        stockStatus: "Low stock",
        source: "Prototype",
        updatedAgo: "1 day ago",
        outdated: false,
      },
    ],
  },
  {
    id: "losacar-50",
    brandName: "Losacar 50mg",
    genericName: "Losartan potassium",
    category: "Antihypertensives",
    packTheme: "red",
    listings: [
      {
        pharmacyName: "Uva Care Pharmacy",
        price: 310,
        stockStatus: "In stock",
        source: "Real",
        updatedAgo: "18 min ago",
        outdated: false,
      },
      {
        pharmacyName: "Negombo Health Plus",
        price: 340,
        stockStatus: "In stock",
        source: "Prototype",
        updatedAgo: "5 h ago",
        outdated: false,
      },
    ],
  },
];

function MediFinderLogo() {
  return (
    <div className="inline-flex shrink-0 items-center gap-2 select-none">
      <svg
        width="24"
        height="24"
        viewBox="0 0 32 32"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <path
          d="M12.5 3C11.67 3 11 3.67 11 4.5V11H4.5C3.67 11 3 11.67 3 12.5V19.5C3 20.33 3.67 21 4.5 21H11V27.5C11 28.33 11.67 29 12.5 29H19.5C20.33 29 21 28.33 21 27.5V21H27.5C28.33 21 29 20.33 29 19.5V12.5C29 11.67 28.33 11 27.5 11H21V4.5C21 3.67 20.33 3 19.5 3H12.5Z"
          fill="#1d4ed8"
        />
        <rect
          x="14.2"
          y="12.2"
          width="5.2"
          height="9.2"
          rx="2.6"
          transform="rotate(40 16.8 16.8)"
          fill="#ffffff"
          fillOpacity="0.92"
        />
      </svg>
      <span className="text-[18px] font-bold tracking-[-0.02em] text-[#0f172a]">
        MediFinder
      </span>
    </div>
  );
}

function SearchIcon() {
  return (
    <svg
      width="17"
      height="17"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className="shrink-0 text-[#94a3b8]"
    >
      <circle cx="11" cy="11" r="7.5" />
      <path d="m20 20-3.8-3.8" />
    </svg>
  );
}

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

export default function FindMedicines() {
  const [searchInput, setSearchInput] = useState("");
  const [activeQuery, setActiveQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  useEffect(() => {
    document.title = "Find Medicines | MediFinder";
  }, []);

  const handleSearchSubmit = (event) => {
    event.preventDefault();
    setActiveQuery(searchInput.trim());
  };

  const handleSearchChange = (event) => {
    const value = event.target.value;
    setSearchInput(value);
    setActiveQuery(value.trim());
  };

  const normalizedQuery = activeQuery.toLowerCase();

  const filteredMedicines = MEDICINES.filter((medicine) => {
    const matchesCategory =
      selectedCategory === "All" || medicine.category === selectedCategory;

    if (!matchesCategory) return false;
    if (!normalizedQuery) return true;

    const inMedicine =
      medicine.brandName.toLowerCase().includes(normalizedQuery) ||
      medicine.genericName.toLowerCase().includes(normalizedQuery) ||
      medicine.category.toLowerCase().includes(normalizedQuery);

    const inPharmacy = medicine.listings.some((item) =>
      item.pharmacyName.toLowerCase().includes(normalizedQuery)
    );

    return inMedicine || inPharmacy;
  });

  const handlePlaceholderNav = (event) => {
    event.preventDefault();
  };

  return (
    <div className="flex min-h-screen flex-col bg-[#f5f7fb]">
      {/* Top Navigation Bar */}
      <header className="sticky top-0 z-30 border-b border-[#e8edf5] bg-surface">
        <div className="mx-auto flex h-16 max-w-[1280px] items-center justify-between gap-4 px-5 sm:px-8">
          <MediFinderLogo />

          <nav aria-label="Main navigation" className="hidden items-center gap-2 lg:flex xl:gap-4">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={handlePlaceholderNav}
                aria-current={item.active ? "page" : undefined}
                className={
                  item.active
                    ? "rounded-full bg-[#1d4ed8] px-4 py-1.5 text-[13.5px] font-medium whitespace-nowrap text-white shadow-[0_1px_2px_rgba(29,78,216,0.2)]"
                    : "rounded-full px-3 py-1.5 text-[13.5px] font-medium whitespace-nowrap text-[#334155] transition-colors hover:text-[#1d4ed8]"
                }
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3 sm:gap-4">
            <Link
              to="/login"
              className="inline-flex items-center gap-1.5 text-[13.5px] font-medium text-[#334155] transition-colors hover:text-[#1d4ed8]"
            >
              <UserIcon />
              <span>Login</span>
            </Link>

            <Link
              to="/signup"
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#1d4ed8] px-4 py-2 text-[13.5px] font-medium whitespace-nowrap text-white shadow-[0_1px_2px_rgba(29,78,216,0.2)] transition-colors hover:bg-[#1e40af]"
            >
              <span>Sign Up</span>
              <span aria-hidden="true">&rarr;</span>
            </Link>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="mx-auto w-full max-w-[1180px] flex-1 px-5 py-8 sm:px-8 sm:py-10">
        {/* Heading */}
        <div>
          <h1 className="text-[28px] leading-[1.2] font-bold tracking-[-0.02em] text-[#0f172a]">
            Find Medicines
          </h1>
          <p className="mt-1.5 text-[13.5px] text-[#64748b]">
            Compare the prices and stock that participating pharmacies have recorded.
          </p>
        </div>

        {/* Informational Notice Banner */}
        <div
          role="note"
          className="mt-5 rounded-xl border border-[#e3e8f2] bg-[#eef2f9]/80 px-4 py-3 text-[13px] text-[#475569]"
        >
          Information only. MediFinder does not sell or deliver medicines. Source: Real,
          Prototype or Synthetic.
        </div>

        {/* Search Input Bar */}
        <form
          onSubmit={handleSearchSubmit}
          role="search"
          aria-label="Search medicines"
          className="mt-4 flex items-center gap-2 rounded-full border border-[#dce3ee] bg-surface p-1.5 pl-4 shadow-[0_2px_8px_rgba(15,23,42,0.03)] transition-[border-color,box-shadow] focus-within:border-[#1d4ed8] focus-within:shadow-[0_0_0_3px_rgba(29,78,216,0.12)]"
        >
          <SearchIcon />
          <label htmlFor="medicine-search" className="sr-only">
            Search by medicine or generic name
          </label>
          <input
            id="medicine-search"
            type="search"
            value={searchInput}
            onChange={handleSearchChange}
            placeholder="Search by medicine or generic name"
            className="min-w-0 flex-1 bg-transparent px-1.5 py-1.5 text-[14px] text-[#0f172a] placeholder:text-[#94a3b8] focus:outline-none"
          />
          <button
            type="submit"
            className="shrink-0 cursor-pointer rounded-full bg-[#1d4ed8] px-6 py-2 text-[13.5px] font-medium text-white transition-colors hover:bg-[#1e40af]"
          >
            Search
          </button>
        </form>

        {/* Category Filter Pills */}
        <div
          role="group"
          aria-label="Filter by medicine category"
          className="mt-4 flex flex-wrap items-center gap-2"
        >
          {CATEGORIES.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                aria-pressed={active}
                onClick={() => setSelectedCategory(category)}
                className={
                  active
                    ? "cursor-pointer rounded-full border border-[#1d4ed8] bg-[#1d4ed8] px-4 py-1.5 text-[13px] font-medium text-white transition-colors"
                    : "cursor-pointer rounded-full border border-[#dce3ee] bg-surface px-4 py-1.5 text-[13px] font-medium text-[#334155] transition-colors hover:border-[#cbd5e1] hover:bg-[#f8fafc]"
                }
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Medicine Comparison Cards Grid */}
        {filteredMedicines.length > 0 ? (
          <section
            aria-label="Medicine price and stock comparison"
            className="mt-5 grid grid-cols-1 gap-5 lg:grid-cols-2"
          >
            {filteredMedicines.map((medicine) => (
              <MedicineCard key={medicine.id} medicine={medicine} />
            ))}
          </section>
        ) : (
          <div className="mt-6 flex flex-col items-center justify-center rounded-2xl border border-[#e5eaf2] bg-surface px-6 py-12 text-center">
            <p className="text-[15px] font-semibold text-[#0f172a]">
              No matching medicines found
            </p>
            <p className="mt-1 text-[13px] text-[#64748b]">
              Try searching a different brand or generic name, or switch back to all categories.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchInput("");
                setActiveQuery("");
                setSelectedCategory("All");
              }}
              className="mt-4 cursor-pointer rounded-full border border-[#dce3ee] bg-surface px-4 py-1.5 text-[13px] font-medium text-[#1d4ed8] transition-colors hover:bg-[#f8fafc]"
            >
              Reset filters
            </button>
          </div>
        )}
      </main>
    </div>
  );
}
