import { Link } from "@tanstack/react-router";
import { ArrowUpRight, ChevronDown } from "lucide-react";
import { useId, useRef, useState } from "react";
import { TRUSTPILOT_URL, testimonials, type Testimonial } from "@/lib/testimonials";
import { pillClass } from "@/components/ui/pill";
import { projects } from "@/lib/content";
import { cn } from "@/lib/utils";

const TP_GREEN = "#00b67a";

export function Stars({ rating, size = 22 }: { rating: number; size?: number }) {
  return (
    <span className="flex gap-[3px]" role="img" aria-label={`Rated ${rating} out of 5 stars`}>
      {Array.from({ length: 5 }, (_, i) => (
        <span
          key={i}
          className="grid place-items-center"
          style={{
            width: size,
            height: size,
            background: i < rating ? TP_GREEN : "var(--color-line)",
          }}
        >
          <svg viewBox="0 0 24 24" width={size * 0.68} height={size * 0.68} aria-hidden>
            <path
              fill="#fff"
              d="M12 2.5l2.9 6.6 7.1.6-5.4 4.7 1.6 7-6.2-3.7-6.2 3.7 1.6-7L2 9.7l7.1-.6z"
            />
          </svg>
        </span>
      ))}
    </span>
  );
}

export function TrustpilotMark({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-1.5 font-medium text-ink ${className}`}>
      <svg viewBox="0 0 24 24" className="size-[1.1em]" aria-hidden>
        <path
          fill={TP_GREEN}
          d="M12 1.5l3.1 7.2 7.8.7-5.9 5.1 1.8 7.7L12 18.1l-6.8 4.1 1.8-7.7-5.9-5.1 7.8-.7z"
        />
      </svg>
      Trustpilot
    </span>
  );
}

/**
 * Reviews. One review is read at a time, at a size worth reading: a line lifted from it as the
 * headline, then the review exactly as written. The reviewers sit alongside as a list to pick
 * from, under the Trustpilot score, so the proof (who, how many, how many stars) is always in view.
 */
export function Testimonials() {
  const [index, setIndex] = useState(0);
  const [full, setFull] = useState(false);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const base = useId();
  if (testimonials.length === 0) return null;

  const count = testimonials.length;
  const average = testimonials.reduce((sum, t) => sum + t.rating, 0) / count;
  const item = testimonials[index];
  const project = item.project ? projects.find((p) => p.slug === item.project) : undefined;
  // The headline is a sentence from the review; the body is everything, word for word.
  const headline = item.excerpt ?? item.body[0];
  const long = item.body.join(" ").length > 420;
  // A one-paragraph review with no separate excerpt is already shown whole as the headline.
  const repeats = !item.excerpt && item.body.length === 1;

  const pick = (i: number) => {
    const next = (i + count) % count;
    setIndex(next);
    setFull(false);
    tabs.current[next]?.focus();
  };
  const onKey = (event: React.KeyboardEvent) => {
    if (event.key === "ArrowDown" || event.key === "ArrowRight") {
      event.preventDefault();
      pick(index + 1);
    } else if (event.key === "ArrowUp" || event.key === "ArrowLeft") {
      event.preventDefault();
      pick(index - 1);
    }
  };

  return (
    <section className="py-6 sm:py-10">
      <div className="mx-auto max-w-[88rem] px-2 sm:px-3">
        <div className="rounded-[28px] bg-[#19191c] px-5 py-12 sm:rounded-[36px] sm:px-10 sm:py-20 lg:px-16">
          <div className="mx-auto grid max-w-6xl grid-cols-[minmax(0,1fr)] gap-10 lg:grid-cols-[19rem_minmax(0,1fr)] lg:gap-20">
            {/* Score and the list of reviewers */}
            <div className="min-w-0">
              <p className="flex items-center gap-2.5 text-sm text-white/60">
                <span className="size-2 rounded-full bg-[#00b67a]" aria-hidden />
                Client reviews
              </p>
              <div className="mt-5 flex items-end gap-4">
                <p className="font-headline text-7xl leading-none font-medium tracking-tight text-white tabular-nums">
                  {average.toFixed(1)}
                </p>
                <div className="pb-1.5">
                  <Stars rating={Math.round(average)} size={22} />
                  <p className="mt-2 text-sm text-white/60">
                    {count} {count === 1 ? "review" : "reviews"} on{" "}
                    <TrustpilotMark className="text-sm !text-white" />
                  </p>
                </div>
              </div>

              <div
                role="tablist"
                aria-label="Choose a review"
                aria-orientation="vertical"
                onKeyDown={onKey}
                className="-mx-5 mt-8 flex gap-2 overflow-x-auto px-5 pb-1 [scrollbar-width:none] lg:mx-0 lg:flex-col lg:gap-1 lg:overflow-visible lg:px-0 [&::-webkit-scrollbar]:hidden"
              >
                {testimonials.map((t, i) => {
                  const on = i === index;
                  return (
                    <button
                      key={t.name + t.date}
                      ref={(el) => {
                        tabs.current[i] = el;
                      }}
                      type="button"
                      role="tab"
                      id={`${base}-tab-${i}`}
                      aria-selected={on}
                      aria-controls={`${base}-panel`}
                      tabIndex={on ? 0 : -1}
                      onClick={() => pick(i)}
                      className={cn(
                        "flex shrink-0 items-center gap-3 rounded-2xl px-4 py-3 text-left transition-colors duration-150 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-signal lg:w-full",
                        on ? "bg-white text-[#1f1f1f]" : "bg-[#262626] text-white hover:bg-[#303030] lg:bg-transparent",
                      )}
                    >
                      <span
                        aria-hidden
                        className={cn(
                          "grid size-9 shrink-0 place-items-center rounded-full text-xs font-semibold",
                          on ? "bg-[#1f1f1f] text-white" : "bg-white/10 text-white",
                        )}
                      >
                        {initials(t.name)}
                      </span>
                      <span className="min-w-0">
                        <span className="block text-[15px] font-medium whitespace-nowrap">{t.name}</span>
                        <span className={cn("block text-xs whitespace-nowrap", on ? "text-black/55" : "text-white/50")}>
                          {t.business && t.business !== t.name ? t.business : t.dateLabel}
                        </span>
                      </span>
                    </button>
                  );
                })}
              </div>

              <a
                href={TRUSTPILOT_URL}
                target="_blank"
                rel="noopener noreferrer"
                className={cn(pillClass("dark"), "group mt-8 hidden lg:inline-flex")}
              >
                See them on Trustpilot
                <ArrowUpRight className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden />
              </a>
            </div>

            {/* The review being read */}
            <figure
              key={index}
              id={`${base}-panel`}
              role="tabpanel"
              aria-labelledby={`${base}-tab-${index}`}
              className="review-in min-w-0"
            >
              <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
                <Stars rating={item.rating} size={24} />
                <p className="text-sm text-white/50">
                  <time dateTime={item.date}>{item.dateLabel}</time>
                </p>
              </div>
              <blockquote>
                <p className="mt-6 font-headline text-[1.7rem] leading-[1.18] font-medium tracking-tight text-balance text-white sm:text-[2.5rem]">
                  “{headline}”
                </p>
                <div className="mt-8 border-t border-white/10 pt-7">
                  <p className="text-[15px] font-medium text-white">{item.title}</p>
                  {repeats ? null : (
                  <div
                    id={`${base}-body`}
                    className={cn("relative mt-3 max-w-2xl space-y-3.5 text-[15px] leading-relaxed text-white/70", long && !full && "max-h-40 overflow-hidden")}
                  >
                    {item.body.map((paragraph) => (
                      <p key={paragraph}>{paragraph}</p>
                    ))}
                    {long && !full ? (
                      <span aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#19191c] to-transparent" />
                    ) : null}
                  </div>
                  )}
                  {long ? (
                    <button
                      type="button"
                      aria-expanded={full}
                      aria-controls={`${base}-body`}
                      onClick={() => setFull((v) => !v)}
                      className="mt-3 inline-flex min-h-11 items-center gap-1.5 text-sm font-medium text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-signal"
                    >
                      {full ? "Show less" : "Read the full review"}
                      <ChevronDown className={cn("size-4 transition-transform duration-200", full && "rotate-180")} aria-hidden />
                    </button>
                  ) : null}
                </div>
              </blockquote>
              <figcaption className="mt-6 flex flex-wrap items-center justify-between gap-x-6 gap-y-4 border-t border-white/10 pt-6">
                <span className="flex items-center gap-3">
                  <span aria-hidden className="grid size-11 place-items-center rounded-full bg-white/10 text-sm font-semibold text-white">
                    {initials(item.name)}
                  </span>
                  <span>
                    <span className="block font-medium text-white">{item.name}</span>
                    <span className="block text-sm text-white/55">
                      {item.business && item.business !== item.name ? `${item.business} · ` : ""}Review on Trustpilot
                    </span>
                  </span>
                </span>
                {project ? (
                  <Link
                    to="/work/$slug"
                    params={{ slug: project.slug }}
                    className={cn(pillClass("dark"), "group")}
                  >
                    See the {project.name.replace(/^The /, "")} site
                    <ArrowUpRight className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden />
                  </Link>
                ) : null}
              </figcaption>
            </figure>
          </div>

          <a
            href={TRUSTPILOT_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="group mx-auto mt-12 flex max-w-6xl flex-col gap-3 border-t border-white/10 pt-7 text-white/60 transition-colors hover:text-white sm:mt-16 sm:flex-row sm:items-center sm:justify-between"
          >
            <span>Worked with me? I’d love to hear how it went.</span>
            <span className="inline-flex items-center gap-1.5 text-sm font-medium text-white">
              Read or leave a review on Trustpilot
              <ArrowUpRight className="size-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden />
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}

function initials(name: string) {
  return name
    .split(" ")
    .map((w) => w[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}
