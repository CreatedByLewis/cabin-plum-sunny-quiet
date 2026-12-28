import { Link, useRouterState } from "@tanstack/react-router";
import { ArrowRight, Instagram } from "lucide-react";
import { DynamicMenu } from "@/components/dynamic-menu";
import { useEffect, useState, type ReactNode } from "react";
import { Stars, TrustpilotMark } from "@/components/testimonials";
import { TRUSTPILOT_URL, testimonials } from "@/lib/testimonials";
import { projects } from "@/lib/content";
import { cn } from "@/lib/utils";
import { Pill } from "@/components/ui/pill";
import { openCookieSettings } from "@/lib/consent";

/** Opens a chat with Lewis, with a first line ready to send or change. */
const WHATSAPP_URL = `https://wa.me/447484686442?text=${encodeURIComponent(
  "Hi Lewis, I’ve been on your website and I’d like to talk about a new site.",
)}`;

function WhatsAppMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden className={className}>
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
    </svg>
  );
}

const links = [
  { label: "Work", to: "/work" },
  { label: "Packages", to: "/packages" },
  { label: "Estimate", to: "/estimate" },
  { label: "SEO", to: "/technical-seo" },
  { label: "Free Check", to: "/website-check" },
] as const;

const menuItems = links.map((link) =>
  link.to === "/work" ? { ...link, note: `${projects.length} live` } : link,
);


export function Shell({ children }: { children: ReactNode }) {
  return (
    <>
      <a
        href="#content"
        className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-50 focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-sm focus:text-paper"
      >
        Skip to content
      </a>
      <Header />
      <div id="content" className="page-surface">
        {children}
      </div>
      <div className="page-surface">
        <ClosingCta />
        <Footer />
      </div>
      <MobileActionBar />
    </>
  );
}

function Header() {
  const pathname = useRouterState({ select: (state) => state.location.pathname });
  const [open, setOpen] = useState(false);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  useEffect(() => {
    document.documentElement.toggleAttribute("data-menu-open", open);
    return () => document.documentElement.removeAttribute("data-menu-open");
  }, [open]);

  const isActive = (to: string) => pathname === to || pathname.startsWith(`${to}/`);

  return (
    <>
      <header
        data-vt="site-header"
        className={cn(
          "sticky top-0 z-30 border-b",
          "border-transparent bg-transparent",
        )}
      >
        <div
          className={cn(
            "relative mx-3 mt-2 flex h-14 items-center justify-between gap-4 rounded-full pr-1 pl-2",
            // Desktop: the same floating pill as the phone, with everything on one flat surface
            "md:mx-auto md:mt-3 md:w-fit md:gap-5 md:bg-[#262626] md:pr-2 md:pl-3.5 md:shadow-[0_10px_40px_rgb(0_0_0/0.35)] lg:gap-8",
          )}
        >
          <Link
            to="/"
            className="relative z-10 hidden items-center gap-2.5 text-ink md:flex"
            aria-label="CreatedByLewis, home"
          >
            <Wordmark />
          </Link>

          <nav className="hidden md:block" aria-label="Primary">
            <ul className="flex items-center gap-0.5">
              {links.map((link) => {
                const active = isActive(link.to);
                return (
                  <li key={link.to}>
                    <Link
                      to={link.to}
                      aria-current={active ? "page" : undefined}
                      className={cn(
                        "flex h-10 items-center rounded-full px-3 text-sm font-medium whitespace-nowrap transition-colors duration-150 lg:px-4",
                        active ? "bg-white/10 text-white" : "text-white/65 hover:text-white",
                      )}
                    >
                      {link.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="hidden items-center gap-2 md:flex">
            <Link
              to="/book"
              aria-current={isActive("/book") ? "page" : undefined}
              className="hidden h-10 items-center gap-2 rounded-full bg-white/10 px-4 text-sm whitespace-nowrap lg:flex font-medium text-white transition-colors duration-150 hover:bg-white/15"
            >
              <span className="size-2 rounded-full bg-emerald-400" aria-hidden />
              Book a call
            </Link>
            <Link
              to="/start"
              className="group flex h-10 items-center gap-2 rounded-full bg-white px-4 text-sm whitespace-nowrap font-medium text-[#1f1f1f] transition-colors duration-150 hover:bg-white/90"
            >
              Start a project
              <ArrowRight
                className="size-4 transition-transform duration-200 group-hover:translate-x-0.5"
                aria-hidden
              />
            </Link>
          </div>

          <DynamicMenu
            open={open}
            onToggle={() => setOpen((value) => !value)}
            onClose={() => setOpen(false)}
            items={menuItems}
            isActive={isActive}
            brand={<Wordmark />}
          />
        </div>
      </header>
    </>
  );
}

function Wordmark() {
  return (
    <span className="flex items-center gap-1.5 text-ink">
      <span className="grid size-8 place-items-center rounded-[9px] bg-signal font-brand text-base italic leading-none text-on-signal">
        L
      </span>
      <span className="text-[15px] font-medium tracking-tight whitespace-nowrap sm:text-base">
        CreatedBy<span className="font-brand italic">Lewis</span>
      </span>
    </span>
  );
}

function ClosingCta() {
  const pathname = useRouterState({ select: (state) => state.location.pathname });
  if (
    pathname.startsWith("/start") ||
    pathname.startsWith("/book") ||
    pathname.startsWith("/estimate") ||
    pathname.startsWith("/website-check") ||
    pathname.startsWith("/enquiries")
  )
    return null;
  return (
    <section>
      {/* One flat violet panel, the hero's colour, in the same frame as the home page panels */}
      <div className="mx-auto max-w-[88rem] px-2 py-10 sm:px-3 sm:py-14">
        <div className="rounded-[28px] bg-[#3a3272] px-6 py-14 text-center sm:rounded-[36px] sm:px-12 sm:py-20">
          <p className="text-[13px] font-medium text-white/70">Got something to sell?</p>
          <h2 className="mx-auto mt-4 max-w-2xl font-display text-4xl leading-[1.05] text-white sm:text-6xl">
            Let’s Build the Site That Takes the Order.
          </h2>
          <p className="mx-auto mt-5 max-w-md text-white/75">
            A free call, in person or on video. Nothing to pay, and no deposit until you’re sure.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Pill asChild tone="light">
              <Link to="/book">Book a call</Link>
            </Pill>
            <Pill asChild tone="dark">
              <Link to="/estimate">Get an estimate</Link>
            </Pill>
          </div>
        </div>
      </div>
    </section>
  );
}

const footerGroups = [
  {
    title: "Explore",
    links: [
      { label: "Work", to: "/work" },
      { label: "Packages", to: "/packages" },
      { label: "Blog", to: "/blog" },
      { label: "Web design in Newcastle", to: "/web-designer-newcastle" },
      { label: "Technical SEO", to: "/technical-seo" },
    ],
  },
  {
    title: "Get started",
    links: [
      { label: "Claim your free website check", to: "/website-check" },
      { label: "Book a call", to: "/book" },
      { label: "Get an estimate", to: "/estimate" },
      { label: "Start a project", to: "/start" },
      { label: "Theme support", to: "/support" },
    ],
  },
] as const;

function MobileActionBar() {
  const pathname = useRouterState({ select: (state) => state.location.pathname });
  const [show, setShow] = useState(false);
  const hidden = ["/start", "/book", "/estimate", "/enquiries"].some((p) => pathname.startsWith(p));

  useEffect(() => {
    if (hidden) return;
    const onScroll = () => {
      const y = window.scrollY;
      const fromBottom = document.documentElement.scrollHeight - (y + window.innerHeight);
      setShow(y > 560 && fromBottom > 520);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [hidden, pathname]);

  if (hidden) return null;
  return (
    <div
      className={cn(
        "fixed inset-x-0 bottom-0 z-20 border-t border-line/70 bg-paper/95 px-4 pt-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))] backdrop-blur-xl md:hidden",
        show ? "" : "pointer-events-none invisible",
      )}
      aria-hidden={!show}
    >
      <div className="mx-auto flex max-w-md gap-2.5">
        {/* Plain buttons, not glass: page glass scrolls underneath this bar and two glass bodies melt together. */}
        <Link
          to="/book"
          tabIndex={show ? 0 : -1}
          className="flex h-12 flex-1 items-center justify-center gap-2 rounded-full bg-white text-[15px] font-medium text-[#1f1f1f] active:scale-[0.98]"
        >
          <span className="size-2 rounded-full bg-emerald-500" aria-hidden />
          Book a free call
        </Link>
        <Link
          to="/estimate"
          tabIndex={show ? 0 : -1}
          className="flex h-12 flex-1 items-center justify-center rounded-full bg-[#262626] text-[15px] font-medium text-white active:scale-[0.98]"
        >
          Get an estimate
        </Link>
      </div>
    </div>
  );
}

function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto grid max-w-6xl grid-cols-2 gap-x-6 gap-y-10 px-5 py-12 sm:px-8 md:grid-cols-[1.5fr_1fr_1fr_1.2fr] md:py-14">
        <div className="col-span-2 md:col-span-1">
          <Link to="/" aria-label="CreatedByLewis, home" className="inline-flex">
            <Wordmark />
          </Link>
          <p className="mt-3 max-w-xs text-sm leading-relaxed text-muted">
            Design and build. North East, working UK-wide.
          </p>
        </div>
        {footerGroups.map((group) => (
          <nav key={group.title} aria-label={group.title}>
            <p className="text-[13px] font-medium text-muted">{group.title}</p>
            <ul className="mt-4 grid gap-1">
              {group.links.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="inline-flex min-h-11 items-center text-sm text-ink/85 transition-colors hover:text-signal"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}
        <div className="col-span-2 md:col-span-1">
          <p className="text-[13px] font-medium text-muted">Contact</p>
          <ul className="mt-4 grid gap-1 text-sm">
            <li>
              <a
                href="tel:+447484686442"
                className="inline-flex min-h-9 items-center text-ink/85 transition-colors hover:text-signal"
              >
                07484 686442
              </a>
            </li>
            <li>
              <a
                href="mailto:hello@createdbylewis.com"
                className="inline-flex min-h-9 items-center text-ink/85 transition-colors hover:text-signal"
              >
                hello@createdbylewis.com
              </a>
            </li>
            <li className="flex flex-wrap items-center gap-x-5">
              <a
                href="https://www.instagram.com/createdbylewis"
                className="inline-flex min-h-9 items-center gap-2 text-ink/85 transition-colors hover:text-signal"
                target="_blank"
                rel="noreferrer"
              >
                <Instagram className="size-4" aria-hidden />
                Instagram
              </a>
              <a
                href={WHATSAPP_URL}
                className="inline-flex min-h-9 items-center gap-2 text-ink/85 transition-colors hover:text-signal"
                target="_blank"
                rel="noreferrer"
              >
                <WhatsAppMark className="size-4" />
                WhatsApp
              </a>
            </li>
            <li>
              <Link
                to="/privacy"
                className="inline-flex min-h-9 items-center text-ink/85 transition-colors hover:text-signal"
              >
                Privacy and Cookies
              </Link>
            </li>
            <li>
              <button
                type="button"
                onClick={() => openCookieSettings()}
                className="inline-flex min-h-9 items-center rounded-sm text-ink/85 transition-colors hover:text-signal focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-signal"
              >
                Cookie settings
              </button>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-line">
        <div className="mx-auto flex max-w-6xl flex-col gap-8 px-5 py-8 sm:px-8 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-[13px] font-medium text-muted">Pay with</p>
            <ul
              className="mt-4 flex max-[360px]:flex-wrap flex-nowrap items-center gap-x-4 sm:gap-x-6"
              aria-label="Payment methods"
            >
              <li>
                <ApplePayMark />
              </li>
              <li>
                <GooglePayMark />
              </li>
              <li>
                <PayPalMark />
              </li>
              <li>
                <KlarnaMark />
              </li>
              <li>
                <ClearpayMark />
              </li>
            </ul>
          </div>
          <TrustpilotBadge />
        </div>
        <p className="mx-auto max-w-6xl px-5 pb-28 text-xs text-muted sm:px-8 md:pb-10">
          © {new Date().getFullYear()} CreatedByLewis
        </p>
      </div>
    </footer>
  );
}

function TrustpilotBadge() {
  const count = testimonials.length;
  if (count === 0) return null;
  const allFive = testimonials.every((t) => t.rating === 5);
  return (
    <div>
      <p className="text-[13px] font-medium text-muted">Reviewed on</p>
      <a
        href={TRUSTPILOT_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="group mt-3 inline-flex min-h-11 flex-wrap items-center gap-x-3 gap-y-2 rounded-xl border border-line px-4 py-2.5 transition-colors hover:border-ink/40"
        aria-label={`Trustpilot: ${count} ${count === 1 ? "review" : "reviews"}${allFive ? ", all 5 stars" : ""}. Opens Trustpilot.`}
      >
        <TrustpilotMark className="text-[15px]" />
        {allFive ? <Stars rating={5} size={16} /> : null}
        <span className="text-xs text-muted">
          {count} {count === 1 ? "review" : "reviews"}
          <span
            aria-hidden
            className="ml-1.5 inline-block transition-transform group-hover:translate-x-0.5"
          >
            ↗
          </span>
        </span>
      </a>
    </div>
  );
}

function ApplePayMark() {
  return (
    <span className="inline-flex items-center gap-1.5 text-ink" aria-label="Apple Pay">
      <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden>
        <path
          fill="currentColor"
          d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z"
        />
      </svg>
      <span className="text-[15px] font-medium tracking-tight">Pay</span>
    </span>
  );
}

function GooglePayMark() {
  return (
    <span className="inline-flex items-center gap-1.5" aria-label="Google Pay">
      <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden>
        <path
          fill="#4285F4"
          d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
        />
        <path
          fill="#34A853"
          d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
        />
        <path
          fill="#FBBC05"
          d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z"
        />
        <path
          fill="#EA4335"
          d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
        />
      </svg>
      <span className="text-[15px] font-medium tracking-tight text-ink">Pay</span>
    </span>
  );
}

function PayPalMark() {
  return (
    <span className="text-[15px] font-semibold tracking-tight sm:text-[17px]" aria-label="PayPal">
      <span className="text-white">Pay</span>
      <span className="text-[#5cc3f2]">Pal</span>
    </span>
  );
}

function KlarnaMark() {
  return (
    <span
      className="text-[15px] font-black tracking-tight text-ink sm:text-[17px]"
      aria-label="Klarna"
    >
      Klarna<span className="text-[#ff8db8]">.</span>
    </span>
  );
}

function ClearpayMark() {
  return (
    <span className="inline-flex flex-col text-ink" aria-label="Clearpay">
      <span className="text-[14px] font-semibold tracking-tight lowercase sm:text-[16px]">
        clearpay
      </span>
      <span className="mt-0.5 h-0.5 w-full rounded-full bg-[#00d37f]" />
    </span>
  );
}
