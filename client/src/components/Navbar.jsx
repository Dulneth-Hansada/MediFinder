import { useState } from 'react';
import { Menu, X, User, ArrowRight } from 'lucide-react';
import Logo from './Logo.jsx';
import { navLinks } from '../data/content.js';

export default function Navbar({ active = 'Home' }) {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-30 px-3 pt-3 sm:px-6">
      <nav
        aria-label="Main"
        className="mx-auto flex max-w-7xl items-center justify-between rounded-2xl bg-white/95 px-4 py-3 shadow-[0_6px_24px_rgba(23,70,213,0.10)] ring-1 ring-slate-200 backdrop-blur"
      >
        <a href="/" className="flex items-center gap-2 text-xl font-bold text-ink">
          <Logo /> MediFinder
        </a>

        <ul className="hidden items-center gap-1 lg:flex">
          {navLinks.map((l) => (
            <li key={l.label}>
              <a
                href={l.href}
                aria-current={l.label === active ? 'page' : undefined}
                className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                  l.label === active ? 'bg-brand text-white' : 'text-ink hover:bg-brand-soft'
                }`}
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="hidden items-center gap-4 lg:flex">
          <a href="/login" className="flex items-center gap-2 text-sm font-semibold hover:text-brand">
            <User className="h-5 w-5" /> Sign In
          </a>
          <span className="h-6 w-px bg-slate-300" />
          <a
            href="/register"
            className="flex items-center gap-2 rounded-full bg-brand px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-brand-dark"
          >
            Create Account <ArrowRight className="h-4 w-4" />
          </a>
        </div>

        <button
          className="rounded-lg p-2 lg:hidden"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
      </nav>

      {open && (
        <div className="mx-auto mt-2 max-w-7xl rounded-2xl bg-white p-4 shadow-lg ring-1 ring-slate-200 lg:hidden">
          <ul className="flex flex-col gap-1">
            {navLinks.map((l) => (
              <li key={l.label}>
                <a href={l.href} className="block rounded-lg px-3 py-2 font-medium hover:bg-brand-soft">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
          <div className="mt-3 flex gap-3">
            <a href="/login" className="flex-1 rounded-full border border-brand px-4 py-2 text-center font-semibold text-brand">
              Sign In
            </a>
            <a href="/register" className="flex-1 rounded-full bg-brand px-4 py-2 text-center font-semibold text-white">
              Create Account
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
