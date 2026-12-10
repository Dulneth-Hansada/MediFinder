const base =
  "inline-flex w-full items-center justify-center gap-2.5 whitespace-nowrap rounded-lg border font-medium transition-colors cursor-pointer disabled:cursor-not-allowed disabled:opacity-60";

const variants = {
  primary:
    "border-transparent bg-brand text-white hover:bg-brand-hover shadow-[0_1px_2px_rgba(34,83,222,0.18)]",
  secondary:
    "border-line-input bg-surface text-ink-secondary hover:bg-input-bg",
};

const sizes = {
  md: "h-11 px-4 text-[14px] leading-5",
};

export default function Button({
  variant = "primary",
  size = "md",
  className = "",
  type = "button",
  ...props
}) {
  const classes = `${base} ${variants[variant]} ${sizes[size]} ${className}`.trim();

  return <button type={type} className={classes} {...props} />;
}
