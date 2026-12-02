import { createFileRoute, Link, notFound, useNavigate } from "@tanstack/react-router";
import { queryOptions, useSuspenseQuery } from "@tanstack/react-query";
import { useMemo, useState } from "react";
import { toast } from "sonner";
import { getSessionById } from "@/lib/public-data.functions";
import { createRegistration } from "@/lib/public-actions.functions";
import { useTimezone } from "@/hooks/use-timezone";
import { formatFormat, formatFullDate, formatPrice, formatTime } from "@/lib/format";
import { Reassurance } from "@/components/site/Reassurance";

const sessionQuery = (id: string) =>
  queryOptions({ queryKey: ["session", id], queryFn: () => getSessionById({ data: { id } }) });

export const Route = createFileRoute("/book/$sessionId")({
  loader: async ({ context, params }) => {
    const data = await context.queryClient.ensureQueryData(sessionQuery(params.sessionId));
    if (!data) throw notFound();
    return data;
  },
  head: ({ loaderData }) => {
    if (!loaderData) {
      return { meta: [{ title: "Booking unavailable — Simply AI Live" }, { name: "robots", content: "noindex" }] };
    }
    const title = `Book ${loaderData.klass.title} — Simply AI Live`;
    return {
      meta: [
        { title },
        { name: "description", content: `Reserve your place in ${loaderData.klass.title}.` },
        { property: "og:title", content: title },
        { property: "og:description", content: loaderData.klass.outcome },
        { name: "robots", content: "noindex" },
      ],
    };
  },
  errorComponent: () => (
    <div className="container-page py-20 text-center">
      <h1 className="font-display text-3xl font-semibold">Booking didn't load</h1>
      <p className="mt-3 text-lg text-muted-foreground">Please refresh and try again.</p>
    </div>
  ),
  notFoundComponent: () => (
    <div className="container-page py-20 text-center">
      <h1 className="font-display text-3xl font-semibold">That date is no longer available</h1>
      <Link to="/classes" className="mt-4 inline-block text-lg text-primary underline">
        Choose another class
      </Link>
    </div>
  ),
  component: BookingPage,
});

function BookingPage() {
  const { sessionId } = Route.useParams();
  const { data } = useSuspenseQuery(sessionQuery(sessionId));
  const { timezone } = useTimezone();
  const navigate = useNavigate();
  const idempotencyKey = useMemo(
    () => `${sessionId}-${Math.random().toString(36).slice(2)}${Date.now().toString(36)}`,
    [sessionId],
  );

  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    country: "",
    goal: "",
    discountCode: "",
    emailConsent: true,
    whatsappConsent: false,
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [busy, setBusy] = useState(false);

  if (!data) return null;
  const { session, klass } = data;
  const isFree = klass.is_free || session.price_cents === 0;

  function update(field: string, value: string | boolean) {
    setForm((f) => ({ ...f, [field]: value }));
  }

  async function onSubmit(event: React.FormEvent) {
    event.preventDefault();
    const nextErrors: Record<string, string> = {};
    if (!form.firstName.trim()) nextErrors["firstName"] = "Please enter your first name.";
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(form.email.trim()))
      nextErrors["email"] = "Please enter a valid email address.";
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setBusy(true);
    try {
      const result = await createRegistration({
        data: {
          sessionId,
          firstName: form.firstName,
          lastName: form.lastName,
          email: form.email,
          phone: form.phone,
          country: form.country,
          goal: form.goal,
          discountCode: form.discountCode,
          timezone,
          emailConsent: form.emailConsent,
          whatsappConsent: form.whatsappConsent,
          sourcePage: `/book/${sessionId}`,
          idempotencyKey,
        },
      });
      if (!result.ok) {
        toast.error(result.error);
        return;
      }
      navigate({ to: "/confirmation/$reference", params: { reference: result.reference } });
    } catch {
      toast.error("Something went wrong. Please check your details and try again.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="container-page py-14">
      <h1 className="font-display text-4xl font-semibold text-foreground">Reserve your place</h1>
      <p className="mt-3 text-xl text-muted-foreground">
        Step 3 of 4 — your details. It takes about a minute.
      </p>

      <div className="mt-10 grid gap-10 lg:grid-cols-[1.4fr_1fr]">
        <form onSubmit={onSubmit} noValidate className="space-y-6">
          <Field
            id="firstName"
            label="First name"
            value={form.firstName}
            onChange={(v) => update("firstName", v)}
            error={errors["firstName"]}
            required
          />
          <Field
            id="lastName"
            label="Last name (optional)"
            value={form.lastName}
            onChange={(v) => update("lastName", v)}
          />
          <Field
            id="email"
            label="Email address"
            type="email"
            value={form.email}
            onChange={(v) => update("email", v)}
            error={errors["email"]}
            hint="We send your joining link and reminders here."
            required
          />
          <Field
            id="phone"
            label="Phone or WhatsApp number (optional)"
            value={form.phone}
            onChange={(v) => update("phone", v)}
          />
          <Field
            id="country"
            label="Country (optional)"
            value={form.country}
            onChange={(v) => update("country", v)}
          />

          <div>
            <label htmlFor="goal" className="block text-lg font-medium text-foreground">
              What would you like to get out of this class? (optional)
            </label>
            <textarea
              id="goal"
              rows={4}
              value={form.goal}
              onChange={(e) => update("goal", e.target.value)}
              className="mt-2 w-full rounded-xl border border-input bg-background p-4 text-lg"
            />
          </div>

          {!isFree ? (
            <Field
              id="discountCode"
              label="Discount code (optional)"
              value={form.discountCode}
              onChange={(v) => update("discountCode", v)}
            />
          ) : null}

          <fieldset className="space-y-3 rounded-2xl border border-border p-5">
            <legend className="px-2 text-lg font-medium">Staying in touch</legend>
            <Checkbox
              id="emailConsent"
              checked={form.emailConsent}
              onChange={(v) => update("emailConsent", v)}
              label="Send me free AI tips, useful resources, and information about upcoming classes."
            />
            <Checkbox
              id="whatsappConsent"
              checked={form.whatsappConsent}
              onChange={(v) => update("whatsappConsent", v)}
              label="I would also like to receive occasional updates by WhatsApp."
            />
            <p className="text-base text-muted-foreground">
              You can unsubscribe at any time. See our{" "}
              <Link to="/privacy" className="underline">
                privacy policy
              </Link>
              .
            </p>
          </fieldset>

          <button
            type="submit"
            disabled={busy}
            className="w-full rounded-2xl bg-primary px-6 py-5 text-xl font-semibold text-primary-foreground shadow-soft transition-colors hover:bg-primary/90 disabled:opacity-60"
          >
            {busy ? "Saving…" : isFree ? "Confirm my free place" : "Book my spot in class"}
          </button>
          <p className="text-base text-muted-foreground">
            {isFree
              ? "No payment needed for this class."
              : "No payment now. We email your payment link 24 hours before the class starts."}
          </p>
          <div className="mt-2">
            <Reassurance compact />
          </div>
        </form>

        <aside className="lg:sticky lg:top-28 lg:self-start">
          <div className="rounded-3xl border border-border bg-card p-6 shadow-soft">
            <h2 className="font-display text-2xl font-semibold text-foreground">Your booking</h2>
            <p className="mt-4 text-lg font-semibold">{klass.title}</p>
            <p className="mt-2 text-base text-muted-foreground">
              {formatFullDate(session.starts_at, timezone)}
            </p>
            <p className="text-base text-muted-foreground">
              {formatTime(session.starts_at, timezone)} in your time zone ({timezone.replace(/_/g, " ")})
            </p>
            <p className="text-base text-muted-foreground">
              {klass.duration_minutes} minutes · {formatFormat(session.format)}
            </p>
            {session.venue_name ? (
              <p className="mt-2 text-base text-muted-foreground">
                {session.venue_name}
                {session.venue_address ? `, ${session.venue_address}` : ""}
              </p>
            ) : null}
            <p className="mt-5 border-t border-border pt-4 font-display text-2xl font-semibold">
              {formatPrice(isFree ? 0 : session.price_cents, session.currency)}
            </p>
          </div>
        </aside>
      </div>
    </div>
  );
}

function Field({
  id,
  label,
  value,
  onChange,
  type = "text",
  error,
  hint,
  required,
}: {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  type?: string;
  error?: string | undefined;
  hint?: string;
  required?: boolean;
}) {
  return (
    <div>
      <label htmlFor={id} className="block text-lg font-medium text-foreground">
        {label}
      </label>
      {hint ? <p className="text-base text-muted-foreground">{hint}</p> : null}
      <input
        id={id}
        type={type}
        value={value}
        required={required}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? `${id}-error` : undefined}
        onChange={(e) => onChange(e.target.value)}
        className="mt-2 h-14 w-full rounded-xl border border-input bg-background px-4 text-lg"
      />
      {error ? (
        <p id={`${id}-error`} className="mt-2 text-base font-medium text-destructive">
          {error}
        </p>
      ) : null}
    </div>
  );
}

function Checkbox({
  id,
  checked,
  onChange,
  label,
}: {
  id: string;
  checked: boolean;
  onChange: (value: boolean) => void;
  label: string;
}) {
  return (
    <div className="flex items-start gap-3">
      <input
        id={id}
        type="checkbox"
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
        className="mt-1 h-6 w-6 rounded border-input"
      />
      <label htmlFor={id} className="text-base text-foreground">
        {label}
      </label>
    </div>
  );
}
