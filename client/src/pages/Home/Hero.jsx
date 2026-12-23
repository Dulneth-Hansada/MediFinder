import { useState } from 'react';
import { Search, ArrowRight, ShieldCheck } from 'lucide-react';
import Icon from '../../components/Icon.jsx';
import { trustPoints } from '../../data/content.js';

const fade =
  '[mask-image:linear-gradient(to_right,transparent,black_22%),linear-gradient(to_top,transparent,black_10%)] [mask-composite:intersect] [-webkit-mask-composite:source-in]';

export default function Hero() {
  const [query, setQuery] = useState('');

  const onSubmit = (e) => {
    e.preventDefault();
    const q = query.trim();
    if (q) window.location.href = `/medicines?q=${encodeURIComponent(q)}`;
  };

  return (
    <section className="relative overflow-hidden lg:min-h-[400px]">
      <img
        src="/hero.webp"
        alt="MediFinder pharmacy bag with medicine bottle and tablets on a pharmacy counter"
        className={`pointer-events-none absolute right-0 top-0 hidden h-full w-[58%] object-cover object-left lg:block ${fade}`}
      />

      <div className="relative mx-auto max-w-7xl px-4 pb-6 pt-10 sm:px-6">
        <div className="max-w-[620px]">
          <span className="inline-flex items-center gap-2 rounded-full bg-brand-soft px-4 py-1.5 text-sm font-semibold text-ink">
            <ShieldCheck className="h-4 w-4 text-brand" /> Smart Medicine Discovery
          </span>

          <h1 className="mt-5 text-4xl font-extrabold leading-[1.05] tracking-tight sm:text-5xl lg:text-[52px]">
            Find Your Medicines &amp;
            <br />
            Nearby Pharmacies <span className="text-brand">Easily</span>
          </h1>

          <p className="mt-5 max-w-md text-lg leading-snug text-slate-800">
            Search medicines, compare prices, and find trusted pharmacies near you — all in one place.
          </p>

          <form
            onSubmit={onSubmit}
            role="search"
            className="mt-7 flex max-w-[560px] items-center rounded-full bg-white p-1.5 shadow-md ring-1 ring-slate-200"
          >
            <Search className="ml-4 h-5 w-5 shrink-0 text-slate-400" aria-hidden="true" />
            <label htmlFor="medicine-search" className="sr-only">Search for a medicine</label>
            <input
              id="medicine-search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search for medicine name or generic... (e.g. Paracetamol)"
              className="min-w-0 flex-1 bg-transparent px-3 py-3 text-sm outline-none placeholder:text-slate-500"
            />
            <button
              type="submit"
              className="flex items-center gap-2 rounded-full bg-brand px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-brand-dark"
            >
              Search <ArrowRight className="h-4 w-4" />
            </button>
          </form>

          <ul className="mt-6 flex flex-wrap items-center divide-x divide-slate-300 text-sm">
            {trustPoints.map((t) => (
              <li key={t.label} className="flex items-center gap-2 px-5 first:pl-1">
                <Icon name={t.icon} className="h-4 w-4 text-brand" /> {t.label}
              </li>
            ))}
          </ul>
        </div>

        <img
          src="/hero.webp"
          alt=""
          className="mt-6 w-full rounded-3xl object-cover lg:hidden"
        />
      </div>
    </section>
  );
}
