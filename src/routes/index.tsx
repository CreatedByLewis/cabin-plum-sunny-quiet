import { seo, webPage, SITE_URL } from "@/lib/seo";
import { cn } from "@/lib/utils";
import { PackageTiers } from "@/components/package-tiers";
import { pillClass } from "@/components/ui/pill";
import { WorkGrid } from "@/components/work-grid";
import { FaqPanel } from "@/components/faq-panel";
import { OrderDemo } from "@/components/order-demo";
import { Panel, panelHeading } from "@/components/ui/panel";
import { WebsiteCheckForm } from "@/components/website-check-form";
import { HeroGradient } from "@/components/hero-gradient";
import { WordRoll } from "@/components/word-roll";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Code2 } from "lucide-react";
import { Testimonials } from "@/components/testimonials";
import { ButtonLink } from "@/components/ui/button";
import { faqs } from "@/lib/content";

const BUILT_FOR = [
  "Restaurants",
  "Cafes",
  "Meal Prep",
  "Fitness",
  "Clothing",
  "Products",
  "Florists",
  "Butchers",
  "Bakers",
  "Plumbers",
  "Electricians",
  "Painters",
  "Heating Engineers",
] as const;

export const Route = createFileRoute("/")({
  head: () => {
    const head = seo({
    title: "CreatedByLewis | Web Designer",
    description:
      "Bespoke ecommerce websites for businesses that sell, from a web designer in the North East working across Newcastle and the UK. Shopify, WordPress or custom.",
    path: "/",
    schema: [
      webPage("/", "Ecommerce web design for UK businesses that sell"),
      {
        "@type": "FAQPage",
        "@id": `${SITE_URL}/#faq`,
        mainEntity: faqs.map((item) => ({
          "@type": "Question",
          name: item.q,
          acceptedAnswer: { "@type": "Answer", text: item.a },
        })),
      },
    ],
  });
    // The paper ticket in the headline: fetched first, so the word never waits for it.
    const paper = { rel: "preload", as: "image", type: "image/webp", href: "/hero/ticket-paper.webp" };
    return { ...head, links: [...head.links, paper] };
  },
  component: Home,
});


function Home() {
  return (
    <main>
      {/* overflow-x: clip keeps decorative layers from making the page wider than the screen,
          while still letting the gradient extend up behind the nav */}
      <section className="relative [overflow-x:clip]">
        <div className="relative">
        <HeroGradient />
        <div className="relative z-10 mx-auto max-w-4xl lg:max-w-5xl px-5 pt-14 pb-14 text-center sm:pt-24 sm:pb-28">
          <h1 className="font-headline text-5xl leading-[1.02] font-medium tracking-tight text-ink sm:text-7xl lg:text-8xl">
            {["Creative", "Sites"].map((word, i) => (
              <span key={word + i} className="word-rise" style={{ animationDelay: `${80 + i * 70}ms` }}>
                {word}&nbsp;
              </span>
            ))}
            <br className="hidden sm:block" />
            {["That", "Can", "Take"].map((word, i) => (
              <span key={word + i} className="word-rise" style={{ animationDelay: `${220 + i * 70}ms` }}>
                {word}&nbsp;
              </span>
            ))}
            <br />
            <span className="word-rise" style={{ animationDelay: "430ms" }}>
              An&nbsp;
            </span>
            <span className="word-rise" style={{ animationDelay: "500ms" }}>
              <span className="order-ticket">
                <span>Order</span>
              </span>
            </span>
          </h1>
          <WordRoll
            lead="Websites Built For"
            words={BUILT_FOR}
            className="mx-auto mt-6 w-fit text-[19px] sm:mt-7 sm:text-[24px]"
          />
          <div className="rise mt-9 flex flex-wrap items-center justify-center gap-3" style={{ animationDelay: "820ms" }}>
            <ButtonLink to="/book" className="group shadow-[0_10px_40px_-10px_color-mix(in_srgb,var(--color-signal)_70%,transparent)]">
              Book a call
              <ArrowRight className="size-4 transition-transform duration-200 group-hover:translate-x-0.5" aria-hidden />
            </ButtonLink>
            <ButtonLink to="/" hash="work" variant="secondary">
              See the work
            </ButtonLink>
          </div>
          <PlatformExpertise />
        </div>
        </div>
      </section>

      <section id="work" className="relative z-10 scroll-mt-20 pb-3 sm:pb-4">
        <WorkGrid />
      </section>

      <OrderDemo />

      <section id="website-check" className="scroll-mt-20 pb-3 sm:pb-4">
        <div className="mx-auto max-w-[88rem] px-2 sm:px-3">
          <div className="grid grid-cols-[minmax(0,1fr)] items-center gap-8 rounded-[28px] bg-[linear-gradient(135deg,#2b2357_0%,#1d1a33_55%,#19191c_100%)] px-5 py-10 sm:rounded-[36px] sm:px-10 sm:py-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,28rem)] lg:gap-14 lg:px-16">
            <div>
              <p className="flex items-center gap-2.5 text-sm text-white/60">
                <span className="size-2 rounded-full bg-signal" aria-hidden />
                Free website check
              </p>
              <h2 className="mt-4 max-w-md font-headline text-[2rem] leading-[1.08] font-medium tracking-tight text-white sm:text-[2.5rem]">
                Claim Your Free Website Check
              </h2>
              <p className="mt-4 max-w-md text-[15px] leading-relaxed text-white/70">
                I’ll review your website myself and send you a full written report within 48 hours: its UI/UX and
                ease of use, its speed, and how well it’s set up for Google. Free, with no obligation.
              </p>
            </div>
            <div className="rounded-[24px] bg-[#111114]/70 p-3 sm:p-4">
              <WebsiteCheckForm teaser />
              <p className="mt-3 px-2 text-[13px] text-white/50">I check every site myself. Your review within 48 hours.</p>
            </div>
          </div>
        </div>
      </section>

      <Testimonials />

      <section id="packages" className="scroll-mt-20 pb-3 sm:pb-4">
        <div className="mx-auto max-w-[88rem] px-2 sm:px-3">
          <div className="rounded-[28px] bg-[#19191c] px-5 py-12 sm:rounded-[36px] sm:px-10 sm:py-20 lg:px-16">
            <div className="mx-auto max-w-6xl">
              <p className="flex items-center gap-2.5 text-sm text-white/60">
                <span className="size-2 rounded-full bg-signal" aria-hidden />
                Packages
              </p>
              <div className="mt-4 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
                <h2 className="font-headline text-[2rem] leading-[1.08] font-medium tracking-tight text-white sm:text-[2.75rem]">
                  Three Packages, One Standard
                </h2>
                <Link to="/packages" className={cn(pillClass("dark"), "group shrink-0 self-start sm:self-auto")}>
                  Compare everything
                  <ArrowRight className="transition-transform duration-200 group-hover:translate-x-0.5" aria-hidden />
                </Link>
              </div>
              <PackageTiers />
              <p className="mt-8 max-w-2xl text-sm leading-relaxed text-white/55">
                Each one is shaped around your business. Pay 25% to start, and nothing more until the site is live and
                you’re happy with it. Or{" "}
                <Link
                  to="/packages"
                  hash="pay-monthly"
                  className="text-white underline decoration-white/35 underline-offset-4 hover:decoration-white"
                >
                  pay monthly and get the full Stay package: £300 to start, then £200 a month for 12 months
                </Link>
                .
              </p>
            </div>
          </div>
        </div>
      </section>

      <Panel>
        <h2 className={panelHeading}>How It Goes</h2>
        <ol className="mt-10 grid gap-9 sm:mt-14 sm:grid-cols-2 sm:gap-x-10 lg:grid-cols-4 lg:gap-0">
          {steps.map((step, i) => (
            <li key={step.title} className="relative max-lg:pl-14 lg:pr-8">
              {/* the line to the next step: down on a phone, across on a desktop */}
              {i < steps.length - 1 ? (
                <span
                  aria-hidden
                  className="absolute top-10 -bottom-9 left-5 w-px bg-white/15 sm:hidden lg:top-5 lg:right-0 lg:bottom-auto lg:left-10 lg:block lg:h-px lg:w-auto"
                />
              ) : null}
              <span className="relative grid size-10 place-items-center rounded-full bg-[#3a3272] font-headline text-base font-medium text-white max-lg:absolute max-lg:top-0 max-lg:left-0">
                {i + 1}
              </span>
              <h3 className="font-headline text-xl font-medium text-white max-lg:pt-1.5 lg:mt-6">{step.title}</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-white/65">{step.body}</p>
            </li>
          ))}
        </ol>
      </Panel>

      <Panel id="studio">
        <div className="flex flex-col items-center text-center">
          <img
            src="/lewis-stratford.jpg"
            alt="Lewis Stratford"
            width={1200}
            height={1200}
            loading="lazy"
            className="aspect-square w-56 rounded-full object-cover sm:w-72"
          />
          <div className="mt-9">
            <h2 className={panelHeading}>You’ll Work With Me, Start to Finish</h2>
            <p className="mx-auto mt-6 max-w-xl text-lg text-balance leading-relaxed text-white">
              I’m Lewis. I design it and I build it, from the first conversation to launch day, so you deal with the
              same person the whole way.
            </p>
            <p className="mx-auto mt-4 max-w-xl text-[15px] leading-relaxed text-white/65">
              Most of my recent work is meal prep and food delivery, where a customer who can’t finish an order online
              goes somewhere else. The same approach works for any business that sells, anywhere in the UK. If your
              budget is different, the scope moves with it.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-2">
              <ButtonLink to="/book">Book a call</ButtonLink>
              <ButtonLink to="/start" variant="secondary">
                Start a project
              </ButtonLink>
            </div>
          </div>
        </div>
      </Panel>

      <FaqPanel />
    </main>
  );
}

const steps = [
  {
    title: "Brief",
    body: "We start by talking: what you sell, who it’s for and what customers need to do on the site. I write that up as a clear brief.",
  },
  {
    title: "Design",
    body: "A design made for your brand, built to turn visitors into orders. You see it and ask for changes before anything is built.",
  },
  {
    title: "Build",
    body: "Built to work on every screen, with your payment, booking or delivery tools connected. Then tested on real phones and computers, including the spots where people get stuck.",
  },
  {
    title: "Launch",
    body: "I handle your domain, security and redirects from the old site, set it up for Google, and walk your team through running it.",
  },
];

const platforms: { name: string; note: string; icon?: typeof Code2; logo?: string; logoHeight?: number }[] = [
  { name: "Shopify", note: "Expert", logo: "/brands/shopify.svg", logoHeight: 26 },
  { name: "WordPress", note: "Expert", logo: "/brands/wordpress.svg", logoHeight: 20 },
  { name: "Squarespace", note: "Expert", logo: "/brands/squarespace.webp", logoHeight: 15 },
  { name: "Custom build", note: "From scratch", icon: Code2 },
];

function PlatformExpertise() {
  return (
    <div className="rise mt-10" style={{ animationDelay: "900ms" }}>
      <p className="text-[13px] font-medium text-white/70">Built on the platform that suits you</p>
      <ul className="mx-auto mt-4 flex items-center justify-center gap-x-4 max-sm:justify-between sm:flex-wrap sm:gap-2.5">
        {platforms.map(({ name, note, icon: Icon, logo, logoHeight = 20 }) => (
          <li key={name} className="flex items-center gap-3 sm:h-12 sm:rounded-full sm:bg-[#262626] sm:px-4">
            {logo ? (
              <img
                src={logo}
                alt={name}
                style={{ "--h": `${logoHeight}px` } as React.CSSProperties}
                className="h-[calc(var(--h)*0.72)] w-auto sm:h-[var(--h)]"
              />
            ) : Icon ? (
              <span className="flex items-center gap-1.5 text-[13px] font-medium whitespace-nowrap text-ink sm:gap-2 sm:text-sm">
                <Icon className="size-4" aria-hidden />
                <span className="sm:hidden">Custom</span>
                <span className="max-sm:hidden">{name}</span>
              </span>
            ) : null}
            <span className="text-xs whitespace-nowrap text-white/60 max-sm:hidden">{note}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
