import { useId } from "react";

/**
 * Figma component "Input": 14px label, 6px gap, 44px field.
 * Focus uses the brand border with the 3px brand ring from the design.
 */
export default function TextField({ label, error, className = "", ...inputProps }) {
  const id = useId();
  const errorId = `${id}-error`;

  return (
    <div className={`flex min-w-0 flex-col gap-1.5 ${className}`}>
      <label htmlFor={id} className="text-label text-ink">
        {label}
      </label>
      <input
        id={id}
        aria-invalid={error ? "true" : undefined}
        aria-describedby={error ? errorId : undefined}
        className={`h-11 w-full rounded-lg border bg-surface px-3 text-body text-ink transition-[border-color,box-shadow] placeholder:text-subtle focus:outline-none ${
          error
            ? "border-danger focus:shadow-[0_0_0_3px_var(--color-danger-ring)]"
            : "border-line-strong focus:border-brand focus:shadow-[0_0_0_3px_var(--color-brand-ring)]"
        }`}
        {...inputProps}
      />
      {error && (
        <p id={errorId} className="text-small text-danger">
          {error}
        </p>
      )}
    </div>
  );
}
