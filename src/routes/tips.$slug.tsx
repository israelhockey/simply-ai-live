import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { Sparkles, Check, Copy, AlertTriangle, Zap } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { findTip, TIPS } from "@/lib/content/tips";
import { TIP_IMAGES, TIP_IMAGE_ALT } from "@/lib/content/tip-images";
import { Reassurance } from "@/components/site/Reassurance";

const SECTION_ACCENTS = [
  "bg-joy-pink text-primary-foreground",
  "bg-joy-blue text-primary-foreground",
  "bg-joy-yellow text-foreground",
  "bg-joy-teal text-primary-foreground",
];

function PromptBox({ label, prompt }: { label?: string | undefined; prompt: string }) {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(prompt);
      setCopied(true);
      toast.success("Copied — paste it straight in");
      setTimeout(() => setCopied(false), 2000);
    } catch {
      toast.error("Couldn't copy — select the text and copy it by hand");
    }
  };

  return (
    <div className="mt-5 rounded-[28px] border-4 border-joy-blue/25 bg-secondary/40 p-5">
      <p className="text-sm font-bold uppercase tracking-widest text-joy-blue">
        {label ?? "Copy this prompt"}
      </p>
      <p className="mt-3 whitespace-pre-line font-mono text-lg leading-relaxed text-foreground">
        {prompt}
      </p>
      <button
        type="button"
        onClick={copy}
        className="mt-4 inline-flex items-center gap-2 rounded-full bg-joy-blue px-6 py-3 text-base font-bold text-primary-foreground"
      >
        {copied ? <Check className="h-5 w-5" aria-hidden /> : <Copy className="h-5 w-5" aria-hidden />}
        {copied ? "Copied" : "Copy prompt"}
      </button>
    </div>
  );
}


export const Route = createFileRoute("/tips/$slug")({
  loader: ({ params }) => {
    const tip = findTip(params.slug);
    if (!tip) throw notFound();
    return { tip };
  },
  head: ({ params, loaderData }) => {
    if (!loaderData) {
      return { meta: [{ title: "Article not found — Simply AI Live" }, { name: "robots", content: "noindex" }] };
    }
    const { tip } = loaderData;
    return {
      meta: [
        { title: `${tip.title} — Simply AI Live` },
        { name: "description", content: tip.description },
        { property: "og:title", content: tip.title },
        { property: "og:description", content: tip.description },
        { property: "og:type", content: "article" },
        { name: "twitter:card", content: "summary_large_image" },
        { property: "og:url", content: `https://simplyailive.com/tips/${params.slug}` },
      ],
      links: [{ rel: "canonical", href: `https://simplyailive.com/tips/${params.slug}` }],
    };
  },
  notFoundComponent: TipNotFound,
  component: TipPage,
});

function TipNotFound() {
  return (
    <div className="container-page py-20">
      <h1 className="font-display text-5xl">We couldn't find that article</h1>
      <Link
        to="/tips"
        className="mt-6 inline-flex rounded-full bg-joy-blue px-7 py-4 text-lg font-bold text-primary-foreground"
      >
        See all tips
      </Link>
    </div>
  );
}

function TipPage() {
  const { tip } = Route.useLoaderData();
  const others = TIPS.filter((t) => t.slug !== tip.slug).slice(0, 3);

  return (
    <div className="container-page py-14">
      <article className="mx-auto max-w-3xl">
        <Link to="/tips" className="text-lg font-bold text-joy-blue underline decoration-2 underline-offset-4">
          ← All tips
        </Link>
        <div className={`mt-6 overflow-hidden rounded-[40px] shadow-lift ${tip.accent}`}>
          <div className="p-8 md:p-12">
            <p className="text-base font-bold uppercase tracking-wide opacity-80">
              {tip.readMinutes} min read
            </p>
            <h1 className="mt-2 font-display text-5xl leading-none sm:text-6xl">{tip.title}</h1>
          </div>
          {TIP_IMAGES[tip.slug] ? (
            <img
              src={TIP_IMAGES[tip.slug]}
              alt={TIP_IMAGE_ALT[tip.slug] ?? ""}
              width={1200}
              height={675}
              className="block w-full object-cover"
            />
          ) : null}
        </div>

        <p className="mt-8 text-2xl leading-relaxed text-foreground">{tip.intro}</p>

        {tip.quickWins?.length ? (
          <div className="mt-8 rounded-[32px] bg-joy-teal/12 p-7">
            <p className="flex items-center gap-3 font-display text-3xl">
              <Zap className="h-7 w-7 text-joy-teal" aria-hidden /> Start here
            </p>
            <ul className="mt-4 space-y-3">
              {tip.quickWins.map((win) => (
                <li key={win} className="flex items-start gap-3 text-xl leading-relaxed">
                  <Check className="mt-1 h-6 w-6 shrink-0 text-joy-teal" aria-hidden />
                  <span>{win}</span>
                </li>
              ))}
            </ul>
          </div>
        ) : null}

        {tip.sections.map((section, index) => (
          <section key={section.heading} className="mt-10">
            <div className="flex items-start gap-4">
              <span
                aria-hidden
                className={`mt-1 grid h-12 w-12 shrink-0 place-items-center rounded-2xl font-display text-2xl ${SECTION_ACCENTS[index % SECTION_ACCENTS.length]}`}
              >
                {index + 1}
              </span>
              <h2 className="font-display text-4xl">{section.heading}</h2>
            </div>
            <div className="mt-4 border-l-4 border-secondary pl-6">
              {section.body.map((para) => (
                <p key={para} className="mt-4 text-xl leading-relaxed text-muted-foreground first:mt-0">
                  {para}
                </p>
              ))}
              {section.bullets?.length ? (
                <ul className="mt-5 space-y-3">
                  {section.bullets.map((item) => (
                    <li key={item} className="flex items-start gap-3 text-xl leading-relaxed">
                      <span
                        aria-hidden
                        className="mt-2.5 h-3 w-3 shrink-0 rounded-full bg-joy-pink"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              ) : null}
              {section.prompt ? (
                <PromptBox label={section.promptLabel} prompt={section.prompt} />
              ) : null}
            </div>
          </section>
        ))}

        {tip.mistakes?.length ? (
          <section className="mt-12 rounded-[32px] border-4 border-joy-pink/30 bg-card p-7">
            <h2 className="flex items-center gap-3 font-display text-3xl">
              <AlertTriangle className="h-7 w-7 text-joy-pink" aria-hidden /> Common mistakes
            </h2>
            <ul className="mt-4 space-y-3">
              {tip.mistakes.map((m) => (
                <li key={m} className="flex items-start gap-3 text-xl leading-relaxed text-muted-foreground">
                  <span aria-hidden className="mt-2.5 h-3 w-3 shrink-0 rounded-full bg-joy-pink" />
                  <span>{m}</span>
                </li>
              ))}
            </ul>
          </section>
        ) : null}

        {tip.faqs?.length ? (
          <section className="mt-10">
            <h2 className="font-display text-4xl">Questions people ask us</h2>
            <div className="mt-5 space-y-4">
              {tip.faqs.map((faq) => (
                <div key={faq.q} className="rounded-[28px] bg-secondary/40 p-6">
                  <h3 className="font-display text-2xl">{faq.q}</h3>
                  <p className="mt-2 text-xl leading-relaxed text-muted-foreground">{faq.a}</p>
                </div>
              ))}
            </div>
          </section>
        ) : null}

        <p className="mt-10 flex items-start gap-4 rounded-[32px] bg-joy-yellow p-8 text-xl font-semibold">
          <Sparkles className="mt-1 h-7 w-7 shrink-0" aria-hidden />
          <span>{tip.takeaway}</span>
        </p>


        <div className="mt-10 flex flex-col gap-4 sm:flex-row">
          <Link
            to="/classes"
            className="rounded-full bg-joy-blue px-8 py-4 text-center text-lg font-bold text-primary-foreground"
          >
            Book a friendly class
          </Link>
          <Link
            to="/taster"
            className="rounded-full border-4 border-joy-yellow bg-card px-8 py-4 text-center text-lg font-bold"
          >
            Free 10-minute taster
          </Link>
        </div>
      </article>

      <section className="mt-16">
        <h2 className="font-display text-4xl">More like this</h2>
        <div className="mt-6 grid gap-6 md:grid-cols-3">
          {others.map((other) => (
            <Link
              key={other.slug}
              to="/tips/$slug"
              params={{ slug: other.slug }}
              className="rounded-[32px] bg-card p-6 shadow-soft transition-transform hover:-translate-y-1"
            >
              <h3 className="font-display text-2xl">{other.title}</h3>
              <p className="mt-2 text-base text-muted-foreground">{other.description}</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="mt-14">
        <Reassurance />
      </section>
    </div>
  );
}
