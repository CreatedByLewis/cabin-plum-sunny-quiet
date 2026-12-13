import { useNavigate } from "@tanstack/react-router";
import { ArrowRight, Check, ChevronLeft } from "lucide-react";
import { useEffect, useId, useRef, useState } from "react";
import { requestWebsiteCheck } from "@/lib/enquire";
import { trackEvent } from "@/lib/meta-pixel";
import {
  CHECK_STEPS,
  checkAnswer,
  displayWebsite,
  emptyAnswers,
  normaliseMobile,
  type CheckAnswers,
} from "@/lib/website-check";
import { cn } from "@/lib/utils";
import { MarketingOptIn } from "@/components/marketing-opt-in";

type Phase = "asking" | "review" | "sending" | "done";

/**
 * The free website check, one question at a time. There is a single text box: answer, press
 * Enter or the arrow, and the question above it changes while the box clears for the next one.
 * The box stays the same element throughout, so a phone's keyboard stays up between questions.
 *
 * `teaser` is the home-page version: only the first question, which carries on at /website-check.
 */
export function WebsiteCheckForm({ initialWebsite = "", teaser = false }: { initialWebsite?: string; teaser?: boolean }) {
  const navigate = useNavigate();
  const id = useId();
  const box = useRef<HTMLInputElement>(null);
  const started = useRef(0);
  const [answers, setAnswers] = useState<CheckAnswers>(() => ({ ...emptyAnswers(), website: initialWebsite }));
  // arriving from the home page with a website: start on the next question
  const [step, setStep] = useState(() => (!teaser && initialWebsite && !checkAnswer("website", initialWebsite) ? 1 : 0));
  const [phase, setPhase] = useState<Phase>("asking");
  const [error, setError] = useState("");
  const [honeypot, setHoneypot] = useState("");
  const [marketing, setMarketing] = useState(false);
  // set when they jump back from the review list, so Enter takes them straight back to it
  const [editing, setEditing] = useState(false);

  useEffect(() => {
    started.current = Date.now();
  }, []);

  const current = CHECK_STEPS[step];
  const value = answers[current.field];

  // Moving the focus to the box on a new question; not on first load, where it would scroll the page
  const moved = useRef(false);
  useEffect(() => {
    if (!moved.current || phase !== "asking") return;
    const el = box.current;
    if (!el) return;
    el.focus({ preventScroll: true });
    const end = el.value.length;
    el.setSelectionRange?.(end, end);
  }, [step, phase]);

  function go(to: number) {
    moved.current = true;
    setError("");
    setStep(to);
  }

  function next(event: React.FormEvent) {
    event.preventDefault();
    const problem = checkAnswer(current.field, value);
    if (problem) {
      setError(problem);
      box.current?.focus();
      return;
    }
    if (teaser) {
      navigate({ to: "/website-check", search: { website: value.trim() } });
      return;
    }
    if (editing || step === CHECK_STEPS.length - 1) {
      setEditing(false);
      setError("");
      setPhase("review");
      return;
    }
    go(step + 1);
  }

  async function send() {
    setPhase("sending");
    setError("");
    const result = await requestWebsiteCheck({
      data: { ...answers, company: honeypot, startedAt: started.current, marketing },
    }).catch(() => ({ ok: false as const, message: "That didn’t send. Check your connection and try again." }));
    if (!result.ok) {
      setPhase("review");
      setError(result.message || "That didn’t send. Try again in a moment.");
      return;
    }
    trackEvent("Lead", { content_name: "Website check" });
    setPhase("done");
  }

  if (phase === "done") {
    return (
      <div className="rounded-[24px] bg-[#232327] p-6 sm:p-8" role="status">
        <span className="grid size-11 place-items-center rounded-full bg-signal text-white">
          <Check className="size-5" aria-hidden />
        </span>
        <h2 className="mt-5 font-headline text-[1.75rem] leading-tight font-medium tracking-tight text-white">
          Booked In, {answers.firstName.trim()}.
        </h2>
        <p className="mt-3 text-[15px] leading-relaxed text-white/70">
          I’ll go through {displayWebsite(answers.website)} myself and email my review to {answers.email.trim()} within 48 hours. There’s a
          confirmation in your inbox now.
        </p>
      </div>
    );
  }

  if (phase === "review" || phase === "sending") {
    return (
      <div className="rounded-[24px] bg-[#232327] p-5 sm:p-7">
        <h2 className="font-headline text-[1.5rem] leading-tight font-medium tracking-tight text-white">
          Here’s What I’ve Got
        </h2>
        <dl className="mt-4 divide-y divide-white/[0.07]">
          {CHECK_STEPS.map((s, i) => (
            <div key={s.field} className="flex items-center gap-3 py-2.5">
              <dt className="w-24 shrink-0 text-[13px] text-white/50">{s.label}</dt>
              <dd className="min-w-0 flex-1 truncate text-[15px] text-white">
                {s.field === "website"
                  ? displayWebsite(answers.website)
                  : s.field === "mobile"
                    ? (normaliseMobile(answers.mobile) ?? answers.mobile)
                    : answers[s.field].trim()}
              </dd>
              <button
                type="button"
                onClick={() => {
                  setEditing(true);
                  setPhase("asking");
                  go(i);
                }}
                className="min-h-11 shrink-0 px-2 text-[13px] font-medium text-white/60 underline decoration-white/25 underline-offset-4 hover:text-white"
                aria-label={`Change ${s.label.toLowerCase()}`}
              >
                Change
              </button>
            </div>
          ))}
        </dl>
        <MarketingOptIn checked={marketing} onChange={setMarketing} className="mt-4" />
        {error ? (
          <p role="alert" className="mt-4 text-sm text-[#f59b9b]">
            {error}
          </p>
        ) : null}
        <button
          type="button"
          onClick={send}
          disabled={phase === "sending"}
          className="mt-5 inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-white text-[15px] font-semibold text-[#141416] transition-opacity disabled:opacity-60"
        >
          {phase === "sending" ? "Sending…" : "Send my request"}
          {phase === "sending" ? null : <ArrowRight className="size-4" aria-hidden />}
        </button>
        <p className="mt-3 text-center text-xs leading-relaxed text-white/45">
          I’ll only use these details for your check and to follow up on it, unless you tick the box above.{" "}
          <a href="/privacy" className="underline decoration-white/25 underline-offset-2 hover:text-white/70">
            Privacy policy
          </a>
        </p>
      </div>
    );
  }

  const inputId = `${id}-answer`;
  const hintId = `${id}-hint`;
  const errorId = `${id}-error`;

  return (
    <form onSubmit={next} noValidate className={cn(!teaser && "rounded-[24px] bg-[#232327] p-5 sm:p-7")}>
      {teaser ? null : (
        <div className="flex items-center justify-between gap-3">
          <div className="flex flex-1 gap-1" aria-hidden>
            {CHECK_STEPS.map((s, i) => (
              <span
                key={s.field}
                className={cn("h-1 flex-1 rounded-full transition-colors duration-300", i <= step ? "bg-signal" : "bg-white/10")}
              />
            ))}
          </div>
          <span className="shrink-0 text-xs text-white/50 tabular-nums">
            {step + 1} of {CHECK_STEPS.length}
          </span>
        </div>
      )}

      {/* The question; keyed by step so each new one slides in */}
      <div key={current.field} className={cn("check-ask", teaser ? "" : "mt-6")} aria-live="polite">
        <label
          htmlFor={inputId}
          className={cn(
            "block font-headline leading-tight font-medium tracking-tight text-white",
            teaser ? "sr-only" : "text-[1.5rem] sm:text-[1.75rem]",
          )}
        >
          {current.question}
        </label>
        {current.hint && !teaser ? (
          <p id={hintId} className="mt-1.5 text-sm text-white/55">
            {current.hint}
          </p>
        ) : null}
      </div>

      <div
        className={cn(
          "flex min-w-0 items-center gap-2 rounded-full bg-[#141416] p-1.5 pl-5 ring-1 transition-shadow",
          teaser ? "" : "mt-5",
          error ? "ring-[#f59b9b]/70" : "ring-white/10 focus-within:ring-signal/70",
        )}
      >
        <input
          ref={box}
          id={inputId}
          name={current.field}
          type="text"
          inputMode={current.inputMode}
          autoComplete={current.autoComplete}
          autoCapitalize={current.inputMode === "text" ? "words" : "off"}
          autoCorrect="off"
          spellCheck={false}
          enterKeyHint={teaser || step < CHECK_STEPS.length - 1 ? "next" : "done"}
          placeholder={current.placeholder}
          value={value}
          maxLength={current.max}
          aria-invalid={error ? true : undefined}
          aria-describedby={[current.hint && !teaser ? hintId : "", error ? errorId : ""].filter(Boolean).join(" ") || undefined}
          onChange={(e) => {
            const v = e.target.value;
            setAnswers((a) => ({ ...a, [current.field]: v }));
            if (error) setError("");
          }}
          className="h-11 min-w-0 flex-1 bg-transparent text-base text-white outline-none placeholder:text-white/35"
        />
        <button
          type="submit"
          className="inline-flex h-11 shrink-0 items-center justify-center gap-2 rounded-full bg-white px-4 text-[15px] font-semibold text-[#141416] transition-transform active:scale-95"
          aria-label={teaser ? "Check my site" : step === CHECK_STEPS.length - 1 || editing ? "Review my answers" : "Next question"}
        >
          {teaser ? <span className="max-[359px]:hidden">Check my site</span> : null}
          <ArrowRight className="size-[18px]" aria-hidden />
        </button>
      </div>

      {error ? (
        <p id={errorId} role="alert" className="mt-3 text-sm text-[#f59b9b]">
          {error}
        </p>
      ) : null}

      {teaser || step === 0 ? null : (
        <button
          type="button"
          onClick={() => {
            setEditing(false);
            go(step - 1);
          }}
          className="mt-4 inline-flex min-h-11 items-center gap-1 text-sm text-white/55 hover:text-white"
        >
          <ChevronLeft className="size-4" aria-hidden />
          Back
        </button>
      )}

      {/* Only bots fill this in */}
      <input
        type="text"
        name="company"
        tabIndex={-1}
        autoComplete="off"
        value={honeypot}
        onChange={(e) => setHoneypot(e.target.value)}
        className="absolute -left-[9999px] size-px opacity-0"
        aria-hidden
      />
    </form>
  );
}
