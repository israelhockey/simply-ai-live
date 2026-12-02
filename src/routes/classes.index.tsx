import { createFileRoute } from "@tanstack/react-router";
import { queryOptions, useSuspenseQuery } from "@tanstack/react-query";
import { useState } from "react";
import { listClasses } from "@/lib/public-data.functions";
import { ClassCard } from "@/components/site/ClassCard";
import { TimezonePicker } from "@/components/site/TimezonePicker";
import { useTimezone } from "@/hooks/use-timezone";
import { FILTERS } from "@/lib/format";

const classesQuery = queryOptions({ queryKey: ["classes"], queryFn: () => listClasses() });

export const Route = createFileRoute("/classes/")({
  loader: ({ context }) => context.queryClient.ensureQueryData(classesQuery),
  head: () => ({
    meta: [
      { property: "og:url", content: "https://simplyailive.com/classes" },
      { title: "AI Classes for Beginners — Simply AI Live" },
      {
        name: "description",
        content:
          "Browse friendly live AI classes: free introductions, everyday AI, business AI and hands-on website building. Pick a date that suits you.",
      },
      { property: "og:title", content: "AI Classes for Beginners — Simply AI Live" },
      {
        property: "og:description",
        content: "Live, jargon-free AI classes with small groups and plenty of time for questions.",
      },
    ],
    links: [{ rel: "canonical", href: "https://simplyailive.com/classes" }],
  }),
  component: ClassesPage,
});

function ClassesPage() {
  const { data: classes } = useSuspenseQuery(classesQuery);
  const { timezone, setTimezone } = useTimezone();
  const [filter, setFilter] = useState<string>("all");

  const filtered = classes.filter((c) => {
    if (filter === "all") return true;
    if (filter === "free") return c.is_free;
    if (filter === "in-person") return c.format === "in_person";
    return c.category === filter;
  });

  return (
    <div className="container-page py-14">
      <header className="max-w-3xl">
        <h1 className="font-display text-4xl font-semibold text-foreground sm:text-5xl">
          Live AI classes, explained simply
        </h1>
        <p className="mt-4 text-xl text-muted-foreground">
          Every class is taught live, at a calm pace, with time for your questions. Choose a class,
          choose a time that works for you, and we will send the joining details.
        </p>
      </header>

      <div className="mt-8 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap gap-2" role="group" aria-label="Filter classes">
          {FILTERS.map((f) => (
            <button
              key={f.id}
              type="button"
              onClick={() => setFilter(f.id)}
              aria-pressed={filter === f.id}
              className={`rounded-full border px-4 py-2 text-base font-medium transition-colors ${
                filter === f.id
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-border bg-background text-foreground hover:bg-secondary"
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>
        <TimezonePicker timezone={timezone} onChange={setTimezone} />
      </div>

      {filtered.length === 0 ? (
        <p className="mt-12 rounded-2xl border border-border bg-card p-8 text-lg text-muted-foreground">
          No classes match this filter yet. Please try another one.
        </p>
      ) : (
        <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {filtered.map((klass) => (
            <ClassCard key={klass.id} klass={klass} timezone={timezone} />
          ))}
        </div>
      )}
    </div>
  );
}
