import doctorHeroImg from "../../assets/login-hero-doctor.jpg";

function AvailabilityIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <rect x="2" y="10" width="3.5" height="7" rx="1" fill="#38bdf8" />
      <rect x="7.5" y="6.5" width="3.5" height="10.5" rx="1" fill="#22d3ee" />
      <rect x="13" y="3.5" width="3.5" height="13.5" rx="1" fill="#60a5fa" />
    </svg>
  );
}

function PharmacistBadgeIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <circle cx="10" cy="6.5" r="3" fill="#38bdf8" />
      <path
        d="M4.5 16.5C4.5 13.7 6.9 11.5 10 11.5C13.1 11.5 15.5 13.7 15.5 16.5"
        fill="#22d3ee"
        fillOpacity="0.85"
      />
      <path d="M10 13.2V15.6M8.8 14.4H11.2" stroke="#0c4a6e" strokeWidth="1.2" strokeLinecap="round" />
    </svg>
  );
}

function DoctorMiniIllustration() {
  return (
    <svg
      viewBox="0 0 56 56"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className="h-full w-full"
    >
      {/* Head & Hair */}
      <path
        d="M20 21C20 15.5 23.5 12 28 12C32.5 12 36 15.5 36 21V24H20V21Z"
        fill="#1e293b"
      />
      <circle cx="28" cy="23.5" r="7" fill="#f3c6a5" />
      {/* Hair Fringe */}
      <path
        d="M21 21.5C22.2 17.5 25 16 28.5 16C31.8 16 34 17.8 35 21C32.5 19.2 29.5 18.8 26.5 19.2C24.2 19.5 22.3 20.5 21 21.5Z"
        fill="#1e293b"
      />
      {/* Neck */}
      <rect x="25.5" y="29.5" width="5" height="4.5" rx="2" fill="#e5b18c" />
      {/* Teal Undershirt */}
      <path d="M23 34H33L31.5 56H24.5L23 34Z" fill="#0ea5e9" />
      {/* White Lab Coat */}
      <path
        d="M11 56C11.5 44 16 35.5 23.5 34L28 43.5L32.5 34C40 35.5 44.5 44 45 56H11Z"
        fill="#ffffff"
      />
      {/* Coat Lapels */}
      <path d="M23.5 34L28 43.5L24.5 44.5L21 37.5L23.5 34Z" fill="#e2e8f0" />
      <path d="M32.5 34L28 43.5L31.5 44.5L35 37.5L32.5 34Z" fill="#e2e8f0" />
      {/* Stethoscope */}
      <path
        d="M22.5 35.5C21.5 41 21.5 45.5 23.5 47.5"
        stroke="#334155"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <path
        d="M33.5 35.5C34.5 41 34.5 45.5 32.5 47.5"
        stroke="#334155"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <circle cx="32.5" cy="48.5" r="2.2" fill="#64748b" stroke="#cbd5e1" strokeWidth="0.8" />
    </svg>
  );
}

export default function LoginVisualPanel() {
  return (
    <aside
      aria-label="MediFinder platform highlights"
      className="relative flex min-h-[360px] flex-1 flex-col justify-end overflow-hidden bg-[#173c99] md:-ml-4 md:min-h-full md:pl-4"
    >
      {/* Background Clinic Consultation Photo */}
      <img
        src={doctorHeroImg}
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[70%] w-full object-cover object-top select-none"
      />

      {/* Cool Royal-Blue Atmospheric Gradient Transition */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "linear-gradient(180deg, rgba(30, 64, 175, 0.14) 0%, rgba(28, 66, 168, 0.30) 36%, rgba(24, 60, 153, 0.86) 62%, #173c99 75%, #14358b 100%)",
        }}
      />

      {/* Frosted Glass Feature Showcase Stack */}
      <div className="relative z-10 mx-4 mt-[185px] mb-10 rounded-[16px] border border-white/25 bg-white/[0.11] p-3 shadow-[0_12px_32px_rgba(10,25,75,0.22)] backdrop-blur-md sm:mx-5 md:mt-[205px]">
        <div className="flex flex-col gap-3">
          {/* Card 1: Live Pharmacy Availability */}
          <div className="rounded-[12px] border border-white/22 bg-white/[0.09] p-3.5 backdrop-blur-sm">
            <AvailabilityIcon />
            <h2 className="mt-1.5 text-[13.5px] font-medium tracking-[-0.01em] text-white">
              Live Pharmacy Availability
            </h2>

            <div className="mt-2.5 flex items-stretch gap-2">
              {/* Mini Mobile App Preview */}
              <div className="flex w-[44px] shrink-0 flex-col items-center justify-between rounded-[7px] bg-white p-1.5 shadow-xs">
                <div className="flex size-5 items-center justify-center rounded-full bg-[#e0f2fe]">
                  <span className="size-2 rounded-full bg-[#0ea5e9]" />
                </div>
                <div className="flex w-full flex-col gap-1">
                  <span className="h-1 w-full rounded-full bg-[#cbd5e1]" />
                  <span className="h-1 w-3/4 rounded-full bg-[#e2e8f0]" />
                </div>
                <span className="h-2 w-full rounded-[3px] bg-[#14b8a6]" />
              </div>

              {/* Mini Pharmacy Stock Status Card */}
              <div className="flex min-w-0 flex-1 flex-col justify-between gap-1.5">
                <div className="flex items-center gap-1.5 rounded-[5px] bg-white/14 px-2 py-1.5">
                  <span className="h-1.5 w-10 rounded-full bg-white/55" />
                  <span className="h-1.5 w-5 rounded-full bg-white/30" />
                </div>
                <div className="flex flex-col gap-1.5 rounded-[7px] bg-white p-2 shadow-xs">
                  <div className="flex items-center gap-1.5">
                    <span className="h-1.5 w-5 rounded-full bg-[#14b8a6]" />
                    <span className="h-1.5 flex-1 rounded-full bg-[#cbd5e1]" />
                  </div>
                  <span className="h-1.5 w-4/5 rounded-full bg-[#e2e8f0]" />
                </div>
              </div>

              {/* Mini Verified Pharmacist Card */}
              <div className="relative flex w-[54px] shrink-0 items-end justify-center overflow-hidden rounded-[7px] border border-white/25 bg-gradient-to-b from-[#6082bc]/55 to-[#284a8d]/80 pt-1">
                <DoctorMiniIllustration />
                <span
                  aria-hidden="true"
                  className="absolute top-1 right-1 inline-flex size-3.5 items-center justify-center rounded-full bg-white/95 text-[#1d4ed8] shadow-xs"
                >
                  <svg width="9" height="9" viewBox="0 0 12 12" fill="none">
                    <path
                      d="M2.5 6.2 5 8.7 9.5 3.7"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>
              </div>
            </div>
          </div>

          {/* Card 2: Pharmacist-Verified AI Prescription Recognition */}
          <div className="rounded-[12px] border border-white/22 bg-white/[0.09] p-3.5 backdrop-blur-sm">
            <PharmacistBadgeIcon />
            <h2 className="mt-1.5 text-[13.5px] leading-[1.3] font-medium tracking-[-0.01em] text-white">
              Pharmacist-Verified AI
              <br />
              Prescription Recognition
            </h2>

            <div className="mt-2.5 flex flex-col gap-1.5" aria-hidden="true">
              <span className="h-[4px] w-[82%] rounded-full bg-white/28" />
              <span className="h-[4px] w-[62%] rounded-full bg-white/20" />
              <span className="h-[4px] w-[70%] rounded-full bg-white/16" />
            </div>
          </div>
        </div>
      </div>
    </aside>
  );
}
