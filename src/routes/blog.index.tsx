import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { Panel } from "@/components/ui/panel";
import { pillClass } from "@/components/ui/pill";
import { cn } from "@/lib/utils";
import { formatPostDate, posts } from "@/lib/blog";
import { BUSINESS_ID, SITE_URL, breadcrumbs, seo, webPage } from "@/lib/seo";

export const Route = createFileRoute("/blog/")({
  head: () =>
    seo({
      title: "Website & Ecommerce Advice for Small Businesses | CreatedByLewis Blog",
      description:
        "Straight answers on websites that sell: choosing a platform, what a website really costs, and how to get more orders online. From a UK ecommerce web designer.",
      path: "/blog",
      schema: [
        webPage("/blog", "CreatedByLewis blog", undefined, "CollectionPage"),
        breadcrumbs([["Blog", "/blog"]]),
        {
          "@type": "Blog",
          "@id": `${SITE_URL}/blog#blog`,
          name: "CreatedByLewis Blog",
          url: `${SITE_URL}/blog`,
          publisher: { "@id": BUSINESS_ID },
          blogPost: posts.map((post) => ({
            "@type": "BlogPosting",
            headline: post.title,
            url: `${SITE_URL}/blog/${post.slug}`,
            datePublished: post.published,
          })),
        },
      ],
    }),
  component: Blog,
});

function Blog() {
  const [latest, ...rest] = posts;
  return (
    <main className="pt-4">
      <Panel>
        <h1 className="max-w-3xl font-headline text-[2.5rem] leading-[1.05] font-medium tracking-tight text-white sm:text-[3.25rem]">
          Straight Answers on Websites That Sell
        </h1>
        <p className="mt-4 max-w-xl text-[17px] leading-relaxed text-white/70">
          Practical advice for business owners: choosing a platform, what things really cost, and what makes people
          order.
        </p>
        <Link
          to="/blog/$slug"
          params={{ slug: latest.slug }}
          className="group mt-10 grid gap-8 rounded-[24px] bg-[#3a3272] p-6 transition-colors duration-300 hover:bg-[#443a86] sm:mt-14 sm:p-10 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end"
        >
          <span className="block">
            <span className="block text-sm text-white/75">
              Latest, {formatPostDate(latest.published)}, {latest.readingMinutes} min read
            </span>
            <h2 className="mt-3 max-w-2xl font-headline text-[1.75rem] leading-[1.1] font-medium tracking-tight text-white sm:text-[2.75rem]">
              {latest.title}
            </h2>
            <span className="mt-3 block max-w-xl text-[15px] leading-relaxed text-white/80">
              {listSummary(latest.title, latest.description)}
            </span>
          </span>
          <span className={cn(pillClass("light"), "self-start lg:self-auto")}>
            Read it
            <ArrowUpRight className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden />
          </span>
        </Link>
        <ul className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {rest.map((post) => (
            <li key={post.slug}>
              <Link
                to="/blog/$slug"
                params={{ slug: post.slug }}
                className="group flex h-full flex-col rounded-[22px] bg-[#232327] p-5 transition-colors duration-200 hover:bg-[#2c2c32] sm:p-6"
              >
                <h2 className="font-headline text-xl leading-tight font-medium text-white">{post.title}</h2>
                <p className="mt-2 text-[15px] leading-relaxed text-white/65 max-sm:hidden">
                  {listSummary(post.title, post.description)}
                </p>
                <p className="mt-3 flex items-center justify-between text-sm text-white/60 sm:mt-auto sm:pt-6">
                  {formatPostDate(post.published)}, {post.readingMinutes} min
                  <ArrowUpRight className="size-4 text-white transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden />
                </p>
              </Link>
            </li>
          ))}
        </ul>
      </Panel>
    </main>
  );
}

/**
 * The descriptions are written for search results, so most open by repeating the title.
 * In the list the title is right above, so that opening clause is dropped.
 */
function listSummary(title: string, description: string) {
  const lead = description.match(/^(.{12,90}?)(: |\? )/);
  if (!lead) return description;
  const words = (text: string) => text.toLowerCase().replace(/[^a-z0-9 ]/g, "").split(" ").filter((w) => w.length > 3);
  const titleWords = new Set(words(title));
  const leadWords = words(lead[1]);
  const shared = leadWords.filter((w) => titleWords.has(w)).length;
  if (!leadWords.length || shared / leadWords.length < 0.6) return description;
  const rest = description.slice(lead[0].length);
  return rest.charAt(0).toUpperCase() + rest.slice(1);
}
