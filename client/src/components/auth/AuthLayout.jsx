import Header from "../Header.jsx";

/**
 * Two-column auth screen: the form card on the left, a product panel on the right.
 * Below 1024px the panel moves under the form.
 */
export default function AuthLayout({ card, aside, compact = false }) {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex flex-1 items-center">
        <div
          className={`mx-auto flex w-full max-w-[640px] flex-col items-stretch gap-12 px-5 pt-8 pb-12 sm:px-12 lg:max-w-[1440px] lg:flex-row lg:items-center lg:gap-16 xl:px-[120px] ${
            compact ? "lg:py-14" : "lg:py-[72px]"
          }`}
        >
          {card}
          <aside className="flex min-w-0 flex-1 flex-col">{aside}</aside>
        </div>
      </main>
    </div>
  );
}

/** The white form card (Figma "Login form" / "Register form"). */
export function AuthCard({ title, subtitle, gap = "gap-5", children, footer, ...props }) {
  return (
    <section
      className={`flex w-full shrink-0 flex-col ${gap} rounded-xl border border-line bg-surface px-5 py-7 sm:p-10 lg:w-[440px]`}
      {...props}
    >
      <div className="flex flex-col gap-1">
        <h1 className="text-h1">{title}</h1>
        <p className="text-muted">{subtitle}</p>
      </div>
      {children}
      {footer && <p className="text-center text-small text-muted">{footer}</p>}
    </section>
  );
}
