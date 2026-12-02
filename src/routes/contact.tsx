import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { toast } from "sonner";
import { submitContactMessage } from "@/lib/public-actions.functions";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { property: "og:url", content: "https://simplyailive.com/contact" },
      { title: "Contact Simply AI Live — We're Happy to Help" },
      {
        name: "description",
        content:
          "Questions about a class, a booking or training for your team? Send us a message and we will reply within two working days.",
      },
      { property: "og:title", content: "Contact Simply AI Live" },
      { property: "og:description", content: "Send us a question — we reply within two working days." },
    ],
    links: [{ rel: "canonical", href: "https://simplyailive.com/contact" }],
  }),
  component: ContactPage,
});

const FAQ = [
  {
    q: "Do I need to know anything about computers?",
    a: "No. If you can open your email and join a video call, you can join our classes. We help you with the rest.",
  },
  {
    q: "What if I cannot attend on the day?",
    a: "Let us know before the class and we will move you to another date at no cost.",
  },
  {
    q: "Will I be asked to speak on camera?",
    a: "Never. You can keep your camera off and type your questions instead.",
  },
  {
    q: "Do I need to pay for the AI tools?",
    a: "No. Everything we teach in the introduction and everyday classes can be done with free plans.",
  },
];

function ContactPage() {
  const [form, setForm] = useState({ name: "", email: "", phone: "", reason: "class", message: "" });
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState(false);

  function update(field: string, value: string) {
    setForm((f) => ({ ...f, [field]: value }));
  }

  async function onSubmit(event: React.FormEvent) {
    event.preventDefault();
    if (!form.name.trim() || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(form.email.trim()) || !form.message.trim()) {
      toast.error("Please add your name, a valid email address and a short message.");
      return;
    }
    setBusy(true);
    try {
      await submitContactMessage({ data: form });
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
        <h1 className="font-display text-4xl font-semibold sm:text-5xl">Contact us</h1>
        <p className="mt-4 text-xl text-muted-foreground">
          Ask us anything — no question is too basic. We usually reply within two working days.
        </p>
      </header>

      <div className="mt-10 grid gap-10 lg:grid-cols-2">
        {done ? (
          <div className="rounded-3xl border border-border bg-card p-8 text-lg shadow-soft">
            <p className="font-display text-2xl font-semibold">Message received</p>
            <p className="mt-2 text-muted-foreground">
              Thank you, {form.name}. We will reply to {form.email} within two working days.
            </p>
          </div>
        ) : (
          <form onSubmit={onSubmit} className="space-y-5">
            <div>
              <label htmlFor="name" className="block text-lg font-medium">Your name</label>
              <input id="name" value={form.name} required onChange={(e) => update("name", e.target.value)}
                className="mt-2 h-14 w-full rounded-xl border border-input bg-background px-4 text-lg" />
            </div>
            <div>
              <label htmlFor="email" className="block text-lg font-medium">Email address</label>
              <input id="email" type="email" value={form.email} required onChange={(e) => update("email", e.target.value)}
                className="mt-2 h-14 w-full rounded-xl border border-input bg-background px-4 text-lg" />
            </div>
            <div>
              <label htmlFor="phone" className="block text-lg font-medium">Phone (optional)</label>
              <input id="phone" value={form.phone} onChange={(e) => update("phone", e.target.value)}
                className="mt-2 h-14 w-full rounded-xl border border-input bg-background px-4 text-lg" />
            </div>
            <div>
              <label htmlFor="reason" className="block text-lg font-medium">What is this about?</label>
              <select id="reason" value={form.reason} onChange={(e) => update("reason", e.target.value)}
                className="mt-2 h-14 w-full rounded-xl border border-input bg-background px-3 text-lg">
                <option value="class">A class or booking</option>
                <option value="business">Training for my team</option>
                <option value="technical">Help joining a class</option>
                <option value="other">Something else</option>
              </select>
            </div>
            <div>
              <label htmlFor="message" className="block text-lg font-medium">Your message</label>
              <textarea id="message" rows={5} value={form.message} required onChange={(e) => update("message", e.target.value)}
                className="mt-2 w-full rounded-xl border border-input bg-background p-4 text-lg" />
            </div>
            <button type="submit" disabled={busy}
              className="w-full rounded-2xl bg-primary px-6 py-5 text-xl font-semibold text-primary-foreground disabled:opacity-60">
              {busy ? "Sending…" : "Send message"}
            </button>
          </form>
        )}

        <section>
          <h2 className="font-display text-3xl font-semibold">Common questions</h2>
          <dl className="mt-6 space-y-6">
            {FAQ.map((item) => (
              <div key={item.q}>
                <dt className="text-lg font-semibold">{item.q}</dt>
                <dd className="mt-1 text-lg text-muted-foreground">{item.a}</dd>
              </div>
            ))}
          </dl>
        </section>
      </div>
    </div>
  );
}
