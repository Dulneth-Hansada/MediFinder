import doctorHeroImg from "../../assets/login-hero-doctor.jpg";
import Logo from "../Logo.jsx";

export default function AuthPhotoPanel({ taglineLines, animateFromLeft = false, className = "" }) {
  return (
    <aside
      aria-label="MediFinder brand showcase"
      className={`relative z-20 flex min-h-[260px] flex-col justify-end overflow-hidden bg-brand-deep md:min-h-full ${
        animateFromLeft ? "auth-panel-slide-right" : ""
      } ${className}`.trim()}
    >
      <img
        src={doctorHeroImg}
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover object-top select-none"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "linear-gradient(180deg, rgba(30, 64, 175, 0.08) 0%, rgba(28, 63, 168, 0.22) 45%, rgba(21, 53, 140, 0.86) 76%, rgba(16, 42, 118, 0.96) 100%)",
        }}
      />

      <div className="relative z-10 px-7 pt-24 pb-8 sm:px-8 sm:pb-9">
        <Logo size={20} variant="white" uppercase />
        <p className="mt-2.5 max-w-[300px] text-[12.5px] leading-[1.55] text-white/90">
          {taglineLines.map((line, index) => (
            <span key={index} className="block">
              {line}
            </span>
          ))}
        </p>
      </div>
    </aside>
  );
}
