export default function Checkbox({ label, className = "", ...inputProps }) {
  return (
    <label
      className={`inline-flex cursor-pointer select-none items-center gap-2 text-[12.5px] text-ink-secondary ${className}`.trim()}
    >
      <span className="relative inline-flex size-[15px] shrink-0">
        <input
          type="checkbox"
          className="peer size-[15px] cursor-pointer appearance-none rounded-[3px] border border-line-input bg-surface transition-colors checked:border-brand checked:bg-brand"
          {...inputProps}
        />
        <svg
          viewBox="0 0 16 16"
          fill="none"
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 hidden size-[15px] peer-checked:block"
        >
          <path
            d="M4 8.2 6.8 10.8 12 5.2"
            stroke="#ffffff"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </span>
      <span>{label}</span>
    </label>
  );
}
