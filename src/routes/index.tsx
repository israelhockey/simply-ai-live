import { createFileRoute, Link } from "@tanstack/react-router";
import { queryOptions, useSuspenseQuery } from "@tanstack/react-query";
import { listClasses, listTestimonials } from "@/lib/public-data.functions";
import { ClassCard } from "@/components/site/ClassCard";
import { HeroA } from "@/components/site/HeroA";
import { StarterKitForm } from "@/components/site/StarterKitForm";
import { ToolStrip } from "@/components/site/ToolBadges";
import { Reassurance } from "@/components/site/Reassurance";
import { useTimezone } from "@/hooks/use-timezone";
import { useLockVariant } from "@/lib/variant";


const classesQuery = queryOptions({
  queryKey: ["classes"],
  queryFn: async () => (await listClasses()) ?? [],
  retry: 2,
});
const testimonialsQuery = queryOptions({
  queryKey: ["testimonials"],
  // A hiccup fetching optional testimonials must never blank the home page.
  queryFn: async () => {
    try {
      return (await listTestimonials()) ?? [];
    } catch {
      return [];
    }
  },
  retry: 2,
});

export const Route = createFileRoute("/")({
  loader: async ({ context }) => {
    await Promise.all([
      context.queryClient.ensureQueryData(classesQuery),
      context.queryClient.ensureQueryData(testimonialsQuery),
    ]);
  },
  head: () => ({
    meta: [
      { property: "og:url", content: "https://simplyailive.com" },
      { property: "og:image", content: "https://simplyailive.com/og-image.png" },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { name: "twitter:image", content: "https://simplyailive.com/og-image.png" },
      { name: "twitter:card", content: "summary_large_image" },
      { property: "og:type", content: "website" },
      { title: "Simply AI Live — Friendly Live AI Classes for Adults" },
      {
        name: "description",
        content:
          "Learn to use AI with confidence. Small, live, jargon-free classes for adults and small businesses — start with a free introduction.",
      },
      { property: "og:title", content: "Simply AI Live — Friendly Live AI Classes for Adults" },
      {
        property: "og:description",
        content: "Small, live, jargon-free AI classes. Start with a free introduction.",
      },
    ],
    links: [{ rel: "canonical", href: "https://simplyailive.com" }],
  }),
  component: Home,
});

const STEPS = [
  {
    n: "01",
    title: "Pick your class",
    text: "Find a live session that fits your week and your comfort level.",
    tile: "bg-joy-teal text-primary-foreground md:col-span-2 tilt-left",
  },
  {
    n: "02",
    title: "Join live",
    text: "Real teachers who explain things clearly and answer every question.",
    tile: "bg-joy-pink text-primary-foreground tilt-right",
  },
  {
    n: "03",
    title: "Practise together",
    text: "Try the tools yourself while someone friendly walks you through it.",
    tile: "bg-joy-yellow text-foreground tilt-left",
  },
  {
    n: "04",
    title: "Feel confident",
    text: "Leave with notes, prompts and the confidence to use AI every day.",
    tile: "bg-joy-blue text-primary-foreground md:col-span-4 tilt-right",
  },
] as const;

function Home() {
  useLockVariant("a");
  const { data: classes } = useSuspenseQuery(classesQuery);
  const { data: testimonials } = useSuspenseQuery(testimonialsQuery);
  const { timezone } = useTimezone();
  const featured = classes.slice(0, 3);


  return (
    <div className="overflow-hidden pb-8">
      {/* Hero */}
      <HeroA />

      {/* Tools we teach */}
      <section className="container-page pb-4">
        <div className="rounded-[40px] bg-card p-6 shadow-soft">
          <p className="text-lg font-semibold">Tools we teach</p>
          <div className="mt-4">
            <ToolStrip />
          </div>
        </div>
      </section>


      {/* Free things */}
      <section className="container-page py-12">
        <h2 className="text-center font-display text-5xl">START FREE, RIGHT NOW</h2>
        <p className="mx-auto mt-4 max-w-2xl text-center text-xl text-muted-foreground">
          No account, no payment, no pressure. Have a go this minute and book a class only if you
          want more.
        </p>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          <Link
            to="/taster"
            className="rounded-[40px] bg-joy-teal p-8 text-primary-foreground shadow-lift transition-transform hover:-translate-y-1"
          >
            <h3 className="font-display text-4xl">10-MINUTE TASTER</h3>
            <p className="mt-3 text-lg font-medium opacity-95">
              Four steps to your first useful answer from AI. Tea optional, but recommended.
            </p>
            <span className="mt-5 inline-block text-lg font-bold underline decoration-2 underline-offset-4">
              Try it now
            </span>
          </Link>
          <Link
            to="/quiz"
            className="rounded-[40px] bg-joy-yellow p-8 text-foreground shadow-lift transition-transform hover:-translate-y-1"
          >
            <h3 className="font-display text-4xl">WHICH CLASS IS FOR ME?</h3>
            <p className="mt-3 text-lg font-medium opacity-95">
              Four friendly questions and we will point you at one class. That's it.
            </p>
            <span className="mt-5 inline-block text-lg font-bold underline decoration-2 underline-offset-4">
              Take the quiz
            </span>
          </Link>
          <Link
            to="/prompts"
            className="rounded-[40px] bg-joy-blue p-8 text-primary-foreground shadow-lift transition-transform hover:-translate-y-1"
          >
            <h3 className="font-display text-4xl">PROMPT LIBRARY</h3>
            <p className="mt-3 text-lg font-medium opacity-95">
              Copy-and-paste wording for letters, meals, customers and spotting scams.
            </p>
            <span className="mt-5 inline-block text-lg font-bold underline decoration-2 underline-offset-4">
              Browse the prompts
            </span>
          </Link>
        </div>
      </section>

      {/* Reassurance */}
      <section className="container-page py-12">
        <Reassurance />
      </section>

      {/* How it works */}
      <section className="container-page py-12">
        <h2 className="text-center font-display text-5xl">HOW IT WORKS</h2>
        <div className="mt-10 grid gap-6 md:grid-cols-4">
          {STEPS.map((step) => (
            <article key={step.n} className={`rounded-[40px] p-8 shadow-lift ${step.tile}`}>
              <span className="font-display text-4xl opacity-60">{step.n}</span>
              <h3 className="mt-2 font-display text-3xl">{step.title}</h3>
              <p className="mt-4 text-lg font-medium opacity-95">{step.text}</p>
            </article>
          ))}
        </div>
      </section>

      {/* Classes */}
      <section className="container-page py-12">
        <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <h2 className="font-display text-5xl">MOST POPULAR CLASSES</h2>
          <Link
            to="/classes"
            className="text-lg font-bold text-joy-blue underline decoration-2 underline-offset-4"
          >
            See all classes
          </Link>
        </div>
        <div className="mt-10 grid gap-8 md:grid-cols-2 xl:grid-cols-3">
          {featured.map((klass, i) => (
            <ClassCard key={klass.id} klass={klass} timezone={timezone} accentIndex={i} />
          ))}
        </div>
      </section>

      {testimonials.length > 0 ? (
        <section className="container-page py-12">
          <h2 className="font-display text-5xl">WHAT LEARNERS SAY</h2>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {testimonials.slice(0, 3).map((t) => (
              <figure key={t.id} className="rounded-[32px] bg-card p-8 shadow-soft">
                <blockquote className="text-lg text-foreground/90">“{t.quote}”</blockquote>
                <figcaption className="mt-4 text-base font-semibold text-muted-foreground">
                  {t.name}
                  {t.location ? `, ${t.location}` : ""}
                </figcaption>
              </figure>
            ))}
          </div>
        </section>
      ) : null}

      {/* Tips + gift */}
      <section className="container-page grid gap-6 py-12 lg:grid-cols-2">
        <Link
          to="/tips"
          className="rounded-[48px] bg-card p-8 shadow-lift transition-transform hover:-translate-y-1 md:p-12"
        >
          <h2 className="font-display text-5xl leading-none">TIPS & HONEST ANSWERS</h2>
          <p className="mt-4 text-xl text-muted-foreground">
            Is ChatGPT safe? How do I spot an AI scam? What can it not do? Short, readable answers
            with nothing sold to you.
          </p>
          <span className="mt-6 inline-block text-lg font-bold text-joy-blue underline decoration-2 underline-offset-4">
            Read the guides
          </span>
        </Link>
        <Link
          to="/gift"
          className="rounded-[48px] bg-joy-teal p-8 text-primary-foreground shadow-lift transition-transform hover:-translate-y-1 md:p-12"
        >
          <h2 className="font-display text-5xl leading-none">GIVE IT AS A GIFT</h2>
          <p className="mt-4 text-xl font-medium opacity-95">
            Know someone who feels left behind by all this? Gift them a class, or bring a friend
            along to yours so neither of you walks in alone.
          </p>
          <span className="mt-6 inline-block text-lg font-bold underline decoration-2 underline-offset-4">
            Gift a class
          </span>
        </Link>
      </section>

      {/* Free starter kit */}
      <section className="container-page py-12">
        <div className="relative overflow-hidden rounded-[48px] bg-joy-yellow p-8 md:p-14">
          <div className="grid items-center gap-10 lg:grid-cols-2">
            <div>
              <h2 className="font-display text-5xl leading-none text-foreground sm:text-6xl">
                GRAB YOUR FREE
                <br />
                STARTER KIT
              </h2>
              <p className="mt-5 text-xl font-medium text-foreground">
                25 simple ChatGPT prompts, safety tips in plain English and a printable checklist —
                enough to get going by this evening.
              </p>
            </div>
            <StarterKitForm sourcePage="/" />
          </div>
        </div>
      </section>
    </div>
  );
}
