import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { toast } from "sonner";
import { subscribeNewsletter } from "@/lib/public-actions.functions";

export function Footer() {
  const [email, setEmail] = useState("");
  const [busy, setBusy] = useState(false);

  async function onSubscribe(event: React.FormEvent) {
    event.preventDefault();
    if (!email.trim()) return;
    setBusy(true);
    try {
      await subscribeNewsletter({ data: { email, sourcePage: "footer" } });
      setEmail("");
      toast.success("Thank you — you are on the list.");
    } catch {
      toast.error("Please check the email address and try again.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <footer className="mt-20 border-t-4 border-joy-blue bg-surface">
      <div className="container-page grid gap-10 py-14 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <p className="font-display text-3xl text-foreground">Simply AI Live</p>
          <p className="mt-3 max-w-xs text-base text-muted-foreground">
            Friendly, practical AI classes for adults who want to use technology with confidence.
          </p>
        </div>

        <div>
          <h2 className="text-base font-semibold text-foreground">Learn</h2>
          <ul className="mt-4 space-y-2 text-base">
            <li><Link to="/classes" className="hover:underline">All classes</Link></li>
            <li><Link to="/24-hour-website" className="hover:underline">24 hour website design</Link></li>
            <li><Link to="/real-estate" className="hover:underline">Real estate listing walkthroughs</Link></li>


            <li><Link to="/taster" className="hover:underline">Free 10-minute taster</Link></li>
            <li><Link to="/quiz" className="hover:underline">Which class is right for me?</Link></li>
            <li><Link to="/prompts" className="hover:underline">Prompt library</Link></li>
            <li><Link to="/tips" className="hover:underline">Tips &amp; guides</Link></li>
            <li><Link to="/resources" className="hover:underline">Free resources</Link></li>
            <li><Link to="/gift" className="hover:underline">Gift a class</Link></li>
            <li><Link to="/tools" className="hover:underline">Recommended tools</Link></li>
            <li><Link to="/business" className="hover:underline">For businesses</Link></li>
          </ul>
        </div>

        <div>
          <h2 className="text-base font-semibold text-foreground">Company</h2>
          <ul className="mt-4 space-y-2 text-base">
            <li><Link to="/about" className="hover:underline">About</Link></li>
            <li><Link to="/contact" className="hover:underline">Contact</Link></li>
            <li><Link to="/privacy" className="hover:underline">Privacy policy</Link></li>
            <li><Link to="/terms" className="hover:underline">Terms</Link></li>
            <li><Link to="/refunds" className="hover:underline">Refunds & rescheduling</Link></li>
            <li><Link to="/accessibility" className="hover:underline">Accessibility</Link></li>
          </ul>
        </div>

        <div>
          <h2 className="text-base font-semibold text-foreground">Stay in touch</h2>
          <p className="mt-3 text-base text-muted-foreground">
            Occasional emails with simple AI tips and new class dates.
          </p>
          <form onSubmit={onSubscribe} className="mt-4 flex flex-col gap-3 sm:flex-row">
            <label htmlFor="footer-email" className="sr-only">
              Email address
            </label>
            <input
              id="footer-email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="h-12 flex-1 rounded-full border-2 border-input bg-background px-4 text-base"
            />
            <button
              type="submit"
              disabled={busy}
              className="h-12 rounded-full bg-joy-blue px-6 text-base font-bold text-primary-foreground disabled:opacity-60"
            >
              {busy ? "Sending…" : "Sign up"}
            </button>
          </form>
        </div>
      </div>

      <div className="border-t border-border/70">
        <div className="container-page flex flex-col gap-2 py-6 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Simply AI Live. All rights reserved.</p>
          <p>Some links to tools are affiliate links. We only recommend tools we use in class.</p>
        </div>
      </div>
    </footer>
  );
}
