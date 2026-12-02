import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { toast } from "sonner";
import { submitStarterKitLead } from "@/lib/public-actions.functions";

export function StarterKitForm({ sourcePage }: { sourcePage: string }) {
  const [firstName, setFirstName] = useState("");
  const [email, setEmail] = useState("");
  const [interest, setInterest] = useState<"everyday" | "business" | "both">("both");
  const [emailConsent, setEmailConsent] = useState(true);
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState(false);

  async function onSubmit(event: React.FormEvent) {
    event.preventDefault();
    if (!firstName.trim() || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email.trim())) {
      toast.error("Please enter your first name and a valid email address.");
      return;
    }
    setBusy(true);
    try {
      await submitStarterKitLead({
        data: { firstName, email, interest, emailConsent, whatsappConsent: false, sourcePage },
      });
      setDone(true);
    } catch {
      toast.error("Something went wrong. Please try again.");
    } finally {
      setBusy(false);
    }
  }

  if (done) {
    return (
      <div className="rounded-[32px] border-4 border-card bg-card p-6 shadow-lift">
        <h2 className="font-display text-3xl text-foreground">
          Thank you, {firstName}
        </h2>
        <p className="mt-3 text-lg text-muted-foreground">
          Your kit is ready — open it straight away below. We've also emailed {email} a link so you
          can come back to it any time. If it isn't there in a few minutes, check your spam folder.
        </p>
        <Link
          to="/starter-kit"
          className="mt-5 inline-block rounded-full bg-joy-blue px-6 py-4 text-lg font-bold text-primary-foreground shadow-[0_4px_0_0_#2a4ba3]"
        >
          Open my Starter Kit
        </Link>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="rounded-[32px] border-4 border-card bg-card p-6 shadow-lift">
      <h2 className="font-display text-3xl text-foreground">
        Get the free AI Starter Kit
      </h2>
      <p className="mt-2 text-base text-muted-foreground">
        25 simple ChatGPT prompts, safety tips and a printable checklist.
      </p>

      <div className="mt-5 space-y-4">
        <div>
          <label htmlFor="kit-first" className="block text-lg font-medium">
            First name
          </label>
          <input
            id="kit-first"
            value={firstName}
            onChange={(e) => setFirstName(e.target.value)}
            required
            className="mt-2 h-14 w-full rounded-2xl border-2 border-input bg-background px-4 text-lg"
          />
        </div>
        <div>
          <label htmlFor="kit-email" className="block text-lg font-medium">
            Email address
          </label>
          <input
            id="kit-email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="mt-2 h-14 w-full rounded-2xl border-2 border-input bg-background px-4 text-lg"
          />
        </div>
        <div>
          <label htmlFor="kit-interest" className="block text-lg font-medium">
            What interests you most?
          </label>
          <select
            id="kit-interest"
            value={interest}
            onChange={(e) => setInterest(e.target.value as "everyday" | "business" | "both")}
            className="mt-2 h-14 w-full rounded-2xl border-2 border-input bg-background px-3 text-lg"
          >
            <option value="everyday">Everyday life</option>
            <option value="business">My business</option>
            <option value="both">Both</option>
          </select>
        </div>
        <div className="flex items-start gap-3">
          <input
            id="kit-consent"
            type="checkbox"
            checked={emailConsent}
            onChange={(e) => setEmailConsent(e.target.checked)}
            className="mt-1 h-6 w-6"
          />
          <label htmlFor="kit-consent" className="text-base">
            Send me free AI tips, useful resources, and information about upcoming classes.
          </label>
        </div>
      </div>

      <button
        type="submit"
        disabled={busy}
        className="mt-6 w-full rounded-full bg-joy-blue px-6 py-4 text-lg font-bold text-primary-foreground shadow-[0_4px_0_0_#2a4ba3] disabled:opacity-60"
      >
        {busy ? "Sending…" : "Send me the free kit"}
      </button>
    </form>
  );
}
