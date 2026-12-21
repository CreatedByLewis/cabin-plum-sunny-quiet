import { seo, webPage, breadcrumbs } from "@/lib/seo";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { PackageCompare } from "@/components/package-tiers";
import { FaqPanel } from "@/components/faq-panel";
import { BoxSavings } from "@/components/box-savings";
import { pillClass } from "@/components/ui/pill";
import { cn } from "@/lib/utils";
import { MONTHLY } from "@/lib/estimate";
import { extras, formatGBP, practice } from "@/lib/content";

export const Route = createFileRoute("/packages/")({
  head: () => seo({
    title: "Website Design Packages & Prices from £1,000 | CreatedByLewis",
    description:
      "Website design packages for businesses that sell: Start from £1,000, Grow from £1,500, Stay from £2,000. 25% deposit, and the balance only when you’re happy.",
    path: "/packages",
    schema: [
      webPage("/packages", "Website design packages and prices"),
      breadcrumbs([["Packages", "/packages"]]),
    ],
  }),
  component: PackagesPage,
});

function PackagesPage() {
  const partner = extras[0];
  return (
    <main>
      {/* 1. The packages, compared */}
      <section className="py-6 sm:py-10">
        <div className="mx-auto max-w-[88rem] px-2 sm:px-3">
          <div className="rounded-[28px] bg-[#19191c] px-5 py-10 sm:rounded-[36px] sm:px-10 sm:py-16 lg:px-16">
            <div className="mx-auto max-w-6xl">
              <p className="flex items-center gap-2.5 text-sm text-white/60">
                <span className="size-2 rounded-full bg-signal" aria-hidden />
                Packages
              </p>
              <div className="mt-4 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
                <div>
                  <h1 className="font-headline text-[2.5rem] leading-[1.05] font-medium tracking-tight text-white sm:text-[3.25rem]">
                    Three Packages, <span className="text-signal">One Standard</span>
                  </h1>
                  <p className="mt-4 max-w-xl text-[17px] leading-relaxed text-white/70">
                    Every site is shaped around what you sell and built so people can finish an order on a desktop
                    or a phone. The package decides how much it does.
                  </p>
                </div>
                <Link to="/estimate" className={cn(pillClass("dark"), "group shrink-0 self-start lg:self-auto")}>
                  Not sure which? I’ll walk you through it
                  <ArrowRight className="transition-transform duration-200 group-hover:translate-x-0.5" aria-hidden />
                </Link>
              </div>

              <div className="mt-10">
                <PackageCompare />
              </div>

              {/* Any of the three, spread over a year */}
              <div
                id="pay-monthly"
                className="mt-4 grid scroll-mt-24 gap-6 rounded-[22px] bg-[#3a3272] p-6 sm:p-8 md:grid-cols-[auto_minmax(0,1fr)_auto] md:items-center md:gap-10"
              >
                <div>
                  <h2 className="font-headline text-xl font-medium text-white">Pay Monthly</h2>
                  <p className="mt-1 flex items-baseline gap-1.5 text-white">
                    <span className="font-headline text-4xl font-medium tracking-tight tabular-nums">
                      {formatGBP(MONTHLY.monthly)}
                    </span>
                    <span className="text-sm text-white/80">a month</span>
                  </p>
                  <p className="mt-1 text-sm text-white/80">{formatGBP(MONTHLY.setup)} to start</p>
                </div>
                <p className="max-w-xl text-[15px] leading-relaxed text-white/85">
                  Get your site without the big bill up front. Pay {formatGBP(MONTHLY.setup)} to start, then{" "}
                  {formatGBP(MONTHLY.monthly)} a month for {MONTHLY.months} months, with hosting and small changes
                  included. I own the site during the {MONTHLY.months} months, then it’s yours. That’s{" "}
                  {formatGBP(MONTHLY.setup + MONTHLY.monthly * MONTHLY.months)} in total.
                </p>
                <Link to="/book" className={cn(pillClass("light"), "self-start justify-self-start md:self-auto")}>
                  Talk it through
                </Link>
              </div>

              <ul className="mt-4 grid gap-4 md:grid-cols-3">
                {paying.map((item) => (
                  <li key={item.title} className="rounded-[22px] bg-[#1f1f22] p-6">
                    <p className="font-headline text-xl font-medium text-white">{item.title}</p>
                    <p className="mt-2 text-sm leading-relaxed text-white/60">{item.body}</p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 2. After launch, and prices by email */}
      <section className="pb-6 sm:pb-10">
        <div className="mx-auto grid max-w-[88rem] gap-4 px-2 sm:px-3 lg:grid-cols-2">
          <div id="extras" className="scroll-mt-24 rounded-[28px] bg-[#19191c] p-7 sm:rounded-[36px] sm:p-12">
            <p className="text-sm text-white/60">Optional, after launch</p>
            <div className="mt-3 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
              <h2 className="font-headline text-4xl font-medium tracking-tight text-white">{partner.name}</h2>
              <p className="font-headline text-2xl font-medium text-white tabular-nums">
                {formatGBP(partner.price)} <span className="text-base text-white/55">a month</span>
              </p>
            </div>
            <p className="mt-5 text-[15px] leading-relaxed text-white/70">{partner.detail}</p>
            <p className="mt-5 border-t border-white/10 pt-5 text-sm leading-relaxed text-white/55">
              It sits on top of Start, Grow or Stay, for a minimum of six months. It covers the day-to-day running of
              the site, and it isn’t hidden inside the build price.
            </p>
          </div>
          <div className="flex flex-col rounded-[28px] bg-[#19191c] p-7 sm:rounded-[36px] sm:p-12">
            <p className="text-sm text-white/60">Not sure which fits?</p>
            <h2 className="mt-3 font-headline text-4xl font-medium tracking-tight text-white">Answer Seven Questions</h2>
            <p className="mt-5 text-[15px] leading-relaxed text-white/70">
              Tell me what the site needs to do and what you’d like to spend. You’ll see the package that fits and a
              starting price as you go, including ways to start on a smaller budget.
            </p>
            <Link to="/estimate" className={cn(pillClass("light"), "group mt-7 self-start lg:mt-auto")}>
              Get my estimate
              <ArrowRight className="transition-transform duration-200 group-hover:translate-x-0.5" aria-hidden />
            </Link>
          </div>
        </div>
      </section>

      {/* 3. What every build involves */}
      <section className="mx-auto max-w-6xl px-5 py-12 sm:px-8 sm:py-16">
        <h2 className="max-w-xl font-headline text-[2rem] leading-[1.08] font-medium tracking-tight text-white sm:text-[2.75rem]">
          Shaped Around the Business
        </h2>
        <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-white/60">
          Discovery is in person or on a video call, and while the site is being built and tested I’m on call.
        </p>
        <ul className="mt-10 grid gap-x-10 gap-y-9 sm:grid-cols-2 lg:grid-cols-3">
          {practice.map((item) => (
            <li key={item.title} className="border-t border-white/10 pt-5">
              <h3 className="font-headline text-xl font-medium text-white">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-white/60">{item.body}</p>
            </li>
          ))}
        </ul>
      </section>

      <BoxSavings />

      {/* 4. Questions */}
      <FaqPanel />
    </main>
  );
}

const paying = [
  { title: "25% to Start", body: "Pay a quarter to begin. The balance is only due once the site is live and does what we agreed in the brief, after the rounds of changes we set at the start." },
  { title: "Spread the Cost", body: "Flexible payment options, which helps if you’re a small or new business." },
  { title: "Priced From", body: "Each price is where that package starts. I confirm the exact figure after we’ve talked. If your budget is lower, we reduce what’s included." },
];
