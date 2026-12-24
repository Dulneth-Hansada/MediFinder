export function LogoMark({ size = 24, variant = "brand", className = "" }) {
  const isWhite = variant === "white";

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={`shrink-0 ${className}`.trim()}
    >
      <path
        d="M12.5 3C11.67 3 11 3.67 11 4.5V11H4.5C3.67 11 3 11.67 3 12.5V19.5C3 20.33 3.67 21 4.5 21H11V27.5C11 28.33 11.67 29 12.5 29H19.5C20.33 29 21 28.33 21 27.5V21H27.5C28.33 21 29 20.33 29 19.5V12.5C29 11.67 28.33 11 27.5 11H21V4.5C21 3.67 20.33 3 19.5 3H12.5Z"
        fill={isWhite ? "#ffffff" : "#1d4ed8"}
      />
      <rect
        x="14.2"
        y="12.2"
        width="5.2"
        height="9.2"
        rx="2.6"
        transform="rotate(40 16.8 16.8)"
        fill={isWhite ? "#1d4ed8" : "#ffffff"}
        fillOpacity={isWhite ? "0.9" : "0.92"}
      />
    </svg>
  );
}

export default function Logo({ href, size = 24, variant = "brand", uppercase = false }) {
  const isWhite = variant === "white";

  const content = (
    <>
      <LogoMark size={size} variant={variant} />
      <span
        className={`font-bold ${
          isWhite
            ? "text-[15px] tracking-[0.04em] text-white"
            : "text-[18px] tracking-[-0.02em] text-[#1e3a8a]"
        } ${uppercase ? "uppercase" : ""}`.trim()}
      >
        MediFinder
      </span>
    </>
  );

  if (href) {
    return (
      <a href={href} className="inline-flex w-fit items-center gap-2 select-none">
        {content}
      </a>
    );
  }

  return <div className="inline-flex items-center gap-2 select-none">{content}</div>;
}
