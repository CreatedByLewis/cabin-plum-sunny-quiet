import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/** The site's one section shape: a rounded flat panel, almost the full width of the screen. */
export function Panel({
  id,
  className,
  children,
}: {
  id?: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <section id={id} className="scroll-mt-20 pb-3 sm:pb-4">
      <div className="mx-auto max-w-[88rem] px-2 sm:px-3">
        <div className={cn("overflow-hidden rounded-[28px] bg-[#19191c] px-5 py-12 sm:rounded-[36px] sm:px-10 sm:py-20 lg:px-16", className)}>
          <div className="mx-auto max-w-6xl">{children}</div>
        </div>
      </div>
    </section>
  );
}

export const panelHeading =
  "font-headline text-[2rem] leading-[1.08] font-medium tracking-tight text-white sm:text-[2.75rem]";
