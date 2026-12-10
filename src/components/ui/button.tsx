import { Link } from "@tanstack/react-router";
import type { ComponentProps, ReactNode } from "react";
import { GlassButton } from "@/components/liquid-glass";
import { cn } from "@/lib/utils";

/**
 * Site buttons, drawn with Liquid Glass UI. Primary actions are tinted white glass;
 * the rest are clear glass that bends the page behind them.
 */
type Variant = "primary" | "secondary" | "inverse" | "quiet";

const look = (variant: Variant) =>
  variant === "primary"
    ? ({ material: "tinted", className: "bg-white text-[#2f3131] font-medium" } as const)
    : ({ material: "tinted", className: "border border-white/15 bg-[#2a2a31] text-ink font-medium" } as const);

export function Button({
  variant = "primary",
  className,
  children,
  ...props
}: ComponentProps<"button"> & { variant?: Variant }) {
  const l = look(variant);
  return (
    <GlassButton
      size="lg"
      material={l.material}
      className={cn(l.className, className)}
      {...(props as Record<string, unknown>)}
    >
      {children}
    </GlassButton>
  );
}

type LinkProps = ComponentProps<typeof Link> & { variant?: Variant; className?: string };

export function ButtonLink({ variant = "primary", className, children, ...props }: LinkProps) {
  const l = look(variant);
  return (
    <GlassButton asChild size="lg" material={l.material} className={cn(l.className, className)}>
      <Link {...props}>{children as ReactNode}</Link>
    </GlassButton>
  );
}

export function ButtonAnchor({
  variant = "primary",
  className,
  children,
  ...props
}: ComponentProps<"a"> & { variant?: Variant }) {
  const l = look(variant);
  return (
    <GlassButton asChild size="lg" material={l.material} className={cn(l.className, className)}>
      <a {...props}>{children}</a>
    </GlassButton>
  );
}
