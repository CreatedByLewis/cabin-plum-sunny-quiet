import { Link } from "@tanstack/react-router";
import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";
import { GlassFill } from "@/components/ui/glass-fill";

const base =
  "inline-flex min-h-11 items-center justify-center gap-2 rounded-full px-5 text-sm font-medium transition-[background-color,color,scale,border-color] duration-200 ease-out active:scale-[0.96] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-signal disabled:pointer-events-none disabled:opacity-50";

const variants = {
  primary: "glass-btn-filled",
  secondary: "glass-btn",
  inverse: "glass-btn",
  quiet: "glass-btn",
} as const;

type Variant = keyof typeof variants;

export function Button({
  variant = "primary",
  className,
  ...props
}: ComponentProps<"button"> & { variant?: Variant }) {
  const { children, ...rest } = props;
  return (
    <button className={cn(base, variants[variant], className)} {...rest}>
      <GlassFill filled={variant === "primary"} />
      {children}
    </button>
  );
}

type LinkProps = ComponentProps<typeof Link> & { variant?: Variant; className?: string };

export function ButtonLink({ variant = "primary", className, ...props }: LinkProps) {
  const { children, ...rest } = props;
  return (
    <Link className={cn(base, variants[variant], className)} {...rest}>
      <GlassFill filled={variant === "primary"} />
      {children as React.ReactNode}
    </Link>
  );
}

export function ButtonAnchor({
  variant = "primary",
  className,
  ...props
}: ComponentProps<"a"> & { variant?: Variant }) {
  const { children, ...rest } = props;
  return (
    <a className={cn(base, variants[variant], className)} {...rest}>
      <GlassFill filled={variant === "primary"} />
      {children}
    </a>
  );
}
