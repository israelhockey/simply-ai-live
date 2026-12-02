import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { SERVICES, SITE_URL, findService } from "@/lib/content/agency";
import { CallCta, FaqList, JsonLd, Kicker, PrimaryButton, TechPage } from "@/components/site/tech";

export const Route = createFileRoute("/services/$slug")({
  loader: ({ params }) => {
    const service = findService(params.slug);
    if (!service) throw notFound();
    return { service };
  },
  head: ({ loaderData }) => {
    const s = loaderData?.service;
    if (!s) return { meta: [{ title: "Service not found | Simply AI Live" }] };
    const url = `${SITE_URL}/services/${s.slug}`;
    return {
      meta: [
        { title: s.seoTitle },
        { name: "description", content: s.seoDescription },
        { property: "og:title", content: s.seoTitle },
        { property: "og:description", content: s.seoDescription },
        { property: "og:url", content: url },
      ],
      links: [{ rel: "canonical", href: url }],
    };
  },
  component: ServicePage,
});

function ServicePage() {
  const { service: s } = Route.useLoaderData();
  const others = SERVICES.filter((o) => o.slug !== s.slug);

  const schema = [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: s.name,
      description: s.seoDescription,
      serviceType: s.name,
      url: `${SITE_URL}/services/${s.slug}`,
      provider: { "@type": "ProfessionalService", name: "Simply AI Live", url: SITE_URL },
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: s.faqs.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
        { "@type": "ListItem", position: 2, name: "Services", item: `${SITE_URL}/services` },
        { "@type": "ListItem", position: 3, name: s.name, item: `${SITE_URL}/services/${s.slug}` },
      ],
    },
  ];

  return (
    <TechPage>
      <JsonLd data={schema} />

      <section className="container-page pb-20 pt-12 lg:pt-16">
        <nav aria-label="Breadcrumb" className="font-code text-xs text-tech-dim">
          <Link to="/" className="hover:text-tech-lime">
            home
          </Link>{" "}
          /{" "}
          <Link to="/services" className="hover:text-tech-lime">
            services
          </Link>{" "}
          / <span className="text-tech-muted">{s.slug}</span>
        </nav>
        <div className="mt-10 flex flex-col gap-12 lg:flex-row lg:items-start">
          <div className="min-w-0 flex-[1.4]">
            <Kicker>{s.code}</Kicker>
            <h1 className="mt-3 text-4xl font-bold leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl">
              {s.name}
            </h1>
            <p className="mt-5 text-2xl font-medium text-tech-lime">{s.headline}</p>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-tech-muted">{s.intro}</p>
            <div className="mt-9">
              <PrimaryButton>Book a free call</PrimaryButton>
            </div>
          </div>
          <aside className="min-w-0 flex-1 rounded-2xl border border-tech-line bg-tech-panel p-7">
            <h2 className="font-code text-sm text-tech-lime">{"//"} what you get</h2>
            <ul className="mt-5 space-y-4">
              {s.outcomes.map((o) => (
                <li key={o} className="flex gap-3 text-base leading-relaxed">
                  <span aria-hidden="true" className="font-code text-tech-lime">
                    ✓
                  </span>
                  {o}
                </li>
              ))}
            </ul>
            <p className="mt-7 border-t border-tech-line pt-5 text-sm leading-relaxed text-tech-muted">
              <span className="font-semibold text-tech-text">Ideal for:</span> {s.idealFor}
            </p>
          </aside>
        </div>
      </section>

      <section className="border-y border-tech-line/70 bg-tech-deep">
        <div className="container-page py-20">
          <Kicker>what’s included</Kicker>
          <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {s.includes.map((item, i) => (
              <li key={item} className="rounded-xl border border-tech-line bg-tech-panel p-6">
                <span className="font-code text-xs text-tech-dim">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <p className="mt-2 text-lg font-medium">{item}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="container-page py-20">
        <Kicker>faq</Kicker>
        <h2 className="mt-3 mb-8 text-3xl font-bold tracking-tight md:text-4xl">
          Common questions
        </h2>
        <FaqList items={s.faqs} />
      </section>

      <section className="container-page pb-20">
        <Kicker>works well with</Kicker>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {others.slice(0, 3).map((o) => (
            <Link
              key={o.slug}
              to="/services/$slug"
              params={{ slug: o.slug }}
              className="rounded-xl border border-tech-line p-6 transition hover:border-tech-lime/60"
            >
              <div className="font-code text-xs text-tech-dim">{o.code}</div>
              <h3 className="mt-3 text-lg font-bold">{o.name}</h3>
            </Link>
          ))}
        </div>
      </section>

      <CallCta title="Let’s see how this fits your business." />
    </TechPage>
  );
}
