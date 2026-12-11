import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { clientLogos } from "@/components/client-logos";
import { showcase } from "@/components/showcase/data";
import { pillClass } from "@/components/ui/pill";
import { projects, type Project } from "@/lib/content";
import { cn } from "@/lib/utils";

/**
 * Home-page work section: one dark panel, two staggered columns of large tiles.
 * A tile rests on a brand cover (logo, with the site's hero and phone view under it).
 * Opened (hover with a mouse, or mid-screen on a phone) the cover blurs away at once and
 * a camera starts on the whole board, dives into one page, then whips from page to page.
 */

/** How many page sections and phone screens each site has in /public/work/sections. */
const BOARD: Record<string, { pages: number; phones: number }> = {
  zanapoli: { pages: 5, phones: 2 },
  tayu: { pages: 4, phones: 2 },
  "the-macro-kitchen": { pages: 4, phones: 2 },
  "jkitchen-cooks": { pages: 4, phones: 1 },
  "real-food-delivered": { pages: 6, phones: 2 },
  "the-farmers-box": { pages: 6, phones: 1 },
};
/** The sites shown on the home page, in order. The rest live on the Work page. */
const FEATURED = ["zanapoli", "tayu", "the-macro-kitchen", "the-farmers-box"];
const featured = FEATURED.map((slug) => projects.find((p) => p.slug === slug)).filter(
  (p): p is Project => Boolean(p),
);
const shot = (slug: string, name: string | number) => `/work/sections/${slug}-${name}.webp`;

export function WorkGrid() {
  return (
    <div className="mx-auto max-w-[88rem] px-2 sm:px-3">
      <div className="rounded-[28px] bg-[linear-gradient(180deg,#19191c_0%,#19191c_55%,#211a2e_100%)] px-5 pt-14 pb-14 sm:rounded-[36px] sm:px-10 sm:pt-20 sm:pb-20 lg:px-16">
        <div className="mx-auto max-w-6xl">
          <p className="flex items-center gap-2.5 text-sm text-white/60">
            <span className="size-2 rounded-full bg-signal" aria-hidden />
            Selected work
          </p>
          <h2 className="mt-4 max-w-xl font-headline text-[2rem] leading-[1.08] font-medium tracking-tight text-white sm:text-[2.75rem]">
            Sites built to take orders, bookings and boxes
          </h2>

          <ul className="mt-12 grid gap-x-10 gap-y-14 sm:mt-16 md:grid-cols-2 md:gap-y-20 lg:gap-x-24">
            {featured.map((project, i) => (
              <li key={project.slug} className={cn(i % 2 === 1 && "md:translate-y-28")}>
                <WorkTile project={project} />
              </li>
            ))}
          </ul>

          <div className="mt-14 flex justify-center md:mt-44">
            <Link to="/work" className={cn(pillClass("light"), "group")}>
              See all work
              <ArrowUpRight
                className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden
              />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

function WorkTile({ project }: { project: Project }) {
  const { slug } = project;
  const entry = showcase[slug];
  const logo = clientLogos[slug];
  const board = BOARD[slug];
  const tile = useRef<HTMLDivElement>(null);
  const dot = useRef<HTMLSpanElement>(null);
  const [seen, setSeen] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const el = tile.current;
    if (!el) return;
    // rise in once (and only then load the board's images)
    const enter = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setSeen(true);
          enter.disconnect();
        }
      },
      { rootMargin: "0px 0px -10% 0px" },
    );
    enter.observe(el);
    // without a mouse there is no hover: open while the tile sits mid-screen
    let middle: IntersectionObserver | undefined;
    if (window.matchMedia("(hover: none)").matches) {
      middle = new IntersectionObserver(([e]) => setOpen(e.isIntersecting), {
        rootMargin: "-38% 0px -38% 0px",
      });
      middle.observe(el);
    }
    return () => {
      enter.disconnect();
      middle?.disconnect();
    };
  }, []);

  const follow = (event: React.PointerEvent) => {
    if (event.pointerType !== "mouse" || !tile.current || !dot.current) return;
    const box = tile.current.getBoundingClientRect();
    dot.current.style.translate = `${event.clientX - box.left}px ${event.clientY - box.top}px`;
  };

  const built = project.specs.find((s) => s.label === "Built on")?.value;
  const tags = [project.role, built].filter(Boolean) as string[];
  const cover = entry?.colours[0] ?? "#1f1f22";
  const pages = board ? Array.from({ length: board.pages }, (_, i) => i) : [];
  const phones = board ? Array.from({ length: board.phones }, (_, i) => i) : [];

  return (
    <Link
      to="/work/$slug"
      params={{ slug }}
      className={cn(
        "group block rounded-[22px] transition-[opacity,translate] duration-700 ease-out focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-signal motion-reduce:transition-none",
        seen ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0",
      )}
    >
      <div
        ref={tile}
        data-open={open || undefined}
        onPointerMove={follow}
        onPointerEnter={(e) => e.pointerType === "mouse" && setOpen(true)}
        onPointerLeave={(e) => e.pointerType === "mouse" && setOpen(false)}
        className="work-tile relative aspect-[1/1] overflow-hidden rounded-[22px] bg-[#0d0d0f]"
      >
        {/* The board: real pages and phone screens, with a camera drifting across them */}
        {seen && board ? (
          <div aria-hidden className="work-board absolute top-0 left-0 flex w-[250%] origin-top-left items-start gap-[1.2%] p-[1.6%]">
            <div className="flex w-[41%] flex-col gap-[3%]">
              {pages
                .filter((i) => i % 2 === 0)
                .map((i) => (
                  <img key={i} src={shot(slug, i)} alt="" loading="lazy" className="work-card aspect-[16/10] w-full" />
                ))}
            </div>
            <div className="mt-[6%] flex w-[15%] flex-col gap-[6%]">
              {phones.map((i) => (
                <img
                  key={i}
                  src={shot(slug, `p${i}`)}
                  alt=""
                  loading="lazy"
                  className="work-card work-card-phone aspect-[360/779] w-full"
                />
              ))}
            </div>
            <div className="mt-[10%] flex w-[41%] flex-col gap-[3%]">
              {pages
                .filter((i) => i % 2 === 1)
                .map((i) => (
                  <img key={i} src={shot(slug, i)} alt="" loading="lazy" className="work-card aspect-[16/10] w-full" />
                ))}
            </div>
          </div>
        ) : null}

        {/* The cover: logo over the brand colour, the homepage and phone view beneath */}
        <div className="work-tile-cover absolute inset-0 overflow-hidden" style={{ background: cover }}>
          <div className="absolute inset-x-0 top-0 grid h-[30%] place-items-center">
            {logo ? (
              <span
                className="block h-[38%] max-w-[62%] text-white [&>svg]:h-full [&>svg]:w-auto [&>svg]:max-w-full"
                dangerouslySetInnerHTML={{ __html: logo.svg }}
              />
            ) : (
              <span className="font-headline text-3xl font-medium text-white">{project.name}</span>
            )}
          </div>
          <img
            src={board ? shot(slug, 0) : project.image}
            alt={project.imageAlt}
            loading="lazy"
            className="absolute top-[30%] left-[7%] aspect-[16/10] w-[86%] max-w-none rounded-[3.2cqw] object-cover object-left-top shadow-[0_18px_50px_rgb(0_0_0/0.45)] ring-1 ring-white/10"
          />
          {board ? (
            <img
              src={shot(slug, "p0")}
              alt=""
              loading="lazy"
              className="absolute top-[42%] right-[4%] aspect-[360/779] w-[21%] rounded-[3cqw] object-cover object-top shadow-[0_18px_40px_rgb(0_0_0/0.55)] ring-[0.6cqw] ring-[#0d0d0f]"
            />
          ) : null}
        </div>

        <ul className="absolute right-3 bottom-3 flex flex-wrap justify-end gap-1.5" aria-label="Work done">
          {tags.map((tag) => (
            <li
              key={tag}
              className="rounded-full bg-black/55 px-3 py-1.5 text-[11px] font-medium text-white/90 backdrop-blur-md"
            >
              {tag}
            </li>
          ))}
        </ul>
        <span
          ref={dot}
          aria-hidden
          className="work-tile-dot pointer-events-none absolute top-0 left-0 -mt-7 -ml-7 grid size-14 place-items-center rounded-full bg-white text-[#141416]"
        >
          <ArrowUpRight className="size-5" />
        </span>
      </div>
      <h3 className="mt-5 font-headline text-[22px] font-medium tracking-tight text-white">{project.name}</h3>
      <p className="mt-2 max-w-md text-[15px] leading-relaxed text-white/60">{project.summary}</p>
      <p className="mt-4 flex items-center gap-2 text-xs text-white/45">
        <span
          className={cn("size-1.5 rounded-full", project.status === "in-progress" ? "bg-amber-400" : "bg-emerald-400")}
          aria-hidden
        />
        {project.status === "in-progress" ? (project.soonLabel ?? "In the works") : "Live"} · {project.focus}
      </p>
    </Link>
  );
}
