import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { toast } from "sonner";
import { submitContactMessage } from "@/lib/public-actions.functions";
import { CALL_TOPICS, SITE_URL } from "@/lib/content/agency";
import { Kicker, TechPage } from "@/components/site/tech";

const TITLE = "Book a Free Call — Simply AI Live";
const DESCRIPTION =
  "Book a free call with Simply AI Live. Tell us about your business and we'll show you where AI, lead generation, SEO and a better website can help.";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:url", content: `${SITE_URL}/contact` },
    ],
    links: [{ rel: "canonical", href: `${SITE_URL}/contact` }],
  }),
  component: ContactPage,
});

const EXPECT = [
  "We learn how your business runs and where you want to grow",
  "We point out where you're losing leads, time or money",
  "You get honest recommendations — whether or not you work with us",
];

const field =
  "mt-2 w-full rounded-lg border border-tech-line bg-tech-bg px-4 text-base text-tech-text placeholder:text-tech-dim focus:border-tech-lime focus:outline-none";

function ContactPage() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    business: "",
    reason: "not-sure",
    message: "",
  });
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState(false);

  function update(key: keyof typeof form, value: string) {
    setForm((f) => ({ ...f, [key]: value }));
  }

  async function onSubmit(event: React.FormEvent) {
    event.preventDefault();
    if (!form.name.trim() || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(form.email.trim())) {
      toast.error("Please add your name and a valid email address.");
      return;
    }
    setBusy(true);
    try {
      const message = [
        form.business.trim() ? `Business / website: ${form.business.trim()}` : "",
        form.message.trim() || "Wants a call — no extra details given.",
      ]
        .filter(Boolean)
        .join("\n\n");
      await submitContactMessage({
        data: {
          name: form.name,
          email: form.email,
          phone: form.phone,
          reason: form.reason,
          message,
        },
      });
      setDone(true);
    } catch {
      toast.error("Something went wrong. Please try again.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <TechPage>
      <section className="container-page flex flex-col gap-14 pb-24 pt-16 lg:flex-row lg:pt-24">
        <div className="min-w-0 flex-1">
          <Kicker>book a call</Kicker>
          <h1 className="mt-3 text-5xl font-bold leading-[1.05] tracking-tight md:text-6xl">
            Let’s see how we can <span className="text-tech-lime">help</span>.
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-tech-muted">
            Tell us a little about your business and we’ll get back to you to set up a free call. No
            pitch deck, no pressure.
          </p>
          <h2 className="mt-12 font-code text-sm text-tech-lime">{"//"} on the call</h2>
          <ul className="mt-5 space-y-4">
            {EXPECT.map((e) => (
              <li key={e} className="flex gap-3 text-base leading-relaxed">
                <span aria-hidden="true" className="font-code text-tech-lime">
                  ✓
                </span>
                {e}
              </li>
            ))}
          </ul>
        </div>

        <div className="min-w-0 flex-1">
          {done ? (
            <div role="status" className="rounded-2xl border border-tech-line bg-tech-panel p-8">
              <p className="font-code text-sm text-tech-lime">{"//"} request received</p>
              <p className="mt-3 text-2xl font-bold">Thanks, {form.name.split(" ")[0]}.</p>
              <p className="mt-2 text-tech-muted">
                We’ll reach out to {form.email} shortly to schedule your call.
              </p>
            </div>
          ) : (
            <form
              onSubmit={onSubmit}
              className="space-y-5 rounded-2xl border border-tech-line bg-tech-panel p-6 sm:p-8"
            >
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="name" className="font-code text-xs text-tech-muted">
                    name *
                  </label>
                  <input
                    id="name"
                    autoComplete="name"
                    required
                    value={form.name}
                    onChange={(e) => update("name", e.target.value)}
                    className={`${field} h-12`}
                  />
                </div>
                <div>
                  <label htmlFor="email" className="font-code text-xs text-tech-muted">
                    email *
                  </label>
                  <input
                    id="email"
                    type="email"
                    autoComplete="email"
                    required
                    value={form.email}
                    onChange={(e) => update("email", e.target.value)}
                    className={`${field} h-12`}
                  />
                </div>
                <div>
                  <label htmlFor="phone" className="font-code text-xs text-tech-muted">
                    phone
                  </label>
                  <input
                    id="phone"
                    type="tel"
                    autoComplete="tel"
                    value={form.phone}
                    onChange={(e) => update("phone", e.target.value)}
                    className={`${field} h-12`}
                  />
                </div>
                <div>
                  <label htmlFor="business" className="font-code text-xs text-tech-muted">
                    business name or website
                  </label>
                  <input
                    id="business"
                    autoComplete="organization"
                    value={form.business}
                    onChange={(e) => update("business", e.target.value)}
                    className={`${field} h-12`}
                  />
                </div>
              </div>
              <div>
                <label htmlFor="reason" className="font-code text-xs text-tech-muted">
                  what do you need help with?
                </label>
                <select
                  id="reason"
                  value={form.reason}
                  onChange={(e) => update("reason", e.target.value)}
                  className={`${field} h-12`}
                >
                  {CALL_TOPICS.map((t) => (
                    <option key={t.value} value={t.value}>
                      {t.label}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label htmlFor="message" className="font-code text-xs text-tech-muted">
                  anything else we should know?
                </label>
                <textarea
                  id="message"
                  rows={4}
                  value={form.message}
                  onChange={(e) => update("message", e.target.value)}
                  className={`${field} py-3`}
                />
              </div>
              <button
                type="submit"
                disabled={busy}
                className="w-full rounded-lg bg-tech-lime px-6 py-4 text-base font-bold text-tech-bg transition hover:brightness-110 disabled:opacity-60"
              >
                {busy ? "Sending…" : "Book my free call →"}
              </button>
            </form>
          )}
        </div>
      </section>
    </TechPage>
  );
}
