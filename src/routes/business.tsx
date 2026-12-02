import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { toast } from "sonner";
import { submitBusinessInquiry } from "@/lib/public-actions.functions";

export const Route = createFileRoute("/business")({
  head: () => ({
    meta: [
      { property: "og:url", content: "https://simplyailive.com/business" },
      { title: "AI Training for Teams & Small Businesses — Simply AI Live" },
      {
        name: "description",
        content:
          "Practical AI training for small businesses, teams and organisations. Live workshops tailored to your work, in person or online.",
      },
      { property: "og:title", content: "AI Training for Teams & Small Businesses — Simply AI Live" },
      {
        property: "og:description",
        content: "Tailored, jargon-free AI workshops for your team. Tell us what you need.",
      },
    ],
    links: [{ rel: "canonical", href: "https://simplyailive.com/business" }],
  }),
  component: BusinessPage,
});

const PACKAGES = [
  {
    title: "Team Introduction",
    length: "90 minutes",
    text: "A calm first look at AI for the whole team, with examples from your own day-to-day work.",
  },
  {
    title: "Practical Workshop",
    length: "Half day",
    text: "Hands-on session where your team writes real prompts for real tasks and leaves with a working toolkit.",
  },
  {
    title: "Ongoing Support",
    length: "Monthly",
    text: "A recurring session to answer questions, review what is working and introduce one new tool at a time.",
  },
];

function BusinessPage() {
  const [form, setForm] = useState({
    contactName: "",
    organization: "",
    email: "",
    phone: "",
    country: "",
    organizationType: "",
    participants: "",
    deliveryMode: "online",
    timeframe: "",
    goals: "",
    details: "",
  });
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState(false);

  function update(field: string, value: string) {
    setForm((f) => ({ ...f, [field]: value }));
  }

  async function onSubmit(event: React.FormEvent) {
    event.preventDefault();
    if (
      !form.contactName.trim() ||
      !form.organization.trim() ||
      !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(form.email.trim())
    ) {
      toast.error("Please add your name, organisation and a valid email address.");
      return;
    }
    setBusy(true);
    try {
      await submitBusinessInquiry({ data: form });
      setDone(true);
    } catch {
      toast.error("Something went wrong. Please try again.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="container-page py-14">
      <header className="max-w-3xl">
        <h1 className="font-display text-4xl font-semibold sm:text-5xl">
          AI training for your team
        </h1>
        <p className="mt-4 text-xl text-muted-foreground">
          Friendly, practical sessions built around the work your team actually does. No jargon, no
          hype — just useful skills people start using the same week.
        </p>
      </header>

      <div className="mt-10 grid gap-6 md:grid-cols-3">
        {PACKAGES.map((p) => (
          <article key={p.title} className="rounded-3xl border border-border bg-card p-6 shadow-soft">
            <h2 className="font-display text-2xl font-semibold">{p.title}</h2>
            <p className="mt-1 text-base text-primary">{p.length}</p>
            <p className="mt-3 text-base text-muted-foreground">{p.text}</p>
          </article>
        ))}
      </div>

      <section className="mt-14 max-w-3xl">
        <h2 className="font-display text-3xl font-semibold">Tell us what you need</h2>
        <p className="mt-2 text-lg text-muted-foreground">
          We reply within two working days with a simple proposal.
        </p>

        {done ? (
          <div className="mt-6 rounded-3xl border border-border bg-card p-8 text-lg shadow-soft">
            <p className="font-display text-2xl font-semibold">Thank you</p>
            <p className="mt-2 text-muted-foreground">
              Your enquiry has been received. We will be in touch within two working days.
            </p>
          </div>
        ) : (
          <form onSubmit={onSubmit} className="mt-6 grid gap-5 sm:grid-cols-2">
            <Text id="contactName" label="Your name" value={form.contactName} onChange={update} required />
            <Text id="organization" label="Organisation" value={form.organization} onChange={update} required />
            <Text id="email" label="Email address" type="email" value={form.email} onChange={update} required />
            <Text id="phone" label="Phone (optional)" value={form.phone} onChange={update} />
            <Text id="country" label="Country (optional)" value={form.country} onChange={update} />
            <Text id="organizationType" label="Type of organisation (optional)" value={form.organizationType} onChange={update} />
            <Text id="participants" label="How many people?" value={form.participants} onChange={update} />
            <div>
              <label htmlFor="deliveryMode" className="block text-lg font-medium">
                Online or in person?
              </label>
              <select
                id="deliveryMode"
                value={form.deliveryMode}
                onChange={(e) => update("deliveryMode", e.target.value)}
                className="mt-2 h-14 w-full rounded-xl border border-input bg-background px-3 text-lg"
              >
                <option value="online">Online</option>
                <option value="in_person">In person</option>
                <option value="either">Either is fine</option>
              </select>
            </div>
            <Text id="timeframe" label="When would you like this?" value={form.timeframe} onChange={update} />
            <div className="sm:col-span-2">
              <label htmlFor="goals" className="block text-lg font-medium">
                What would you like your team to be able to do?
              </label>
              <textarea
                id="goals"
                rows={4}
                value={form.goals}
                onChange={(e) => update("goals", e.target.value)}
                className="mt-2 w-full rounded-xl border border-input bg-background p-4 text-lg"
              />
            </div>
            <div className="sm:col-span-2">
              <button
                type="submit"
                disabled={busy}
                className="w-full rounded-2xl bg-primary px-6 py-5 text-xl font-semibold text-primary-foreground disabled:opacity-60 sm:w-auto sm:px-10"
              >
                {busy ? "Sending…" : "Send enquiry"}
              </button>
            </div>
          </form>
        )}
      </section>
    </div>
  );
}

function Text({
  id,
  label,
  value,
  onChange,
  type = "text",
  required,
}: {
  id: string;
  label: string;
  value: string;
  onChange: (field: string, value: string) => void;
  type?: string;
  required?: boolean;
}) {
  return (
    <div>
      <label htmlFor={id} className="block text-lg font-medium">
        {label}
      </label>
      <input
        id={id}
        type={type}
        value={value}
        required={required}
        onChange={(e) => onChange(id, e.target.value)}
        className="mt-2 h-14 w-full rounded-xl border border-input bg-background px-4 text-lg"
      />
    </div>
  );
}
