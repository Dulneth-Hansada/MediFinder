import { ArrowRight } from 'lucide-react';
import Icon from '../../components/Icon.jsx';
import { steps } from '../../data/content.js';

const numberPos = ['top-4', 'bottom-4', 'top-4'];

export default function HowItWorks() {
  return (
    <section aria-labelledby="how-title" className="mx-auto max-w-6xl px-4 pb-8 pt-4 sm:px-6">
      <div className="mb-6 flex items-center justify-center gap-4">
        <span className="hidden h-0.5 w-32 bg-gradient-to-r from-transparent to-ink sm:block" />
        <h2 id="how-title" className="text-2xl font-bold">How MediFinder Works</h2>
        <span className="hidden h-0.5 w-32 bg-gradient-to-l from-transparent to-ink sm:block" />
      </div>

      <ol className="grid items-stretch gap-4 md:grid-cols-[1fr_auto_1fr_auto_1fr]">
        {steps.flatMap((s, i) => {
          const card = (
            <li
              key={s.title}
              className="relative flex items-center gap-4 rounded-2xl bg-white p-5 shadow-sm ring-1 ring-slate-200"
            >
              <span className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-brand-soft">
                <Icon name={s.icon} className="h-7 w-7 text-brand" />
              </span>
              <div className="pr-8">
                <h3 className="font-bold">{i + 1}. {s.title}</h3>
                <p className="mt-1 text-sm leading-snug text-slate-700">{s.text}</p>
              </div>
              <span
                aria-hidden="true"
                className={`absolute right-5 text-3xl font-light text-slate-300 ${numberPos[i]}`}
              >
                {String(i + 1).padStart(2, '0')}
              </span>
            </li>
          );
          return i < steps.length - 1
            ? [
                card,
                <li key={`a${i}`} aria-hidden="true" className="hidden items-center md:flex">
                  <ArrowRight className="h-5 w-5 text-ink" />
                </li>,
              ]
            : [card];
        })}
      </ol>
    </section>
  );
}
