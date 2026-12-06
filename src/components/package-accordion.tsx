import { useId, useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight, Check, ChevronDown, Clock3, Wallet } from "lucide-react";
import { formatGBP, packages } from "@/lib/content";
import { DEPOSIT_RATE } from "@/components/package-card";
import { GlassFill } from "@/components/ui/glass-fill";
import { cn } from "@/lib/utils";

/** Homepage packages: slim rows that open one at a time, starting on the most popular. */
export function PackageAccordion() {
  const initial = packages.find((p) => p.featured)?.id ?? packages[0]?.id;
  const [open, setOpen] = useState<string | null>(initial ?? null);
  const base = useId();

  return (
    <ul className="mt-10 space-y-3">
      {packages.map((pkg, i) => {
        const isOpen = open === pkg.id;
        const featured = Boolean(pkg.featured);
        const panel = `${base}-${pkg.id}`;
        return (
          <li
            key={pkg.id}
            className={cn(
              "relative overflow-hidden rounded-2xl border transition-[border-color,background-color,box-shadow] duration-500 ease-out",
              isOpen
                ? "border-signal/40 bg-card shadow-[0_30px_80px_-40px_color-mix(in_srgb,var(--color-signal)_70%,transparent)]"
                : "border-line bg-card/40 hover:border-ink/25",
            )}
          >
            <span
              aria-hidden
              className={cn(
                "pointer-events-none absolute -top-28 -right-24 size-72 rounded-full bg-signal/20 blur-3xl transition-opacity duration-700",
                isOpen ? "opacity-100" : "opacity-0",
              )}
            />
            <button
              type="button"
              aria-expanded={isOpen}
              aria-controls={panel}
              onClick={() => setOpen(isOpen ? null : pkg.id)}
              className="relative flex w-full items-center gap-4 px-5 py-5 text-left sm:gap-6 sm:px-7 sm:py-6"
            >
              <span
                className={cn(
                  "font-display text-sm tabular-nums transition-colors duration-300",
                  isOpen ? "text-signal" : "text-muted",
                )}
              >
                0{i + 1}
              </span>
              <span className="min-w-0 flex-1">
                <span className="flex flex-wrap items-center gap-x-3 gap-y-1">
                  <span className="font-display text-2xl leading-none text-ink sm:text-3xl">{pkg.name}</span>
                  {featured ? (
                    <span className="rounded-full bg-signal/15 px-2 py-0.5 text-[10px] font-medium tracking-widest text-signal uppercase ring-1 ring-signal/30">
                      Most popular
                    </span>
                  ) : null}
                </span>
                <span className="mt-1.5 hidden text-sm text-muted sm:block">{pkg.fit}</span>
              </span>
              <span className="text-right">
                <span className="block font-display text-2xl leading-none text-ink tabular-nums sm:text-3xl">
                  {formatGBP(pkg.price)}
                </span>
                <span className="mt-1 block text-xs text-muted">{pkg.time}</span>
              </span>
              <span
                aria-hidden
                className={cn(
                  "grid size-9 shrink-0 place-items-center rounded-full border transition-[transform,background-color,border-color] duration-500 ease-out",
                  isOpen ? "rotate-180 border-signal/50 bg-signal/15 text-ink" : "border-line text-muted",
                )}
              >
                <ChevronDown className="size-4" />
              </span>
            </button>

            <div
              id={panel}
              role="region"
              aria-label={`${pkg.name} details`}
              className={cn(
                "grid transition-[grid-template-rows,opacity] duration-500 ease-[cubic-bezier(0.2,0.8,0.2,1)]",
                isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0",
              )}
            >
              <div className="overflow-hidden" inert={!isOpen}>
                <div className="relative grid gap-6 border-t border-line px-5 pt-5 pb-6 sm:px-7 sm:pb-7 lg:grid-cols-[1.2fr_1fr] lg:gap-10">
                  <div>
                    <p className="text-sm text-ink/90 sm:hidden">{pkg.fit}</p>
                    <p className="mt-3 text-sm leading-relaxed text-muted sm:mt-0">{pkg.blurb}</p>
                    <ul className="mt-4 flex flex-wrap gap-2 text-xs">
                      <li className="inline-flex items-center gap-1.5 rounded-full border border-line bg-paper/50 px-2.5 py-1 text-ink">
                        <Wallet className="size-3.5 text-signal" aria-hidden />
                        {formatGBP(Math.round(pkg.price * DEPOSIT_RATE))} to start
                      </li>
                      <li className="inline-flex items-center gap-1.5 rounded-full border border-line bg-paper/50 px-2.5 py-1 text-ink">
                        <Clock3 className="size-3.5 text-signal" aria-hidden />
                        {pkg.time}
                      </li>
                    </ul>
                  </div>
                  <div className="flex flex-col">
                    <ul className="space-y-2.5">
                      {pkg.highlights.map((item, k) => (
                        <li
                          key={item}
                          className={cn(
                            "flex gap-3 text-sm leading-snug text-ink transition-[opacity,translate] duration-500 ease-out",
                            isOpen ? "translate-y-0 opacity-100" : "translate-y-2 opacity-0",
                          )}
                          style={{ transitionDelay: isOpen ? `${120 + k * 70}ms` : "0ms" }}
                        >
                          <Check className="mt-0.5 size-4 shrink-0 text-signal" aria-hidden />
                          {item}
                        </li>
                      ))}
                    </ul>
                    <Link
                      to="/packages/$id"
                      params={{ id: pkg.id }}
                      className={cn(
                        "group mt-6 inline-flex min-h-11 items-center justify-center gap-2 self-start rounded-full px-5 text-sm font-medium max-sm:w-full",
                        featured ? "glass-btn-filled" : "glass-btn",
                      )}
                    >
                      <GlassFill filled={featured} />
                      See what’s in {pkg.name}
                      <ArrowRight
                        className="size-4 transition-transform duration-200 group-hover:translate-x-0.5"
                        aria-hidden
                      />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
