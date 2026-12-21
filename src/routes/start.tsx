import { seo } from "@/lib/seo";
import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useEffect, useId, useState, type FormEvent, type ReactNode } from "react";
import { Button, ButtonLink } from "@/components/ui/button";
import { PayDeposit } from "@/components/pay-deposit";
import { ExtrasPicker } from "@/components/extras-picker";
import {
  extras,
  formatGBP,
  isPackageId,
  packages,
  quote,
  type ExtraId,
  type PackageId,
} from "@/lib/content";
import { isClosedDay } from "@/lib/booking";
import { confirmCheckout } from "@/lib/checkout";
import { sendEnquiry } from "@/lib/enquire";
import { MarketingOptIn } from "@/components/marketing-opt-in";
import { loadOrders, makeRef, saveOrder, type Order } from "@/lib/orders";
import { cn } from "@/lib/utils";
import { trackEvent } from "@/lib/meta-pixel";
import { pillClass } from "@/components/ui/pill";
import { ArrowRight, Check, ChevronLeft, ChevronRight } from "lucide-react";

type StartSearch = { package?: PackageId; paid?: string; session_id?: string };

export const Route = createFileRoute("/start")({
  validateSearch: (search: Record<string, unknown>): StartSearch => {
    const next: StartSearch = {};
    if (isPackageId(search.package)) next.package = search.package;
    if (search.paid === "1") next.paid = "1";
    if (typeof search.session_id === "string" && search.session_id.startsWith("cs_")) {
      next.paid = "1";
      next.session_id = search.session_id;
    }
    return next;
  },
  head: () =>
    seo({
      title: "Start a Website Project | CreatedByLewis",
      description:
        "Start a website project with CreatedByLewis: choose a package, tell me about your business, and get an invoice for the deposit. No card details on the site.",
      path: "/start",
    }),
  component: StartPage,
});

type Errors = Partial<Record<"name" | "email" | "business" | "about" | "timeline", string>>;

const WEEKDAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

const isoDay = (d: Date) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;

function startOfDay(date: Date) {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate());
}

function addDays(date: Date, days: number) {
  const next = new Date(date);
  next.setDate(next.getDate() + days);
  return startOfDay(next);
}

function sameDay(a: Date, b: Date) {
  return (
    a.getFullYear() === b.getFullYear() &&
    a.getMonth() === b.getMonth() &&
    a.getDate() === b.getDate()
  );
}

function monthCells(year: number, month: number) {
  const first = new Date(year, month, 1);
  const pad = (first.getDay() + 6) % 7;
  const count = new Date(year, month + 1, 0).getDate();
  const cells: Array<Date | null> = Array.from({ length: pad }, () => null);
  for (let day = 1; day <= count; day += 1) cells.push(new Date(year, month, day));
  while (cells.length % 7 !== 0) cells.push(null);
  return cells;
}

function formatStart(day: Date) {
  return new Intl.DateTimeFormat("en-GB", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(day);
}

function StartPage() {
  const search = Route.useSearch();
  const navigate = useNavigate();
  const formId = useId();
  const [packageId, setPackageId] = useState<PackageId>(search.package ?? "box");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [business, setBusiness] = useState("");
  const [about, setAbout] = useState("");
  const earliest = addDays(new Date(), 1);
  const latest = addDays(earliest, 183);
  const [cursor, setCursor] = useState(
    () => new Date(earliest.getFullYear(), earliest.getMonth(), 1),
  );
  const [startDay, setStartDay] = useState<Date | null>(null);
  const [picked, setPicked] = useState<ExtraId[]>([]);
  const [errors, setErrors] = useState<Errors>({});
  const [placed, setPlaced] = useState<Order | null>(null);
  const [past, setPast] = useState<Order[]>([]);
  const [sending, setSending] = useState(false);
  const [sendError, setSendError] = useState("");
  const [marketing, setMarketing] = useState(false);
  const [payment, setPayment] = useState<
    | { status: "checking" }
    | { status: "paid"; packageName: string; deposit: number; email: string | null }
    | { status: "open"; message: string }
    | null
  >(null);

  useEffect(() => {
    setPast(loadOrders());
  }, []);

  useEffect(() => {
    if (search.package) setPackageId(search.package);
  }, [search.package]);

  useEffect(() => {
    const sessionId = search.session_id;
    if (!sessionId) return;
    let cancelled = false;
    setPayment({ status: "checking" });
    confirmCheckout({ data: { sessionId } }).then((result) => {
      if (cancelled) return;
      if (result.ok && result.paid) {
        setPayment({
          status: "paid",
          packageName: result.packageName,
          deposit: result.deposit,
          email: result.email,
        });
        return;
      }
      setPayment({
        status: "open",
        message: result.ok ? "That payment isn’t complete yet." : result.message,
      });
    });
    return () => {
      cancelled = true;
    };
  }, [search.session_id]);

  const estimate = quote(packageId, picked);

  function toggleExtra(id: ExtraId) {
    setPicked((current) =>
      current.includes(id) ? current.filter((item) => item !== id) : [...current, id],
    );
  }

  function selectPackage(id: PackageId) {
    setPackageId(id);
    void navigate({ to: "/start", search: { package: id }, replace: true });
  }

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const next: Errors = {};
    if (!name.trim()) next.name = "Add your name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()))
      next.email = "Use an email I can reply to.";
    if (!business.trim()) next.business = "What’s the business called?";
    if (!about.trim()) next.about = "A sentence on what you sell is enough.";
    if (!startDay) next.timeline = "Pick the day you’d like to start.";
    setErrors(next);
    const first = (Object.keys(next) as (keyof Errors)[])[0];
    if (first) {
      document.getElementById(first)?.focus();
      return;
    }

    const order: Order = {
      ref: makeRef(),
      createdAt: new Date().toISOString(),
      packageId,
      name: name.trim(),
      email: email.trim(),
      business: business.trim(),
      about: about.trim(),
      timeline: startDay ? formatStart(startDay) : "",
      build: estimate.build,
      deposit: estimate.deposit,
      care: estimate.retainer?.monthly ?? null,
      retainerMonths: estimate.retainer?.months ?? null,
      extraIds: estimate.chosen.map((item) => item.id),
    };

    setSending(true);
    setSendError("");
    try {
      const result = await sendEnquiry({
        data: {
          kind: "order",
          ref: order.ref,
          name: order.name,
          email: order.email,
          business: order.business,
          about: order.about,
          packageName: estimate.pkg.name,
          timeline: order.timeline,
          build: order.build,
          deposit: order.deposit,
          extras: estimate.chosen.map((item) => item.name).join(", "),
          marketing,
        },
      });
      if (!result.ok) {
        setSendError(result.message || "That didn’t send. Email hello@createdbylewis.com.");
        return;
      }
    } catch {
      setSendError("That didn’t send. Email hello@createdbylewis.com.");
      return;
    } finally {
      setSending(false);
    }

    trackEvent("Lead", { content_name: "Start a project", content_category: estimate.pkg.name });
    const saved = saveOrder(order);
    setPast(saved);
    setPlaced(order);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  if (search.paid === "1" && !search.session_id) {
    return (
      <StatusPanel label="Payment">
          <h1 className={statusTitle}>You’re Back From Checkout</h1>
          <p className={statusText}>
            If Stripe showed a receipt, the deposit is paid and I’ll be in touch with a start date.
            The rest is due when the site goes live. If you closed the page before paying, nothing
            was taken.
          </p>
      </StatusPanel>
    );
  }

  if (search.session_id) {
    return (
      <StatusPanel label="Payment">
          {payment?.status === "paid" ? (
            <>
              <h1 className={statusTitle}>Deposit Received</h1>
              <p className={statusText}>
                {formatGBP(payment.deposit)} is in for {payment.packageName}. I’ll be in touch
                {payment.email ? ` at ${payment.email}` : ""} with a start date. The rest is due
                when the site goes live.
              </p>
            </>
          ) : payment?.status === "open" ? (
            <>
              <h1 className={statusTitle}>Payment Not Finished</h1>
              <p className={statusText}>{payment.message}</p>
            </>
          ) : (
            <>
              <h1 className={statusTitle}>Checking the Payment</h1>
              <p className={statusText}>One moment.</p>
            </>
          )}
      </StatusPanel>
    );
  }

  if (placed) {
    return (
      <main className="py-6 sm:py-10">
        <div className="mx-auto max-w-[88rem] px-2 sm:px-3">
          <div className="rounded-[28px] bg-[#19191c] px-5 py-10 sm:rounded-[36px] sm:px-10 sm:py-16">
            <div className="mx-auto max-w-2xl">
              <Receipt order={placed} />
              <div className="mt-6 flex flex-col gap-2 sm:flex-row">
                <Button type="button" variant="secondary" onClick={() => setPlaced(null)}>
                  Place another order
                </Button>
                <ButtonLink to="/" variant="secondary">
                  Back home
                </ButtonLink>
              </div>
              <Earlier orders={past.filter((item) => item.ref !== placed.ref)} onOpen={setPlaced} />
            </div>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="py-6 sm:py-10">
      <div className="mx-auto max-w-[88rem] px-2 sm:px-3">
        <div className="rounded-[28px] bg-[#19191c] px-5 py-10 sm:rounded-[36px] sm:px-10 sm:py-16 lg:px-16">
          <div className="mx-auto max-w-6xl">
            <p className="flex items-center gap-2.5 text-sm text-white/60">
              <span className="size-2 rounded-full bg-signal" aria-hidden />
              Start a project
            </p>
            <h1 className="mt-4 max-w-2xl font-headline text-[2.5rem] leading-[1.05] font-medium tracking-tight text-white sm:text-[3.25rem]">
              Three Steps and Your Build Is Booked In
            </h1>
            <p className="mt-5 max-w-xl text-[17px] leading-relaxed text-white/70">
              Choose a package, tell me about the business and pick a start date. I’ll reply with a confirmed
              date. You don’t pay the balance until you’re happy with the site.
            </p>

            <div className="mt-10 grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_21rem] lg:gap-12">
              <form id="project-order" className="space-y-4" onSubmit={onSubmit} noValidate>
                {/* 1. Package */}
                <fieldset className={stepCard}>
                  <StepTitle n={1} title="Choose a package" />
                  <div className="mt-6 grid gap-3 md:grid-cols-3">
                    {packages.map((pkg) => {
                      const selected = pkg.id === packageId;
                      return (
                        <label
                          key={pkg.id}
                          className={cn(
                            "relative flex cursor-pointer flex-col rounded-[22px] p-5 transition-colors duration-150 has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-signal",
                            selected ? "bg-white text-[#1f1f1f]" : "bg-[#262626] text-white hover:bg-[#2e2e33]",
                          )}
                        >
                          <input
                            type="radio"
                            name="package"
                            className="sr-only"
                            checked={selected}
                            onChange={() => selectPackage(pkg.id)}
                          />
                          <span className="flex items-center justify-between gap-2">
                            <span className="font-headline text-xl font-medium">{pkg.name}</span>
                            <span
                              aria-hidden
                              className={cn(
                                "grid size-6 place-items-center rounded-full",
                                selected ? "bg-signal text-white" : "bg-white/10 text-transparent",
                              )}
                            >
                              <Check className="size-3.5" />
                            </span>
                          </span>
                          <span className="mt-3 font-headline text-3xl font-medium tracking-tight tabular-nums">
                            {formatGBP(pkg.price)}
                          </span>
                          <span className={cn("mt-1 text-xs", selected ? "text-black/55" : "text-white/50")}>{pkg.time}</span>
                          <span className={cn("mt-3 text-sm leading-relaxed", selected ? "text-black/70" : "text-white/65")}>
                            {pkg.fit}
                          </span>
                        </label>
                      );
                    })}
                  </div>
                  <Link
                    to="/packages"
                    className="mt-4 inline-flex min-h-11 items-center gap-1.5 text-sm font-medium text-white/70 hover:text-white"
                  >
                    Compare what’s in each <ArrowRight className="size-4" aria-hidden />
                  </Link>
                </fieldset>

                {/* 2. The business */}
                <fieldset className={stepCard}>
                  <StepTitle n={2} title="Tell me about the business" />
                  <div className="mt-6 grid gap-4 sm:grid-cols-2">
                    <Field id="name" label="Your name" error={errors.name}>
                      <input
                        id="name"
                        name="name"
                        autoComplete="name"
                        value={name}
                        onChange={(event) => setName(event.target.value)}
                        className={inputClass(Boolean(errors.name))}
                        aria-invalid={Boolean(errors.name)}
                        aria-describedby={errors.name ? "name-error" : undefined}
                      />
                    </Field>
                    <Field id="email" label="Email" error={errors.email}>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        inputMode="email"
                        value={email}
                        onChange={(event) => setEmail(event.target.value)}
                        className={inputClass(Boolean(errors.email))}
                        aria-invalid={Boolean(errors.email)}
                        aria-describedby={errors.email ? "email-error" : undefined}
                      />
                    </Field>
                    <div className="sm:col-span-2">
                      <Field id="business" label="Business name" error={errors.business}>
                        <input
                          id="business"
                          name="business"
                          autoComplete="organization"
                          value={business}
                          onChange={(event) => setBusiness(event.target.value)}
                          className={inputClass(Boolean(errors.business))}
                          aria-invalid={Boolean(errors.business)}
                          aria-describedby={errors.business ? "business-error" : undefined}
                        />
                      </Field>
                    </div>
                    <div className="sm:col-span-2">
                      <Field id="about" label="What do you sell, and what should the site do?" error={errors.about}>
                        <textarea
                          id="about"
                          name="about"
                          rows={4}
                          value={about}
                          onChange={(event) => setAbout(event.target.value)}
                          className={cn(inputClass(Boolean(errors.about)), "h-32 resize-none py-3")}
                          aria-invalid={Boolean(errors.about)}
                          aria-describedby={errors.about ? "about-error" : undefined}
                        />
                      </Field>
                    </div>
                  </div>
                </fieldset>

                {/* 3. Timing and after launch */}
                <fieldset className={stepCard}>
                  <StepTitle n={3} title="Pick a start date" />
                  <p className="mt-2 text-sm text-white/55">We can move it if the brief changes.</p>
                  <div className="mt-5 max-w-md">
                    <div className="flex items-center justify-between gap-3">
                      <p className="font-headline text-lg font-medium text-white" aria-live="polite">
                        {new Intl.DateTimeFormat("en-GB", { month: "long", year: "numeric" }).format(cursor)}
                      </p>
                      <div className="flex gap-1.5">
                        <button
                          type="button"
                          className={pillClass("dark", true)}
                          aria-label="Previous month"
                          disabled={
                            cursor.getFullYear() === earliest.getFullYear() &&
                            cursor.getMonth() === earliest.getMonth()
                          }
                          onClick={() => setCursor(new Date(cursor.getFullYear(), cursor.getMonth() - 1, 1))}
                        >
                          <ChevronLeft aria-hidden />
                        </button>
                        <button
                          type="button"
                          className={pillClass("dark", true)}
                          aria-label="Next month"
                          disabled={
                            cursor.getFullYear() === latest.getFullYear() && cursor.getMonth() === latest.getMonth()
                          }
                          onClick={() => setCursor(new Date(cursor.getFullYear(), cursor.getMonth() + 1, 1))}
                        >
                          <ChevronRight aria-hidden />
                        </button>
                      </div>
                    </div>
                    <div className="mt-4 grid grid-cols-7 gap-1 text-center text-xs text-white/40">
                      {WEEKDAYS.map((label) => (
                        <span key={label} className="pb-1">
                          {label}
                        </span>
                      ))}
                    </div>
                    <div id="timeline" tabIndex={-1} className="grid grid-cols-7 gap-1 outline-none">
                      {monthCells(cursor.getFullYear(), cursor.getMonth()).map((date, index) => {
                        if (!date) return <span key={`empty-${index}`} />;
                        const closed = date < earliest || date > latest || isClosedDay(isoDay(date));
                        const selected = startDay ? sameDay(date, startDay) : false;
                        return (
                          <button
                            key={`${date.getFullYear()}-${date.getMonth()}-${date.getDate()}`}
                            type="button"
                            disabled={closed}
                            aria-pressed={selected}
                            aria-label={formatStart(date)}
                            onClick={() => {
                              setStartDay(date);
                              setErrors((current) => ({ ...current, timeline: undefined }));
                            }}
                            className={cn(
                              "grid aspect-square place-items-center rounded-full text-[15px] tabular-nums transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-signal",
                              selected && "bg-white font-semibold text-[#1f1f1f]",
                              !selected && !closed && "bg-[#2b2b30] text-white hover:bg-signal",
                              closed && "text-white/20",
                            )}
                          >
                            {date.getDate()}
                          </button>
                        );
                      })}
                    </div>
                    {startDay ? (
                      <p className="mt-4 text-sm text-white">
                        Starting <span className="font-medium">{formatStart(startDay)}</span>
                      </p>
                    ) : null}
                    {errors.timeline ? (
                      <p className="mt-2 text-sm text-amber-300" role="alert">
                        {errors.timeline}
                      </p>
                    ) : null}
                  </div>

                  <div className="mt-8 border-t border-white/10 pt-7">
                    <ExtrasPicker packageId={packageId} selected={picked} onToggle={toggleExtra} />
                  </div>
                </fieldset>

                {/* Send */}
                <div className={stepCard}>
                  <dl className="mb-5 grid grid-cols-3 gap-2 text-center lg:hidden">
                    <div className="rounded-2xl bg-[#262626] px-2 py-3">
                      <dt className="text-xs text-white/50">Package</dt>
                      <dd className="mt-1 font-headline text-lg font-medium text-white">{estimate.pkg.name}</dd>
                    </div>
                    <div className="rounded-2xl bg-[#262626] px-2 py-3">
                      <dt className="text-xs text-white/50">Build</dt>
                      <dd className="mt-1 font-headline text-lg font-medium text-white tabular-nums">
                        {formatGBP(estimate.build)}
                      </dd>
                    </div>
                    <div className="rounded-2xl bg-white px-2 py-3 text-[#1f1f1f]">
                      <dt className="text-xs text-black/55">To start</dt>
                      <dd className="mt-1 font-headline text-lg font-medium tabular-nums">
                        {formatGBP(estimate.deposit)}
                      </dd>
                    </div>
                  </dl>
                  <MarketingOptIn checked={marketing} onChange={setMarketing} className="mb-4 max-w-lg" />
                  <div className="flex flex-col gap-2 sm:flex-row">
                    <Button type="submit" className="w-full sm:w-auto" disabled={sending}>
                      {sending ? "Sending…" : "Place order"}
                    </Button>
                    <ButtonLink to="/book" variant="secondary" className="w-full sm:w-auto">
                      Book a free call first
                    </ButtonLink>
                  </div>
                  {sendError ? (
                    <p className="mt-3 max-w-md text-sm text-amber-300" role="alert">
                      {sendError}
                    </p>
                  ) : null}
                  <p className="mt-4 max-w-lg text-sm leading-relaxed text-white/55">
                    Placing the order sends me the brief. You aren’t charged until you pay the deposit. If the
                    budget needs to change, say so and we’ll sort it before anything is invoiced.
                  </p>
                </div>
              </form>

              <aside className="rounded-[26px] bg-[#1f1f22] p-6 sm:p-7 lg:sticky lg:top-24">
                <h2 className="text-sm text-white/60">Your Order</h2>
                <p className="mt-2 font-headline text-4xl font-medium tracking-tight text-white">{estimate.pkg.name}</p>
                <p className="mt-1 text-sm text-white/50">{estimate.pkg.time}</p>
                <dl className="mt-6 space-y-2.5 text-sm">
                  <Row label={estimate.pkg.name} value={formatGBP(estimate.pkg.price)} />
                  {estimate.chosen
                    .filter((item) => !item.monthly)
                    .map((item) => (
                      <Row key={item.id} label={item.name} value={formatGBP(item.price)} />
                    ))}
                  <div className="flex items-baseline justify-between gap-4 border-t border-white/10 pt-3">
                    <dt className="text-white">Build</dt>
                    <dd className="font-medium text-white tabular-nums">{formatGBP(estimate.build)}</dd>
                  </div>
                  <Row label="On launch" value={formatGBP(estimate.balance)} />
                  {estimate.retainer ? (
                    <Row
                      label="Partner, after launch"
                      value={`${formatGBP(estimate.retainer.monthly)}/mo × ${estimate.retainer.months}`}
                    />
                  ) : null}
                </dl>
                <div className="mt-6 rounded-[20px] bg-white p-5 text-[#1f1f1f]">
                  <p className="text-sm text-black/60">To start, 25%</p>
                  <p className="mt-1 font-headline text-5xl font-medium tracking-tight tabular-nums">
                    {formatGBP(estimate.deposit)}
                  </p>
                </div>
                <PayDeposit
                  packageId={packageId}
                  amount={estimate.deposit}
                  email={email}
                  extras={estimate.chosen.map((item) => item.id)}
                  className="mt-3"
                />
                <p id={formId} className="mt-4 text-xs leading-relaxed text-white/50">
                  25% now, the rest when it goes live. Pay the deposit here, or place the order and I’ll invoice
                  you.
                  {estimate.retainer ? " Partner is billed monthly after launch and isn’t part of the build." : ""}
                </p>
              </aside>
            </div>

            <Earlier orders={past} onOpen={setPlaced} />
          </div>
        </div>
      </div>
    </main>
  );
}

const stepCard = "block min-w-0 rounded-[26px] bg-[#1f1f22] p-5 sm:p-8";
const statusTitle = "mt-4 font-headline text-4xl font-medium tracking-tight text-white sm:text-5xl";
const statusText = "mt-4 max-w-lg text-[17px] leading-relaxed text-white/70";

function StepTitle({ n, title }: { n: number; title: string }) {
  // The legend names the group for screen readers; the visible heading is a normal block,
  // because a styled <legend> does not lay out like one.
  return (
    <>
      <legend className="sr-only">
        Step {n}: {title}
      </legend>
      <div className="flex items-center gap-3" aria-hidden>
        <span className="grid size-8 shrink-0 place-items-center rounded-full bg-white text-sm font-semibold text-[#1f1f1f]">
          {n}
        </span>
        <span className="font-headline text-2xl font-medium tracking-tight text-white">{title}</span>
      </div>
    </>
  );
}

function StatusPanel({ label, children }: { label: string; children: ReactNode }) {
  return (
    <main className="py-6 sm:py-10">
      <div className="mx-auto max-w-[88rem] px-2 sm:px-3">
        <div className="rounded-[28px] bg-[#19191c] px-5 py-12 sm:rounded-[36px] sm:px-10 sm:py-20">
          <div className="mx-auto max-w-2xl">
            <p className="flex items-center gap-2.5 text-sm text-white/60">
              <span className="size-2 rounded-full bg-signal" aria-hidden />
              {label}
            </p>
            {children}
            <div className="mt-8 flex flex-wrap gap-2">
              <ButtonLink to="/" variant="secondary">
                Back home
              </ButtonLink>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}

function Receipt({ order }: { order: Order }) {
  const pkg = packages.find((item) => item.id === order.packageId);
  const first = order.name.split(" ")[0];
  const months = order.retainerMonths;

  return (
    <article>
      <p className="flex items-center gap-2.5 text-sm text-white/60">
        <span className="size-2 rounded-full bg-signal" aria-hidden />
        Order received
      </p>
      <h1 className={statusTitle}>Thanks, {first}</h1>
      <p className={statusText}>
        {order.business} is in the queue. A confirmation is on its way to {order.email}. Pay the{" "}
        {formatGBP(order.deposit)} deposit to get started, or wait and I’ll send an invoice to that
        address. We can still talk through the budget before any work begins.
      </p>
      <dl className="mt-8 space-y-2.5 rounded-[22px] bg-[#1f1f22] p-6 text-sm">
        <Row label="Reference" value={order.ref} strong />
        <Row label="Package" value={pkg?.name ?? order.packageId} />
        {(order.extraIds ?? []).flatMap((id) => {
          const item = extras.find((extra) => extra.id === id);
          if (!item || item.monthly) return [];
          return [<Row key={item.id} label={item.name} value={formatGBP(item.price)} />];
        })}
        <Row label="Build" value={formatGBP(order.build)} />
        <Row label="Deposit" value={formatGBP(order.deposit)} strong />
        {order.care ? (
          <Row
            label="Partner"
            value={
              months
                ? `${formatGBP(order.care)}/mo for ${months} months`
                : `${formatGBP(order.care)}/mo`
            }
          />
        ) : null}
        <Row label="Start" value={order.timeline} />
      </dl>
      <p className="mt-6 text-[15px] leading-relaxed text-white/80">“{order.about}”</p>
      {pkg ? (
        <PayDeposit
          packageId={pkg.id}
          amount={order.deposit}
          email={order.email}
          extras={order.extraIds}
          className="mt-8"
        />
      ) : null}
    </article>
  );
}

function Earlier({ orders, onOpen }: { orders: Order[]; onOpen: (order: Order) => void }) {
  if (orders.length === 0) return null;
  return (
    <section className="mt-12 border-t border-white/10 pt-8">
      <h2 className="text-sm text-white/60">Orders on This Device</h2>
      <ul className="mt-4 divide-y divide-white/10 border-y border-white/10">
        {orders.map((order) => (
          <li key={order.ref}>
            <button
              type="button"
              onClick={() => {
                onOpen(order);
                window.scrollTo({ top: 0, behavior: "smooth" });
              }}
              className="flex min-h-14 w-full items-center justify-between gap-4 text-left"
            >
              <span>
                <span className="block text-sm font-medium text-white">{order.business}</span>
                <span className="block text-xs text-white/50">{order.ref}</span>
              </span>
              <span className="text-sm text-white tabular-nums">{formatGBP(order.build)}</span>
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}

function Row({ label, value, strong = false }: { label: string; value: string; strong?: boolean }) {
  return (
    <div className="flex items-baseline justify-between gap-4">
      <dt className={strong ? "text-white" : "text-white/55"}>{label}</dt>
      <dd className={cn("text-right tabular-nums", strong ? "font-medium text-white" : "text-white")}>
        {value}
      </dd>
    </div>
  );
}

function Field({
  id,
  label,
  error,
  children,
}: {
  id: string;
  label: string;
  error?: string;
  children: ReactNode;
}) {
  return (
    <div>
      <label htmlFor={id} className="text-sm text-white/75">
        {label}
      </label>
      <div className="mt-1.5">{children}</div>
      {error ? (
        <p id={`${id}-error`} className="mt-1.5 text-sm text-amber-300">
          {error}
        </p>
      ) : null}
    </div>
  );
}

function inputClass(invalid: boolean) {
  return cn(
    "h-12 w-full rounded-2xl bg-[#262626] px-4 text-base text-white outline-none ring-1 transition placeholder:text-white/35 focus:ring-signal",
    invalid ? "ring-amber-300" : "ring-transparent",
  );
}
