import { seo, webPage, breadcrumbs } from "@/lib/seo";
import { createFileRoute, Link } from "@tanstack/react-router";
import { PackageCard } from "@/components/package-card";
import { PricesNote } from "@/components/prices-note";
import { BoxSavings } from "@/components/box-savings";
import { ButtonLink } from "@/components/ui/button";
import { extras, faqs, formatGBP, packages, practice } from "@/lib/content";

export const Route = createFileRoute("/packages/")({
  head: () => seo({
    title: "Website Design Packages & Prices from £1,000 | CreatedByLewis",
    description:
      "Website design packages for businesses that sell: Shop from £1,000, Box from £1,500, Stay from £2,000. 25% deposit, flexible payments, prices negotiable.",
    path: "/packages",
    schema: [
      webPage("/packages", "Website design packages and prices"),
      breadcrumbs([["Packages", "/packages"]]),
    ],
  }),
  component: PackagesPage,
});

function PackagesPage() {
  return (
    <main>
      <section className="mx-auto max-w-6xl px-5 pt-14 pb-12 sm:px-8 sm:pt-20">
        <p className="text-xs tracking-widest text-muted uppercase">Ways to work</p>
        <h1 className="mt-4 max-w-3xl font-display text-5xl leading-display font-medium text-ink sm:text-6xl">
          Three Packages, One Standard
        </h1>
        <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted">
          Every site is shaped around what you sell and built so people can finish an order on a desktop or
          a phone.{" "}
          <span className="max-sm:hidden">Shop is the homepage and the store. Box adds a postcode check, a custom hero and a
          build-a-box you own. Stay includes everything in Shop and Box, plus weekly or monthly
          subscriptions to keep customers coming back, and a refresh of your branding. Partner is a
          monthly add-on after launch, and it isn’t hidden inside the build price.</span>
        </p>
        <Link
          to="/estimate"
          className="mt-6 inline-flex min-h-11 items-center text-sm font-medium text-ink underline decoration-line underline-offset-4 hover:decoration-ink"
        >
          Not sure which one? I’ll walk you through it.
        </Link>
      </section>

      <section className="mx-auto max-w-6xl px-5 pb-16 sm:px-8">
        <div className="grid gap-4 lg:grid-cols-3">
          {packages.map((pkg) => (
            <PackageCard key={pkg.id} pkg={pkg} detailed />
          ))}
        </div>
        <div id="extras" className="mt-14 scroll-mt-24">
          <h2 className="font-display text-4xl text-ink">Partner</h2>
          <p className="mt-4 max-w-xl text-sm leading-relaxed text-muted">
            Optional, on top of Shop, Box or Stay, for a minimum of six months. It covers the day-to-day
            running of the site, not a pile of cheap extras.
          </p>
          <ul className="mt-8 divide-y divide-line border-y border-line">
            {extras.map((item) => (
              <li key={item.id} className="grid gap-2 py-5 sm:grid-cols-[14rem_1fr_auto] sm:items-baseline sm:gap-8">
                <h3 className="text-base font-medium text-ink">{item.name}</h3>
                <p className="max-w-xl text-sm leading-relaxed text-muted">{item.detail}</p>
                <p className="text-sm font-medium text-ink tabular-nums">
                  {item.monthly ? `${formatGBP(item.price)} a month` : formatGBP(item.price)}
                </p>
              </li>
            ))}
          </ul>
        </div>
        <p className="mt-8 max-w-3xl text-sm leading-relaxed text-muted">
          Prices are a starting point. You can spread the cost with flexible payment options, which helps if you’re a small or new business. If your budget is different, we’ll look at what fits. I can meet you on a video call or in person to go through everything, and while the site is being built, I’m on call.
        </p>
        <PricesNote />
        <div className="mt-14">
          <h2 className="font-display text-4xl text-ink">Shaped Around the Business</h2>
          <ul className="mt-8 divide-y divide-line border-y border-line">
            {practice.map((item) => (
              <li key={item.title} className="grid gap-2 py-6 sm:grid-cols-[14rem_1fr] sm:gap-12">
                <h3 className="text-base font-medium text-ink">{item.title}</h3>
                <p className="max-w-xl text-sm leading-relaxed text-muted">{item.body}</p>
              </li>
            ))}
          </ul>
        </div>
        <ul className="mt-8 grid gap-4 border-t border-line pt-8 sm:grid-cols-3">
          {notes.map((note) => (
            <li key={note.title}>
              <p className="text-sm font-medium text-ink">{note.title}</p>
              <p className="mt-1 text-sm leading-relaxed text-muted">{note.body}</p>
            </li>
          ))}
        </ul>
      </section>

      <BoxSavings />

      <section className="border-t border-line">
        <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8 sm:py-16">
          <h2 className="font-display text-4xl text-ink">Questions</h2>
          <div className="mt-8 divide-y divide-line border-y border-line">
            {faqs.map((faq) => (
              <details key={faq.q} className="group py-1">
                <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 text-base font-medium text-ink">
                  {faq.q}
                  <span className="grid size-8 shrink-0 place-items-center rounded-full border border-line text-muted transition-all duration-300 group-open:rotate-45 group-open:border-signal group-open:text-signal" aria-hidden>
                    +
                  </span>
                </summary>
                <p className="max-w-2xl pb-5 text-sm leading-relaxed text-muted">{faq.a}</p>
              </details>
            ))}
          </div>
          <div className="mt-10">
            <ButtonLink to="/start">Start a project</ButtonLink>
          </div>
        </div>
      </section>
    </main>
  );
}

const notes = [
  {
    title: "In Person or on a Call",
    body: "Discovery and strategy, in person or on a video call: your customers, their user journeys and what the site needs to do.",
  },
  {
    title: "On Call During the Build",
    body: "While it’s being built and tested on real devices, I’m available pretty much any time to talk about how it’s going.",
  },
  {
    title: "Partner, After Launch",
    body: "An optional care retainer at £150 a month for six months: hosting, backups and security updates, product changes, fixes and one planned improvement a month. A new brand or a second project is quoted separately.",
  },
];
