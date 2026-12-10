import { seo, webPage, SITE_URL } from "@/lib/seo";
import { HeroGradient } from "@/components/hero-gradient";
import { WordRoll } from "@/components/word-roll";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Clock3, Code2, Store, Wallet } from "lucide-react";
import { PackageAccordion } from "@/components/package-accordion";
import { useEffect, useRef, useState } from "react";
import { Stars, Testimonials, TrustpilotMark } from "@/components/testimonials";
import { TRUSTPILOT_URL, testimonials } from "@/lib/testimonials";
import { clientLogos } from "@/components/client-logos";
import { Showcase } from "@/components/showcase/showcase";
import { PricesNote } from "@/components/prices-note";
import { ButtonLink } from "@/components/ui/button";
import { faqs, formatGBP, packages, practice, projects } from "@/lib/content";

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
] as const;

export const Route = createFileRoute("/")({
  head: () => seo({
    title: "Ecommerce Web Designer in Newcastle & the UK | CreatedByLewis",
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
  }),
  component: Home,
});

/** Three facts a visitor actually asks about: proof, time and what it costs to start. */
function Sheen() {
  return (
    <>
      <span
        aria-hidden
        className="pointer-events-none absolute inset-x-4 top-0 h-px bg-gradient-to-r from-transparent via-signal/70 to-transparent opacity-60 transition-opacity duration-300 group-hover:opacity-100"
      />
      <span
        aria-hidden
        className="pointer-events-none absolute -top-12 -right-12 size-28 rounded-full bg-signal/0 blur-2xl transition-colors duration-500 group-hover:bg-signal/20"
      />
    </>
  );
}

function Home() {
  return (
    <main>
      <section className="relative">
        <div className="relative">
        <HeroGradient />
        <div className="relative z-10 mx-auto max-w-4xl lg:max-w-5xl px-5 pt-12 pb-20 text-center sm:pt-20 sm:pb-28">
          <a
            href={TRUSTPILOT_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Rated 5 stars on Trustpilot from ${testimonials.length} reviews. Opens Trustpilot.`}
            className="step-in group inline-flex min-h-9 items-center gap-2.5 rounded-full border border-line bg-card/60 px-3.5 py-1.5 text-xs text-muted backdrop-blur transition-colors hover:border-ink/40"
          >
            <TrustpilotMark className="text-[13px]" />
            <Stars rating={5} size={14} />
            <span>
              {testimonials.length} {testimonials.length === 1 ? "review" : "reviews"}
            </span>
            <span aria-hidden className="transition-transform group-hover:translate-x-0.5">
              ↗
            </span>
          </a>
          <h1 className="mt-7 font-headline text-5xl leading-[1.02] font-medium tracking-tight text-ink sm:text-7xl lg:text-8xl">
            {["Creative", "Sites,"].map((word, i) => (
              <span key={word + i} className="word-rise" style={{ animationDelay: `${80 + i * 70}ms` }}>
                {word}&nbsp;
              </span>
            ))}
            <br className="hidden sm:block" />
            {["That", "Can", "Take", "An"].map((word, i) => (
              <span key={word + i} className="word-rise" style={{ animationDelay: `${220 + i * 70}ms` }}>
                {word}&nbsp;
              </span>
            ))}
            <span className="word-rise" style={{ animationDelay: "500ms" }}>
              <span className="pr-[0.06em] font-display italic text-white">Order</span>.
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
        <ClientStrip />
      </section>

      <section id="work" className="relative z-10 scroll-mt-20">
        <div className="mx-auto max-w-7xl px-5 pt-12 pb-16 sm:px-8 sm:pt-16 sm:pb-24">
          <div className="flex items-end justify-between gap-6">
            <h2 className="font-display text-4xl text-ink sm:text-5xl">Selected Work</h2>
            <p className="hidden text-sm text-muted sm:block">Six sites, all live and taking orders.</p>
          </div>
          <div className="mt-8 sm:mt-10">
            <Showcase />
          </div>
        </div>
      </section>

      <Testimonials />

      <section id="packages" className="scroll-mt-20 border-t border-line">
        <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8 sm:py-20">
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <div>
              <p className="eyebrow">Packages</p>
              <h2 className="mt-3 font-display text-4xl text-ink sm:text-5xl">
                Three Ways to <span className="italic text-signal">Sell.</span>
              </h2>
              <p className="mt-4 max-w-xl leading-relaxed text-muted">
                Each one is shaped around your business in discovery, never dropped into a template. Pay 25% to start and the
                rest when the site goes live, or spread the cost.
              </p>
            </div>
            <Link
              to="/packages"
              className="group inline-flex min-h-11 shrink-0 items-center gap-2 text-sm font-medium text-ink"
            >
              Compare everything
              <ArrowRight className="size-4 transition-transform duration-200 group-hover:translate-x-0.5" aria-hidden />
            </Link>
          </div>

          <PackageAccordion />

          <div className="mt-4 rounded-2xl border border-line bg-card/40 p-6 sm:p-8">
            <PricesNote bare />
          </div>
        </div>
      </section>

      <section className="border-t border-line">
        <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8 sm:py-20">
          <h2 className="max-w-2xl font-display text-4xl text-ink sm:text-5xl">Built Around How You Sell</h2>
          <p className="mt-4 max-w-xl text-muted">
            The package is the starting point. What goes on the pages is worked out with you. These are the
            pieces I build in when a business needs them, and leave out when it doesn’t.
          </p>
          <PracticeList />
        </div>
      </section>

      <section className="border-t border-line">
        <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8 sm:py-20">
          <h2 className="font-display text-4xl text-ink sm:text-5xl">How It Goes</h2>
          <ProcessSteps />
        </div>
      </section>

      <section id="studio" className="scroll-mt-20 border-t border-line">
        <div className="mx-auto max-w-xl px-5 py-14 text-center sm:px-8 sm:py-20">
          <div className="ring-halo mx-auto size-56 rounded-full bg-paper p-2 sm:size-64">
            <img
              src="/lewis.jpg"
              alt="Lewis Stratford"
              width={1260}
              height={1575}
              loading="lazy"
              className="size-full rounded-full object-cover object-[center_18%]"
            />
          </div>
          <h2 className="mt-8 font-display text-4xl text-ink sm:text-5xl">About Lewis</h2>
          <p className="mt-6 text-lg leading-relaxed text-ink">
            I design it and I build it, from discovery and strategy through to QA and launch, so you deal with the same person the whole way. I treat
            every site as if it were my own.
          </p>
          <p className="mt-4 leading-relaxed text-muted">
            Most of my recent work is meal prep and food delivery, because those businesses live or die on the
            order. The same approach works for a brand that’s just starting out and one that’s already selling
            at scale, anywhere in the UK.
          </p>
          <p className="mt-4 leading-relaxed text-muted">
            We map how you actually sell, your customers and their user journeys, before I design anything, on a video call or in person if that suits. While the site’s being built, I’m on call. Prices are a starting point, and if your budget
            is different, the scope moves with it.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <ButtonLink to="/book">Book a call</ButtonLink>
            <ButtonLink to="/start" variant="secondary">
              Start a project
            </ButtonLink>
          </div>
        </div>
      </section>

      <section className="border-t border-line">
        <div className="mx-auto max-w-3xl px-5 py-14 sm:px-8 sm:py-20">
          <h2 className="font-display text-4xl text-ink sm:text-5xl">Questions</h2>
          <div className="mt-8 divide-y divide-line border-y border-line">
            {faqs.map((faq) => (
              <details key={faq.q} className="group py-1">
                <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 text-base font-medium text-ink">
                  {faq.q}
                  <span
                    className="grid size-8 shrink-0 place-items-center rounded-full border border-line text-muted transition-all duration-300 group-open:rotate-45 group-open:border-signal group-open:text-signal"
                    aria-hidden
                  >
                    +
                  </span>
                </summary>
                <p className="max-w-2xl pb-5 text-sm leading-relaxed text-muted">{faq.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}

function HeroOrbs() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const onMove = (event: PointerEvent) => {
      const x = event.clientX / window.innerWidth - 0.5;
      const y = event.clientY / window.innerHeight - 0.5;
      el.style.setProperty("--mx", x.toFixed(3));
      el.style.setProperty("--my", y.toFixed(3));
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, []);

  return (
    <div
      ref={ref}
      className="pointer-events-none absolute inset-0 overflow-hidden"
      aria-hidden
      style={{ ["--mx" as string]: "0", ["--my" as string]: "0" }}
    >
      <div
        className="absolute top-[8%] left-[2%] size-52 opacity-20 sm:left-[8%] sm:size-72"
        style={{ transform: "translate(calc(var(--mx) * 22px), calc(var(--my) * 12px))" }}
      >
        <div className="orb-drift-a size-full rounded-full bg-[radial-gradient(circle_at_32%_28%,#f3ecff_0%,#8b7cf7_48%,#241848_82%)] shadow-[0_0_18px_4px_rgba(139,124,247,0.06)]" />
      </div>
      <div
        className="absolute top-[18%] left-[28%] size-56 opacity-15 sm:left-[32%] sm:size-80"
        style={{ transform: "translate(calc(var(--mx) * -14px), calc(var(--my) * 16px))" }}
      >
        <div className="orb-drift-b size-full rounded-full bg-[radial-gradient(circle_at_40%_32%,#ffe9f3_0%,#d46a9a_48%,#3a1630_82%)] shadow-[0_0_18px_4px_rgba(212,106,154,0.05)]" />
      </div>
      <div
        className="absolute top-[6%] right-[2%] size-48 opacity-20 sm:right-[8%] sm:size-64"
        style={{ transform: "translate(calc(var(--mx) * 16px), calc(var(--my) * -10px))" }}
      >
        <div className="orb-drift-c size-full rounded-full bg-[radial-gradient(circle_at_34%_30%,#e9fbff_0%,#5ec4d8_48%,#102830_82%)] shadow-[0_0_16px_4px_rgba(94,196,216,0.05)]" />
      </div>
    </div>
  );
}

const steps = [
  {
    n: "01",
    title: "Brief",
    body: "Discovery first: what you sell, who it’s for and the user journeys the site has to support, agreed in a clear brief.",
  },
  {
    n: "02",
    title: "Design",
    body: "Bespoke UI/UX around your brand and conversion goals. You see it, and refine it in set revision rounds, before it’s built.",
  },
  {
    n: "03",
    title: "Build",
    body: "A responsive build with your integrations wired in, then cross-browser and real-device testing, including the spots where people get stuck.",
  },
  {
    n: "04",
    title: "Launch",
    body: "SSL, domain and redirects handled, technical SEO and analytics in place, and a walkthrough so your team can run it.",
  },
];

function ClientStrip() {
  const clients = projects.filter((p) => clientLogos[p.slug]);
  // enough copies to fill a wide screen, then doubled so the loop has no seam
  const row = [...clients, ...clients];
  return (
    <div className="relative z-10 pt-4 pb-14 sm:pb-20">
      <p className="text-center text-sm text-muted">
        Built for {clients.length} brands, each one live and taking orders
      </p>
      <div className="marquee-mask group/marquee relative mt-6 overflow-hidden">
        <ul
          className="marquee flex w-max items-stretch group-hover/marquee:[animation-play-state:paused] group-focus-within/marquee:[animation-play-state:paused]"
          style={{ animationDuration: `${clients.length * 2 * 5.5}s` }}
          aria-label="Clients"
        >
          {[...row, ...row].map((project, i) => {
            const logo = clientLogos[project.slug];
            const hidden = i >= clients.length;
            return (
              <li key={`${project.slug}-${i}`} aria-hidden={hidden} className="pr-3 sm:pr-4">
                <Link
                  to="/work/$slug"
                  params={{ slug: project.slug }}
                  tabIndex={hidden ? -1 : undefined}
                  aria-label={`${project.name} case study`}
                  className="group/logo flex h-[104px] w-[188px] flex-col items-center justify-center gap-3 rounded-[22px] bg-[#1c1c1f] px-5 text-white/70 transition-colors duration-200 hover:bg-[#262626] hover:text-white focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-signal sm:h-[120px] sm:w-[232px]"
                >
                  <span className="flex h-11 items-center justify-center">
                    <span
                      className={`block [&>svg]:h-full [&>svg]:w-auto [&>svg]:max-w-[150px] sm:[&>svg]:max-w-[180px] ${logo.height}`}
                      dangerouslySetInnerHTML={{ __html: logo.svg }}
                    />
                  </span>
                  <span className="text-center text-[11px] leading-tight text-white/45 transition-colors duration-200 group-hover/logo:text-white/70">
                    {project.focus}
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}
function PracticeList() {
  const [open, setOpen] = useState(0);
  return (
    <ul className="mt-10 divide-y divide-line border-y border-line">
      {practice.map((item, i) => {
        const isOpen = open === i;
        return (
          <li
            key={item.title}
            className="group transition-colors duration-300 sm:grid sm:grid-cols-[3rem_14rem_1fr] sm:gap-8 sm:px-3 sm:py-7 sm:hover:bg-card/60"
          >
            <span className="hidden font-display text-sm text-signal tabular-nums sm:block">{String(i + 1).padStart(2, "0")}</span>
            <h3 className="text-base font-medium text-ink transition-transform duration-300 sm:group-hover:translate-x-1">
              <button
                type="button"
                className="flex min-h-14 w-full items-center justify-between gap-4 text-left sm:hidden"
                aria-expanded={isOpen}
                onClick={() => setOpen(isOpen ? -1 : i)}
              >
                <span className="flex items-baseline gap-3">
                  <span className="font-display text-sm text-signal tabular-nums">{String(i + 1).padStart(2, "0")}</span>
                  {item.title}
                </span>
                <span
                  aria-hidden
                  className={"grid size-8 shrink-0 place-items-center rounded-full border border-line text-muted transition-transform duration-300 " + (isOpen ? "rotate-45 text-ink" : "")}
                >
                  +
                </span>
              </button>
              <span className="hidden sm:inline">{item.title}</span>
            </h3>
            <p className={"max-w-xl text-sm leading-relaxed text-muted max-sm:pb-5 max-sm:pl-8 sm:block " + (isOpen ? "" : "max-sm:hidden")}>{item.body}</p>
          </li>
        );
      })}
    </ul>
  );
}

/** Four steps. A boxed row on desktop; on phones a timeline that lights up as you scroll or tap. */
function ProcessSteps() {
  const ref = useRef<HTMLOListElement>(null);
  const [active, setActive] = useState(-1);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let frame = 0;
    const measure = () => {
      frame = 0;
      const line = window.innerHeight * 0.6;
      const items = Array.from(el.children).filter((c) => c.tagName === "LI") as HTMLElement[];
      let next = -1;
      items.forEach((child, i) => {
        if (child.getBoundingClientRect().top < line) next = i;
      });
      setActive(next);
      // phone rail: one line from the first circle to the last, filled up to the reading line
      const box = el.getBoundingClientRect();
      const start = items[0].offsetTop + 20;
      const end = items[items.length - 1].offsetTop + 20;
      const length = Math.max(0, end - start);
      const fill = Math.min(length, Math.max(0, line - box.top - start));
      el.style.setProperty("--rail-top", `${start}px`);
      el.style.setProperty("--rail-h", `${length}px`);
      el.style.setProperty("--rail-fill", `${fill}px`);
      el.style.setProperty("--rail-tip", fill > 0 && fill < length ? "1" : "0");
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(measure);
    };
    measure();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <ol
      ref={ref}
      className="relative isolate mt-10 sm:grid sm:grid-cols-2 sm:gap-px sm:overflow-hidden sm:rounded-2xl sm:border sm:border-line sm:bg-line lg:grid-cols-4"
    >
      {/* phone: one continuous rail behind the circles */}
      <span
        aria-hidden
        className="pointer-events-none absolute left-5 w-px -translate-x-1/2 bg-line sm:hidden"
        style={{ top: "var(--rail-top, 20px)", height: "var(--rail-h, 0px)" }}
      >
        <span
          className="absolute inset-x-0 top-0 h-full bg-gradient-to-b from-[#8b7cf7] via-[#c77dd8] to-[#5ec4d8]"
          style={{ clipPath: "inset(0 0 calc(100% - var(--rail-fill, 0px)) 0)" }}
        />
        <span
          className="absolute left-1/2 size-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white shadow-[0_0_12px_3px_color-mix(in_srgb,var(--color-signal)_80%,transparent)] transition-opacity duration-300"
          style={{
            top: "var(--rail-fill, 0px)",
            opacity: "var(--rail-tip, 0)",
          }}
        />
      </span>
      {steps.map((step, i) => {
        const reached = i <= active;
        const current = i === active;
        return (
          <li
            key={step.n}
            onClick={() => setActive(i)}
            className="group relative transition-colors duration-300 max-sm:pb-9 max-sm:pl-14 max-sm:last:pb-0 sm:bg-paper sm:p-7 sm:hover:bg-card"
          >
            <span
              aria-hidden
              className="absolute inset-x-0 top-0 hidden h-px origin-left scale-x-0 bg-gradient-to-r from-signal to-transparent transition-transform duration-500 group-hover:scale-x-100 sm:block"
            />
            {/* phone: soft violet glow behind the step you're on, fading out on every side */}
            <span
              aria-hidden
              className={
                "pointer-events-none absolute -top-10 -right-6 -bottom-2 -left-10 -z-10 bg-[radial-gradient(closest-side_at_30%_40%,color-mix(in_srgb,var(--color-signal)_22%,transparent),transparent)] transition-opacity duration-700 ease-out sm:hidden " +
                (current ? "opacity-100" : "opacity-0")
              }
            />
            <p
              className={
                "flex items-center gap-3 font-display text-sm text-signal max-sm:absolute max-sm:top-0 max-sm:left-0 max-sm:z-10 max-sm:size-10 max-sm:justify-center max-sm:rounded-full max-sm:border max-sm:transition-[background-color,border-color,box-shadow,color,scale] max-sm:duration-500 max-sm:ease-out " +
                (reached
                  ? "max-sm:border-signal/70 max-sm:bg-[color-mix(in_srgb,var(--color-signal)_22%,var(--color-paper))] max-sm:text-ink "
                  : "max-sm:border-line max-sm:bg-card ") +
                (current
                  ? "max-sm:scale-110 max-sm:shadow-[0_0_28px_-2px_color-mix(in_srgb,var(--color-signal)_80%,transparent)]"
                  : reached
                    ? "max-sm:shadow-[0_0_14px_-4px_color-mix(in_srgb,var(--color-signal)_60%,transparent)]"
                    : "")
              }
            >
              {step.n}
              {i < steps.length - 1 ? <span aria-hidden className="hidden h-px flex-1 bg-line lg:block" /> : null}
            </p>
            <h3 className={"text-lg font-medium transition-colors duration-500 max-sm:pt-1.5 sm:mt-3 sm:text-ink " + (reached ? "text-ink" : "max-sm:text-ink/60")}>
              {step.title}
            </h3>
            <p className={"mt-2 text-sm leading-relaxed text-muted transition-opacity duration-500 " + (reached ? "" : "max-sm:opacity-60")}>{step.body}</p>
          </li>
        );
      })}
    </ol>
  );
}

const platforms: { name: string; note: string; icon?: typeof Code2; logo?: string; logoHeight?: number }[] = [
  { name: "Shopify", note: "Expert", logo: "/brands/shopify.svg", logoHeight: 26 },
  { name: "WordPress", note: "Expert", logo: "/brands/wordpress.svg", logoHeight: 20 },
  { name: "Squarespace", note: "Expert", logo: "/brands/squarespace.png", logoHeight: 15 },
  { name: "Custom build", note: "From scratch", icon: Code2 },
];

function PlatformExpertise() {
  return (
    <div className="rise mt-10" style={{ animationDelay: "900ms" }}>
      <p className="text-xs tracking-[0.18em] text-muted uppercase">Built on the platform that suits you</p>
      <ul className="mx-auto mt-4 grid max-w-sm grid-cols-2 gap-2 sm:flex sm:max-w-none sm:flex-wrap sm:justify-center sm:gap-2.5">
        {platforms.map(({ name, note, icon: Icon, logo, logoHeight }) => (
          <li key={name} className="relative isolate min-h-[4.5rem] sm:min-h-0">
<span aria-hidden className="absolute inset-0 -z-10 rounded-3xl bg-[#262626] sm:rounded-full" />
            <span className="flex h-full flex-col items-center justify-center gap-2 px-3 py-3 sm:h-12 sm:flex-row sm:gap-3 sm:px-4 sm:py-0">
              {logo ? (
                <img src={logo} alt={name} style={{ height: logoHeight }} className="w-auto max-w-full" />
              ) : Icon ? (
                <span className="flex items-center gap-2 text-sm font-medium whitespace-nowrap text-ink">
                  <Icon className="size-4" aria-hidden />
                  {name}
                </span>
              ) : null}
              <span className="rounded-full bg-signal/15 px-2 py-0.5 text-[11px] font-medium whitespace-nowrap text-signal">
                {note}
              </span>
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
