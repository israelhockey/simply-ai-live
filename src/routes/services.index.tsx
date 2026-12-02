import { createFileRoute, Link } from "@tanstack/react-router";
import { SERVICES, SITE_URL } from "@/lib/content/agency";
import { CallCta, Kicker, TechPage } from "@/components/site/tech";

const TITLE = "Services — AI, Lead Generation, SEO & Websites | Simply AI Live";
const DESCRIPTION =
  "AI consulting and implementation, Facebook ads lead generation, SEO, website design, custom AI tools and automation for small businesses.";

export const Route = createFileRoute("/services/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:url", content: `${SITE_URL}/services` },
    ],
    links: [{ rel: "canonical", href: `${SITE_URL}/services` }],
  }),
  component: ServicesPage,
});

function ServicesPage() {
  return (
    <TechPage>
      <section className="container-page pb-16 pt-16 lg:pt-24">
        <Kicker>services</Kicker>
        <h1 className="mt-3 max-w-4xl text-5xl font-bold leading-[1.05] tracking-tight md:text-6xl">
          AI, leads and growth — <span className="text-tech-lime">built for your business</span>.
        </h1>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-tech-muted sm:text-xl">
          Start with one service or hand us the whole growth engine. Every engagement begins with a
          free call so we can recommend what will move the needle for you.
        </p>
      </section>

      <section className="container-page pb-24">
        <div className="divide-y divide-tech-line border-y border-tech-line">
          {SERVICES.map((s, i) => (
            <Link
              key={s.slug}
              to="/services/$slug"
              params={{ slug: s.slug }}
              className="group grid gap-3 py-8 md:grid-cols-[5rem_minmax(0,1fr)_minmax(0,1.3fr)_auto] md:items-baseline md:gap-8"
            >
              <span className="font-code text-sm text-tech-dim">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h2 className="text-2xl font-bold transition group-hover:text-tech-lime">{s.name}</h2>
              <p className="text-base leading-relaxed text-tech-muted">{s.short}</p>
              <span className="font-code text-sm text-tech-lime">{s.code} →</span>
            </Link>
          ))}
        </div>
      </section>

      <CallCta
        title="Not sure where to start?"
        text="Tell us about your business on a free call and we'll recommend the right mix — no obligation."
      />
    </TechPage>
  );
}
