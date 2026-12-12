import { seo, webPage, SITE_URL } from "@/lib/seo";
import { cn } from "@/lib/utils";
import { PackageTiers } from "@/components/package-tiers";
import { pillClass } from "@/components/ui/pill";
import { WorkGrid } from "@/components/work-grid";
import { WebsiteCheckForm } from "@/components/website-check-form";
import { HeroGradient } from "@/components/hero-gradient";
import { WordRoll } from "@/components/word-roll";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Code2 } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Testimonials } from "@/components/testimonials";
import { ButtonLink } from "@/components/ui/button";
import { faqs, practice } from "@/lib/content";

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


function Home() {
  return (
    <main>
      {/* overflow-x: clip keeps decorative layers from making the page wider than the screen,
          while still letting the gradient extend up behind the nav */}
      <section className="relative [overflow-x:clip]">
        <div className="relative">
        <HeroGradient />
        <div className="relative z-10 mx-auto max-w-4xl lg:max-w-5xl px-5 pt-14 pb-20 text-center sm:pt-24 sm:pb-28">
          <h1 className="font-headline text-5xl leading-[1.02] font-medium tracking-tight text-ink sm:text-7xl lg:text-8xl">
            {["Creative", "Sites"].map((word, i) => (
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
              <span className="pr-[0.06em] font-brand italic text-white">Order</span>.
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

      <section id="work" className="relative z-10 scroll-mt-20 pb-6 sm:pb-10">
        <WorkGrid />
      </section>

      <section id="website-check" className="scroll-mt-20 pb-6 sm:pb-10">
        <div className="mx-auto max-w-[88rem] px-2 sm:px-3">
          <div className="grid grid-cols-[minmax(0,1fr)] items-center gap-8 rounded-[28px] bg-[linear-gradient(135deg,#2b2357_0%,#1d1a33_55%,#19191c_100%)] px-5 py-10 sm:rounded-[36px] sm:px-10 sm:py-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,28rem)] lg:gap-14 lg:px-16">
            <div>
              <p className="flex items-center gap-2.5 text-sm text-white/60">
                <span className="size-2 rounded-full bg-signal" aria-hidden />
                Free website check
              </p>
              <h2 className="mt-4 max-w-md font-headline text-[2rem] leading-[1.08] font-medium tracking-tight text-white sm:text-[2.5rem]">
                Find Out What I’d Change on Your Site
              </h2>
              <p className="mt-4 max-w-md text-[15px] leading-relaxed text-white/70">
                I’ll review your website myself, free and with no obligation. You’ll get a full written review of its
                design and ease of use, its speed, and how well it’s set up for Google.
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

      <section id="packages" className="scroll-mt-20 py-6 sm:py-10">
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
                you’re happy with it. You can also spread the cost.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-line">
        <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8 sm:py-20">
          <p className="eyebrow">What you get</p>
          <h2 className="mt-3 max-w-2xl font-display text-4xl text-ink sm:text-5xl">Built Around How You Sell</h2>
          <p className="mt-4 max-w-xl text-muted">
            What goes on the pages is worked out with you. These are the pieces I build in when a business needs
            them, and leave out when it doesn’t.
          </p>
          <PracticeList />
        </div>
      </section>

      <section className="border-t border-line [overflow-x:clip]">
        <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8 sm:py-20">
          <p className="eyebrow">The process</p>
          <h2 className="mt-3 font-display text-4xl text-ink sm:text-5xl">How It Goes</h2>
          <ProcessSteps />
        </div>
      </section>

      <section id="studio" className="scroll-mt-20 border-t border-line">
        <div className="mx-auto max-w-xl px-5 py-14 text-center sm:px-8 sm:py-20">
          <div className="mx-auto size-56 rounded-full bg-[#232327] p-1.5 sm:size-64">
            <img
              src="/lewis.jpg"
              alt="Lewis Stratford"
              width={1260}
              height={1575}
              loading="lazy"
              className="size-full rounded-full object-cover object-[center_18%]"
            />
          </div>
          <p className="eyebrow mt-8">Who you’ll work with</p>
          <h2 className="mt-3 font-display text-4xl text-ink sm:text-5xl">About Lewis</h2>
          <p className="mt-6 text-lg leading-relaxed text-ink">
            I design it and I build it, from the first conversation to launch day, so you deal with the same person
            the whole way. I don’t hand a site over until I’d be happy to put my own name on it.
          </p>
          <p className="mt-4 leading-relaxed text-muted">
            Most of my recent work is meal prep and food delivery, where a customer who can’t finish an order
            online goes somewhere else. The same approach works for a brand that’s just starting out and one that’s already selling
            at scale, anywhere in the UK.
          </p>
          <p className="mt-4 leading-relaxed text-muted">
            Before I design anything, we go through how you sell and what your customers need, on a video call or
            in person. While the site’s being built, I’m on call. If your budget is different, the scope moves
            with it.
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
          <p className="eyebrow">Before you book</p>
          <h2 className="mt-3 font-display text-4xl text-ink sm:text-5xl">Questions</h2>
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

const steps = [
  {
    n: "01",
    title: "Brief",
    body: "We start by talking: what you sell, who it’s for and what customers need to do on the site. I write that up as a clear brief.",
  },
  {
    n: "02",
    title: "Design",
    body: "A design made for your brand, built to turn visitors into orders. You see it and ask for changes before anything is built.",
  },
  {
    n: "03",
    title: "Build",
    body: "Built to work on every screen, with your payment, booking or delivery tools connected. Then tested on real phones and computers, including the spots where people get stuck.",
  },
  {
    n: "04",
    title: "Launch",
    body: "I handle your domain, security and redirects from the old site, set it up for Google, and walk your team through running it.",
  },
];

function PracticeList() {
  const [open, setOpen] = useState(0);
  return (
    <ul className="mt-10 divide-y divide-line border-y border-line">
      {practice.map((item, i) => {
        const isOpen = open === i;
        return (
          <li
            key={item.title}
            className={cn("group relative transition-colors duration-300 before:absolute before:inset-y-0 before:left-0 before:w-0.5 before:bg-signal before:opacity-0 before:transition-opacity before:duration-300 sm:grid sm:grid-cols-[14rem_1fr] sm:gap-8 sm:px-4 sm:py-7 sm:hover:bg-card/60 sm:hover:before:opacity-100", isOpen && "max-sm:pl-4 max-sm:before:opacity-100")}
          >
            <h3 className="text-base font-medium text-ink transition-transform duration-300 sm:group-hover:translate-x-1">
              <button
                type="button"
                className="flex min-h-14 w-full items-center justify-between gap-4 text-left sm:hidden"
                aria-expanded={isOpen}
                onClick={() => setOpen(isOpen ? -1 : i)}
              >
                <span>{item.title}</span>
                <span
                  aria-hidden
                  className={"grid size-8 shrink-0 place-items-center rounded-full border border-line text-muted transition-transform duration-300 " + (isOpen ? "rotate-45 border-signal text-signal" : "")}
                >
                  +
                </span>
              </button>
              <span className="hidden sm:inline">{item.title}</span>
            </h3>
            <p className={"max-w-xl text-sm leading-relaxed text-muted max-sm:pb-5 sm:block " + (isOpen ? "" : "max-sm:hidden")}>{item.body}</p>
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
          className="absolute inset-x-0 top-0 h-full bg-signal"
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
      <p className="text-[13px] font-medium text-muted">Built on the platform that suits you</p>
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
              <span className="text-xs whitespace-nowrap text-white/55">{note}</span>
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
