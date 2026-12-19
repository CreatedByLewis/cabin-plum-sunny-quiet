import { createFileRoute } from "@tanstack/react-router";
import { Check } from "lucide-react";
import { WebsiteCheckForm } from "@/components/website-check-form";
import { breadcrumbs, seo, webPage } from "@/lib/seo";

type CheckSearch = { website?: string };

export const Route = createFileRoute("/website-check")({
  validateSearch: (search: Record<string, unknown>): CheckSearch => {
    const website = typeof search.website === "string" ? search.website.slice(0, 200) : undefined;
    return website ? { website } : {};
  },
  head: () =>
    seo({
      title: "Free Website Check by a Web Designer | CreatedByLewis",
      description:
        "Get your website reviewed by a web designer. Lewis checks the design and ease of use, speed on a phone and SEO, then emails you a full written review. Free.",
      path: "/website-check",
      schema: [
        webPage("/website-check", "Free website check"),
        breadcrumbs([["Free website check", "/website-check"]]),
      ],
    }),
  component: WebsiteCheckPage,
});

const LOOK_AT = [
  "How quickly it loads on a phone",
  "What Google sees, and what it’s missing",
  "How easy it is to order, book or get in touch",
  "The two or three changes that would help most",
];

function WebsiteCheckPage() {
  const { website } = Route.useSearch();
  return (
    <main className="py-6 sm:py-10">
      <div className="mx-auto max-w-[88rem] px-2 sm:px-3">
        <div className="rounded-[28px] bg-[#19191c] px-5 py-10 sm:rounded-[36px] sm:px-10 sm:py-16 lg:px-16">
          {/* On a phone the questions come straight after the intro; on a desktop they sit to the right */}
          <div className="mx-auto grid max-w-6xl grid-cols-[minmax(0,1fr)] items-start gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,30rem)] lg:gap-x-16 lg:gap-y-0">
            <div className="lg:col-start-1 lg:row-start-1">
              <p className="flex items-center gap-2.5 text-sm text-white/60">
                <span className="size-2 rounded-full bg-signal" aria-hidden />
                Free website check
              </p>
              <h1 className="mt-4 font-headline text-[2.5rem] leading-[1.05] font-medium tracking-tight text-white sm:text-[3.25rem]">
                Claim Your Free Website Check
              </h1>
              <p className="mt-5 max-w-xl text-[17px] leading-relaxed text-white/70">
                I review it myself, going through your site the way a customer would, then email you a full written
                report within 48 hours: what’s working and what to fix first. Free, with no obligation.
              </p>
            </div>

            <div className="lg:sticky lg:top-28 lg:col-start-2 lg:row-span-2 lg:row-start-1">
              <WebsiteCheckForm initialWebsite={website ?? ""} />
              <p className="mt-4 px-2 text-center text-sm text-white/50">Seven quick questions. Notes within 48 hours.</p>
            </div>

            <div className="lg:col-start-1 lg:row-start-2 lg:pt-8">
              <div className="flex items-center gap-4">
                <img
                  src="/lewis.jpg"
                  alt="Lewis Stratford"
                  width={1260}
                  height={1575}
                  className="size-14 shrink-0 rounded-full object-cover object-[center_18%]"
                />
                <p className="text-sm text-white/70">
                  <span className="block font-medium text-white">Lewis Stratford</span>
                  Web designer, North East
                </p>
              </div>

              <p className="mt-8 text-sm text-white/60">What I look at</p>
              <ul className="mt-3 space-y-2.5 text-[15px] text-white/80">
                {LOOK_AT.map((line) => (
                  <li key={line} className="flex gap-2.5">
                    <Check className="mt-0.5 size-4 shrink-0 text-signal" aria-hidden />
                    {line}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
