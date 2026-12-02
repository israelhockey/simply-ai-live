import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { queryOptions, useSuspenseQuery } from "@tanstack/react-query";
import { CalendarDays, Clock, Users, BarChart3, CheckCircle2, ArrowRight, Gift } from "lucide-react";
import heroB from "@/assets/hero-b.jpg";
import { listClasses } from "@/lib/public-data.functions";
import { StarterKitForm } from "@/components/site/StarterKitForm";
import { Reassurance } from "@/components/site/Reassurance";
import { useLockVariant } from "@/lib/variant";
import { formatPrice, formatShort } from "@/lib/format";
import { useTimezone } from "@/hooks/use-timezone";
import { classImage } from "@/lib/content/class-images";

const classesQuery = queryOptions({
  queryKey: ["classes"],
  queryFn: async () => (await listClasses()) ?? [],
  retry: 2,
});

export const Route = createFileRoute("/learnaitoday")({
  loader: async ({ context }) => {
    await context.queryClient.ensureQueryData(classesQuery);
  },
  head: () => ({
    meta: [
      { property: "og:url", content: "https://simplyailive.com/learnaitoday" },
      { property: "og:image", content: "https://simplyailive.com/og-image.png" },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { name: "twitter:image", content: "https://simplyailive.com/og-image.png" },
      { name: "twitter:card", content: "summary_large_image" },
      { title: "Simply AI Live — Learn AI. Use It Today." },
      {
        name: "description",
        content:
          "Friendly live AI classes. Real results, zero tech overwhelm. Built for complete beginners and small-business owners.",
      },
      { property: "og:title", content: "Simply AI Live — Learn AI. Use It Today." },
      {
        property: "og:description",
        content: "Friendly live AI classes. Real results, zero tech overwhelm.",
      },
      { name: "robots", content: "noindex" },
    ],
    links: [{ rel: "canonical", href: "https://simplyailive.com/learnaitoday" }],
  }),
  component: HomeB,
});

const HERO_POINTS = [
  { icon: Users, text: "Live, expert-led classes" },
  { icon: CheckCircle2, text: "Practical skills you can use" },
  { icon: BarChart3, text: "Built for beginners and small-business owners" },
] as const;

const STEPS = [
  {
    n: 1,
    icon: CalendarDays,
    title: "Choose your class",
    text: "Pick the topic that fits your goals.",
  },
  {
    n: 2,
    icon: Clock,
    title: "Pick your time",
    text: "Choose a live session that works for you.",
  },
  {
    n: 3,
    icon: Users,
    title: "Join live",
    text: "Learn, ask questions, get real help.",
  },
] as const;

const CARD_TINT: Record<string, string> = {
  "chatgpt-for-absolute-beginners": "#12615f",
  "build-your-first-website-with-ai": "#1447e6",
  "ai-for-small-business": "#5b2a7a",
  "ai-for-everyday-life": "#0B1F45",
  "five-things-with-ai-today": "#b4451c",
};

function HomeB() {

  useLockVariant("b");
  const [kitOpen, setKitOpen] = useState(false);
  const { data: classes } = useSuspenseQuery(classesQuery);
  const { timezone } = useTimezone();
  const SHORT_BLURB: Record<string, string> = {
    "chatgpt-for-absolute-beginners": "Get confident. Save time. Be more productive.",
    "build-your-first-website-with-ai": "A professional site. Without the tech headache.",
    "ai-for-small-business": "Work smarter. Reach more customers. Grow faster.",
  };
  const FEATURED_SLUGS = [
    "chatgpt-for-absolute-beginners",
    "build-your-first-website-with-ai",
    "ai-for-small-business",
  ];
  const preferred = FEATURED_SLUGS.map((slug) => classes.find((c) => c.slug === slug)).filter(
    (c): c is (typeof classes)[number] => Boolean(c),
  );
  const featured = (preferred.length === 3 ? preferred : classes).slice(0, 3);

  return (
    <div className="pb-10">
      {/* Hero */}
      <section className="relative overflow-hidden bg-[#12296b] text-white">
        <div className="grid items-stretch lg:grid-cols-[1.02fr_0.98fr]">
          <div className="container-page relative z-10 py-14 lg:py-20">
            <h1 className="max-w-xl text-white text-5xl leading-[0.95] sm:text-6xl lg:text-7xl">
              Learn AI.
              <br />
              <span className="text-joy-yellow">Use it today.</span>
            </h1>
            <p className="mt-6 max-w-xl text-xl font-medium">
              Friendly live classes. Real results. Zero tech overwhelm.
            </p>
            <div className="mt-8 flex flex-col gap-4 sm:flex-row">
              <Link
                to="/classes"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-joy-yellow px-8 py-4 text-lg font-bold text-joy-ink transition-transform hover:-translate-y-0.5"
              >
                See Classes <ArrowRight className="h-5 w-5" aria-hidden />
              </Link>
              <Link
                to="/resources"
                className="inline-flex items-center justify-center rounded-full border-2 border-white/70 px-8 py-4 text-lg font-bold transition-colors hover:bg-white/10"
              >
                Free Starter Kit
              </Link>
            </div>
            <ul className="mt-10 grid gap-5 sm:grid-cols-3">
              {HERO_POINTS.map(({ icon: Icon, text }) => (
                <li key={text} className="flex items-start gap-3 text-base font-medium">
                  <Icon className="mt-0.5 h-6 w-6 shrink-0 text-joy-yellow" aria-hidden />
                  <span>{text}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="relative min-h-[300px]">
            <img
              src={heroB}
              alt="Smiling learner at her laptop during a live Simply AI Live class"
              width={1280}
              height={1024}
              className="h-full w-full object-cover lg:[clip-path:polygon(14%_0,100%_0,100%_100%,0_100%)]"
            />
            <div className="pointer-events-none absolute inset-y-0 left-0 hidden w-1/4 bg-gradient-to-r from-[#12296b] to-transparent lg:block" />
            <p className="script-note absolute bottom-6 right-6 hidden max-w-[220px] text-right text-2xl leading-tight text-[#12296b] xl:block">
              Same Curiosity.
              <br />
              Bigger Possibilities.
              <span className="mt-1 block h-2 w-40 rounded-full bg-joy-yellow" />
            </p>
          </div>
        </div>
      </section>

      {/* Upcoming classes + starter kit */}
      <section className="container-page py-14">
        <div className="grid items-start gap-8 lg:grid-cols-[2.5fr_1.05fr]">
          <div>
            <div className="flex flex-wrap items-end justify-between gap-3">
              <h2 className="text-4xl">Upcoming Live Classes</h2>
              <Link
                to="/classes"
                className="inline-flex items-center gap-2 text-base font-bold text-primary hover:underline"
              >
                View All Classes <ArrowRight className="h-4 w-4" aria-hidden />
              </Link>
            </div>
            <div className="mt-6 grid gap-6 md:grid-cols-3">
              {featured.map((klass) => {
                const next = klass.sessions[0];
                const tint = CARD_TINT[klass.slug] ?? "#0B1F45";
                return (
                  <article
                    key={klass.id}
                    className="relative flex min-h-[240px] flex-col justify-between overflow-hidden rounded-lg shadow-lift"
                    style={{ backgroundColor: tint }}
                  >
                    <img
                      src={classImage(klass.slug)}
                      alt=""
                      aria-hidden
                      loading="lazy"
                      width={1280}
                      height={720}
                      className="absolute inset-0 h-full w-full object-cover"
                    />
                    <div
                      className="absolute inset-0"
                      style={{
                        backgroundImage: `linear-gradient(to right, ${tint} 0%, ${tint} 38%, ${tint}cc 55%, transparent 85%)`,
                      }}
                    />
                    <div className="relative z-10 px-5 pt-5 text-white">
                      <h3 className="max-w-[70%] text-xl leading-tight text-white">{klass.title}</h3>
                      <p className="mt-2 line-clamp-3 max-w-[70%] text-sm font-medium leading-snug text-white/85">
                        {SHORT_BLURB[klass.slug] ?? klass.outcome}
                      </p>
                    </div>
                    <div className="relative z-10 px-5 pb-5 text-white">
                      <p className="flex items-center gap-2 text-xs font-medium text-white/85">
                        <CalendarDays className="h-4 w-4" aria-hidden />
                        {next ? "Multiple dates" : "New dates coming soon"}
                      </p>
                      <Link
                        to="/classes/$slug"
                        params={{ slug: klass.slug }}
                        className="mt-3 inline-flex items-center justify-center gap-2 self-start rounded-md bg-white px-4 py-2 text-sm font-bold"
                        style={{ color: tint }}
                      >
                        Save My Spot <ArrowRight className="h-4 w-4" aria-hidden />
                      </Link>
                    </div>
                  </article>
                );
              })}

            </div>
          </div>

          <div className="rounded-2xl bg-joy-yellow p-6 lg:mt-[3.75rem]">
            <div className="flex items-center gap-3">
              <Gift className="h-7 w-7 shrink-0 text-joy-ink" aria-hidden />
              <h2 className="text-2xl text-joy-ink">Free Starter Kit</h2>
            </div>
            <p className="mt-2 text-base font-medium text-joy-ink">
              5 practical resources to help you start using AI today.
            </p>
            {kitOpen ? (
              <div className="mt-4">
                <StarterKitForm sourcePage="/learnaitoday" />
              </div>
            ) : (
              <button
                type="button"
                onClick={() => setKitOpen(true)}
                className="mt-4 inline-flex items-center justify-center gap-2 rounded-md bg-joy-ink px-5 py-3 text-sm font-bold text-white"
              >
                Send Me The Kit <ArrowRight className="h-4 w-4" aria-hidden />
              </button>
            )}
          </div>

        </div>
      </section>

      {/* It's that simple */}
      <section className="bg-surface py-14">
        <div className="container-page grid gap-10 lg:grid-cols-[0.8fr_2.2fr] lg:items-center">
          <div>
            <h2 className="text-4xl">It's that simple.</h2>
            <span className="mt-2 block h-2 w-28 rounded-full bg-joy-yellow" />
            <p className="mt-4 text-lg text-muted-foreground">Live learning. Real progress.</p>
          </div>
          <div className="flex flex-col gap-8 lg:flex-row lg:items-start">
            <ol className="grid flex-1 gap-8 sm:grid-cols-3">
              {STEPS.map(({ n, icon: Icon, title, text }, i) => (
                <li key={n} className="relative">
                  <div className="flex items-center gap-3">
                    <span className="grid h-10 w-10 place-items-center rounded-full bg-primary text-lg font-bold text-primary-foreground">
                      {n}
                    </span>
                    <Icon className="h-7 w-7 text-primary" aria-hidden />
                  </div>
                  <h3 className="mt-4 text-2xl">{title}</h3>
                  <p className="mt-2 text-base text-muted-foreground">{text}</p>
                  {i < STEPS.length - 1 ? (
                    <ArrowRight
                      className="absolute -right-4 top-1 hidden h-6 w-6 text-primary sm:block"
                      aria-hidden
                    />
                  ) : null}
                </li>
              ))}
            </ol>
            <div className="relative hidden shrink-0 place-items-center xl:grid">
              <span
                className="absolute inset-0 -rotate-3 rounded-[45%_55%_50%_50%/60%_40%_60%_40%] bg-primary"
                aria-hidden
              />
              <p className="script-note relative px-8 py-6 text-center text-3xl leading-tight text-primary-foreground">
                Real Skills
                <br />A Brighter You
                <span className="mx-auto mt-1 block h-2 w-32 rounded-full bg-joy-yellow" />
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Free things */}
      <section className="container-page py-14">
        <h2 className="text-4xl">Start free, right now</h2>
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {[
            { to: "/taster" as const, title: "10-minute taster", text: "Your first useful answer from AI, step by step." },
            { to: "/quiz" as const, title: "Which class is for me?", text: "A few friendly questions and we point you at one class." },
            { to: "/prompts" as const, title: "Prompt library", text: "Copy-and-paste wording for letters, meals and customers." },
          ].map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className="rounded-2xl border-2 border-border bg-card p-7 shadow-soft transition-transform hover:-translate-y-1"
            >
              <h3 className="text-2xl">{item.title}</h3>
              <p className="mt-3 text-base text-muted-foreground">{item.text}</p>
              <span className="mt-5 inline-flex items-center gap-2 text-base font-bold text-primary">
                Start now <ArrowRight className="h-4 w-4" aria-hidden />
              </span>
            </Link>
          ))}
        </div>
      </section>

      <section className="container-page py-6">
        <Reassurance />
      </section>

      <section className="container-page grid gap-6 py-10 lg:grid-cols-2">
        <Link to="/tips" className="rounded-2xl bg-card p-8 shadow-lift md:p-10">
          <h2 className="text-4xl">Tips &amp; honest answers</h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Is ChatGPT safe? How do I spot an AI scam? Short, readable answers with nothing sold to
            you.
          </p>
          <span className="mt-6 inline-flex items-center gap-2 text-base font-bold text-primary">
            Read the guides <ArrowRight className="h-4 w-4" aria-hidden />
          </span>
        </Link>
        <Link
          to="/gift"
          className="rounded-2xl bg-primary p-8 text-primary-foreground shadow-lift md:p-10"
        >
          <h2 className="text-4xl text-primary-foreground">Give it as a gift</h2>
          <p className="mt-4 text-lg font-medium opacity-95">
            Know someone who feels left behind? Gift them a class, or bring a friend along to yours.
          </p>
          <span className="mt-6 inline-flex items-center gap-2 text-base font-bold">
            Gift a class <ArrowRight className="h-4 w-4" aria-hidden />
          </span>
        </Link>
      </section>
    </div>
  );
}
