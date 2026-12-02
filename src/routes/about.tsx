import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { property: "og:url", content: "https://simplyailive.com/about" },
      { title: "About Simply AI Live — Patient AI Teaching for Adults" },
      {
        name: "description",
        content:
          "Simply AI Live teaches adults to use AI with confidence: small live classes, plain English, and plenty of time for questions.",
      },
      { property: "og:title", content: "About Simply AI Live" },
      {
        property: "og:description",
        content: "Patient, practical AI teaching for adults and small businesses.",
      },
    ],
    links: [{ rel: "canonical", href: "https://simplyailive.com/about" }],
  }),
  component: AboutPage,
});

const VALUES = [
  { title: "Plain English", text: "No jargon, no acronyms. If a word needs explaining, we explain it." },
  { title: "Patient pace", text: "We go slowly, repeat things, and never make anyone feel behind." },
  { title: "Practical first", text: "Every class ends with something you can genuinely use." },
  { title: "Honest advice", text: "We only recommend tools we use ourselves, and we say what they cost." },
];

function AboutPage() {
  return (
    <div className="container-page py-14">
      <header className="max-w-3xl">
        <h1 className="font-display text-4xl font-semibold sm:text-5xl">About Simply AI Live</h1>
        <p className="mt-4 text-xl text-muted-foreground">
          We believe everyone deserves to understand the tools that are changing daily life — at a
          pace that feels comfortable, in language that makes sense.
        </p>
      </header>

      <section className="mt-10 max-w-3xl space-y-4 text-lg leading-relaxed text-foreground/90">
        <p>
          Simply AI Live began with a simple observation: most AI teaching is written for people who
          already understand technology. Everyone else is left guessing.
        </p>
        <p>
          Our classes are small, live and friendly. You can ask any question, as many times as you
          need. Nothing is recorded unless we say so, and no one is ever put on the spot.
        </p>
        <p>
          We teach adults who want to write better emails, plan trips, organise family photos, save
          time in their small business, or simply understand what everyone is talking about.
        </p>
      </section>

      <section className="mt-12">
        <h2 className="font-display text-3xl font-semibold">How we teach</h2>
        <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {VALUES.map((v) => (
            <article key={v.title} className="rounded-3xl border border-border bg-card p-6 shadow-soft">
              <h3 className="font-display text-xl font-semibold">{v.title}</h3>
              <p className="mt-2 text-base text-muted-foreground">{v.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="mt-12 rounded-3xl bg-secondary/60 p-8">
        <h2 className="font-display text-3xl font-semibold">Ready to start?</h2>
        <p className="mt-2 text-lg text-muted-foreground">
          The free introduction class is the easiest first step.
        </p>
        <Link
          to="/classes"
          className="mt-5 inline-flex rounded-xl bg-primary px-6 py-4 text-lg font-semibold text-primary-foreground"
        >
          See the class dates
        </Link>
      </section>
    </div>
  );
}
