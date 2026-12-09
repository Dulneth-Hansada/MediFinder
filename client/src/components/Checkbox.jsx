/** 16px checkbox: brand fill with a white tick when checked. */
export default function Checkbox({ label, ...inputProps }) {
  return (
    <label className="inline-flex cursor-pointer items-center gap-2 text-small text-ink-secondary">
      <span className="relative inline-flex size-4 shrink-0">
        <input
          type="checkbox"
          className="peer size-4 cursor-pointer appearance-none rounded border border-line-strong bg-surface checked:border-brand checked:bg-brand"
          {...inputProps}
        />
        <svg
          viewBox="0 0 16 16"
          fill="none"
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 hidden size-4 peer-checked:block"
        >
          <path d="M4.5 8.2 6.9 10.5 11.5 5.5" stroke="white" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </span>
      {label}
    </label>
  );
}
