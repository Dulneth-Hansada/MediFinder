import Icon from '../../components/Icon.jsx';
import { stats, tagline } from '../../data/content.js';

function Skyline() {
  return (
    <svg
      viewBox="0 0 220 70"
      className="pointer-events-none absolute bottom-0 right-4 hidden h-16 w-52 text-white/30 lg:block"
      fill="none"
      stroke="currentColor"
      strokeWidth="1"
      aria-hidden="true"
    >
      <path d="M0 69h220M10 69V50h14v19M30 69V42h12v27M48 69V54h16v15M70 69V46l8-8 8 8v23M96 69V56h18v13M150 69V40h10v29M165 69V52h14v29M185 69V44h12v25M204 69V56h14v13" />
      <path d="M132 69V20M132 20l-3-10h6l-3 10M126 38h12M127 50h10" />
      <ellipse cx="132" cy="28" rx="6" ry="4" />
    </svg>
  );
}

export default function InfoBand() {
  return (
    <section className="mx-auto max-w-7xl px-4 pb-10 pt-2 sm:px-6">
      <div className="relative grid gap-6 overflow-hidden rounded-2xl bg-gradient-to-r from-brand to-brand-dark px-6 py-5 text-white shadow-lg md:grid-cols-4 md:items-center md:divide-x md:divide-white/30">
        {stats.map((s) => (
          <div key={s.label} className="flex items-center gap-4 md:justify-center md:px-4">
            <Icon name={s.icon} className="h-9 w-9 shrink-0" />
            <div className="leading-tight">
              <p className="text-xl font-bold">{s.value}</p>
              <p className="text-sm">{s.label}</p>
            </div>
          </div>
        ))}
        <p className="relative z-10 text-base font-bold uppercase leading-snug md:pl-8">
          {tagline[0]}
          <br />
          {tagline[1]}
        </p>
        <Skyline />
      </div>
    </section>
  );
}
