import { seo } from "@/lib/seo";
import { createFileRoute, notFound } from "@tanstack/react-router";
import { ButtonLink } from "@/components/ui/button";

export const Route = createFileRoute("/$")({
  head: () => seo({ title: "Page not found | CreatedByLewis", description: "That page isn’t here. Head back to CreatedByLewis to see the work and packages.", path: "/404", noindex: true }),
  // Throwing here makes the server answer 404 rather than 200, so search engines drop the address
  loader: () => {
    throw notFound();
  },
  component: Missing,
  notFoundComponent: Missing,
});

function Missing() {
  return (
    <main className="mx-auto max-w-6xl px-5 py-20 sm:px-8">
      <p className="eyebrow">404</p>
      <h1 className="mt-3 font-display text-5xl text-ink">That page isn’t here.</h1>
      <div className="mt-8">
        <ButtonLink to="/" variant="secondary">
          Back home
        </ButtonLink>
      </div>
    </main>
  );
}
