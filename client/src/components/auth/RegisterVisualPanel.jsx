import doctorHeroImg from "../../assets/login-hero-doctor.jpg";

function MapPinIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <path
        d="M10 2.5C6.96 2.5 4.5 4.96 4.5 8C4.5 11.9 10 17.5 10 17.5C10 17.5 15.5 11.9 15.5 8C15.5 4.96 13.04 2.5 10 2.5Z"
        fill="#22d3ee"
        fillOpacity="0.9"
      />
      <circle cx="10" cy="8" r="2.1" fill="#0c4a6e" />
    </svg>
  );
}

function AiRecognitionIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <path d="M9.2 3A7 7 0 0 0 3 9.2H9.2V3Z" fill="#38bdf8" />
      <path d="M10.8 3V9.2H17A7 7 0 0 0 10.8 3Z" fill="#22d3ee" />
      <path d="M3 10.8A7 7 0 0 0 9.2 17V10.8H3Z" fill="#60a5fa" />
      <path d="M10.8 10.8V17A7 7 0 0 0 17 10.8H10.8Z" fill="#38bdf8" fillOpacity="0.65" />
    </svg>
  );
}

function NearbyMapGraphic() {
  return (
    <div className="relative mt-2.5 h-[84px] w-full overflow-hidden rounded-[8px] bg-[#edf2f7] shadow-xs">
      <svg
        viewBox="0 0 240 90"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-label="Map showing nearby pharmacies"
        className="h-full w-full"
        preserveAspectRatio="xMidYMid slice"
      >
        {/* Base Map Surface */}
        <rect width="240" height="90" fill="#eef2f6" />

        {/* Soft Park / Green Areas */}
        <path d="M0 30L56 18L70 64L18 90H0V30Z" fill="#c7e8cc" />
        <path d="M88 55L136 48L150 90H78L88 55Z" fill="#d3edd7" />
        <path d="M180 0H240V32L196 38L180 0Z" fill="#d9efe0" />

        {/* Soft Urban Blocks */}
        <path d="M64 8L124 0L132 36L74 44L64 8Z" fill="#f7ece0" fillOpacity="0.7" />
        <path d="M150 42L218 32L232 74L162 84L150 42Z" fill="#e5ebf2" />

        {/* Subtle Secondary Streets */}
        <path d="M0 18L240 60" stroke="#ffffff" strokeWidth="3.5" />
        <path d="M40 0L84 90" stroke="#ffffff" strokeWidth="3" />
        <path d="M126 0L166 90" stroke="#ffffff" strokeWidth="3.5" />
        <path d="M192 0L214 90" stroke="#ffffff" strokeWidth="2.5" />

        {/* Main Roads */}
        <path d="M0 72L240 16" stroke="#ffffff" strokeWidth="5.5" />
        <path d="M0 72L240 16" stroke="#e2e8f0" strokeWidth="1" />
        <path d="M78 0L106 90" stroke="#ffffff" strokeWidth="5" />

        {/* Tiny Subtle Map Place Label */}
        <rect x="10" y="9" width="44" height="3.5" rx="1.75" fill="#94a3b8" fillOpacity="0.55" />

        {/* Secondary Small Pharmacy Dot */}
        <circle cx="176" cy="54" r="3" fill="#0ea5e9" stroke="#ffffff" strokeWidth="1.2" />
        <circle cx="54" cy="56" r="2.8" fill="#10b981" stroke="#ffffff" strokeWidth="1.2" />

        {/* Center Highlighted Pharmacy Pin */}
        <g transform="translate(107, 41)">
          <circle cx="0" cy="11" r="4" fill="#0d6e4e" fillOpacity="0.18" />
          <path
            d="M0 0C-3.2 0 -5.6 2.4 -5.6 5.4C-5.6 8.9 0 13 0 13C0 13 5.6 8.9 5.6 5.4C5.6 2.4 3.2 0 0 0Z"
            fill="#0d6e4e"
          />
          <circle cx="0" cy="5.2" r="1.8" fill="#ffffff" />
        </g>

        {/* Dark Emerald Pharmacy Tooltip Card */}
        <g transform="translate(88, 22)">
          <rect width="38" height="15" rx="3.5" fill="#0d6e4e" />
          <rect x="6" y="4.5" width="26" height="2.4" rx="1.2" fill="#ffffff" fillOpacity="0.92" />
          <rect x="9" y="9" width="18" height="2" rx="1" fill="#a7f3d0" fillOpacity="0.85" />
        </g>
      </svg>
    </div>
  );
}

export default function RegisterVisualPanel() {
  return (
    <aside
      aria-label="MediFinder pharmacy and prescription features"
      className="relative flex min-h-[380px] flex-1 flex-col justify-end overflow-hidden bg-[#173c99] md:-ml-4 md:min-h-full md:pl-4"
    >
      {/* Background Clinic Consultation Photo */}
      <img
        src={doctorHeroImg}
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[62%] w-full object-cover object-top select-none"
      />

      {/* Cool Royal-Blue Atmospheric Gradient Transition */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "linear-gradient(180deg, rgba(30, 64, 175, 0.14) 0%, rgba(28, 66, 168, 0.30) 32%, rgba(24, 60, 153, 0.88) 56%, #173c99 68%, #14358b 100%)",
        }}
      />

      {/* Frosted Glass Feature Showcase Stack */}
      <div className="relative z-10 mx-4 mt-[195px] mb-12 rounded-[16px] border border-white/25 bg-white/[0.11] p-3 shadow-[0_12px_32px_rgba(10,25,75,0.22)] backdrop-blur-md sm:mx-5 md:mt-[220px]">
        <div className="flex flex-col gap-3">
          {/* Card 1: Nearby Pharmacies Map */}
          <div className="rounded-[12px] border border-white/22 bg-white/[0.09] p-3.5 backdrop-blur-sm">
            <MapPinIcon />
            <h2 className="mt-1.5 text-[13.5px] font-medium tracking-[-0.01em] text-white">
              Nearby Pharmacies Map
            </h2>
            <NearbyMapGraphic />
          </div>

          {/* Card 2: AI Prescription Recognition Results */}
          <div className="rounded-[12px] border border-white/22 bg-white/[0.09] p-3.5 backdrop-blur-sm">
            <AiRecognitionIcon />
            <h2 className="mt-1.5 text-[13.5px] leading-[1.3] font-medium tracking-[-0.01em] text-white">
              AI Prescription Recognition
              <br />
              Results
            </h2>

            <div className="mt-2.5 flex flex-col gap-1.5" aria-hidden="true">
              <span className="h-[4px] w-[84%] rounded-full bg-white/28" />
              <span className="h-[4px] w-[62%] rounded-full bg-white/20" />
              <span className="h-[4px] w-[74%] rounded-full bg-white/16" />
            </div>
          </div>
        </div>
      </div>
    </aside>
  );
}
