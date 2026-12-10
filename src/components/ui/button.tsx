import { Link } from "@tanstack/react-router";
import type { ComponentProps, ReactNode } from "react";
import { pillClass } from "@/components/ui/pill";
import { cn } from "@/lib/utils";

/** Site buttons: flat pills. Primary is white; everything else is the dark nav surface. */
type Variant = "primary" | "secondary" | "inverse" | "quiet";

const look = (variant: Variant) => pillClass(variant === "primary" ? "light" : "dark");

export function Button({
  variant = "primary",
  className,
  ...props
}: ComponentProps<"button"> & { variant?: Variant }) {
  return <button className={cn(look(variant), className)} {...props} />;
}

type LinkProps = ComponentProps<typeof Link> & { variant?: Variant; className?: string };

export function ButtonLink({ variant = "primary", className, children, ...props }: LinkProps) {
  return (
    <Link className={cn(look(variant), className)} {...props}>
      {children as ReactNode}
    </Link>
  );
}

export function ButtonAnchor({
  variant = "primary",
  className,
  ...props
}: ComponentProps<"a"> & { variant?: Variant }) {
  return <a className={cn(look(variant), className)} {...props} />;
}
