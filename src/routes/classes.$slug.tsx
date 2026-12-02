import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { queryOptions, useSuspenseQuery } from "@tanstack/react-query";
import { CheckCircle2 } from "lucide-react";
import { getClassBySlug } from "@/lib/public-data.functions";
import { TimezonePicker } from "@/components/site/TimezonePicker";
import { classBrand } from "@/lib/content/class-brand";
import { useTimezone } from "@/hooks/use-timezone";
import {
  CATEGORY_LABELS,
  formatDayDate,
  formatFormat,
  formatPrice,
  formatTime,
  multiZoneLine,
} from "@/lib/format";

const classQuery = (slug: string) =>
  queryOptions({ queryKey: ["class", slug], queryFn: () => getClassBySlug({ data: { slug } }) });

export const Route = createFileRoute("/classes/$slug")({
  loader: async ({ context, params }) => {
    const data = await context.queryClient.ensureQueryData(classQuery(params.slug));
    if (!data) throw notFound();
    return data;
  },
  head: ({ params, loaderData }) => {
    if (!loaderData) {
      return { meta: [{ title: "Class not found — Simply AI Live" }, { name: "robots", content: "noindex" }] };
    }
    const title = loaderData.seo_title ?? `${loaderData.title} — Simply AI Live`;
    const description = loaderData.seo_description ?? loaderData.outcome;
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:url", content: `https://simplyailive.com/classes/${params.slug}` },
      ],
      links: [{ rel: "canonical", href: `https://simplyailive.com/classes/${params.slug}` }],
    };
  },
  errorComponent: () => (
    <div className="container-page py-20 text-center">
      <h1 className="font-display text-3xl font-semibold">This class didn't load</h1>
      <p className="mt-3 text-lg text-muted-foreground">Please refresh the page or try again shortly.</p>
    </div>
  ),
  notFoundComponent: () => (
    <div className="container-page py-20 text-center">
      <h1 className="font-display text-3xl font-semibold">We couldn't find that class</h1>
      <Link to="/classes" className="mt-4 inline-block text-lg text-primary underline">
        See all classes
      </Link>
    </div>
  ),
  component: ClassPage,
});

function ClassPage() {
  const { slug } = Route.useParams();
  const { data } = useSuspenseQuery(classQuery(slug));
  const { timezone, setTimezone } = useTimezone();
  const brand = classBrand(slug);
  if (!data) return null;

  return (
    <div className="container-page py-14">
      <nav aria-label="Breadcrumb" className="text-base text-muted-foreground">
        <Link to="/classes" className="hover:underline">
          Classes
        </Link>
        <span aria-hidden> / </span>
        <span className="text-foreground">{data.title}</span>
      </nav>

      <div
        className="relative mt-5 overflow-hidden rounded-3xl"
        style={{ backgroundColor: brand.tint }}
      >
        <img
          src={brand.image}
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
            backgroundImage: `linear-gradient(to right, ${brand.tint} 0%, ${brand.tint} 42%, ${brand.tint}cc 62%, transparent 92%)`,
          }}
        />
        <div className="relative z-10 max-w-2xl p-7 sm:p-10">
          <span
            className="inline-block rounded-full px-3 py-1 text-sm font-bold uppercase tracking-wide"
            style={{ backgroundColor: brand.accent, color: brand.tint }}
          >
            {brand.label}
          </span>
          <h1 className="mt-4 font-display text-4xl font-semibold text-white sm:text-5xl">
            {data.title}
          </h1>
          <p className="mt-3 text-xl text-white/85">{data.outcome}</p>
          <ul className="mt-5 flex flex-wrap gap-2">
            {brand.highlights.map((h) => (
              <li
                key={h}
                className="rounded-full bg-white/15 px-3 py-1 text-sm font-semibold text-white backdrop-blur"
              >
                {h}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="mt-8 grid gap-10 lg:grid-cols-[1.6fr_1fr]">
        <div>
          <span className="rounded-full bg-secondary px-3 py-1 text-sm font-medium text-secondary-foreground">
            {CATEGORY_LABELS[data.category] ?? data.category}
          </span>

          <p className="mt-4 whitespace-pre-line text-lg leading-relaxed text-foreground/90">
            {data.description}
          </p>

          <Section title="What you will be able to do" accent={brand.accent} tint={brand.tint}>
            <ul className="space-y-3">
              {data.learn_points.map((point) => (
                <li key={point} className="flex gap-3 text-lg">
                  <CheckCircle2 className="mt-1 h-5 w-5 shrink-0" style={{ color: brand.tint }} aria-hidden />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </Section>

          <Section title="How the class runs" tint={brand.tint}>
            <ol className="space-y-3 text-lg">
              {data.agenda.map((item, i) => (
                <li key={item} className="flex gap-3">
                  <span
                    className="grid h-7 w-7 shrink-0 place-items-center rounded-full text-sm font-semibold text-white"
                    style={{ backgroundColor: brand.tint }}
                  >
                    {i + 1}
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ol>
          </Section>

          <Section title="Who this is for" tint={brand.tint}>
            <ul className="list-inside list-disc space-y-2 text-lg">
              {data.audience.map((a) => (
                <li key={a}>{a}</li>
              ))}
            </ul>
          </Section>

          <Section title="What you need" tint={brand.tint}>
            <ul className="list-inside list-disc space-y-2 text-lg">
              {data.requirements.map((r) => (
                <li key={r}>{r}</li>
              ))}
            </ul>
          </Section>

          <Section title="Questions, replays and changes" tint={brand.tint}>
            <p className="text-lg">{data.questions_policy}</p>
            <p className="mt-3 text-lg">{data.replay_policy}</p>
            <p className="mt-3 text-lg">{data.cancellation_policy}</p>
          </Section>
        </div>

        <aside className="lg:sticky lg:top-28 lg:self-start">
          <div className="rounded-3xl border border-border bg-card p-6 shadow-soft">
            <p className="font-display text-3xl font-semibold text-foreground">
              {formatPrice(data.is_free ? 0 : data.base_price_cents, data.currency)}
            </p>
            <p className="mt-1 text-base text-muted-foreground">
              {data.duration_minutes} minutes · {formatFormat(data.format)}
            </p>

            <div className="mt-5">
              <TimezonePicker timezone={timezone} onChange={setTimezone} />
            </div>

            <h2 className="mt-6 text-lg font-semibold text-foreground">Choose a date</h2>
            <div className="mt-3 space-y-3">
              {data.sessions.length === 0 ? (
                <p className="rounded-xl bg-secondary/60 p-4 text-base text-muted-foreground">
                  New dates are being scheduled. Please check back soon or contact us.
                </p>
              ) : (
                data.sessions.map((session) => {
                  const left = Math.max(session.capacity - session.seats_taken, 0);
                  const full = left === 0;
                  return (
                    <div
                      key={session.id}
                      className="rounded-2xl border border-border p-4"
                    >
                      <p className="text-lg font-semibold text-foreground">
                        {formatDayDate(session.starts_at, timezone)}
                      </p>
                      <p className="text-base text-muted-foreground">
                        {formatTime(session.starts_at, timezone)} your time ·{" "}
                        {formatFormat(session.format)}
                      </p>
                      <p className="mt-1 text-sm text-muted-foreground">
                        {multiZoneLine(session.starts_at)}
                      </p>
                      <p className="mt-1 text-base text-muted-foreground">
                        {full ? "This date is full" : `${left} seats left`}
                      </p>
                      {full ? (
                        <p className="mt-3 rounded-xl bg-secondary px-4 py-3 text-base">
                          Please choose another date or contact us to join the waiting list.
                        </p>
                      ) : (
                        <Link
                          to="/book/$sessionId"
                          params={{ sessionId: session.id }}
                          className="mt-3 inline-flex w-full items-center justify-center rounded-xl px-5 py-3 text-base font-semibold text-white transition-opacity hover:opacity-90"
                          style={{ backgroundColor: brand.tint }}
                        >
                          Choose this time
                        </Link>
                      )}
                    </div>
                  );
                })
              )}
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}

function Section({
  title,
  children,
  tint,
  accent,
}: {
  title: string;
  children: React.ReactNode;
  tint?: string;
  accent?: string;
}) {
  return (
    <section className="mt-10">
      <h2 className="flex items-center gap-3 font-display text-2xl font-semibold text-foreground">
        <span
          className="h-6 w-1.5 rounded-full"
          style={{ backgroundColor: accent ?? tint ?? "currentColor" }}
          aria-hidden
        />
        {title}
      </h2>
      <div className="mt-4">{children}</div>
    </section>
  );
}
