import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { toast } from "sonner";
import { submitContactMessage } from "@/lib/public-actions.functions";
import { Reassurance } from "@/components/site/Reassurance";

export const Route = createFileRoute("/gift")({
  head: () => ({
    meta: [
      { property: "og:url", content: "https://simplyailive.com/gift" },
      { title: "Gift a Class or Bring a Friend — Simply AI Live" },
      {
        name: "description",
        content:
          "Give someone the confidence to use AI. Request a gift class for a parent, partner or colleague, or bring a friend along to yours.",
      },
      { property: "og:title", content: "Gift an AI Class to Someone You Love" },
      {
        property: "og:description",
        content: "A thoughtful present for a parent, partner or colleague who feels left behind.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "https://simplyailive.com/gift" }],
  }),
  component: GiftPage,
});

function GiftPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [recipient, setRecipient] = useState("");
  const [occasion, setOccasion] = useState("");
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState(false);

  async function onSubmit(event: React.FormEvent) {
    event.preventDefault();
    setBusy(true);
    try {
      await submitContactMessage({
        data: {
          name,
          email,
          phone,
          reason: "Gift a class",
          message: `Gift request.\nFor: ${recipient || "not given"}\nOccasion: ${
            occasion || "not given"
          }\n\n${message}`,
        },
      });
      setDone(true);
    } catch {
      toast.error("Something went wrong. Please check your details and try again.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="container-page py-14">
      <header className="max-w-3xl">
        <p className="text-lg font-semibold uppercase tracking-widest text-joy-teal">
          A present that actually gets used
        </p>
        <h1 className="mt-3 font-display text-6xl leading-none sm:text-7xl">
          GIVE SOMEONE <span className="text-joy-blue">CONFIDENCE</span>
        </h1>
        <p className="mt-5 text-xl text-muted-foreground">
          Most of our students were nudged here by a son, a daughter or a colleague. You can gift a
          class to someone — or bring a friend along to yours so neither of you has to walk in
          alone.
        </p>
      </header>

      <div className="mt-10 grid gap-8 lg:grid-cols-[1fr_1.1fr]">
        <div className="grid gap-6">
          <div className="rounded-[40px] bg-joy-teal p-8 text-primary-foreground shadow-lift">
            <h2 className="font-display text-4xl">Gift a class</h2>
            <p className="mt-3 text-lg font-medium opacity-95">
              Tell us who it is for and we will arrange it and send you something you can print or
              hand over. We will never cold-call the person you name.
            </p>
          </div>
          <div className="rounded-[40px] bg-joy-yellow p-8 shadow-lift">
            <h2 className="font-display text-4xl">Bring a friend</h2>
            <p className="mt-3 text-lg font-medium">
              Book your own place first, then tell us your friend's name in the form. We will keep
              the seat next to yours and get you both set up before the class starts.
            </p>
            <Link
              to="/classes"
              className="mt-5 inline-flex rounded-full bg-joy-blue px-7 py-3 text-lg font-bold text-primary-foreground"
            >
              Choose a class first
            </Link>
          </div>
          <p className="rounded-[32px] bg-card p-6 text-base text-muted-foreground shadow-soft">
            Payments are not switched on yet, so we arrange gifts personally by email — usually the
            same day.
          </p>
        </div>

        {done ? (
          <div className="rounded-[40px] bg-card p-8 shadow-lift">
            <h2 className="font-display text-4xl">Thank you, {name || "friend"}</h2>
            <p className="mt-4 text-xl text-muted-foreground">
              We have your gift request. We will email {email} to sort out the details and the date.
            </p>
          </div>
        ) : (
          <form onSubmit={onSubmit} className="rounded-[40px] bg-card p-8 shadow-lift">
            <h2 className="font-display text-4xl">Tell us about the gift</h2>
            <div className="mt-6 space-y-5">
              <div>
                <label htmlFor="g-name" className="block text-lg font-semibold">
                  Your name
                </label>
                <input
                  id="g-name"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="mt-2 h-14 w-full rounded-2xl border-2 border-input bg-background px-4 text-lg"
                />
              </div>
              <div>
                <label htmlFor="g-email" className="block text-lg font-semibold">
                  Your email
                </label>
                <input
                  id="g-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="mt-2 h-14 w-full rounded-2xl border-2 border-input bg-background px-4 text-lg"
                />
              </div>
              <div>
                <label htmlFor="g-phone" className="block text-lg font-semibold">
                  Phone (optional)
                </label>
                <input
                  id="g-phone"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="mt-2 h-14 w-full rounded-2xl border-2 border-input bg-background px-4 text-lg"
                />
              </div>
              <div>
                <label htmlFor="g-recipient" className="block text-lg font-semibold">
                  Who is it for?
                </label>
                <input
                  id="g-recipient"
                  value={recipient}
                  onChange={(e) => setRecipient(e.target.value)}
                  placeholder="My mum, Anne — she is nervous about all this"
                  className="mt-2 h-14 w-full rounded-2xl border-2 border-input bg-background px-4 text-lg"
                />
              </div>
              <div>
                <label htmlFor="g-occasion" className="block text-lg font-semibold">
                  Occasion (optional)
                </label>
                <input
                  id="g-occasion"
                  value={occasion}
                  onChange={(e) => setOccasion(e.target.value)}
                  placeholder="Birthday on the 14th"
                  className="mt-2 h-14 w-full rounded-2xl border-2 border-input bg-background px-4 text-lg"
                />
              </div>
              <div>
                <label htmlFor="g-message" className="block text-lg font-semibold">
                  Anything else we should know?
                </label>
                <textarea
                  id="g-message"
                  required
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="mt-2 w-full rounded-2xl border-2 border-input bg-background p-4 text-lg"
                />
              </div>
            </div>
            <button
              type="submit"
              disabled={busy}
              className="mt-6 w-full rounded-full bg-joy-blue px-6 py-4 text-lg font-bold text-primary-foreground disabled:opacity-60"
            >
              {busy ? "Sending…" : "Send my gift request"}
            </button>
          </form>
        )}
      </div>

      <section className="mt-14">
        <Reassurance />
      </section>
    </div>
  );
}
