import { useId, useState } from "react";

export default function TextField({
  label,
  error,
  hint,
  type = "text",
  size = "md",
  showLabel = true,
  showPasswordToggle = true,
  className = "",
  ...inputProps
}) {
  const id = useId();
  const errorId = `${id}-error`;
  const hintId = `${id}-hint`;
  const [showPassword, setShowPassword] = useState(false);

  const isCompact = size === "sm";
  const isPassword = type === "password";
  const hasToggle = isPassword && showPasswordToggle;
  const resolvedType = hasToggle && showPassword ? "text" : type;

  const describedBy = [error ? errorId : null, hint ? hintId : null].filter(Boolean).join(" ") || undefined;

  return (
    <div className={`flex min-w-0 flex-col ${isCompact ? "gap-1" : "gap-1.5"} ${className}`.trim()}>
      <label
        htmlFor={id}
        className={
          showLabel
            ? `${isCompact ? "text-[11.5px]" : "text-[12.5px]"} font-medium text-ink-secondary`
            : "sr-only"
        }
      >
        {label}
      </label>

      <div className="relative">
        <input
          id={id}
          type={resolvedType}
          aria-invalid={error ? "true" : undefined}
          aria-describedby={describedBy}
          className={`${
            isCompact ? "h-9 px-3 text-[13px]" : "h-10 px-3.5 text-[13.5px]"
          } w-full rounded-lg border bg-input-bg text-ink transition-[border-color,box-shadow] placeholder:text-placeholder focus:outline-none ${
            hasToggle ? "pr-9" : ""
          } ${
            error
              ? "border-danger focus:shadow-[0_0_0_3px_var(--color-danger-ring)]"
              : "border-line-input focus:border-brand focus:shadow-[0_0_0_3px_var(--color-brand-ring)]"
          }`}
          {...inputProps}
        />

        {hasToggle && (
          <button
            type="button"
            onClick={() => setShowPassword((prev) => !prev)}
            aria-label={showPassword ? "Hide password" : "Show password"}
            aria-pressed={showPassword}
            className="absolute top-1/2 right-1.5 inline-flex size-7 -translate-y-1/2 cursor-pointer items-center justify-center rounded-md text-muted transition-colors hover:bg-page-bg hover:text-ink"
          >
            {showPassword ? (
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.747 10.747 0 0 1-1.444 2.49" />
                <path d="M14.084 14.158a3 3 0 0 1-4.242-4.242" />
                <path d="M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143" />
                <path d="m2 2 20 20" />
              </svg>
            ) : (
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0" />
                <circle cx="12" cy="12" r="3" />
              </svg>
            )}
          </button>
        )}
      </div>

      {hint && !error && (
        <p id={hintId} className="text-[11.5px] text-muted">
          {hint}
        </p>
      )}

      {error && (
        <p id={errorId} className={`${isCompact ? "text-[11px]" : "text-[12px]"} leading-tight text-danger`}>
          {error}
        </p>
      )}
    </div>
  );
}
