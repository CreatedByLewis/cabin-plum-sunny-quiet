import { seo } from "@/lib/seo";
import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { Panel } from "@/components/ui/panel";

export const Route = createFileRoute("/$")({
  head: () => seo({ title: "Page not found | CreatedByLewis", description: "That Page Isn’t Here. Head back to CreatedByLewis to see the work and packages.", path: "/404", noindex: true }),
  // Throwing here makes the server answer 404 rather than 200, so search engines drop the address
  loader: () => {
    throw notFound();
  },
  component: Missing,
  notFoundComponent: Missing,
});

const ways = [
  { to: "/work", title: "The Work", body: "Six live sites, and how each one takes orders." },
  { to: "/packages", title: "The Packages", body: "What’s in each one and where the prices start." },
  { to: "/website-check", title: "Free Website Check", body: "I’ll look at your site and tell you what to fix." },
] as const;

function Missing() {
  return (
    <main className="pt-4">
      <Panel>
        <h1 className="max-w-2xl font-headline text-[2.5rem] leading-[1.05] font-medium tracking-tight text-white sm:text-[3.25rem]">
          That Page Isn’t Here
        </h1>
        <p className="mt-4 max-w-md text-[17px] leading-relaxed text-white/70">
          The link may be old, or the page has moved. One of these is probably what you were after.
        </p>
        <ul className="mt-10 grid gap-3 md:grid-cols-3">
          {ways.map((way) => (
            <li key={way.to}>
              <Link
                to={way.to}
                className="group flex h-full flex-col rounded-[22px] bg-[#232327] p-6 transition-colors duration-200 hover:bg-[#3a3272]"
              >
                <span className="flex items-center justify-between font-headline text-xl font-medium text-white">
                  {way.title}
                  <ArrowUpRight className="size-5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden />
                </span>
                <span className="mt-2 text-[15px] leading-relaxed text-white/65 group-hover:text-white/85">{way.body}</span>
              </Link>
            </li>
          ))}
        </ul>
      </Panel>
    </main>
  );
}
