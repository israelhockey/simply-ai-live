import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { queryOptions, useSuspenseQuery } from "@tanstack/react-query";
import { CalendarPlus, CheckCircle2 } from "lucide-react";
import { getRegistrationByReference } from "@/lib/public-actions.functions";
import { useTimezone } from "@/hooks/use-timezone";
import { calendarLinks, formatFormat, formatFullDate, formatTime } from "@/lib/format";

const regQuery = (reference: string) =>
  queryOptions({
    queryKey: ["registration", reference],
    queryFn: () => getRegistrationByReference({ data: { reference } }),
  });

export const Route = createFileRoute("/confirmation/$reference")({
  loader: async ({ context, params }) => {
    const data = await context.queryClient.ensureQueryData(regQuery(params.reference));
    if (!data) throw notFound();
    return data;
  },
  head: () => ({
    meta: [
      { title: "You're registered — Simply AI Live" },
      { name: "description", content: "Your class registration is confirmed." },
      { name: "robots", content: "noindex" },
      { property: "og:title", content: "You're registered — Simply AI Live" },
      { property: "og:description", content: "Your class registration is confirmed." },
    ],
  }),
  errorComponent: () => (
    <div className="container-page py-20 text-center">
      <h1 className="font-display text-3xl font-semibold">This page didn't load</h1>
      <p className="mt-3 text-lg text-muted-foreground">Please refresh and try again.</p>
    </div>
  ),
  notFoundComponent: () => (
    <div className="container-page py-20 text-center">
      <h1 className="font-display text-3xl font-semibold">We couldn't find that booking</h1>
      <Link to="/contact" className="mt-4 inline-block text-lg text-primary underline">
        Contact us for help
      </Link>
    </div>
  ),
  component: ConfirmationPage,
});

function ConfirmationPage() {
  const { reference } = Route.useParams();
  const { data } = useSuspenseQuery(regQuery(reference));
  const { timezone } = useTimezone();
  if (!data?.session || !data.klass) return null;

  const { registration, session, klass } = data;
  const pending = registration.payment_status === "pending";
  const links = calendarLinks({
    title: klass.title,
    startIso: session.starts_at,
    durationMinutes: klass.duration_minutes,
    details: klass.outcome,
    location: session.venue_name ?? "Live online",
  });

  return (
    <div className="container-page max-w-3xl py-14">
      <div className="rounded-3xl border border-border bg-card p-8 shadow-soft">
        <CheckCircle2 className="h-12 w-12 text-primary" aria-hidden />
        <h1 className="mt-4 font-display text-4xl font-semibold text-foreground">
          {pending ? "Your spot is booked" : "You're registered"}
        </h1>
        <p className="mt-3 text-xl text-muted-foreground">
          Thank you, {registration.first_name}. Your booking reference is{" "}
          <span className="font-semibold text-foreground">{registration.reference}</span>.
        </p>

        <dl className="mt-8 space-y-3 border-t border-border pt-6 text-lg">
          <Row label="Class" value={klass.title} />
          <Row label="Date" value={formatFullDate(session.starts_at, timezone)} />
          <Row
            label="Time"
            value={`${formatTime(session.starts_at, timezone)} (${timezone.replace(/_/g, " ")})`}
          />
          <Row label="Length" value={`${klass.duration_minutes} minutes`} />
          <Row label="Where" value={formatFormat(session.format)} />
        </dl>

        <div className="mt-8 rounded-2xl bg-secondary/60 p-5 text-lg">
          <p className="font-semibold text-foreground">What happens next</p>
          <ul className="mt-2 list-inside list-disc space-y-1 text-foreground/90">
            {pending ? (
              <li>
                <span className="font-medium text-foreground">
                  We will email you a payment link 24 hours before the class starts.
                </span>{" "}
                Nothing to pay right now.
              </li>
            ) : null}
            <li>Your joining link will be sent to your email before the class.</li>
            <li>We send a reminder the day before and one hour before the class.</li>
            <li>Come as you are — no preparation needed, just bring your questions.</li>
          </ul>
          <p className="mt-4 text-base text-muted-foreground">
            A confirmation email is on its way. Keep your reference and add the date to your
            calendar below.
          </p>
        </div>

        <div className="mt-8">
          <p className="text-lg font-semibold text-foreground">Add to your calendar</p>
          <div className="mt-3 flex flex-wrap gap-3">
            <CalLink href={links.google} label="Google Calendar" />
            <CalLink href={links.outlook} label="Outlook" />
            <CalLink href={links.apple} label="Apple / .ics file" />
          </div>
        </div>

        <div className="mt-8 flex flex-wrap gap-3">
          <Link
            to="/classes"
            className="rounded-xl bg-primary px-5 py-3 text-base font-semibold text-primary-foreground"
          >
            Browse more classes
          </Link>
          <Link to="/resources" className="rounded-xl border border-border px-5 py-3 text-base font-semibold">
            Get the free starter kit
          </Link>
        </div>
      </div>
    </div>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex flex-col sm:flex-row sm:gap-4">
      <dt className="w-40 shrink-0 text-muted-foreground">{label}</dt>
      <dd className="font-medium text-foreground">{value}</dd>
    </div>
  );
}

function CalLink({ href, label }: { href: string; label: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center gap-2 rounded-xl border border-border px-4 py-3 text-base font-medium hover:bg-secondary"
    >
      <CalendarPlus className="h-5 w-5" aria-hidden />
      {label}
    </a>
  );
}
