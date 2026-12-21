import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { clientLogos } from "@/components/client-logos";
import { showcase } from "@/components/showcase/data";
import { pillClass } from "@/components/ui/pill";
import { projects, type Project } from "@/lib/content";
import { cn } from "@/lib/utils";

/**
 * Home-page work section: one dark panel, a grid of tiles (three across on a desktop, two on a phone).
 * A tile rests on a brand cover (logo, with the site's hero and phone view under it).
 * Opened (hover with a mouse, or mid-screen on a phone) the cover blurs away and the site's
 * own pages show on a tilted plane in three columns, sliding up, down and up.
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
/** The sites shown on the home page, in order. */
const FEATURED = ["zanapoli", "tayu", "the-macro-kitchen", "the-farmers-box", "real-food-delivered", "jkitchen-cooks"];
const featured = FEATURED.map((slug) => projects.find((p) => p.slug === slug)).filter(
  (p): p is Project => Boolean(p),
);
const shot = (slug: string, name: string | number) => `/work/sections/${slug}-${name}.webp`;

/** Six pages per column, each column starting at a different page, so the three never line up. */
const columns = (slug: string, pages: number) =>
  [0, 1, 2].map((c) => Array.from({ length: 6 }, (_, k) => shot(slug, (c * 2 + k) % pages)));

export function WorkGrid() {
  return (
    <div className="mx-auto max-w-[88rem] px-2 sm:px-3">
      <div className="rounded-[28px] bg-[linear-gradient(180deg,#19191c_0%,#19191c_55%,#211a2e_100%)] px-5 pt-14 pb-14 sm:rounded-[36px] sm:px-10 sm:pt-20 sm:pb-20 lg:px-16">
        <div className="mx-auto max-w-6xl">
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <div>
              <p className="flex items-center gap-2.5 text-sm text-white/60">
                <span className="size-2 rounded-full bg-signal" aria-hidden />
                Selected work
              </p>
              <h2 className="mt-4 max-w-xl font-headline text-[2rem] leading-[1.08] font-medium tracking-tight text-white sm:text-[2.75rem]">
                Sites Built to Take Orders and Bookings
              </h2>
              <p className="mt-4 max-w-md text-[15px] leading-relaxed text-white/60">
                {featured.length} live sites, each designed and built by me.{" "}
                <span className="[@media(hover:none)]:hidden">Hover over one to look inside.</span>
                <span className="hidden [@media(hover:none)]:inline">Swipe through to look inside.</span>
              </p>
            </div>
            <Link to="/work" className={cn(pillClass("dark"), "group shrink-0 self-start sm:self-auto")}>
              See all work
              <ArrowUpRight
                className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden
              />
            </Link>
          </div>

          <ul className="work-strip mt-8 flex snap-x snap-mandatory gap-3 overflow-x-auto overscroll-x-contain max-sm:-mx-5 max-sm:scroll-px-5 max-sm:px-5 sm:mt-14 sm:grid sm:grid-cols-2 sm:gap-x-6 sm:gap-y-12 sm:overflow-visible lg:grid-cols-3 lg:gap-x-8">
            {featured.map((project) => (
              <li key={project.slug} className="min-w-0 snap-start max-sm:w-[80%] max-sm:shrink-0">
                <WorkTile project={project} />
              </li>
            ))}
          </ul>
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
      { rootMargin: "0px 40% -10% 40%" },
    );
    enter.observe(el);
    // without a mouse there is no hover: open while the tile sits mid-screen
    let middle: IntersectionObserver | undefined;
    if (window.matchMedia("(hover: none)").matches) {
      middle = new IntersectionObserver(([e]) => setOpen(e.isIntersecting), {
        rootMargin: "-30% -25% -30% -25%",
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

  const cover = entry?.colours[0] ?? "#1f1f22";

  return (
    <Link
      to="/work/$slug"
      params={{ slug }}
      className={cn(
        "group block rounded-[22px] transition-[opacity,translate] sm:rounded-[22px] duration-700 ease-out focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-signal motion-reduce:transition-none",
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
        {/* The board: the site's own pages on a tilted plane, three columns sliding up, down, up */}
        {seen && board ? (
          <div aria-hidden className="work-board absolute inset-0 overflow-hidden">
            <div className="work-board-plane">
              {columns(slug, board.pages).map((col, c) => (
                <div
                  key={c}
                  className="work-col"
                  data-dir={c === 1 ? "down" : undefined}
                  style={{ "--dur": `${17 + c * 3}s`, "--delay": `${-c * 4}s` } as CSSProperties}
                >
                  {/* each column twice over, so it can slide half its height and start again unseen */}
                  {[...col, ...col].map((src, i) => (
                    <img key={i} src={src} alt="" loading="lazy" decoding="async" className="work-card aspect-[16/10] w-full" />
                  ))}
                </div>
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

        <span
          ref={dot}
          aria-hidden
          className="work-tile-dot pointer-events-none absolute top-0 left-0 -mt-6 -ml-6 grid size-12 place-items-center rounded-full bg-white text-[#141416]"
        >
          <ArrowUpRight className="size-5" />
        </span>
      </div>
      <h3 className="mt-4 font-headline text-xl font-medium tracking-tight text-white">{project.name}</h3>
      <p className="mt-1.5 text-sm leading-relaxed text-white/65">{project.summary}</p>
      <p className="mt-3 flex items-center gap-2 text-[13px] text-white">
        <span
          className={cn("size-1.5 rounded-full", project.status === "in-progress" ? "bg-amber-400" : "bg-emerald-400")}
          aria-hidden
        />
        {project.status === "in-progress" ? (project.soonLabel ?? "In the works") : "Live"}
        <span className="text-white/60">{project.focus}</span>
      </p>
    </Link>
  );
}
