import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Pill } from "@/components/ui/pill";
import { getConsent, onOpenCookieSettings, setConsent, type ConsentChoice } from "@/lib/consent";

/**
 * Asks before any optional cookie or tracker loads. Renders nothing on the server and
 * on the first client render, so there is no hydration mismatch. Accept and Reject are
 * the same size and style on purpose.
 */
export function CookieBanner() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    setOpen(getConsent() === null);
    return onOpenCookieSettings(() => setOpen(true));
  }, []);

  if (!open) return null;

  function choose(choice: ConsentChoice) {
    setConsent(choice);
    setOpen(false);
  }

  return (
    <div
      role="dialog"
      aria-label="Cookie consent"
      aria-live="polite"
      className="fixed inset-x-0 bottom-0 z-50 px-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))] sm:px-5 sm:pb-5"
    >
      <div className="mx-auto flex max-w-3xl flex-col gap-4 rounded-2xl border border-line bg-card p-4 font-sans shadow-2xl shadow-black/50 sm:flex-row sm:items-center sm:gap-6 sm:p-5">
        <div className="min-w-0 flex-1">
          <p className="text-base font-medium text-ink">Cookies</p>
          <p className="mt-1 text-sm leading-relaxed text-muted">
            I&rsquo;d like to use a Meta Pixel cookie to see which adverts bring people to this site. It only loads if
            you accept. Essential site functions work either way.{" "}
            <Link
              to="/privacy"
              className="rounded-sm text-ink underline decoration-signal decoration-2 underline-offset-4 hover:text-signal focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-signal"
            >
              Privacy and cookies
            </Link>
          </p>
        </div>
        <div className="grid grid-cols-2 gap-3 sm:flex sm:shrink-0">
          <Pill tone="light" className="min-h-11 sm:min-w-28" onClick={() => choose("granted")}>
            Accept
          </Pill>
          <Pill tone="light" className="min-h-11 sm:min-w-28" onClick={() => choose("denied")}>
            Reject
          </Pill>
        </div>
      </div>
    </div>
  );
}
