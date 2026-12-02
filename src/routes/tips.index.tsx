import { createFileRoute, Link } from "@tanstack/react-router";
import { TIPS } from "@/lib/content/tips";
import { TIP_IMAGES, TIP_IMAGE_ALT } from "@/lib/content/tip-images";

export const Route = createFileRoute("/tips/")({
  head: () => ({
    meta: [
      { property: "og:url", content: "https://simplyailive.com/tips" },
      { title: "Plain-English AI Tips & Guides — Simply AI Live" },
      {
        name: "description",
        content:
          "Short, jargon-free articles about using AI safely and usefully: is ChatGPT safe, spotting AI scams, AI for grandparents and small business owners.",
      },
      { property: "og:title", content: "Plain-English AI Tips & Guides" },
      {
        property: "og:description",
        content: "Honest, readable answers to the questions beginners actually ask about AI.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "https://simplyailive.com/tips" }],
  }),
  component: TipsIndex,
});

function TipsIndex() {
  return (
    <div className="container-page py-14">
      <header className="max-w-3xl">
        <p className="text-lg font-semibold uppercase tracking-widest text-joy-teal">
          Read in a few minutes
        </p>
        <h1 className="mt-3 font-display text-6xl leading-none sm:text-7xl">
          TIPS & <span className="text-joy-blue">HONEST ANSWERS</span>
        </h1>
        <p className="mt-5 text-xl text-muted-foreground">
          The questions people ask us most, answered without jargon and without hype.
        </p>
      </header>

      <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {TIPS.map((tip) => (
          <article key={tip.slug} className="flex h-full flex-col rounded-[40px] bg-card p-2 shadow-lift">
            <div className={`overflow-hidden rounded-[32px] ${tip.accent}`}>
              {TIP_IMAGES[tip.slug] ? (
                <img
                  src={TIP_IMAGES[tip.slug]}
                  alt={TIP_IMAGE_ALT[tip.slug] ?? ""}
                  loading="lazy"
                  width={1200}
                  height={675}
                  className="block h-44 w-full object-cover"
                />
              ) : null}
              <div className="p-6">
                <p className="text-base font-bold uppercase tracking-wide opacity-80">
                  {tip.readMinutes} min read
                </p>
                <h2 className="mt-2 font-display text-3xl leading-tight">{tip.title}</h2>
              </div>
            </div>
            <div className="flex flex-1 flex-col p-6">
              <p className="flex-1 text-lg text-muted-foreground">{tip.description}</p>
              <Link
                to="/tips/$slug"
                params={{ slug: tip.slug }}
                className="mt-5 self-start rounded-full bg-joy-blue px-6 py-3 text-base font-bold text-primary-foreground"
              >
                Read it
              </Link>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
