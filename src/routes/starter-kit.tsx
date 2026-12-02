import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";

import {
  KIT_CHECKLIST,
  KIT_FAQ,
  KIT_FIRST_WEEK,
  KIT_GLOSSARY,
  KIT_MISTAKES,
  KIT_PROMPT_COUNT,
  KIT_PROMPT_GROUPS,
  KIT_RECIPE,
  KIT_SAFETY,
  KIT_TOOLS,
} from "@/lib/content/starter-kit";

export const Route = createFileRoute("/starter-kit")({
  head: () => ({
    meta: [
      { title: `The Free AI Starter Kit — ${KIT_PROMPT_COUNT} Prompts, Safety & a 7-Day Plan` },
      {
        name: "description",
        content:
          "Everything a beginner needs to start using AI this week: copy-and-paste prompts, a 7-day plan, safety rules, a plain-English glossary and a printable checklist.",
      },
      { property: "og:title", content: "The Free AI Starter Kit — Simply AI Live" },
      {
        property: "og:description",
        content: "Prompts, a 7-day plan, safety rules and a printable checklist. Free, no jargon.",
      },
      { property: "og:type", content: "article" },
      { property: "og:url", content: "https://simplyailive.com/starter-kit" },
      { property: "og:image", content: "https://simplyailive.com/og-image.png" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: "https://simplyailive.com/og-image.png" },
    ],
    links: [{ rel: "canonical", href: "https://simplyailive.com/starter-kit" }],
  }),
  component: StarterKitPage,
});

function SectionHeading({ n, title, blurb }: { n: string; title: string; blurb?: string }) {
  return (
    <header className="max-w-3xl">
      <p className="text-sm font-bold uppercase tracking-widest text-joy-blue">Part {n}</p>
      <h2 className="mt-2 font-display text-4xl leading-tight sm:text-5xl">{title}</h2>
      {blurb ? <p className="mt-3 text-lg text-muted-foreground">{blurb}</p> : null}
    </header>
  );
}

function PromptCard({ title, text }: { title: string; text: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <article className="flex h-full flex-col rounded-[28px] bg-card p-5 shadow-soft">
      <h3 className="font-display text-xl">{title}</h3>
      <p className="mt-2 flex-1 text-base leading-relaxed text-muted-foreground">{text}</p>
      <button
        type="button"
        onClick={() => {
          void navigator.clipboard.writeText(text).then(() => {
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
          });
        }}
        className="mt-4 self-start rounded-full bg-joy-blue px-5 py-2.5 text-sm font-bold text-primary-foreground print:hidden"
      >
        {copied ? "Copied!" : "Copy prompt"}
      </button>
    </article>
  );
}

function StarterKitPage() {
  const [ticked, setTicked] = useState<Record<number, boolean>>({});
  const done = Object.values(ticked).filter(Boolean).length;

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (new URLSearchParams(window.location.search).get("download") !== "1") return;
    const timer = window.setTimeout(() => window.print(), 900);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <div className="container-page space-y-20 py-14 print:py-4">
      <header className="max-w-3xl">
        <p className="text-lg font-semibold uppercase tracking-widest text-joy-blue">
          Free · Yours to keep
        </p>
        <h1 className="mt-3 font-display text-6xl leading-none sm:text-7xl">The AI Starter Kit</h1>
        <p className="mt-5 text-xl leading-relaxed text-muted-foreground">
          Everything you need to actually start using AI this week — {KIT_PROMPT_COUNT} copy-and-paste
          prompts, a 7-day plan, the safety rules that matter, a plain-English glossary and a
          printable checklist. No jargon, no cost, no catch.
        </p>
        <div className="mt-7 flex flex-wrap gap-3 print:hidden">
          <button
            type="button"
            onClick={() => window.print()}
            className="rounded-full bg-joy-blue px-6 py-3 text-base font-bold text-primary-foreground"
          >
            Print or save as PDF
          </button>
          <Link
            to="/classes"
            className="rounded-full border-2 border-foreground px-6 py-3 text-base font-bold"
          >
            See live classes
          </Link>
        </div>
      </header>

      <section className="space-y-6">
        <SectionHeading
          n="1"
          title="Start here: 5 minutes"
          blurb="If you do nothing else today, do this."
        />
        <ol className="grid gap-4 md:grid-cols-3">
          {[
            ["Open it", "Go to chatgpt.com and create a free account. That's the whole setup."],
            ["Type like a person", "Ask it something real, in your own words. Full sentences are fine."],
            ["Talk back", "If the answer isn't right, say so: 'shorter', 'friendlier', 'try again'."],
          ].map(([t, d], i) => (
            <li key={t} className="rounded-[28px] bg-card p-6 shadow-soft">
              <span className="font-display text-4xl text-joy-blue">{i + 1}</span>
              <h3 className="mt-2 font-display text-2xl">{t}</h3>
              <p className="mt-2 text-base text-muted-foreground">{d}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="space-y-6">
        <SectionHeading
          n="2"
          title="The recipe for a good prompt"
          blurb="A good answer is almost always the result of five small details."
        />
        <div className="grid gap-3 md:grid-cols-2">
          {KIT_RECIPE.map((row) => (
            <div key={row.label} className="rounded-[24px] bg-card p-5 shadow-soft">
              <p className="text-sm font-bold uppercase tracking-wide text-joy-blue">{row.label}</p>
              <p className="mt-1 text-lg">{row.detail}</p>
            </div>
          ))}
        </div>
      </section>

      {KIT_PROMPT_GROUPS.map((group, i) => (
        <section key={group.id} className="space-y-6">
          <SectionHeading n={String(3 + i)} title={group.title} blurb={group.blurb} />
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {group.prompts.map((p) => (
              <PromptCard key={p.title} title={p.title} text={p.text} />
            ))}
          </div>
        </section>
      ))}

      <section className="space-y-6">
        <SectionHeading n="6" title="Your first week" blurb="Ten minutes a day. That's all it takes." />
        <ol className="space-y-3">
          {KIT_FIRST_WEEK.map((row) => (
            <li key={row.day} className="flex flex-wrap items-baseline gap-x-4 gap-y-1 rounded-[24px] bg-card p-5 shadow-soft">
              <span className="font-display text-xl text-joy-blue">{row.day}</span>
              <span className="flex-1 text-lg">{row.task}</span>
              <span className="text-sm font-semibold text-muted-foreground">{row.time}</span>
            </li>
          ))}
        </ol>
      </section>

      <section className="space-y-6">
        <SectionHeading n="7" title="Staying safe and sensible" blurb="Six rules that keep you out of trouble." />
        <div className="grid gap-4 md:grid-cols-2">
          {KIT_SAFETY.map((s) => (
            <div key={s.title} className="rounded-[28px] bg-card p-6 shadow-soft">
              <h3 className="font-display text-2xl">{s.title}</h3>
              <p className="mt-2 text-base leading-relaxed text-muted-foreground">{s.body}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="space-y-6">
        <SectionHeading n="8" title="Five mistakes beginners make" />
        <div className="space-y-3">
          {KIT_MISTAKES.map((m) => (
            <div key={m.wrong} className="grid gap-3 rounded-[24px] bg-card p-5 shadow-soft md:grid-cols-2">
              <p className="text-lg text-muted-foreground line-through decoration-2">{m.wrong}</p>
              <p className="text-lg font-medium">{m.right}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="space-y-6">
        <SectionHeading n="9" title="Words people use (in plain English)" />
        <dl className="grid gap-3 md:grid-cols-2">
          {KIT_GLOSSARY.map((g) => (
            <div key={g.term} className="rounded-[24px] bg-card p-5 shadow-soft">
              <dt className="font-display text-xl">{g.term}</dt>
              <dd className="mt-1 text-base text-muted-foreground">{g.meaning}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="space-y-6">
        <SectionHeading n="10" title="Free tools worth knowing" blurb="You don't need all of them. Start with the first one." />
        <div className="grid gap-4 md:grid-cols-3">
          {KIT_TOOLS.map((t) => (
            <div key={t.name} className="rounded-[28px] bg-card p-6 shadow-soft">
              <h3 className="font-display text-2xl">{t.name}</h3>
              <p className="mt-2 text-base text-muted-foreground">{t.use}</p>
              <p className="mt-3 text-sm font-bold uppercase tracking-wide text-joy-blue">{t.cost}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="space-y-6">
        <SectionHeading n="11" title="Your printable checklist" blurb="Tick them off as you go. There is no rush." />
        <div className="rounded-[32px] bg-card p-6 shadow-soft">
          <p className="text-base font-semibold text-joy-blue print:hidden">
            {done} of {KIT_CHECKLIST.length} done
          </p>
          <ul className="mt-4 space-y-3">
            {KIT_CHECKLIST.map((item, i) => (
              <li key={item} className="flex items-start gap-3">
                <input
                  id={`kit-check-${i}`}
                  type="checkbox"
                  checked={Boolean(ticked[i])}
                  onChange={(e) => setTicked((prev) => ({ ...prev, [i]: e.target.checked }))}
                  className="mt-1 h-6 w-6"
                />
                <label htmlFor={`kit-check-${i}`} className="text-lg">
                  {item}
                </label>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="space-y-6">
        <SectionHeading n="12" title="Questions we get a lot" />
        <div className="space-y-3">
          {KIT_FAQ.map((f) => (
            <details key={f.q} className="rounded-[24px] bg-card p-5 shadow-soft">
              <summary className="cursor-pointer font-display text-xl">{f.q}</summary>
              <p className="mt-2 text-base leading-relaxed text-muted-foreground">{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="rounded-[32px] bg-card p-8 shadow-lift print:hidden">
        <h2 className="font-display text-4xl">Want someone to walk you through it?</h2>
        <p className="mt-3 max-w-2xl text-lg text-muted-foreground">
          Our live classes are small, friendly and completely jargon-free. You follow along on your
          own screen and you can ask anything, however basic it feels.
        </p>
        <Link
          to="/classes"
          className="mt-6 inline-block rounded-full bg-joy-blue px-7 py-4 text-lg font-bold text-primary-foreground"
        >
          Book a live class
        </Link>
      </section>
    </div>
  );
}
