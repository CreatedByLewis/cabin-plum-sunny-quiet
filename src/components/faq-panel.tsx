import { Plus } from "lucide-react";
import { Panel, panelHeading } from "@/components/ui/panel";
import { faqs } from "@/lib/content";

/** The questions, the same on the home page and the Packages page. */
export function FaqPanel() {
  return (
    <Panel>
      <div className="grid gap-10 lg:grid-cols-[19rem_minmax(0,1fr)] lg:gap-20">
        <div>
          <h2 className={panelHeading}>Questions</h2>
          <p className="mt-4 text-[15px] leading-relaxed text-white/60">
            Anything else, ask me on a call. It’s free and there’s nothing to sign.
          </p>
        </div>
        <div className="divide-y divide-white/10 border-y border-white/10">
          {faqs.map((faq) => (
            <details key={faq.q} className="faq group">
              <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-4 py-3 font-headline text-lg font-medium text-white focus-visible:outline-2 focus-visible:outline-signal [&::-webkit-details-marker]:hidden">
                {faq.q}
                <span className="grid size-9 shrink-0 place-items-center rounded-full bg-[#262626] text-white transition-[rotate,background-color] duration-300 group-open:rotate-45 group-open:bg-signal">
                  <Plus className="size-4" aria-hidden />
                </span>
              </summary>
              <p className="max-w-2xl pb-6 text-[15px] leading-relaxed text-white/65">{faq.a}</p>
            </details>
          ))}
        </div>
      </div>
    </Panel>
  );
}
