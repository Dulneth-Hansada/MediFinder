function MedicinePackThumbnail({ theme = "blue", label = "" }) {
  const palettes = {
    blue: {
      top: "#1d4ed8",
      accent: "#3b82f6",
      side: "#1e40af",
      strip: "#dbeafe",
    },
    teal: {
      top: "#0f766e",
      accent: "#f97316",
      side: "#115e59",
      strip: "#ccfbf1",
    },
    slate: {
      top: "#64748b",
      accent: "#38bdf8",
      side: "#475569",
      strip: "#e2e8f0",
    },
    red: {
      top: "#dc2626",
      accent: "#ef4444",
      side: "#b91c1c",
      strip: "#fee2e2",
    },
  };

  const p = palettes[theme] || palettes.blue;

  return (
    <div className="flex size-[78px] shrink-0 items-center justify-center overflow-hidden rounded-xl border border-[#e3e8f0] bg-[#eef2f7] p-1.5 sm:size-[84px]">
      <svg
        viewBox="0 0 80 80"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="h-full w-full"
      >
        {/* Subtle Drop Shadow */}
        <ellipse cx="40" cy="67" rx="28" ry="5" fill="#cbd5e1" fillOpacity="0.65" />

        {/* Medicine Box Side */}
        <path d="M12 22L20 18V56L12 60V22Z" fill="#e2e8f0" />
        <path d="M12 22L20 18V27L12 31V22Z" fill={p.side} />

        {/* Medicine Box Front */}
        <path d="M20 18L47 22V60L20 56V18Z" fill="#ffffff" stroke="#dbe3ee" strokeWidth="0.8" />
        {/* Top Color Band */}
        <path d="M20 18L47 22V30L20 26V18Z" fill={p.top} />
        {/* Secondary Accent Stripe */}
        <path d="M20 29.5L47 33.5V36L20 32V29.5Z" fill={p.accent} fillOpacity="0.85" />
        {/* Micro Label Lines */}
        <rect
          x="23.5"
          y="38"
          width="17"
          height="2.8"
          rx="1.2"
          transform="rotate(8 23.5 38)"
          fill="#334155"
          fillOpacity="0.8"
        />
        <rect
          x="23.5"
          y="43"
          width="12"
          height="2"
          rx="1"
          transform="rotate(8 23.5 43)"
          fill="#94a3b8"
        />
        <rect
          x="23.5"
          y="48"
          width="14"
          height="3.5"
          rx="1.5"
          transform="rotate(8 23.5 48)"
          fill={p.strip}
        />

        {/* Silver Blister Pack Overlay */}
        <g transform="translate(36 42) rotate(-14)">
          <rect
            x="0"
            y="8"
            width="34"
            height="19"
            rx="3.5"
            fill="#f8fafc"
            stroke="#cbd5e1"
            strokeWidth="1"
          />
          <rect x="2" y="10" width="30" height="15" rx="2" fill="#e2e8f0" fillOpacity="0.6" />
          {/* Blister Capsules / Tablets */}
          <ellipse cx="8" cy="14.5" rx="3" ry="1.8" fill="#ffffff" stroke="#cbd5e1" strokeWidth="0.7" />
          <ellipse cx="17" cy="14.5" rx="3" ry="1.8" fill="#ffffff" stroke="#cbd5e1" strokeWidth="0.7" />
          <ellipse cx="26" cy="14.5" rx="3" ry="1.8" fill="#ffffff" stroke="#cbd5e1" strokeWidth="0.7" />
          <ellipse cx="8" cy="20.5" rx="3" ry="1.8" fill="#ffffff" stroke="#cbd5e1" strokeWidth="0.7" />
          <ellipse cx="17" cy="20.5" rx="3" ry="1.8" fill="#ffffff" stroke="#cbd5e1" strokeWidth="0.7" />
          <ellipse cx="26" cy="20.5" rx="3" ry="1.8" fill="#ffffff" stroke="#cbd5e1" strokeWidth="0.7" />
        </g>

        <title>{label}</title>
      </svg>
    </div>
  );
}

function StockBadge({ status }) {
  const isLow = status === "Low stock";

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[11.5px] font-semibold whitespace-nowrap ${
        isLow
          ? "bg-[#fef7e0] text-[#b45309]"
          : "bg-[#e6f7ee] text-[#15803d]"
      }`}
    >
      <span
        aria-hidden="true"
        className={`size-1.5 rounded-full ${isLow ? "bg-[#d97706]" : "bg-[#16a34a]"}`}
      />
      {status}
    </span>
  );
}

function SourceBadge({ source }) {
  return (
    <span className="inline-flex items-center rounded-full bg-[#e9f0fe] px-2.5 py-0.5 text-[11px] font-semibold text-[#1d4ed8]">
      {source}
    </span>
  );
}

export default function MedicineCard({ medicine }) {
  const sortedListings = [...medicine.listings].sort((a, b) => a.price - b.price);
  const bestListing = sortedListings[0];

  return (
    <article className="flex flex-col rounded-2xl border border-[#e5eaf2] bg-white p-5 shadow-[0_4px_20px_-8px_rgba(15,23,42,0.06)]">
      {/* Medicine Summary Header */}
      <div className="flex items-start gap-4 pb-4">
        <MedicinePackThumbnail theme={medicine.packTheme} label={medicine.brandName} />

        <div className="flex min-w-0 flex-1 flex-col gap-2.5">
          <div className="flex flex-col gap-0.5">
            <h2 className="text-[17px] leading-snug! font-bold tracking-[-0.01em]! text-[#0f172a]">
              {medicine.brandName}
            </h2>
            <p className="text-[13px] text-[#64748b]">
              {medicine.genericName} &middot; {medicine.category}
            </p>
          </div>

          {bestListing && (
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-baseline gap-2.5 text-[13px] font-semibold text-[#15803d]">
                <span>{bestListing.pharmacyName}</span>
                <span className="tabular-nums">LKR {bestListing.price}</span>
              </div>

              <span className="inline-flex items-center gap-1 rounded-full bg-[#e6f7ee] px-2.5 py-0.5 text-[11.5px] font-semibold text-[#15803d]">
                <span aria-hidden="true" className="text-[10px]">
                  &#9733;
                </span>
                Best Price
              </span>
            </div>
          )}
        </div>
      </div>

      {/* Pharmacy Price & Stock Rows */}
      <div className="flex flex-col">
        {sortedListings.map((listing, index) => {
          const isBest = index === 0;
          return (
            <div
              key={`${medicine.id}-${listing.pharmacyName}`}
              className={`flex flex-col gap-1.5 px-3.5 py-3 ${
                isBest
                  ? "rounded-xl bg-[#eefaf3]"
                  : "border-t border-[#eef2f6] first:border-t-0"
              }`}
            >
              <div className="flex items-center justify-between gap-3">
                <p className="truncate text-[13.5px] font-semibold text-[#0f172a]">
                  {listing.pharmacyName}
                </p>

                <div className="flex shrink-0 items-center gap-3">
                  <span className="text-[13.5px] font-bold text-[#0f172a] tabular-nums">
                    LKR {listing.price}
                  </span>
                  <StockBadge status={listing.stockStatus} />
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <SourceBadge source={listing.source} />
                <span className="text-[12px] text-[#64748b]">
                  Updated {listing.updatedAgo}
                  {listing.outdated ? " \u00b7 outdated" : ""}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </article>
  );
}
