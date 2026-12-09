import { Link } from "react-router-dom";

const base =
  "inline-flex items-center justify-center whitespace-nowrap rounded-lg border font-medium transition-colors cursor-pointer disabled:cursor-default disabled:opacity-60";

const variants = {
  primary: "border-transparent bg-brand text-on-brand hover:bg-brand-hover",
  secondary: "border-line-strong bg-surface text-ink hover:bg-canvas",
  ghost: "border-transparent bg-transparent text-ink hover:bg-canvas",
};

const sizes = {
  md: "h-10 px-4 text-[14px] leading-5",
  lg: "h-12 px-5 text-body",
};

/**
 * Figma component "Button": variant Primary / Secondary / Ghost, size Medium / Large.
 * Pass `to` to render a router link styled as a button.
 */
export default function Button({
  variant = "primary",
  size = "md",
  block = false,
  to,
  className = "",
  type = "button",
  ...props
}) {
  const classes = `${base} ${variants[variant]} ${sizes[size]} ${block ? "w-full" : ""} ${className}`;

  if (to) {
    return <Link to={to} className={classes} {...props} />;
  }
  return <button type={type} className={classes} {...props} />;
}
