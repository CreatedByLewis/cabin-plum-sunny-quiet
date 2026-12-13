import { Link } from "@tanstack/react-router";
import { ArrowUpRight, Check, Minus } from "lucide-react";
import { pillClass } from "@/components/ui/pill";
import { packages } from "@/lib/content";
import { cn } from "@/lib/utils";

const gbp = (n: number) => `£${n.toLocaleString("en-GB")}`;

/** What every package gets: the "one standard". */
export const STANDARD = [
  "A discovery call and a clear brief",
  "Bespoke UI/UX, never a template",
  "Built for desktop and phone",
  "Tested on real devices",
  "Launched on your domain",
];

/** What each step up adds. Order matches `packages`: Start, Grow, Stay. */
const ROWS: { label: string; has: [boolean, boolean, boolean] }[] = [
  { label: "Discovery and strategy before design", has: [true, true, true] },
  { label: "Enquiries, bookings or a store with a secure payment gateway", has: [true, true, true] },
  { label: "Custom hero image", has: [true, true, true] },
  { label: "Copywriting, content and media", has: [true, true, true] },
  { label: "Bug-fix window after launch", has: [true, true, true] },
  { label: "Delivery-area check", has: [false, true, true] },
  { label: "Custom ordering or booking, no monthly app fee", has: [false, true, true] },
  { label: "Subscriptions, CRM and booking integrations", has: [false, false, true] },
  { label: "Technical SEO and analytics", has: [false, false, true] },
];

/** Home page: the standard as a row of ticks, then three cards that step up. */
export function PackageTiers() {
  return (
    <>
      <ul className="mt-8 flex flex-wrap gap-2" aria-label="Included in every package">
        {STANDARD.map((s) => (
          <li
            key={s}
            className="flex items-center gap-2 rounded-full bg-[#262626] px-3.5 py-2 text-[13px] text-white/85 sm:px-4 sm:text-sm"
          >
            <Check className="size-4 shrink-0 text-signal" aria-hidden />
            {s}
          </li>
        ))}
      </ul>
      <ul className="mt-8 grid gap-4 sm:mt-10 md:grid-cols-3 md:items-end">
        {packages.map((p, i) => (
          <li
            key={p.id}
            className={cn(
              "flex flex-col rounded-[26px] p-7 sm:p-8",
              p.featured ? "bg-white text-[#1f1f1f]" : "bg-[#262626] text-white",
              i === 0 && "md:min-h-[23rem]",
              i === 1 && "md:min-h-[26rem]",
              i === 2 && "md:min-h-[29rem]",
            )}
          >
            <div className="flex items-center justify-between gap-3">
              <h3 className="font-headline text-2xl font-medium">{p.name}</h3>
              {p.featured ? (
                <span className="rounded-full bg-signal px-3 py-1 text-xs font-semibold text-white">Most popular</span>
              ) : null}
            </div>
            <p className={cn("mt-5 text-sm", p.featured ? "text-black/60" : "text-white/55")}>From</p>
            <p className="mt-1 font-headline text-[3.25rem] leading-none font-medium tracking-tight tabular-nums lg:text-6xl">
              {gbp(p.price)}
            </p>
            <p className={cn("mt-3 text-sm", p.featured ? "text-black/60" : "text-white/55")}>
              {gbp(p.price * 0.25)} to start · {p.time.toLowerCase()}
            </p>
            <ul className={cn("mt-6 space-y-2.5 text-[15px]", p.featured ? "text-black/75" : "text-white/75")}>
              {p.highlights.map((h) => (
                <li key={h} className="flex gap-2.5">
                  <Check className={cn("mt-0.5 size-4 shrink-0", p.featured ? "text-[#6d5ce8]" : "text-signal")} aria-hidden />
                  {h}
                </li>
              ))}
            </ul>
            <div className="min-h-6 flex-1" />
            <Link
              to="/packages/$id"
              params={{ id: p.id }}
              className={cn(pillClass(p.featured ? "dark" : "light"), "group w-full")}
            >
              See what’s in {p.name}
              <ArrowUpRight className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden />
            </Link>
          </li>
        ))}
      </ul>
    </>
  );
}

/** Packages page: one table. Prices on top, the shared standard as a band, then what each step adds. */
export function PackageCompare() {
  const cols = "grid-cols-[minmax(0,1fr)_repeat(3,3.25rem)] sm:grid-cols-[minmax(0,1.3fr)_repeat(3,minmax(0,1fr))]";
  return (
    <div className="overflow-hidden rounded-[22px] bg-[#1c1c1f] text-sm sm:rounded-[26px] sm:text-[15px]" role="table" aria-label="What each package includes">
      <div className={cn("grid", cols)} role="row">
        <div className="p-4 sm:p-7" role="columnheader" aria-label="Feature" />
        {packages.map((p) => (
          <div
            key={p.id}
            role="columnheader"
            className={cn("px-1 py-4 text-center sm:p-7 sm:text-left", p.featured ? "bg-white text-[#1f1f1f]" : "text-white")}
          >
            <p className="font-headline text-[15px] font-medium sm:flex sm:flex-wrap sm:items-center sm:gap-2 sm:text-xl">
              {p.name}
              {p.featured ? (
                <span className="hidden rounded-full bg-signal px-2.5 py-0.5 text-[11px] font-semibold text-white sm:inline">
                  Most popular
                </span>
              ) : null}
            </p>
            <p className="mt-1 font-headline text-[13px] font-medium tracking-tight tabular-nums sm:mt-3 sm:text-4xl">
              <span className="mr-1 hidden text-base font-normal opacity-60 sm:inline">From</span>
              {gbp(p.price)}
            </p>
            <p className={cn("mt-1 hidden text-sm sm:block", p.featured ? "text-black/60" : "text-white/55")}>{p.time}</p>
          </div>
        ))}
      </div>

      <div className="bg-signal/15 px-4 py-4 text-white sm:px-7" role="row">
        <p role="cell">
          <span className="font-semibold">The standard, on all three: </span>
          <span className="text-white/80">{STANDARD.join(" · ")}</span>
        </p>
      </div>

      {ROWS.map((row) => (
        <div key={row.label} role="row" className={cn("grid border-t border-white/[0.07]", cols)}>
          <p role="rowheader" className="px-4 py-3.5 text-white/85 sm:px-7 sm:py-4">
            {row.label}
          </p>
          {row.has.map((on, n) => (
            <p key={n} role="cell" className={cn("grid place-items-center", packages[n]?.featured && "bg-white")}>
              {on ? (
                <Check className={cn("size-5", packages[n]?.featured ? "text-[#6d5ce8]" : "text-signal")} aria-label="Included" />
              ) : (
                <Minus className={cn("size-4", packages[n]?.featured ? "text-black/25" : "text-white/20")} aria-label="Not included" />
              )}
            </p>
          ))}
        </div>
      ))}

      {/* Buttons: in the columns on desktop, stacked under the table on phones */}
      <div className={cn("hidden border-t border-white/[0.07] sm:grid", cols)}>
        <p className="px-7 py-5 text-sm text-white/55">Pay 25% to start, the rest when you’re happy</p>
        {packages.map((p) => (
          <p key={p.id} className={cn("px-4 py-5", p.featured && "bg-white")}>
            <Link to="/packages/$id" params={{ id: p.id }} className={cn(pillClass(p.featured ? "dark" : "light"), "w-full !px-3 !text-sm")}>
              See {p.name}
            </Link>
          </p>
        ))}
      </div>
      <div className="grid gap-2 border-t border-white/[0.07] p-4 sm:hidden">
        <p className="pb-1 text-[13px] text-white/55">Pay 25% to start, the rest when you’re happy</p>
        {packages.map((p) => (
          <Link key={p.id} to="/packages/$id" params={{ id: p.id }} className={cn(pillClass(p.featured ? "light" : "dark"), "w-full justify-between")}>
            <span>See {p.name}</span>
            <span className="tabular-nums">from {gbp(p.price)}</span>
          </Link>
        ))}
      </div>
    </div>
  );
}
