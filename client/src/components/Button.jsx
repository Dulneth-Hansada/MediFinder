const base =
  "inline-flex w-full items-center justify-center gap-2 whitespace-nowrap border font-medium transition-colors cursor-pointer disabled:cursor-not-allowed disabled:opacity-60";

const variants = {
  primary:
    "border-transparent bg-brand text-white hover:bg-brand-hover shadow-[0_1px_2px_rgba(29,78,216,0.18)]",
  secondary:
    "border-line bg-surface text-ink-secondary hover:bg-subtle-surface hover:border-line-input",
};

const sizes = {
  sm: "h-9 px-4 text-[13px] leading-5",
  md: "h-10.5 px-5 text-[13.5px] leading-5",
};

const shapes = {
  pill: "rounded-full",
  rounded: "rounded-lg",
};

export default function Button({
  variant = "primary",
  size = "md",
  shape = "pill",
  className = "",
  type = "button",
  ...props
}) {
  const classes = `${base} ${variants[variant]} ${sizes[size]} ${shapes[shape]} ${className}`.trim();

  return <button type={type} className={classes} {...props} />;
}
