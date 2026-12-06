import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { TRUSTPILOT_URL, testimonials, type Testimonial } from "@/lib/testimonials";
import { GlassFill } from "@/components/ui/glass-fill";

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

/** Reviews longer than this are shown cut short, with a fade and a button to read the rest. */
const CLAMP_CHARS = 300;

function Review({ item, firstLineBold }: { item: Testimonial; firstLineBold: boolean }) {
  const long = item.body.join(" ").length > CLAMP_CHARS;
  const [open, setOpen] = useState(false);
  const clamped = long && !open;
  const initials = item.name
    .split(" ")
    .map((w) => w[0])
    .join("")
    .slice(0, 2);
  const id = `review-${item.date}-${initials}`;

  return (
    <figure className="lift relative flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-card p-7 sm:p-9">
      <div
        aria-hidden
        className="pointer-events-none absolute -right-24 -bottom-24 size-72 rounded-full bg-signal/10 blur-3xl"
      />

      <div className="relative flex flex-wrap items-center justify-between gap-3">
        <Stars rating={item.rating} />
        <time dateTime={item.date} className="text-xs text-muted">
          {item.dateLabel}
        </time>
      </div>

      <h3 className="relative mt-6 font-display text-2xl leading-tight text-ink sm:text-[1.75rem]">
        {item.title}
      </h3>

      <blockquote
        id={id}
        className={
          "review-body relative mt-4 space-y-4 overflow-hidden text-[15px] leading-relaxed text-muted " +
          (long ? (clamped ? "h-[11.5rem] [mask-image:linear-gradient(180deg,#000_55%,transparent)]" : "h-auto") : "")
        }
      >
        {item.body.map((para, i) =>
          // The first line of James's review repeats his title in bold, as he wrote it.
          i === 0 && firstLineBold ? (
            <p key={i} className="font-medium text-ink">
              {para}
            </p>
          ) : (
            <p key={i}>{para}</p>
          ),
        )}
      </blockquote>

      {long ? (
        <button
          type="button"
          aria-expanded={open}
          aria-controls={id}
          onClick={() => setOpen((v) => !v)}
          className="relative mt-3 inline-flex min-h-11 items-center gap-2 self-start text-sm font-medium text-ink underline decoration-signal decoration-2 underline-offset-4 transition-colors hover:text-signal"
        >
          {open ? "Show less" : "Read the full review"}
        </button>
      ) : null}

      <div className="min-h-6 flex-1" aria-hidden />
      <figcaption className="relative flex items-center gap-3 border-t border-line pt-5 text-sm">
        <span
          aria-hidden
          className="grid size-10 shrink-0 place-items-center rounded-full bg-signal/15 font-medium text-ink"
        >
          {initials}
        </span>
        <span className="min-w-0">
          <span className="block font-medium text-ink">{item.name}</span>
          <span className="block text-muted">
            {item.business ? `${item.business} · ` : ""}Review on Trustpilot
          </span>
        </span>
      </figcaption>
    </figure>
  );
}

export function Testimonials() {
  if (testimonials.length === 0) return null;
  const allFive = testimonials.every((t) => t.rating === 5);
  return (
    <section className="border-t border-line">
      <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8 sm:py-20">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="eyebrow">From clients</p>
            <h2 className="mt-3 font-display text-4xl text-ink sm:text-5xl">In Their Words</h2>
          </div>
          <a
            href={TRUSTPILOT_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex min-h-11 items-center gap-3 rounded-full glass-btn px-5 py-2.5 text-sm"
          >
            <GlassFill />
            <TrustpilotMark />
            <span className="h-4 w-px bg-line" aria-hidden />
            <span className="text-muted">
              {testimonials.length} {testimonials.length === 1 ? "review" : "reviews"}
              {allFive ? ", all 5 stars" : ""}
            </span>
            <span
              aria-hidden
              className="text-muted transition-transform group-hover:translate-x-0.5"
            >
              ↗
            </span>
          </a>
        </div>

        <ReviewCarousel />

        <a
          href={TRUSTPILOT_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="group mt-4 flex flex-col gap-4 rounded-2xl border border-dashed border-line p-7 transition-colors hover:border-ink/40 sm:flex-row sm:items-center sm:justify-between sm:px-9 sm:py-7"
        >
          <span className="flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-5">
            <TrustpilotMark className="text-lg" />
            <span className="font-display text-xl leading-snug text-ink sm:text-2xl">
              Worked with me? I’d love to hear how it went.
            </span>
          </span>
          <span className="inline-flex shrink-0 items-center gap-2 text-sm font-medium text-ink">
            Read or leave a review
            <span aria-hidden className="transition-transform group-hover:translate-x-0.5">
              ↗
            </span>
          </span>
        </a>
      </div>
    </section>
  );
}

function ReviewCarousel() {
  const track = useRef<HTMLUListElement>(null);
  const [active, setActive] = useState(0);
  const [edges, setEdges] = useState({ start: true, end: false });

  const update = useCallback(() => {
    const el = track.current;
    if (!el) return;
    const items = Array.from(el.children) as HTMLElement[];
    const left = el.scrollLeft;
    let best = 0;
    items.forEach((item, i) => {
      if (Math.abs(item.offsetLeft - el.offsetLeft - left) < Math.abs(items[best].offsetLeft - el.offsetLeft - left)) best = i;
    });
    setActive(best);
    setEdges({ start: left < 8, end: left + el.clientWidth >= el.scrollWidth - 8 });
  }, []);

  useEffect(() => {
    update();
    window.addEventListener("resize", update);
    // Scroll snap events: move the dots while the swipe is still in progress
    const el = track.current;
    const onSnapping = (event: Event) => {
      const target = (event as Event & { snapTargetInline?: Element | null }).snapTargetInline;
      if (!el || !target) return;
      const i = Array.from(el.children).indexOf(target);
      if (i >= 0) setActive(i);
    };
    el?.addEventListener("scrollsnapchanging", onSnapping);
    return () => {
      window.removeEventListener("resize", update);
      el?.removeEventListener("scrollsnapchanging", onSnapping);
    };
  }, [update]);

  const goTo = (i: number) => {
    const el = track.current;
    const item = el?.children[i] as HTMLElement | undefined;
    if (!el || !item) return;
    el.scrollTo({ left: item.offsetLeft - el.offsetLeft, behavior: "smooth" });
  };

  return (
    <div className="mt-10" role="region" aria-roledescription="carousel" aria-label="Client reviews">
      <ul
        ref={track}
        onScroll={update}
        className="-mx-5 flex snap-x snap-mandatory scroll-px-5 gap-4 overflow-x-auto px-5 pb-2 [scrollbar-width:none] sm:-mx-8 sm:scroll-px-8 sm:px-8 [&::-webkit-scrollbar]:hidden"
      >
        {testimonials.map((item, i) => (
          <li
            key={`${item.name}-${item.date}`}
            aria-roledescription="slide"
            aria-label={`${i + 1} of ${testimonials.length}`}
            className="review-slide w-[86%] shrink-0 snap-start sm:w-[70%] md:w-[calc(50%-0.5rem)]"
          >
            <Review item={item} firstLineBold={i === 0} />
          </li>
        ))}
      </ul>

      <div className="mt-5 flex items-center justify-between gap-4">
        <div className="flex items-center gap-2" role="tablist" aria-label="Choose a review">
          {testimonials.map((item, i) => (
            <button
              key={item.name + item.date}
              type="button"
              role="tab"
              aria-selected={i === active}
              aria-label={`Review ${i + 1}, ${item.name}`}
              onClick={() => goTo(i)}
              className="grid h-11 min-w-6 place-items-center"
            >
              <span
                className={
                  "block h-2 rounded-full transition-all duration-300 " +
                  (i === active ? "w-6 bg-signal" : "w-2 bg-ink/25 hover:bg-ink/50")
                }
              />
            </button>
          ))}
        </div>
        <div className="flex gap-2">
          <button
            type="button"
            aria-label="Previous review"
            disabled={edges.start}
            onClick={() => goTo(Math.max(0, active - 1))}
            className="glass-btn inline-flex size-11 items-center justify-center rounded-full"
          >
            <GlassFill />
            <ArrowLeft className="size-4" aria-hidden />
          </button>
          <button
            type="button"
            aria-label="Next review"
            disabled={edges.end}
            onClick={() => goTo(Math.min(testimonials.length - 1, active + 1))}
            className="glass-btn inline-flex size-11 items-center justify-center rounded-full"
          >
            <GlassFill />
            <ArrowRight className="size-4" aria-hidden />
          </button>
        </div>
      </div>
    </div>
  );
}
