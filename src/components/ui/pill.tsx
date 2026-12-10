import { Slot } from "@radix-ui/react-slot";
import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

/**
 * The site's one button shape: a flat pill, the same surface as the nav bar.
 * `light` is the main action (white), `dark` is everything else (#262626).
 * `icon` makes it a 48px round button for a single icon.
 */
export const pillClass = (tone: "light" | "dark" = "light", icon = false) =>
  cn(
    "inline-flex h-12 shrink-0 items-center justify-center gap-2 rounded-full text-[15px] font-medium whitespace-nowrap select-none",
    "transition-[background-color,scale,opacity] duration-150 active:scale-[0.97]",
    "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-signal",
    "disabled:pointer-events-none disabled:opacity-35 [&_svg]:size-[18px] [&_svg]:shrink-0",
    icon ? "w-12" : "px-5",
    tone === "light"
      ? "bg-white text-[#1f1f1f] hover:bg-white/90"
      : "bg-[#262626] text-white hover:bg-[#303030]",
  );

export function Pill({
  tone = "light",
  icon = false,
  asChild = false,
  className,
  ...props
}: ComponentProps<"button"> & { tone?: "light" | "dark"; icon?: boolean; asChild?: boolean }) {
  const Comp = asChild ? Slot : "button";
  return <Comp className={cn(pillClass(tone, icon), className)} {...props} />;
}
