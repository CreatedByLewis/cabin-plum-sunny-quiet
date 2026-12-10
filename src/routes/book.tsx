import { createFileRoute } from "@tanstack/react-router";
import { Check } from "lucide-react";
import { BookingCalendar } from "@/components/booking-calendar";
import { breadcrumbs, seo, webPage } from "@/lib/seo";

export const Route = createFileRoute("/book")({
  head: () =>
    seo({
      title: "Book a Free Website Consultation | CreatedByLewis",
      description:
        "Book a free 30-minute call with CreatedByLewis. Pick a lunchtime or evening that suits you and Lewis will ring you. Nothing to pay.",
      path: "/book",
      schema: [webPage("/book", "Book a free website consultation", undefined, "ContactPage"), breadcrumbs([["Book", "/book"]])],
    }),
  component: BookPage,
});

const COVER = [
  "What you sell and how people order now",
  "Which package fits, or whether you need one at all",
  "Rough cost and how long it would take",
];

function BookPage() {
  return (
    <main className="py-6 sm:py-10">
      <div className="mx-auto max-w-[88rem] px-2 sm:px-3">
        <div className="rounded-[28px] bg-[#19191c] px-5 py-10 sm:rounded-[36px] sm:px-10 sm:py-16 lg:px-16">
          <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[minmax(0,22rem)_minmax(0,1fr)] lg:gap-16">
            <div>
              <p className="flex items-center gap-2.5 text-sm text-white/60">
                <span className="size-2 rounded-full bg-signal" aria-hidden />
                Free consultation
              </p>
              <h1 className="mt-4 font-headline text-[2.5rem] leading-[1.05] font-medium tracking-tight text-white sm:text-[3.25rem]">
                Book a call with me
              </h1>
              <p className="mt-5 text-[17px] leading-relaxed text-white/70">
                A 30-minute phone call about your business and whether a new site would help. No package to pick, no
                deposit and nothing to pay.
              </p>

              <div className="mt-7 flex items-center gap-4">
                <img
                  src="/lewis.jpg"
                  alt="Lewis Stratford"
                  width={1260}
                  height={1575}
                  className="size-14 shrink-0 rounded-full object-cover object-[center_18%]"
                />
                <p className="text-sm text-white/70">
                  <span className="block font-medium text-white">Lewis Stratford</span>
                  You talk to me, the person who builds it.
                </p>
              </div>

              <p className="mt-8 text-sm text-white/60">What we’ll cover</p>
              <ul className="mt-3 space-y-2.5 text-[15px] text-white/80">
                {COVER.map((line) => (
                  <li key={line} className="flex gap-2.5">
                    <Check className="mt-0.5 size-4 shrink-0 text-signal" aria-hidden />
                    {line}
                  </li>
                ))}
              </ul>

              <p className="mt-8 border-t border-white/10 pt-6 text-sm leading-relaxed text-white/60">
                Rather talk now? Ring{" "}
                <a href="tel:+447484686442" className="font-medium text-white underline decoration-white/30 underline-offset-4">
                  07484 686442
                </a>{" "}
                or email{" "}
                <a href="mailto:hello@createdbylewis.com" className="font-medium text-white underline decoration-white/30 underline-offset-4">
                  hello@createdbylewis.com
                </a>
                .
              </p>
            </div>

            <BookingCalendar />
          </div>
        </div>
      </div>
    </main>
  );
}
