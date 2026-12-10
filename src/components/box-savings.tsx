import { useId, useState } from "react";
import { Check } from "lucide-react";

const MIN = 50;
const MAX = 300;
const DEFAULT = 150;

const gbp = (n: number) =>
  new Intl.NumberFormat("en-GB", { style: "currency", currency: "GBP", maximumFractionDigits: 0 }).format(n);

/** Slider showing what a build-a-box app subscription costs, against a custom build with no monthly fee. */
export function BoxSavings() {
  const [fee, setFee] = useState(DEFAULT);
  const id = useId();
  const years = [1, 2, 3];

  return (
    <section className="border-t border-line">
      <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8 sm:py-20">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.1fr] lg:items-center lg:gap-16">
          <div>
            <p className="eyebrow">Build-a-box</p>
            <h2 className="mt-3 font-display text-4xl text-ink sm:text-5xl">
              Keep the <span className="italic text-signal">App Fee.</span>
            </h2>
            <p className="mt-4 max-w-md leading-relaxed text-muted">
              Most meal prep stores run their build-a-box through a Shopify app with a monthly bill. Mine is built
              into your site, so there’s nothing to pay each month.
            </p>
            <ul className="mt-6 space-y-2.5 text-sm text-ink/85">
              {["No monthly app subscription", "Designed to match your brand", "Yours to keep, built into your theme"].map(
                (line) => (
                  <li key={line} className="flex items-center gap-2.5">
                    <Check className="size-4 shrink-0 text-signal" aria-hidden />
                    {line}
                  </li>
                ),
              )}
            </ul>
          </div>

          <div className="relative overflow-hidden rounded-3xl border border-line bg-card p-6 sm:p-9">
            <div
              aria-hidden
              className="pointer-events-none absolute -top-24 -right-20 size-72 rounded-full bg-signal/15 blur-3xl"
            />
            <div id={id} className="relative flex items-baseline justify-end gap-4" aria-live="polite">
              <span className="font-display text-3xl text-ink tabular-nums">
                {gbp(fee)}
                <span className="font-sans text-base text-muted"> a month</span>
              </span>
            </div>
            <div className="relative mt-5">
              <input
                type="range"
                className="flat-range"
                aria-label="Your app’s monthly fee"
                aria-valuetext={`${gbp(fee)} a month`}
                value={fee}
                onChange={(event) => setFee(Number(event.target.value))}
                min={MIN}
                max={MAX}
                step={5}
                style={{ "--fill": `${((fee - MIN) / (MAX - MIN)) * 100}%` } as React.CSSProperties}
              />
            </div>
            <div className="relative mt-2 flex justify-between text-xs text-muted tabular-nums">
              <span>{gbp(MIN)}</span>
              <span>{gbp(MAX)}</span>
            </div>

            <div className="relative mt-8 border-t border-line pt-7">
              <p className="text-sm text-muted">With a custom build-a-box, you save</p>
              <p className="mt-1 font-display text-6xl text-ink tabular-nums sm:text-7xl" aria-live="polite">
                {gbp(fee * 12)}
                <span className="font-sans text-lg text-muted"> a year</span>
              </p>
              <dl className="mt-6 grid grid-cols-3 gap-3">
                {years.map((y) => (
                  <div key={y} className="rounded-2xl border border-line bg-paper/40 px-3 py-3">
                    <dt className="text-xs text-muted">{y === 1 ? "1 year" : `${y} years`}</dt>
                    <dd className="mt-1 font-medium text-ink tabular-nums">{gbp(fee * 12 * y)}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
