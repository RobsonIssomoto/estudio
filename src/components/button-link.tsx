import type { ComponentProps } from "react";

const variants = {
  cta: "bg-cta text-cta-foreground hover:bg-cta-hover",
  primary: "bg-primary text-primary-foreground hover:bg-primary-hover",
  secondary: "bg-secondary text-secondary-foreground hover:bg-muted",
  outline: "border-2 border-current hover:bg-white/10",
  /** Branco neutro: sobre foto ou faixa colorida, nos dois temas. */
  light: "bg-white text-cta-foreground hover:bg-white/90",
} as const;

type ButtonLinkProps = ComponentProps<"a"> & {
  variant?: keyof typeof variants;
};

export function ButtonLink({ variant = "primary", className = "", ...props }: ButtonLinkProps) {
  return (
    <a
      className={`inline-flex items-center gap-2 rounded-full px-6 py-3.5 text-base leading-none font-bold no-underline transition-colors ${variants[variant]} ${className}`}
      {...props}
    />
  );
}
