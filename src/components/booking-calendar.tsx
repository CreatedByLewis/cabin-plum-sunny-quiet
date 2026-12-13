import { ArrowLeft, ArrowRight, Check, ChevronLeft, ChevronRight, Phone } from "lucide-react";
import { useEffect, useId, useMemo, useState } from "react";
import { pillClass } from "@/components/ui/pill";
import {
  clockLabel,
  dayKey,
  dayLabel,
  HORIZON_DAYS,
  isCallDay,
  isOpenSlot,
  londonNow,
  SLOT_GROUPS,
  SLOT_TIMES,
} from "@/lib/booking";
import { bookCall, takenSlots } from "@/lib/enquire";
import { MarketingOptIn } from "@/components/marketing-opt-in";
import { cn } from "@/lib/utils";
import { trackEvent } from "@/lib/meta-pixel";

type Done = { when: string; emailed: boolean; googleUrl: string; outlookUrl: string };
const WEEKDAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
const field =
  "mt-1.5 h-12 w-full rounded-2xl bg-[#262626] px-4 text-[15px] text-white placeholder:text-white/35 outline-none ring-1 ring-transparent transition focus:ring-signal";

/**
 * The site's own booking calendar: pick a day, pick a time, leave your details.
 * What counts as a bookable time lives in `@/lib/booking`; the server checks it again.
 */
export function BookingCalendar() {
  const id = useId();
  const today = useMemo(() => londonNow().slice(0, 10), []);
  const last = useMemo(() => londonNow(HORIZON_DAYS * 24 * 60).slice(0, 10), []);
  const [taken, setTaken] = useState<Set<string>>(new Set());
  const [loaded, setLoaded] = useState(false);
  const [month, setMonth] = useState(() => ({ y: Number(today.slice(0, 4)), m: Number(today.slice(5, 7)) }));
  const [day, setDay] = useState<string | null>(null);
  const [time, setTime] = useState<string | null>(null);
  const [step, setStep] = useState<"time" | "details">("time");
  const [form, setForm] = useState({ name: "", business: "", phone: "", email: "", about: "" });
  const [marketing, setMarketing] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [done, setDone] = useState<Done | null>(null);

  const refresh = () =>
    takenSlots()
      .then((r) => setTaken(new Set(r.taken)))
      .catch(() => {})
      .finally(() => setLoaded(true));
  useEffect(() => {
    refresh();
  }, []);

  const free = (date: string) => SLOT_TIMES.filter((t) => isOpenSlot(`${date}T${t}`) && !taken.has(`${date}T${t}`));

  // Open on the first day that still has a time free, in the month it falls in.
  useEffect(() => {
    if (!loaded || day) return;
    const [y, m, d] = today.split("-").map(Number);
    for (let i = 0; i <= HORIZON_DAYS; i += 1) {
      const date = new Date(Date.UTC(y, m - 1, d + i));
      const key = dayKey(date.getUTCFullYear(), date.getUTCMonth() + 1, date.getUTCDate());
      if (isCallDay(key) && free(key).length > 0) {
        setDay(key);
        setMonth({ y: date.getUTCFullYear(), m: date.getUTCMonth() + 1 });
        return;
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [loaded]);

  const cells = useMemo(() => {
    const first = new Date(Date.UTC(month.y, month.m - 1, 1));
    const lead = (first.getUTCDay() + 6) % 7;
    const count = new Date(Date.UTC(month.y, month.m, 0)).getUTCDate();
    return [...Array.from({ length: lead }, () => null), ...Array.from({ length: count }, (_, i) => dayKey(month.y, month.m, i + 1))];
  }, [month]);
  const monthName = new Intl.DateTimeFormat("en-GB", { month: "long", year: "numeric", timeZone: "UTC" }).format(
    new Date(Date.UTC(month.y, month.m - 1, 1)),
  );
  const monthKey = `${month.y}-${String(month.m).padStart(2, "0")}`;
  const canBack = monthKey > today.slice(0, 7);
  const canForward = monthKey < last.slice(0, 7);
  const shift = (by: number) => {
    const next = new Date(Date.UTC(month.y, month.m - 1 + by, 1));
    setMonth({ y: next.getUTCFullYear(), m: next.getUTCMonth() + 1 });
  };

  const submit = async (event: React.FormEvent) => {
    event.preventDefault();
    if (!day || !time || busy) return;
    setBusy(true);
    setError("");
    try {
      const result = await bookCall({ data: { startsAt: `${day}T${time}`, ...form, marketing } });
      if (result.ok) {
        setDone({ when: result.when, emailed: result.emailed, googleUrl: result.googleUrl, outlookUrl: result.outlookUrl });
        trackEvent("Schedule", { content_name: "Free call" });
      } else {
        setError(result.message);
        if (result.reason === "taken" || result.reason === "closed") {
          await refresh();
          setTime(null);
          setStep("time");
        }
      }
    } catch {
      setError("That didn’t send. Check your connection and try again.");
    } finally {
      setBusy(false);
    }
  };

  if (done) {
    return (
      <div className="rounded-[26px] bg-[#1f1f22] p-7 sm:p-10" role="status">
        <span className="grid size-12 place-items-center rounded-full bg-signal text-white">
          <Check className="size-6" aria-hidden />
        </span>
        <h2 className="mt-6 font-headline text-3xl font-medium tracking-tight text-white sm:text-4xl">Your Call Is Booked</h2>
        <p className="mt-3 font-headline text-xl text-white">{done.when}, UK time</p>
        <p className="mt-4 max-w-md text-[15px] leading-relaxed text-white/65">
          I’ll ring you on {form.phone}.{" "}
          {done.emailed
            ? `A confirmation with a calendar invite is on its way to ${form.email}.`
            : "The confirmation email didn’t send, so make a note of the time. Your booking is saved."}
        </p>
        {done.googleUrl ? (
          <div className="mt-7 flex flex-wrap gap-2">
            <a href={done.googleUrl} target="_blank" rel="noopener noreferrer" className={pillClass("light")}>
              Add to Google Calendar
            </a>
            <a href={done.outlookUrl} target="_blank" rel="noopener noreferrer" className={pillClass("dark")}>
              Add to Outlook
            </a>
          </div>
        ) : null}
      </div>
    );
  }

  const times = day ? free(day) : [];

  return (
    <div className="rounded-[26px] bg-[#1f1f22] p-5 sm:p-8">
      <ol className="flex items-center gap-2 text-xs text-white/50" aria-label="Steps">
        <li className={cn("rounded-full px-3 py-1.5", step === "time" ? "bg-white font-medium text-[#1f1f1f]" : "bg-[#262626]")}>
          1. Day and time
        </li>
        <li className={cn("rounded-full px-3 py-1.5", step === "details" ? "bg-white font-medium text-[#1f1f1f]" : "bg-[#262626]")}>
          2. Your details
        </li>
      </ol>

      {step === "time" ? (
        <div className="mt-6 grid gap-8 lg:grid-cols-[minmax(0,1fr)_15rem]">
          <div>
            <div className="flex items-center justify-between">
              <h2 id={`${id}-month`} className="font-headline text-xl font-medium text-white" aria-live="polite">
                {monthName}
              </h2>
              <div className="flex gap-1.5">
                <button type="button" className={pillClass("dark", true)} onClick={() => shift(-1)} disabled={!canBack} aria-label="Previous month">
                  <ChevronLeft aria-hidden />
                </button>
                <button type="button" className={pillClass("dark", true)} onClick={() => shift(1)} disabled={!canForward} aria-label="Next month">
                  <ChevronRight aria-hidden />
                </button>
              </div>
            </div>
            <div className="mt-4 grid grid-cols-7 gap-1 text-center" role="grid" aria-labelledby={`${id}-month`}>
              {WEEKDAYS.map((w) => (
                <span key={w} className="pb-1 text-xs text-white/40" role="columnheader">
                  {w}
                </span>
              ))}
              {cells.map((key, i) => {
                if (!key) return <span key={`gap-${i}`} />;
                const open = loaded && isCallDay(key) && key >= today && key <= last && free(key).length > 0;
                const on = key === day;
                return (
                  <button
                    key={key}
                    type="button"
                    role="gridcell"
                    disabled={!open}
                    aria-pressed={on}
                    aria-label={`${dayLabel(key)}${open ? "" : ", not available"}`}
                    onClick={() => {
                      setDay(key);
                      setTime(null);
                    }}
                    className={cn(
                      "grid aspect-square place-items-center rounded-full text-[15px] tabular-nums transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-signal",
                      on && "bg-white font-semibold text-[#1f1f1f]",
                      !on && open && "bg-[#2b2b30] font-medium text-white hover:bg-signal",
                      !open && "text-white/20",
                      key === today && !on && "ring-1 ring-white/25",
                    )}
                  >
                    {Number(key.slice(8))}
                  </button>
                );
              })}
            </div>
            <p className="mt-4 text-xs text-white/45">Monday to Friday, lunchtimes and evenings. UK time.</p>
          </div>

          <div>
            <h3 className="font-headline text-lg font-medium text-white">{day ? dayLabel(day) : "Pick a Day"}</h3>
            {!loaded ? (
              <p className="mt-3 text-sm text-white/50">Checking what’s free…</p>
            ) : day && times.length === 0 ? (
              <p className="mt-3 text-sm text-white/50">Nothing left that day. Try another.</p>
            ) : (
              SLOT_GROUPS.map((group) => {
                const list = group.times.filter((t) => times.includes(t));
                if (list.length === 0) return null;
                return (
                  <div key={group.label} className="mt-4">
                    <p className="text-xs text-white/45">{group.label}</p>
                    <div className="mt-2 grid grid-cols-2 gap-2">
                      {list.map((t) => (
                        <button
                          key={t}
                          type="button"
                          aria-pressed={t === time}
                          onClick={() => setTime(t)}
                          className={cn(
                            "h-11 rounded-full text-[15px] font-medium tabular-nums transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-signal",
                            t === time ? "bg-white text-[#1f1f1f]" : "bg-[#2b2b30] text-white hover:bg-[#36363c]",
                          )}
                        >
                          {clockLabel(t)}
                        </button>
                      ))}
                    </div>
                  </div>
                );
              })
            )}
            <button
              type="button"
              disabled={!day || !time}
              onClick={() => {
                setError("");
                setStep("details");
              }}
              className={cn(pillClass("light"), "mt-6 w-full")}
            >
              Continue <ArrowRight aria-hidden />
            </button>
            {error ? (
              <p className="mt-3 text-sm text-amber-300" role="alert">
                {error}
              </p>
            ) : null}
          </div>
        </div>
      ) : (
        <form onSubmit={submit} className="mt-6">
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-[#262626] px-5 py-4">
            <p className="flex items-center gap-3 text-white">
              <Phone className="size-5 text-signal" aria-hidden />
              <span>
                <span className="block font-headline text-lg font-medium">
                  {day ? dayLabel(day) : ""} at {time ? clockLabel(time) : ""}
                </span>
                <span className="block text-xs text-white/50">30-minute phone call · UK time</span>
              </span>
            </p>
            <button type="button" onClick={() => setStep("time")} className="inline-flex min-h-11 items-center gap-1.5 text-sm font-medium text-white">
              <ArrowLeft className="size-4" aria-hidden /> Change
            </button>
          </div>
          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            <label className="block text-sm text-white/75">
              Your name
              <input className={field} required autoComplete="name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
            </label>
            <label className="block text-sm text-white/75">
              Business <span className="text-white/40">(optional)</span>
              <input className={field} autoComplete="organization" value={form.business} onChange={(e) => setForm({ ...form, business: e.target.value })} />
            </label>
            <label className="block text-sm text-white/75">
              Phone number to ring
              <input className={field} required type="tel" inputMode="tel" autoComplete="tel" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
            </label>
            <label className="block text-sm text-white/75">
              Email, for the confirmation
              <input className={field} required type="email" autoComplete="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
            </label>
            <label className="block text-sm text-white/75 sm:col-span-2">
              What would you like to talk about? <span className="text-white/40">(optional)</span>
              <textarea
                className={cn(field, "h-28 resize-none py-3")}
                value={form.about}
                onChange={(e) => setForm({ ...form, about: e.target.value })}
                placeholder="What you sell, and what you want the site to do"
              />
            </label>
          </div>
          <MarketingOptIn checked={marketing} onChange={setMarketing} className="mt-5" />
          {error ? (
            <p className="mt-4 text-sm text-amber-300" role="alert">
              {error}
            </p>
          ) : null}
          <button type="submit" disabled={busy} className={cn(pillClass("light"), "mt-6 w-full sm:w-auto")}>
            {busy ? "Booking…" : "Book the call"}
          </button>
          <p className="mt-3 text-xs text-white/45">Free, and no obligation. Your details are only used to arrange this call, unless you tick the box above.</p>
        </form>
      )}
    </div>
  );
}
