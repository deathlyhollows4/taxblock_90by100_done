import Link from "next/link";
import type { ReactNode } from "react";

type ButtonProps = {
  children: ReactNode;
  href?: string;
  variant?: "primary" | "secondary" | "ghost" | "gradient";
  size?: "md" | "lg";
  className?: string;
  type?: "button" | "submit" | "reset";
};

const sizeClasses = {
  md: "min-h-11 px-5 py-2.5 text-sm",
  lg: "min-h-12 px-7 py-3.5 text-base"
};

const variantClasses = {
  primary:
    "button-shine bg-brand text-white shadow-lg shadow-blue/20 hover:shadow-glow motion-safe:hover:scale-[1.03] motion-safe:active:scale-[0.98]",
  secondary:
    "border border-line bg-ink text-primary hover:border-blue/50 hover:bg-blue/10 hover:text-cyan",
  ghost: "text-secondary hover:bg-white/5 hover:text-primary",
  gradient:
    "border border-blue/25 bg-blue/10 text-primary shadow-lg shadow-blue/10 hover:border-cyan/45 hover:shadow-glow"
};

export function Button({
  children,
  href,
  variant = "primary",
  size = "md",
  className = "",
  type = "button"
}: ButtonProps) {
  const classes = `focus-ring inline-flex items-center justify-center gap-2 rounded-full font-semibold transition-all duration-300 ${sizeClasses[size]} ${variantClasses[variant]} ${className}`;
  const content =
    variant === "gradient" ? <span className="brand-text text-gradient-shimmer">{children}</span> : <span>{children}</span>;

  if (href) {
    return (
      <Link className={classes} href={href}>
        {content}
      </Link>
    );
  }

  return (
    <button className={classes} type={type}>
      {content}
    </button>
  );
}
