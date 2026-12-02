import { createFileRoute, Link } from "@tanstack/react-router";
import { SERVICES, PROCESS, GENERAL_FAQS, SITE_URL } from "@/lib/content/agency";
import { CallCta, FaqList, JsonLd, Kicker, PrimaryButton, TechPage } from "@/components/site/tech";

const TITLE = "Simply AI Live — AI Implementation & Lead Generation Agency";
const DESCRIPTION =
  "Boutique AI agency for small businesses. AI consulting and implementation, Facebook ads lead generation, SEO, websites and custom AI tools. Book a free call.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:url", content: SITE_URL },
      { property: "og:type", content: "website" },
      { property: "og:image", content: `${SITE_URL}/og-image.png` },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: `${SITE_URL}/og-image.png` },
    ],
    links: [{ rel: "canonical", href: SITE_URL }],
  }),
  component: Home,
});

const LOG = [
  { t: "21:47", src: "fb_ads", color: "text-tech-blue", msg: "new lead → “Roof repair quote?”" },
  {
    t: "21:47",
    src: "ai_agent",
    color: "text-tech-lime",
    msg: "replied by text, asked 3 questions",
  },
  {
    t: "21:49",
    src: "ai_agent",
    color: "text-tech-lime",
    msg: "qualified · budget + address captured",
  },
  { t: "21:50", src: "calendar", color: "text-tech-amber", msg: "booked estimate · Thu 10:00" },
  { t: "21:50", src: "crm", color: "text-tech-blue", msg: "contact saved · owner notified" },
];

const WHY = [
  {
    title: "One team, start to finish",
    text: "Strategy, ads, SEO, website and AI tools under one roof — nothing falls between agencies.",
  },
  {
    title: "Practical AI only",
    text: "We implement what saves money or wins customers, and test it before your customers see it.",
  },
  {
    title: "You own everything",
    text: "Your ad accounts, website, domain and data stay yours. Always.",
  },
  {
    title: "Boutique attention",
    text: "We keep our client list small, so you work directly with the people building your systems.",
  },
];

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: GENERAL_FAQS.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
};

function Home() {
  return (
    <TechPage>
      <JsonLd data={faqSchema} />

      {/* Hero */}
      <section className="container-page flex flex-col gap-14 pb-24 pt-16 lg:flex-row lg:items-center lg:pt-24">
        <div className="min-w-0 flex-1">
          <p className="inline-flex items-center gap-2.5 rounded-full border border-tech-line px-3.5 py-1.5 font-code text-xs text-tech-lime">
            <span aria-hidden="true" className="h-2 w-2 rounded-full bg-tech-lime" />
            AI implementation agency · taking new clients
          </p>
          <h1 className="mt-6 text-5xl font-bold leading-[1.02] tracking-tight sm:text-6xl lg:text-7xl">
            Your business,
            <br />
            running on <span className="text-tech-lime">AI</span>.
          </h1>
          <p className="mt-7 max-w-xl text-lg leading-relaxed text-tech-muted sm:text-xl">
            We implement AI into your business and build the systems that bring in leads, answer
            them instantly and cut your busywork — AI tools, Facebook ads, SEO and websites, wired
            together.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <PrimaryButton>Book a free call</PrimaryButton>
            <a
              href="#process"
              className="inline-flex items-center justify-center rounded-lg border border-tech-line px-6 py-4 text-base font-medium transition hover:border-tech-muted"
            >
              See how it works →
            </a>
          </div>
        </div>

        <div
          className="min-w-0 flex-1 overflow-hidden rounded-2xl border border-tech-line bg-tech-panel font-code text-[0.82rem] leading-[1.9] sm:text-sm"
          role="img"
          aria-label="Example: a Facebook lead is answered, qualified and booked by AI at 9:50 pm while the owner is away"
        >
          <div
            aria-hidden="true"
            className="flex items-center gap-2 border-b border-tech-line px-4 py-3 text-xs text-tech-dim"
          >
            <span className="h-2.5 w-2.5 rounded-full bg-tech-line" />
            <span className="h-2.5 w-2.5 rounded-full bg-tech-line" />
            <span className="h-2.5 w-2.5 rounded-full bg-tech-line" />
            <span className="ml-2">lead-engine.log</span>
          </div>
          <div aria-hidden="true" className="px-5 py-5">
            {LOG.map((l, i) => (
              <div key={i}>
                <span className="text-tech-dim">{l.t}</span>{" "}
                <span className={l.color}>{l.src}</span> {l.msg}
              </div>
            ))}
            <div className="mt-3 text-tech-dim">
              {"//"} owner was off the clock. the lead wasn’t lost.
            </div>
            <div className="text-tech-lime">$ _</div>
          </div>
        </div>
      </section>

      {/* Services */}
      <section id="services" className="container-page pb-24">
        <Kicker>services</Kicker>
        <h2 className="mt-3 max-w-3xl text-4xl font-bold tracking-tight md:text-5xl">
          Everything a growing business needs. Built by one team.
        </h2>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((s, i) => (
            <Link
              key={s.slug}
              to="/services/$slug"
              params={{ slug: s.slug }}
              className="group rounded-xl border border-tech-line bg-tech-panel p-7 transition hover:border-tech-lime/60"
            >
              <div className="font-code text-xs text-tech-dim">
                {String(i + 1).padStart(2, "0")} · {s.code}
              </div>
              <h3 className="mt-4 text-xl font-bold">{s.name}</h3>
              <p className="mt-2.5 text-base leading-relaxed text-tech-muted">{s.short}</p>
              <span className="mt-5 inline-block font-code text-sm text-tech-lime opacity-80 group-hover:opacity-100">
                learn more →
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* Process */}
      <section id="process" className="scroll-mt-20 border-y border-tech-line/70 bg-tech-deep">
        <div className="container-page py-24">
          <Kicker>how it works</Kicker>
          <h2 className="mt-3 text-4xl font-bold tracking-tight md:text-5xl">
            From first call to autopilot.
          </h2>
          <ol className="mt-12 grid gap-px overflow-hidden rounded-xl border border-tech-line bg-tech-line sm:grid-cols-2 lg:grid-cols-4">
            {PROCESS.map((p) => (
              <li key={p.code} className="bg-tech-deep p-7">
                <div className="font-code text-sm text-tech-lime">{p.code}</div>
                <h3 className="mt-3.5 text-xl font-bold">{p.title}</h3>
                <p className="mt-2 text-[0.95rem] leading-relaxed text-tech-muted">{p.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Why us */}
      <section className="container-page py-24">
        <Kicker>why simply ai live</Kicker>
        <h2 className="mt-3 max-w-3xl text-4xl font-bold tracking-tight md:text-5xl">
          A small agency, on purpose.
        </h2>
        <div className="mt-10 grid gap-4 sm:grid-cols-2">
          {WHY.map((w) => (
            <div key={w.title} className="rounded-xl border border-tech-line p-7">
              <h3 className="text-xl font-bold">{w.title}</h3>
              <p className="mt-2.5 text-base leading-relaxed text-tech-muted">{w.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section className="container-page pb-24">
        <Kicker>faq</Kicker>
        <h2 className="mt-3 mb-8 text-4xl font-bold tracking-tight md:text-5xl">
          Questions we get a lot.
        </h2>
        <FaqList items={GENERAL_FAQS} />
      </section>

      <CallCta />
    </TechPage>
  );
}
