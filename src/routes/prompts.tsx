import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { PROMPT_COUNT, PROMPT_GROUPS } from "@/lib/content/prompts";

export const Route = createFileRoute("/prompts")({
  head: () => ({
    meta: [
      { property: "og:url", content: "https://simplyailive.com/prompts" },
      { title: `${PROMPT_COUNT} Free ChatGPT Prompts in Plain English — Simply AI Live` },
      {
        name: "description",
        content:
          "A free, copy-and-paste prompt library for everyday life and small business. Written in plain English for people new to AI.",
      },
      { property: "og:title", content: "Free ChatGPT Prompt Library — Plain English" },
      {
        property: "og:description",
        content: "Copy, paste, done. Prompts for letters, meals, customers, safety and more.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "https://simplyailive.com/prompts" }],
  }),
  component: PromptsPage,
});

function PromptCard({ title, text }: { title: string; text: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <article className="flex h-full flex-col rounded-[32px] bg-card p-6 shadow-soft">
      <h3 className="font-display text-2xl">{title}</h3>
      <p className="mt-3 flex-1 text-lg leading-relaxed text-muted-foreground">{text}</p>
      <button
        type="button"
        onClick={() => {
          void navigator.clipboard.writeText(text).then(() => {
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
          });
        }}
        className="mt-5 self-start rounded-full bg-joy-blue px-6 py-3 text-base font-bold text-primary-foreground"
      >
        {copied ? "Copied!" : "Copy prompt"}
      </button>
    </article>
  );
}

function PromptsPage() {
  const [query, setQuery] = useState("");
  const term = query.trim().toLowerCase();

  return (
    <div className="container-page py-14">
      <header className="max-w-3xl">
        <p className="text-lg font-semibold uppercase tracking-widest text-joy-blue">
          Free · Copy and paste
        </p>
        <h1 className="mt-3 font-display text-6xl leading-none sm:text-7xl">
          THE PROMPT <span className="text-joy-blue">LIBRARY</span>
        </h1>
        <p className="mt-5 text-xl text-muted-foreground">
          {PROMPT_COUNT} things you can say to ChatGPT, written the way you would actually say them.
          Copy one, paste it in, change the words in brackets.
        </p>
      </header>

      <div className="mt-8 max-w-xl">
        <label htmlFor="prompt-search" className="block text-lg font-semibold">
          Search the prompts
        </label>
        <input
          id="prompt-search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="letter, meals, customer, scam…"
          className="mt-2 h-14 w-full rounded-2xl border-2 border-input bg-background px-4 text-lg"
        />
      </div>

      {PROMPT_GROUPS.map((group) => {
        const items = group.prompts.filter(
          (p) =>
            !term ||
            p.title.toLowerCase().includes(term) ||
            p.text.toLowerCase().includes(term),
        );
        if (items.length === 0) return null;
        return (
          <section key={group.id} className="mt-12">
            <div className={`rounded-[40px] p-8 shadow-lift ${group.accent}`}>
              <h2 className="font-display text-4xl">{group.title}</h2>
              <p className="mt-2 text-lg font-medium opacity-95">{group.blurb}</p>
            </div>
            <div className="mt-6 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
              {items.map((p) => (
                <PromptCard key={p.title} title={p.title} text={p.text} />
              ))}
            </div>
          </section>
        );
      })}

      <section className="mt-14 rounded-[48px] bg-joy-yellow p-8 text-center shadow-lift md:p-14">
        <h2 className="font-display text-5xl">WANT SOMEONE TO SIT WITH YOU?</h2>
        <p className="mx-auto mt-4 max-w-2xl text-xl font-medium">
          Prompts are easy once someone shows you the rhythm. That is exactly what our live classes
          do — small groups, patient teachers, every question welcome.
        </p>
        <div className="mt-8 flex flex-col justify-center gap-4 sm:flex-row">
          <Link
            to="/classes"
            className="rounded-full bg-joy-blue px-8 py-4 text-lg font-bold text-primary-foreground"
          >
            Book a class
          </Link>
          <Link to="/taster" className="rounded-full border-4 border-card bg-card px-8 py-4 text-lg font-bold">
            Try the free 10-minute lesson
          </Link>
        </div>
      </section>
    </div>
  );
}
