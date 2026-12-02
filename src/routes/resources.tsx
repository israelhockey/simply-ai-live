import { createFileRoute } from "@tanstack/react-router";
import { queryOptions, useSuspenseQuery } from "@tanstack/react-query";
import { listResources } from "@/lib/public-data.functions";
import { StarterKitForm } from "@/components/site/StarterKitForm";

const resourcesQuery = queryOptions({ queryKey: ["resources"], queryFn: () => listResources() });

export const Route = createFileRoute("/resources")({
  loader: ({ context }) => context.queryClient.ensureQueryData(resourcesQuery),
  head: () => ({
    meta: [
      { property: "og:url", content: "https://simplyailive.com/resources" },
      { title: "Free AI Resources & Starter Kit — Simply AI Live" },
      {
        name: "description",
        content:
          "Download our free AI Starter Kit: 25 simple ChatGPT prompts, safety tips and checklists for everyday life and small business.",
      },
      { property: "og:title", content: "Free AI Resources & Starter Kit — Simply AI Live" },
      {
        property: "og:description",
        content: "Simple, printable AI guides written in plain English.",
      },
    ],
    links: [{ rel: "canonical", href: "https://simplyailive.com/resources" }],
  }),
  component: ResourcesPage,
});

function ResourcesPage() {
  const { data: resources } = useSuspenseQuery(resourcesQuery);

  return (
    <div className="container-page py-14">
      <header className="max-w-3xl">
        <h1 className="font-display text-4xl font-semibold text-foreground sm:text-5xl">
          Free resources
        </h1>
        <p className="mt-4 text-xl text-muted-foreground">
          Short, printable guides in plain English. Start with the free AI Starter Kit — 25 simple
          prompts you can copy and use today.
        </p>
      </header>

      <div className="mt-10 grid gap-10 lg:grid-cols-[1.2fr_1fr]">
        <div className="grid gap-6 sm:grid-cols-2">
          {resources.map((resource) => (
            <article
              key={resource.id}
              className="flex h-full flex-col rounded-3xl border border-border bg-card p-6 shadow-soft"
            >
              <div className="flex items-center gap-2">
                <span className="rounded-full bg-secondary px-3 py-1 text-sm font-medium">
                  {resource.category ?? "Guide"}
                </span>
                {resource.status === "coming_soon" ? (
                  <span className="rounded-full bg-muted px-3 py-1 text-sm">Coming soon</span>
                ) : null}
              </div>
              <h2 className="mt-4 font-display text-2xl font-semibold">{resource.title}</h2>
              <p className="mt-2 flex-1 text-base text-muted-foreground">{resource.description}</p>
              {resource.audience ? (
                <p className="mt-3 text-base text-foreground/80">For: {resource.audience}</p>
              ) : null}
            </article>
          ))}
        </div>

        <aside className="lg:sticky lg:top-28 lg:self-start">
          <StarterKitForm sourcePage="/resources" />
        </aside>
      </div>
    </div>
  );
}
