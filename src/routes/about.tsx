import { createFileRoute } from "@tanstack/react-router";
import { SITE_URL } from "@/lib/content/agency";
import { CallCta, Kicker, TechPage } from "@/components/site/tech";

const TITLE = "About Simply AI Live — Boutique AI & Growth Agency";
const DESCRIPTION =
  "Simply AI Live is a boutique agency helping businesses implement AI, generate leads, rank on Google and save money with websites and custom tools.";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:url", content: `${SITE_URL}/about` },
    ],
    links: [{ rel: "canonical", href: `${SITE_URL}/about` }],
  }),
  component: AboutPage,
});

const PRINCIPLES = [
  {
    code: "01",
    title: "Results over hype",
    text: "We only build what saves you money, saves you time or brings in customers.",
  },
  {
    code: "02",
    title: "Plain language",
    text: "No jargon. You'll always know what we're doing and why.",
  },
  {
    code: "03",
    title: "You own it",
    text: "Your accounts, website, domain and data belong to you.",
  },
  {
    code: "04",
    title: "Small on purpose",
    text: "We keep our client list small so every business gets real attention.",
  },
];

function AboutPage() {
  return (
    <TechPage>
      <section className="container-page pb-20 pt-16 lg:pt-24">
        <Kicker>about</Kicker>
        <h1 className="mt-3 max-w-4xl text-5xl font-bold leading-[1.05] tracking-tight md:text-6xl">
          We help businesses put <span className="text-tech-lime">AI to work</span>.
        </h1>
        <div className="mt-8 grid gap-8 text-lg leading-relaxed text-tech-muted lg:grid-cols-2">
          <p>
            Simply AI Live started by teaching people how to use AI. Along the way we saw the same
            thing again and again: business owners knew AI could help, but didn’t have the time to
            figure out where — or to build it themselves.
          </p>
          <p>
            So that’s what we do now. We’re a boutique agency that implements AI into your business
            and runs the marketing that feeds it — Facebook ads, Google rankings, websites and
            custom tools — so you get more leads, spend less time on busywork and keep more of what
            you earn.
          </p>
        </div>
      </section>

      <section className="border-y border-tech-line/70 bg-tech-deep">
        <div className="container-page py-20">
          <Kicker>how we work</Kicker>
          <div className="mt-8 grid gap-px overflow-hidden rounded-xl border border-tech-line bg-tech-line sm:grid-cols-2 lg:grid-cols-4">
            {PRINCIPLES.map((p) => (
              <div key={p.code} className="bg-tech-deep p-7">
                <div className="font-code text-sm text-tech-lime">{p.code}</div>
                <h2 className="mt-3 text-xl font-bold">{p.title}</h2>
                <p className="mt-2 text-[0.95rem] leading-relaxed text-tech-muted">{p.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="pt-24">
        <CallCta title="Let’s talk about your business." />
      </div>
    </TechPage>
  );
}
