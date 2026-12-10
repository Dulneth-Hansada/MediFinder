export default function Logo({ href }) {
  const content = (
    <>
      <svg
        width="30"
        height="30"
        viewBox="0 0 32 32"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <defs>
          <linearGradient id="mf-cross-blue" x1="4" y1="2" x2="28" y2="30" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#3b82f6" />
            <stop offset="100%" stopColor="#1d4ed8" />
          </linearGradient>
          <linearGradient id="mf-leaf-teal" x1="8" y1="26" x2="22" y2="10" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#0ea5e9" />
            <stop offset="55%" stopColor="#14b8a6" />
            <stop offset="100%" stopColor="#22c55e" />
          </linearGradient>
        </defs>
        {/* Medical Cross */}
        <path
          d="M12.5 3C11.67 3 11 3.67 11 4.5V11H4.5C3.67 11 3 11.67 3 12.5V19.5C3 20.33 3.67 21 4.5 21H11V27.5C11 28.33 11.67 29 12.5 29H19.5C20.33 29 21 28.33 21 27.5V21H27.5C28.33 21 29 20.33 29 19.5V12.5C29 11.67 28.33 11 27.5 11H21V4.5C21 3.67 20.33 3 19.5 3H12.5Z"
          fill="url(#mf-cross-blue)"
        />
        {/* Overlaid Healthcare Leaf Accent */}
        <path
          d="M11.4 25.4C11.4 17.8 15.6 12.6 22.8 11.4C22.4 18.8 18.2 23.6 11.4 25.4Z"
          fill="url(#mf-leaf-teal)"
        />
        <path
          d="M11.6 25.2C14.1 21.1 17.4 17.6 21.6 14.3"
          stroke="#ffffff"
          strokeWidth="1.4"
          strokeLinecap="round"
        />
      </svg>
      <span className="text-[20px] font-bold tracking-[-0.02em] text-[#1e40af]">
        MediFinder
      </span>
    </>
  );

  if (href) {
    return (
      <a href={href} className="inline-flex w-fit items-center gap-2.5 select-none">
        {content}
      </a>
    );
  }

  return <div className="inline-flex items-center gap-2.5 select-none">{content}</div>;
}
