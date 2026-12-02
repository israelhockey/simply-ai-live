import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { Reassurance } from "@/components/site/Reassurance";

export const Route = createFileRoute("/taster")({
  head: () => ({
    meta: [
      { property: "og:url", content: "https://simplyailive.com/taster" },
      { title: "Free 10-Minute AI Taster Lesson — Simply AI Live" },
      {
        name: "description",
        content:
          "Try AI right now with a free, no-signup 10-minute lesson. Four simple steps, plain English, nothing to install.",
      },
      { property: "og:title", content: "Free 10-Minute AI Taster Lesson" },
      {
        property: "og:description",
        content: "Four simple steps to your first useful answer from AI. No signup, no jargon.",
      },
      { property: "og:type", content: "article" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "https://simplyailive.com/taster" }],
  }),
  component: TasterPage,
});

const STEPS = [
  {
    minutes: "0–2 min",
    title: "Open it",
    tile: "bg-joy-teal text-primary-foreground",
    body: [
      "In your normal web browser, go to chatgpt.com. It is free to use.",
      "You will see a box at the bottom that says something like “Ask anything”. That is where you type. That's the whole interface.",
    ],
    prompt: null,
  },
  {
    minutes: "2–4 min",
    title: "Say hello, properly",
    tile: "bg-joy-pink text-primary-foreground",
    body: [
      "Copy the message below and paste it in. It tells the AI who it is talking to, which is the single biggest trick to getting useful answers.",
    ],
    prompt:
      "You are helping someone who has never used AI before. Speak in plain English, no jargon. Ask me three short questions about my day, then suggest one small job you could do for me right now.",
  },
  {
    minutes: "4–7 min",
    title: "Give it a real job",
    tile: "bg-joy-yellow text-foreground",
    body: [
      "Now hand it something you actually need. Pick whichever of these fits your week and change the words in brackets.",
    ],
    prompt:
      "Write a warm, polite message to [person] about [thing I need to sort out]. Keep it under 150 words and make it sound like me: friendly and straightforward.",
  },
  {
    minutes: "7–10 min",
    title: "Push back on it",
    tile: "bg-joy-blue text-primary-foreground",
    body: [
      "This is the part people miss. You do not have to accept the first answer. Reply in ordinary words — “shorter”, “warmer”, “that's not quite right, more like this”.",
      "That back-and-forth is the whole skill. Everything we teach in class is built on it.",
    ],
    prompt: "That's close. Make it shorter and warmer, and take out anything that sounds stiff.",
  },
] as const;

function CopyBox({ text }: { text: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <div className="mt-4 rounded-3xl bg-background/95 p-5 text-left text-foreground shadow-soft">
      <p className="text-lg leading-relaxed">{text}</p>
      <button
        type="button"
        onClick={() => {
          void navigator.clipboard.writeText(text).then(() => {
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
          });
        }}
        className="mt-4 rounded-full bg-joy-blue px-5 py-2 text-base font-bold text-primary-foreground"
      >
        {copied ? "Copied!" : "Copy this"}
      </button>
    </div>
  );
}

function TasterPage() {
  return (
    <div className="overflow-hidden pb-10">
      <section className="container-page py-14 text-center">
        <p className="text-lg font-semibold uppercase tracking-widest text-joy-teal">
          Free · No signup · Nothing to install
        </p>
        <h1 className="mt-4 font-display text-6xl leading-none sm:text-7xl">
          TRY AI IN <span className="text-joy-blue">10 MINUTES</span>
        </h1>
        <p className="mx-auto mt-6 max-w-2xl text-xl text-muted-foreground">
          Have a cup of tea to hand and follow these four steps. By the end you will have made AI do
          something genuinely useful for you — no class, no account with us, no catch.
        </p>
      </section>

      <section className="container-page grid gap-6 pb-6 md:grid-cols-2">
        {STEPS.map((step) => (
          <article key={step.title} className={`rounded-[40px] p-8 shadow-lift ${step.tile}`}>
            <span className="font-display text-3xl opacity-70">{step.minutes}</span>
            <h2 className="mt-1 font-display text-4xl">{step.title}</h2>
            {step.body.map((line) => (
              <p key={line} className="mt-4 text-lg font-medium opacity-95">
                {line}
              </p>
            ))}
            {step.prompt ? <CopyBox text={step.prompt} /> : null}
          </article>
        ))}
      </section>

      <section className="container-page py-10">
        <div className="rounded-[48px] bg-card p-8 text-center shadow-lift md:p-14">
          <h2 className="font-display text-5xl">HOW DID THAT GO?</h2>
          <p className="mx-auto mt-4 max-w-2xl text-xl text-muted-foreground">
            If it clicked, our live classes take you much further — photos, safety, your business,
            even building a website. If it didn't, come to a class and we will sit with you until it
            does.
          </p>
          <div className="mt-8 flex flex-col justify-center gap-4 sm:flex-row">
            <Link
              to="/quiz"
              className="rounded-full bg-joy-blue px-8 py-4 text-lg font-bold text-primary-foreground"
            >
              Find my right class
            </Link>
            <Link
              to="/prompts"
              className="rounded-full border-4 border-joy-yellow bg-card px-8 py-4 text-lg font-bold"
            >
              Browse the prompt library
            </Link>
          </div>
        </div>
      </section>

      <section className="container-page py-6">
        <Reassurance />
      </section>
    </div>
  );
}
