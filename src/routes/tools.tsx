import { createFileRoute } from "@tanstack/react-router";
import { queryOptions, useSuspenseQuery } from "@tanstack/react-query";
import { listTools } from "@/lib/public-data.functions";
import { trackAffiliateClick } from "@/lib/public-actions.functions";

const toolsQuery = queryOptions({
  queryKey: ["tools"],
  queryFn: async () => (await listTools()) ?? [],
});

export const Route = createFileRoute("/tools")({
  loader: ({ context }) => context.queryClient.ensureQueryData(toolsQuery),
  errorComponent: () => (
    <div className="container-page py-14">
      <h1 className="font-display text-3xl font-semibold">We couldn&apos;t load the tools list</h1>
      <p className="mt-3 text-lg text-muted-foreground">
        Please refresh the page in a moment and it should come back.
      </p>
    </div>
  ),
  head: () => ({
    meta: [
      { property: "og:url", content: "https://simplyailive.com/tools" },
      { title: "Recommended AI Tools for Beginners — Simply AI Live" },
      {
        name: "description",
        content:
          "A short, honest list of AI tools we actually use in class, with what each one is best for, whether it has a free plan and how hard it is to learn.",
      },
      { property: "og:title", content: "Recommended AI Tools for Beginners — Simply AI Live" },
      {
        property: "og:description",
        content: "Only the tools we teach with — explained in plain English.",
      },
    ],
    links: [{ rel: "canonical", href: "https://simplyailive.com/tools" }],
  }),
  component: ToolsPage,
});

function ToolsPage() {
  const { data: tools } = useSuspenseQuery(toolsQuery);

  return (
    <div className="container-page py-14">
      <header className="max-w-3xl">
        <h1 className="font-display text-4xl font-semibold sm:text-5xl">Recommended tools</h1>
        <p className="mt-4 text-xl text-muted-foreground">
          We only recommend tools we use in our own classes. Some links are affiliate links, which
          means we may earn a small commission at no extra cost to you. It never changes what we
          teach.
        </p>
      </header>

      <div className="mt-10 grid gap-6 md:grid-cols-2">
        {tools.map((tool) => (
          <article key={tool.id} className="rounded-3xl border border-border bg-card p-6 shadow-soft">
            <div className="flex flex-wrap items-center gap-2">
              <h2 className="font-display text-2xl font-semibold">{tool.name}</h2>
              {tool.used_in_class ? (
                <span className="rounded-full bg-accent px-3 py-1 text-sm font-semibold text-accent-foreground">
                  Used in class
                </span>
              ) : null}
              {tool.has_free_plan ? (
                <span className="rounded-full bg-secondary px-3 py-1 text-sm">Free plan</span>
              ) : null}
            </div>
            <p className="mt-3 text-base text-muted-foreground">{tool.description}</p>
            {tool.best_for ? (
              <p className="mt-3 text-base"><strong>Best for:</strong> {tool.best_for}</p>
            ) : null}
            <p className="mt-1 text-base">
              <strong>How easy:</strong> {tool.difficulty}
              {tool.starting_price ? ` · From ${tool.starting_price}` : ""}
            </p>

            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <div>
                <p className="text-base font-semibold">What we like</p>
                <ul className="mt-1 list-inside list-disc text-base text-muted-foreground">
                  {tool.advantages.map((a) => (
                    <li key={a}>{a}</li>
                  ))}
                </ul>
              </div>
              <div>
                <p className="text-base font-semibold">Things to know</p>
                <ul className="mt-1 list-inside list-disc text-base text-muted-foreground">
                  {tool.limitations.map((l) => (
                    <li key={l}>{l}</li>
                  ))}
                </ul>
              </div>
            </div>

            {tool.public_url ? (
              <a
                href={tool.public_url}
                target="_blank"
                rel="noopener noreferrer nofollow sponsored"
                onClick={() => {
                  void trackAffiliateClick({ data: { toolId: tool.id, sourcePage: "/tools" } });
                }}
                className="mt-5 inline-flex rounded-xl bg-primary px-5 py-3 text-base font-semibold text-primary-foreground"
              >
                Visit {tool.name}
              </a>
            ) : null}
            {tool.is_affiliate && tool.disclosure_text ? (
              <p className="mt-3 text-sm text-muted-foreground">{tool.disclosure_text}</p>
            ) : null}
          </article>
        ))}
      </div>
    </div>
  );
}
