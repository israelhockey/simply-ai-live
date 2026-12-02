import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import { Button } from "@/components/ui/button";
import { BUSINESS_TYPES, WEBSITE_STATUSES, WEBSITE_PLAN, websiteApplicationSchema } from "@/lib/website-plan";
import { toast } from "sonner";
import { Check, Clock, ArrowRight } from "lucide-react";
import { submitWebDesignOrder } from "@/lib/public-actions.functions";
import {
  BeforeAfter,
  CountdownClock,
  LiveBrowser,
  ShowcaseGallery,
  ShowcaseMarquee,
} from "@/components/site/WebDesignInteractive";
import { CUSTOM_TOOLS, FAQS, INCLUDED, STEPS } from "@/lib/content/web-design";


const TITLE = "24 Hour Website | $0 Down, $79/mo, Yours After 10 Months | Simply AI Live";
const DESCRIPTION =
  "24 Hour Website | $0 Down, $79/mo, Yours After 10 Months | Simply AI Live";

export const Route = createFileRoute("/24-hour-website")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://simplyailive.com/24-hour-website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "https://simplyailive.com/24-hour-website" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Service",
          name: "24 Hour Website Design",
          provider: { "@type": "Organization", name: "Simply AI Live", url: "https://simplyailive.com" },
          description: DESCRIPTION,
          areaServed: "Worldwide",
          offers: {
            "@type": "Offer",
            price: String(WEBSITE_PLAN.monthlyPayment),
            description: "$0 down. $79/month for 10 months ($790 total). First payment at launch.",
            priceCurrency: "USD",
            url: "https://simplyailive.com/24-hour-website",
          },
        }),
      },
    ],
  }),
  component: WebDesignPage,
});

function WebDesignPage() {
  return (
    <div className="pb-24 md:pb-0">
      <Hero />
      <ShowcaseMarquee />
      <section id="examples" className="container-page py-20 sm:py-24">
        <SectionHead
          step="01"
          eyebrow="What we can build"
          title="ANY STYLE YOU CAN PICTURE"
          lead="Glowing 3D launches, calm professional sites, shops that take money, one-page sites that just make the phone ring. Tap any example to open it full screen and see it on a computer, a tablet and a phone."
        />

        <ShowcaseGallery />

        <p className="mt-10 text-center text-lg text-muted-foreground">
          These are design examples we have built to show the range. Yours is made from scratch for
          your business.
        </p>
      </section>

      <Transformation />
      <Included />
      <CustomTools />
      <Steps />
      <OrderForm />
      <Faq />
      <StickyCta />
    </div>
  );
}

function SectionHead({
  step,
  eyebrow,
  title,
  lead,
  tone = "teal",
}: {
  step: string;
  eyebrow: string;
  title: string;
  lead?: string;
  tone?: "teal" | "blue";
}) {
  const accent = tone === "blue" ? "text-joy-blue" : "text-joy-teal";
  return (
    <div className="max-w-3xl">
      <div className="flex items-center gap-3">
        <span className={`font-display text-2xl leading-none ${accent}`}>{step}</span>
        <span className="h-px w-10 bg-border" aria-hidden />
        <p className={`text-sm font-bold uppercase tracking-[0.22em] ${accent}`}>{eyebrow}</p>
      </div>
      <h2 className="mt-4 font-display text-5xl leading-[0.92] tracking-tight sm:text-6xl">
        {title}
      </h2>
      {lead ? (
        <p className="mt-4 max-w-[58ch] text-xl leading-relaxed text-muted-foreground">{lead}</p>
      ) : null}
    </div>
  );
}

function StickyCta() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t-4 border-joy-blue bg-card/95 px-4 py-3 backdrop-blur md:hidden">
      <div className="flex items-center justify-between gap-3">
        <div className="leading-tight">
          <p className="font-display text-2xl">$0 DOWN</p>
          <p className="text-sm text-muted-foreground">$79/month for 10 months</p>
        </div>
        <Button asChild className="h-auto"><a
          href="#start"
          className="inline-flex items-center gap-2 rounded-full bg-joy-blue px-6 py-3 text-base font-bold text-primary-foreground shadow-[0_4px_0_0_#2a4ba3]"
        >
          Apply Now <ArrowRight className="h-4 w-4" aria-hidden />
        </a></Button>
      </div>
    </div>
  );
}


function Transformation() {
  return (
    <section className="border-y-4 border-joy-teal bg-surface py-20 sm:py-24">
      <div className="container-page grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:items-center">
        <div>
          <SectionHead
            step="02"
            eyebrow="Drag the handle"
            title="YOUR FIRST DRAFT IN ONE DAY"
            lead="Slide across to see the difference. Your first draft is ready within 24 hours of receiving your details."
          />

          <Button asChild className="h-auto"><a
            href="#start"
            className="mt-7 inline-flex items-center gap-2 rounded-full bg-joy-blue px-8 py-4 text-lg font-bold text-primary-foreground shadow-[0_4px_0_0_#2a4ba3] transition-transform hover:-translate-y-0.5"
          >
            Apply Now <ArrowRight className="h-5 w-5" aria-hidden />
          </a></Button>
        </div>
        <BeforeAfter />
      </div>
    </section>
  );
}


function Hero() {
  return (
    <section className="border-b-4 border-joy-blue bg-surface">
      <div className="container-page grid gap-10 py-16 lg:grid-cols-[1.1fr_0.9fr] lg:items-center lg:py-20">
        <div>
          <p className="inline-flex items-center gap-2 rounded-full bg-joy-yellow px-4 py-2 text-base font-bold uppercase tracking-widest text-foreground">
            <Clock className="h-5 w-5" aria-hidden /> First draft in one day
          </p>
          <h1 className="mt-5 font-display text-6xl leading-[0.95] sm:text-7xl lg:text-8xl">
            YOUR WEBSITE.
            <br />
            <span className="text-joy-blue">LIVE IN 24 HOURS.</span>
          </h1>
          <p className="mt-6 max-w-xl text-xl text-muted-foreground sm:text-2xl">
            $0 down. $79/month. Yours to keep after 10 months.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Button asChild className="h-auto"><a
              href="#start"
              className="inline-flex items-center gap-2 rounded-full bg-joy-blue px-8 py-4 text-lg font-bold text-primary-foreground shadow-[0_4px_0_0_#2a4ba3] transition-transform hover:-translate-y-0.5"
            >
              Apply Now <ArrowRight className="h-5 w-5" aria-hidden />
            </a></Button>
            <div className="rounded-full bg-card px-6 py-3 text-lg font-bold shadow-soft">
              $0 down <span className="font-medium text-muted-foreground">· $79/month</span>
            </div>
          </div>
          <p className="mt-5 text-base text-muted-foreground">
            Now accepting 20 businesses this month. Nothing charged when you apply.
          </p>
          <div className="mt-7">
            <p className="text-sm font-bold uppercase tracking-widest text-muted-foreground">
              First draft within 24 hours of receiving your details
            </p>
            <div className="mt-3">
              <CountdownClock />
            </div>
          </div>
        </div>

        <div className="grid gap-5">
          <LiveBrowser />
          <div className="grid gap-4 sm:grid-cols-2">
            {[
              { n: "24", l: "hours from details to first draft" },
              { n: "$0", l: "down · first $79 payment at launch" },
              { n: "1", l: "round of changes included" },
              { n: "0", l: "tech knowledge needed" },
            ].map((s) => (
              <div key={s.l} className="rounded-[32px] border-4 border-card bg-card p-5 shadow-soft">
                <p className="font-display text-4xl text-joy-blue">{s.n}</p>
                <p className="mt-1 text-base font-medium text-muted-foreground">{s.l}</p>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}

function Included() {
  return (
    <section className="container-page py-16">
      <div className="grid gap-10 rounded-[40px] bg-joy-teal p-8 text-primary-foreground shadow-lift lg:grid-cols-[0.9fr_1.1fr] lg:p-14">
        <div>
          <p className="text-sm font-bold uppercase tracking-[0.22em] opacity-80">Included</p>
          <h2 className="mt-3 font-display text-5xl leading-[0.92] tracking-tight sm:text-6xl">
            Website Plan
          </h2>
          <p className="mt-4 max-w-[42ch] text-lg font-medium opacity-95">
            Nothing is charged when you apply. Your first $79 payment happens when your site goes live.
          </p>
          <div className="mt-8 flex flex-col items-start gap-3">
            <span className="font-display text-6xl leading-none">$0 down</span>
            <span className="text-xl font-medium">$79/month for 10 months, then it's yours</span>
            <p className="text-base">Typical agency quote: $2,000+ upfront.</p>
            <Button asChild className="mt-3 h-auto rounded-full bg-card px-8 py-4 text-lg font-bold text-foreground"><a href="#start">Apply Now <ArrowRight aria-hidden /></a></Button>
          </div>
        </div>
        <ul className="grid gap-px overflow-hidden rounded-3xl bg-primary-foreground/20">
          {INCLUDED.map((line) => (
            <li
              key={line}
              className="flex items-start gap-3 bg-joy-teal px-5 py-4 text-lg font-medium"
            >
              <Check className="mt-1 h-6 w-6 shrink-0" aria-hidden />
              <span>{line}</span>
            </li>
          ))}
        </ul>
      </div>
      <div className="mt-8 grid gap-4 text-lg leading-relaxed text-muted-foreground">
        <p>After 10 payments ($790 total) the website is fully yours. You can then move it anywhere, or stay on our optional Care Plan for $39/month (hosting, security, small monthly edits, support).</p>
        <p>Cancel anytime: to keep your website, pay the remaining balance of the $790. If you'd rather not, the site simply goes offline with nothing further owed. Your domain name always stays yours.</p>
        <p>Not happy with your first draft? Cancel before launch and you pay nothing.</p>
      </div>
    </section>
  );
}

function CustomTools() {
  return (
    <section id="custom-tools" className="border-y-4 border-joy-blue bg-surface py-20 sm:py-24">
      <div className="container-page">
        <SectionHead
          step="03"
          eyebrow="Beyond the website"
          title="ANY BUSINESS TOOL, MADE JUST FOR YOU"
          tone="blue"
          lead="Most businesses pay monthly for a pile of software they barely use. We can build the same thing into your own site — once — so it works exactly how you work and the monthly bill goes away."
        />

        <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {CUSTOM_TOOLS.map((tool) => (
            <div
              key={tool.name}
              className="flex h-full flex-col rounded-[32px] border-4 border-card bg-card p-6 shadow-soft transition-transform hover:-translate-y-1"
            >
              <p className="text-sm font-bold uppercase tracking-[0.18em] text-joy-blue">
                {tool.replaces}
              </p>
              <h3 className="mt-3 font-display text-3xl leading-none">{tool.name}</h3>
              <p className="mt-3 flex-1 text-base leading-relaxed text-muted-foreground">
                {tool.body}
              </p>
              <p className="mt-5 inline-flex items-center gap-2 rounded-full bg-joy-yellow/25 px-4 py-2 text-base font-semibold">
                Saves {tool.saves}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-10 rounded-[32px] bg-joy-blue p-8 text-primary-foreground shadow-lift sm:p-10">
          <h3 className="font-display text-4xl leading-none">Not on the list? Ask anyway.</h3>
          <p className="mt-3 max-w-[60ch] text-lg font-medium opacity-95">
            If a piece of software runs your business, we can usually build you your own version of
            it. Pricing depends on how big it is, and we tell you the number on the call before
            anything starts.
          </p>
          <Button asChild className="h-auto"><a
            href="#start"
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-primary-foreground px-7 py-4 text-lg font-bold text-joy-blue"
          >
            Tell us what you need <ArrowRight className="h-5 w-5" aria-hidden />
          </a></Button>
        </div>
      </div>
    </section>
  );
}

function Steps() {
  return (
    <section className="container-page py-20 sm:py-24">
      <SectionHead step="04" eyebrow="The timeline" title="HOW IT WORKS" tone="blue" />
      <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
        {STEPS.map((step, index) => (
          <div
            key={step.title}
            className="relative overflow-hidden rounded-[32px] border-4 border-card bg-card p-6 shadow-soft transition-transform hover:-translate-y-1"
          >
            <span
              className="pointer-events-none absolute -right-2 -top-6 font-display text-8xl text-joy-yellow/25"
              aria-hidden
            >
              {index + 1}
            </span>
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-joy-blue">
              {step.time}
            </p>
            <h3 className="mt-4 font-display text-3xl leading-none">{step.title}</h3>
            <p className="mt-3 text-base leading-relaxed text-muted-foreground">{step.body}</p>
          </div>
        ))}
      </div>
    </section>
  );
}



function OrderForm() {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [businessName, setBusinessName] = useState("");
  const [hasWebsite, setHasWebsite] = useState("No");
  const [businessType, setBusinessType] = useState("");
  const [city, setCity] = useState("");
  const submitOrder = useServerFn(submitWebDesignOrder);
  const [busy, setBusy] = useState(false);
  const [reference, setReference] = useState<string | null>(null);

  async function onSubmit(event: React.FormEvent) {
    event.preventDefault();
    setBusy(true);
    try {
      const application = websiteApplicationSchema.safeParse({ fullName, email, phone, businessName, businessType, city, websiteStatus: hasWebsite });
      if (!application.success) { toast.error("Please complete all seven fields with valid details."); return; }
      const result = await submitOrder({
        data: {
          ...application.data,
          sourcePage: "/24-hour-website",
        },
      });
      if (!result.ok) {
        toast.error(result.error);
        return;
      }
      setReference(result.reference);
    } catch {
      toast.error("Something went wrong. Please check your details and try again.");
    } finally {
      setBusy(false);
    }
  }

  if (reference) {
    return (
      <section id="start" className="container-page py-14">
        <div className="mx-auto max-w-2xl rounded-[40px] border-4 border-card bg-card p-8 text-center shadow-lift">
          <h2 className="font-display text-5xl leading-none">WE HAVE YOUR DETAILS</h2>
          <p className="mt-4 text-xl text-muted-foreground">
            Thank you, {fullName.split(" ")[0] || "friend"}. Your reference is{" "}
            <span className="font-bold text-foreground">{reference}</span> — worth screenshotting.
          </p>
          <p className="mt-4 text-lg text-muted-foreground">
            We’ll text you within a few hours to collect your details. Your first draft is ready within 24 hours of receiving them. Nothing is charged now; your first $79 payment starts when your site goes live.
          </p>
          <Link
            to="/contact"
            className="mt-6 inline-flex rounded-full bg-joy-blue px-7 py-3 text-lg font-bold text-primary-foreground"
          >
            Need us sooner? Message us
          </Link>
        </div>
      </section>
    );
  }

  return (
    <section id="start" className="border-y-4 border-joy-blue bg-surface py-20 sm:py-24">
      <div className="container-page grid gap-12 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="lg:sticky lg:top-24 lg:self-start">
          <SectionHead
            step="05"
            eyebrow="One minute"
            title="Apply for a spot"
            lead="Seven quick fields. No charge to apply."
            tone="blue"
          />

          <ul className="mt-6 grid gap-3">
            {[
              "$0 down. $79/month. Yours to keep after 10 months.",
              "Nothing is charged now",
              "Not happy with your first draft? Cancel before launch and you pay nothing.",
              "After 10 payments ($790 total), the website is fully yours",
            ].map((line) => (
              <li key={line} className="flex items-start gap-3 text-lg">
                <Check className="mt-1 h-6 w-6 shrink-0 text-joy-teal" aria-hidden />
                <span>{line}</span>
              </li>
            ))}
          </ul>
        </div>

        <form onSubmit={onSubmit} className="rounded-[40px] bg-card p-8 shadow-lift">
          <div className="grid gap-5">
            <Field id="wd-name" label="Name" value={fullName} onChange={setFullName} required />
            <Field id="wd-email" label="Email" type="email" value={email} onChange={setEmail} required />
            <Field id="wd-phone" label="Phone" type="tel" value={phone} onChange={setPhone} required />
            <Field
              id="wd-business"
              label="Business name"
              value={businessName}
              onChange={setBusinessName}
              required
            />

            <div>
              <label htmlFor="wd-type" className="block text-lg font-semibold">Type of business</label>
              <select id="wd-type" required value={businessType} onChange={(e) => setBusinessType(e.target.value)} className="mt-2 h-14 w-full rounded-2xl border-2 border-input bg-background px-3 text-lg">
                <option value="" disabled>Select your business type</option>
                {BUSINESS_TYPES.map((type) => <option key={type}>{type}</option>)}
              </select>
            </div>
            <Field id="wd-city" label="City" value={city} onChange={setCity} required />
            <div>
              <label htmlFor="wd-haswebsite" className="block text-lg font-semibold">Do you currently have a website?</label>
              <select id="wd-haswebsite" required value={hasWebsite} onChange={(e) => setHasWebsite(e.target.value)} className="mt-2 h-14 w-full rounded-2xl border-2 border-input bg-background px-3 text-lg">
                {WEBSITE_STATUSES.map((status) => <option key={status}>{status}</option>)}
              </select>
            </div>
          </div>

          <Button
            type="submit"
            disabled={busy}
            className="mt-7 h-auto w-full rounded-full bg-joy-blue px-6 py-4 text-lg font-bold text-primary-foreground shadow-[0_4px_0_0_#2a4ba3] disabled:opacity-60"
          >
            {busy ? "Sending…" : "Apply Now"}
          </Button>
          <p className="mt-3 text-center text-base text-muted-foreground">
            No charge to apply. We'll text you within a few hours.
          </p>
        </form>
      </div>
    </section>
  );
}

function Field({
  id,
  label,
  value,
  onChange,
  type = "text",
  required = false,
}: {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  type?: string;
  required?: boolean;
}) {
  return (
    <div>
      <label htmlFor={id} className="block text-lg font-semibold">
        {label}
      </label>
      <input
        id={id}
        type={type}
        required={required}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="mt-2 h-14 w-full rounded-2xl border-2 border-input bg-background px-4 text-lg"
      />
    </div>
  );
}

function Faq() {
  return (
    <section className="container-page py-20 sm:py-24">
      <SectionHead step="06" eyebrow="Before you ask" title="QUESTIONS PEOPLE ASK" tone="blue" />
      <div className="mt-10 grid gap-4 lg:grid-cols-2">
        {FAQS.map((item) => (
          <details
            key={item.q}
            className="group rounded-[28px] border-4 border-card bg-card p-6 shadow-soft open:border-joy-blue"
          >
            <summary className="flex cursor-pointer list-none items-start justify-between gap-4 text-xl font-semibold">
              <span>{item.q}</span>
              <span
                className="mt-1 font-display text-2xl leading-none text-joy-blue transition-transform group-open:rotate-45"
                aria-hidden
              >
                +
              </span>
            </summary>
            <p className="mt-4 text-lg leading-relaxed text-muted-foreground">{item.a}</p>
          </details>
        ))}
      </div>

      <div className="mt-16 rounded-[40px] bg-joy-blue p-10 text-center text-primary-foreground shadow-lift sm:p-14">
        <p className="text-sm font-bold uppercase tracking-[0.22em] opacity-80">Last thing</p>
        <h2 className="mt-3 font-display text-5xl leading-[0.92] tracking-tight sm:text-7xl">
          TOMORROW YOU COULD HAVE A WEBSITE
        </h2>
        <p className="mx-auto mt-5 max-w-[46ch] text-xl font-medium opacity-95">
          $0 down. $79/month. Yours to keep after 10 months. First draft within 24 hours of receiving your details.
        </p>
        <Button asChild className="h-auto"><a
          href="#start"
          className="mt-8 inline-flex items-center gap-2 rounded-full bg-card px-8 py-4 text-lg font-bold text-foreground shadow-[0_4px_0_0_rgba(0,0,0,0.15)] transition-transform hover:-translate-y-0.5"
        >
          Apply Now <ArrowRight className="h-5 w-5" aria-hidden />
        </a></Button>
      </div>

    </section>
  );
}
