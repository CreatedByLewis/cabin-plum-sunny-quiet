import { seo, webPage, breadcrumbs, SITE_URL } from "@/lib/seo";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight, Check } from "lucide-react";
import { Panel } from "@/components/ui/panel";
import { pillClass } from "@/components/ui/pill";
import { cn } from "@/lib/utils";
import { projects } from "@/lib/content";

export const Route = createFileRoute("/work/")({
  head: () =>
    seo({
      title: "Web Design Portfolio & Ecommerce Case Studies | CreatedByLewis",
      description:
        "Web design portfolio from a North East web designer: websites that take orders and bookings for ZaNapoli, Tayū, The Macro Kitchen and more, with case studies.",
      path: "/work",
      schema: [
        webPage("/work", "Web design portfolio", undefined, "CollectionPage"),
        breadcrumbs([["Work", "/work"]]),
        {
          "@type": "ItemList",
          name: "CreatedByLewis case studies",
          itemListElement: projects.map((project, i) => ({
            "@type": "ListItem",
            position: i + 1,
            url: `${SITE_URL}/work/${project.slug}`,
            name: project.name,
          })),
        },
      ],
    }),
  component: Work,
});

const decks: Record<
  string,
  { headline: string; points: string[]; colour: string }
> = {
  "real-food-delivered": {
    headline: "Two Ways to Order From the Same Kitchen.",
    points: [
      "Build a box, or pick a calorie plan",
      "Local drops and a nationwide box",
      "The kitchen owns the ordering",
    ],
    colour: "#3a2115",
  },
  "jkitchen-cooks": {
    headline: "A Sunday Menu, Ordered Before Friday at Five.",
    points: [
      "This week’s plates, with calories",
      "Boxes from 6 to 15 meals",
      "A cutoff the page makes obvious",
    ],
    colour: "#3a2f20",
  },
  "the-farmers-box": {
    headline: "A Farm Box, Ordered on the Site.",
    points: [
      "Four sizes, contents follow the harvest",
      "Once, or every week",
      "Wednesday to Friday, by area",
    ],
    colour: "#1f4230",
  },
  "the-macro-kitchen": {
    headline: "The Whole Week, Ordered in One Go.",
    points: ["A new menu every week", "Macros on every dish", "Wednesday and Saturday drops"],
    colour: "#2f3d22",
  },
  zanapoli: {
    headline: "Two Pizza Restaurants, One Page.",
    points: [
      "Low Fell, with Monkseaton opening soon",
      "Book through DishCult in two taps",
      "Collection, delivery and gift cards",
    ],
    colour: "#142b3e",
  },
  tayu: {
    headline: "Four Ways In, One Tap Each.",
    points: [
      "Book, collect, delivery or a gift card",
      "This week’s offers up front",
      "Google, Tripadvisor and DishCult reviews",
    ],
    colour: "#2e1650",
  },
};

const shot = (slug: string, name: string) => `/work/sections/${slug}-${name}.webp`;

function Work() {
  return (
    <main className="pt-4">
      <Panel className="py-10 sm:py-16">
        <h1 className="max-w-3xl font-headline text-[2.5rem] leading-[1.05] font-medium tracking-tight text-white sm:text-[3.5rem]">
          Sites That Take the Order
        </h1>
        <p className="mt-4 max-w-xl text-[17px] leading-relaxed text-white/70">
          Six live sites, each built around what the business sells.
        </p>
      </Panel>
      {projects.map((project, i) => {
        const deck = decks[project.slug];
        if (!deck) return null;
        return (
          <section key={project.slug} className="pb-3 sm:pb-4">
            <div className="mx-auto max-w-[88rem] px-2 sm:px-3">
              <div
                className={cn(
                  "grid items-center gap-8 overflow-hidden rounded-[28px] px-5 py-8 sm:rounded-[36px] sm:px-10 sm:py-14 lg:gap-16 lg:px-16",
                  i % 2 === 1
                    ? "lg:grid-cols-[minmax(0,1fr)_minmax(0,1.35fr)]"
                    : "lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)]",
                )}
                style={{ background: deck.colour }}
              >
                <Link
                  to="/work/$slug"
                  params={{ slug: project.slug }}
                  aria-label={`View the ${project.name} case study`}
                  className={cn("group relative block pb-[7%]", i % 2 === 1 && "lg:order-2")}
                >
                  <img
                    src={shot(project.slug, "0")}
                    alt={project.imageAlt}
                    loading={i < 1 ? "eager" : "lazy"}
                    className="aspect-[16/10] w-[93%] rounded-xl object-cover object-left-top shadow-[0_24px_50px_-12px_rgb(0_0_0/0.55)] transition-transform duration-500 ease-[cubic-bezier(.2,.8,.2,1)] group-hover:-translate-y-1.5 sm:rounded-2xl"
                  />
                  <img
                    src={shot(project.slug, "p0")}
                    alt=""
                    loading="lazy"
                    className="absolute right-0 bottom-0 aspect-[360/779] w-[22%] rounded-[12px] object-cover object-top shadow-[0_20px_40px_rgb(0_0_0/0.5)] ring-4 ring-[#0d0d0f] transition-transform duration-500 ease-[cubic-bezier(.2,.8,.2,1)] group-hover:-translate-y-4 sm:rounded-[20px] sm:ring-6"
                  />
                </Link>
                <div>
                  <p className="text-[15px] font-medium text-white/80">{project.name}</p>
                  <h2 className="mt-2 max-w-md font-headline text-[1.75rem] leading-[1.1] font-medium tracking-tight text-white sm:text-[2.5rem]">
                    {deck.headline}
                  </h2>
                  <p className="mt-4 max-w-md text-[15px] leading-relaxed text-white/80">{project.result}</p>
                  <ul className="mt-5 grid gap-2 text-[15px] text-white max-sm:hidden">
                    {deck.points.map((point) => (
                      <li key={point} className="flex items-start gap-2.5">
                        <Check className="mt-1 size-4 shrink-0 text-white/70" aria-hidden />
                        {point}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-7 flex flex-wrap items-center gap-2">
                    <Link to="/work/$slug" params={{ slug: project.slug }} className={pillClass("light")}>
                      See how it works
                    </Link>
                    {project.status === "in-progress" ? (
                      <span className="px-3 text-[15px] text-white/80">{project.soonLabel ?? "In the works"}</span>
                    ) : (
                      <a
                        href={project.url}
                        target="_blank"
                        rel="noreferrer"
                        className={cn(pillClass("dark"), "bg-black/30 hover:bg-black/45")}
                      >
                        Live site
                        <ArrowUpRight aria-hidden />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </section>
        );
      })}
    </main>
  );
}
