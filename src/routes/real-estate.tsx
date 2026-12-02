import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { toast } from "sonner";
import { ArrowRight, Check, MousePointerClick, Smartphone } from "lucide-react";
import { submitWalkthroughInquiry } from "@/lib/public-actions.functions";
import demoIsrael from "@/assets/real-estate/demo-israel.jpg";
import demoNorthAmerica from "@/assets/real-estate/demo-northamerica.jpg";

const TITLE = "Immersive 3D Home Tour Websites for Agents | Simply AI Live";
const DESCRIPTION =
  "We build scroll-through 3D walkthrough websites for real estate listings — buyers explore the whole home online before they ever call you. See two live examples and request yours.";

const SITE = "https://simplyailive.com";

export const Route = createFileRoute("/real-estate")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: "Listings buyers can walk through — before they call" },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { property: "og:url", content: `${SITE}/real-estate` },
      { property: "og:image", content: `${SITE}/og-image.png` },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: `${SITE}/og-image.png` },
    ],
    links: [{ rel: "canonical", href: `${SITE}/real-estate` }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Service",
          name: "Immersive Real Estate Listing Walkthroughs",
          provider: { "@type": "Organization", name: "Simply AI Live", url: SITE },
          description: DESCRIPTION,
          areaServed: "Worldwide",
        }),
      },
    ],
  }),
  component: RealEstatePage,
});

const DEMOS = [
  {
    name: "Coastal Residence — Tel Aviv Port",
    market: "Israel",
    image: demoIsrael,
    video: "/tours/tour-israel.mp4",
    url: "https://israel.simplyailive.com",
    caption: "The tour flies in from the Mediterranean, up to the terrace, and through every room.",
  },
  {
    name: "5444 Northbrook Drive — Preston Hollow",
    market: "Dallas, USA",
    image: demoNorthAmerica,
    video: "/tours/tour-northamerica.mp4",
    url: "https://northamerica.simplyailive.com",
    caption: "An aerial approach down the driveway, then inside — one continuous scroll.",
  },
] as const;

const INCLUDED = [
  "A scroll-controlled walkthrough of the actual property — buyers move through the home as they scroll",
  "A private web link you can put in the listing, texts, emails and social posts",
  "Works beautifully on a phone, where most buyers first see a listing",
  "Your branding on the page, with a direct 'book a viewing' call to action",
  "Hosted and maintained by us — nothing for you to manage",
  "Built fast from the listing's photos and video, so it can go live while the listing is fresh",
];

function RealEstatePage() {
  return (
    <div className="pb-24 md:pb-0">
      <Hero />
      <Demos />
      <Included />
      <InquiryForm />
      <Faq />
      <StickyCta />
    </div>
  );
}

function Hero() {
  return (
    <section className="border-b border-border bg-surface">
      <div className="container-page py-20 sm:py-24">
        <p className="text-sm font-bold uppercase tracking-[0.22em] text-joy-teal">For real estate agents</p>
        <h1 className="mt-4 max-w-4xl font-display text-5xl leading-[0.95] tracking-tight sm:text-6xl">
          Listings buyers can <span className="text-joy-blue">walk through</span> — before they ever call.
        </h1>
        <p className="mt-6 max-w-[62ch] text-xl leading-relaxed text-muted-foreground">
          We turn a listing into a scroll-through website: as you scroll, the tour glides over the
          neighbourhood, up the driveway and through every room. Buyers don't just look at photos —
          they experience the home. Two real examples are below.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <a
            href="#examples"
            className="inline-flex items-center gap-2 rounded-full bg-joy-blue px-7 py-3.5 text-base font-bold text-primary-foreground shadow-[0_4px_0_0_#2a4ba3] transition-transform hover:-translate-y-0.5 active:translate-y-1"
          >
            See the live examples <ArrowRight className="h-5 w-5" aria-hidden />
          </a>
          <a
            href="#request"
            className="inline-flex items-center gap-2 rounded-full border-2 border-joy-blue bg-background px-7 py-3.5 text-base font-bold text-joy-blue transition-colors hover:bg-joy-blue hover:text-primary-foreground"
          >
            Get one for my listing
          </a>
        </div>
      </div>
    </section>
  );
}

function Demos() {
  return (
    <section id="examples" className="container-page scroll-mt-24 py-20 sm:py-24">
      <div className="max-w-3xl">
        <p className="text-sm font-bold uppercase tracking-[0.22em] text-joy-blue">Live examples</p>
        <h2 className="mt-4 font-display text-4xl leading-[0.95] tracking-tight sm:text-5xl">
          Two homes, two markets — same effect
        </h2>
        <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
          Both tours are playing right here, exactly as a buyer sees them. Click either one to take
          the wheel and scroll through the home yourself — no app, no download, nothing to sign up for.
        </p>
      </div>

      <div className="mt-12 grid gap-10 lg:grid-cols-2">
        {DEMOS.map((demo) => (
          <article key={demo.url} className="group">
            <DemoPreview demo={demo} />
            <div className="mt-5 flex flex-wrap items-start justify-between gap-4">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-muted-foreground">{demo.market}</p>
                <h3 className="mt-1 font-display text-2xl tracking-tight">{demo.name}</h3>
                <p className="mt-2 max-w-[48ch] text-base leading-relaxed text-muted-foreground">{demo.caption}</p>
              </div>
              <a
                href={demo.url}
                target="_blank"
                rel="noreferrer"
                className="inline-flex shrink-0 items-center gap-2 rounded-full bg-foreground px-5 py-2.5 text-sm font-bold text-background transition-transform hover:-translate-y-0.5"
              >
                <MousePointerClick className="h-4 w-4" aria-hidden /> Open the walkthrough
              </a>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function DemoPreview({ demo }: { demo: (typeof DEMOS)[number] }) {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const el = videoRef.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    // Mobile autoplay requires the muted PROPERTY to be true before play();
    // React sets the attribute but some mobile browsers read the property.
    el.defaultMuted = true;
    el.muted = true;
    el.setAttribute("muted", "");
    el.setAttribute("playsinline", "");
    el.setAttribute("webkit-playsinline", "");

    const tryPlay = () => {
      const p = el.play();
      if (p && typeof p.catch === "function") p.catch(() => {});
    };

    // Kick off immediately on load — don't wait for visibility so mobile
    // Chrome never paints the paused frame with its big play-button overlay.
    tryPlay();

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            tryPlay();
          } else {
            el.pause();
          }
        }
      },
      { threshold: 0.15 },
    );
    io.observe(el);

    // Mobile browsers often reject the first play() call before the media is
    // ready, or until the user interacts with the page. Retry on both.
    el.addEventListener("loadeddata", tryPlay);
    el.addEventListener("canplay", tryPlay);
    const onInteract = () => tryPlay();
    window.addEventListener("touchstart", onInteract, { passive: true });
    window.addEventListener("scroll", onInteract, { passive: true });
    const retry = window.setInterval(tryPlay, 1500);
    window.setTimeout(() => window.clearInterval(retry), 12000);

    return () => {
      io.disconnect();
      el.removeEventListener("loadeddata", tryPlay);
      el.removeEventListener("canplay", tryPlay);
      window.removeEventListener("touchstart", onInteract);
      window.removeEventListener("scroll", onInteract);
      window.clearInterval(retry);
    };
  }, []);

  const host = demo.url.replace("https://", "");

  return (
    <a
      href={demo.url}
      target="_blank"
      rel="noreferrer"
      className="block overflow-hidden rounded-2xl border-2 border-border bg-foreground shadow-lg transition-transform group-hover:-translate-y-1 group-focus-visible:-translate-y-1"
    >
      <div className="flex items-center gap-2 px-4 py-2.5">
        <span className="h-2.5 w-2.5 rounded-full bg-background/30" />
        <span className="h-2.5 w-2.5 rounded-full bg-background/30" />
        <span className="h-2.5 w-2.5 rounded-full bg-background/30" />
        <span className="ml-3 truncate rounded-full bg-background/15 px-3 py-1 text-xs font-medium text-background/80">
          {host}
        </span>
      </div>
      <div className="relative">
        <video
          ref={videoRef}
          className="aspect-[16/10] w-full object-cover"
          poster={demo.image}
          autoPlay
          muted
          loop
          playsInline
          disableRemotePlayback
          preload="auto"
          aria-label={`Preview of the ${demo.name} walkthrough`}
        >
          <source src={demo.video} type="video/mp4" />
          <source src={demo.video.replace(".mp4", ".webm")} type="video/webm" />
        </video>

        <span className="pointer-events-none absolute bottom-3 left-3 inline-flex items-center gap-2 rounded-full bg-foreground/75 px-3 py-1.5 text-xs font-bold uppercase tracking-[0.18em] text-background backdrop-blur">
          <span className="h-2 w-2 rounded-full bg-joy-teal" /> Live preview
        </span>
      </div>
    </a>
  );
}

function Included() {
  return (
    <section className="border-y border-border bg-surface">
      <div className="container-page grid gap-12 py-20 sm:py-24 lg:grid-cols-[1fr_1.2fr]">
        <div>
          <p className="text-sm font-bold uppercase tracking-[0.22em] text-joy-teal">What you get</p>
          <h2 className="mt-4 font-display text-4xl leading-[0.95] tracking-tight sm:text-5xl">
            Built for the moment a buyer first sees your listing
          </h2>
          <p className="mt-4 max-w-[48ch] text-lg leading-relaxed text-muted-foreground">
            Most listings look the same in a portal: a grid of photos. A walkthrough makes yours the
            one people remember — and the one they ask about.
          </p>
          <p className="mt-6 inline-flex items-center gap-2 rounded-full border-2 border-border bg-background px-5 py-2.5 text-sm font-semibold text-foreground">
            <Smartphone className="h-4 w-4 text-joy-blue" aria-hidden /> Works on phones, tablets and computers
          </p>
        </div>
        <ul className="space-y-4">
          {INCLUDED.map((item) => (
            <li key={item} className="flex gap-3">
              <span className="mt-1 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-joy-teal/15">
                <Check className="h-4 w-4 text-joy-teal" aria-hidden />
              </span>
              <span className="text-lg leading-relaxed text-foreground">{item}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

const EMPTY = { fullName: "", email: "", phone: "", brokerage: "", listingLocation: "", notes: "" };

function InquiryForm() {
  const [form, setForm] = useState(EMPTY);
  const [busy, setBusy] = useState(false);
  const [reference, setReference] = useState<string | null>(null);

  function update(key: keyof typeof EMPTY, value: string) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  async function onSubmit(event: React.FormEvent) {
    event.preventDefault();
    if (busy) return;
    setBusy(true);
    try {
      const res = await submitWalkthroughInquiry({ data: { ...form, sourcePage: "/real-estate" } });
      if (!res.ok) {
        toast.error(res.error);
        return;
      }
      setReference(res.reference);
      setForm(EMPTY);
    } catch {
      toast.error("Something went wrong. Please try again.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <section id="request" className="container-page scroll-mt-24 py-20 sm:py-24">
      <div className="mx-auto max-w-2xl">
        <p className="text-center text-sm font-bold uppercase tracking-[0.22em] text-joy-blue">Request a walkthrough</p>
        <h2 className="mt-4 text-center font-display text-4xl leading-[0.95] tracking-tight sm:text-5xl">
          Tell us about the listing
        </h2>
        <p className="mt-4 text-center text-lg text-muted-foreground">
          Quick details and we'll be in touch to talk it through. Nothing to pay now — that's all
          sorted on the call.
        </p>

        {reference ? (
          <div className="mt-10 rounded-2xl border-2 border-joy-teal/40 bg-joy-teal/5 p-8 text-center">
            <span className="mx-auto inline-flex h-12 w-12 items-center justify-center rounded-full bg-joy-teal/15">
              <Check className="h-6 w-6 text-joy-teal" aria-hidden />
            </span>
            <h3 className="mt-4 font-display text-2xl tracking-tight">We have your request</h3>
            <p className="mt-3 text-base leading-relaxed text-muted-foreground">
              Your reference is <strong>{reference}</strong>. We'll reach out shortly to talk through
              the listing and get your walkthrough built.
            </p>
          </div>
        ) : (
          <form onSubmit={onSubmit} className="mt-10 space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Your name" required>
                <input
                  className="h-12 w-full rounded-xl border-2 border-input bg-background px-4 text-base"
                  value={form.fullName}
                  onChange={(e) => update("fullName", e.target.value)}
                  required
                  maxLength={80}
                />
              </Field>
              <Field label="Email" required>
                <input
                  type="email"
                  className="h-12 w-full rounded-xl border-2 border-input bg-background px-4 text-base"
                  value={form.email}
                  onChange={(e) => update("email", e.target.value)}
                  required
                  maxLength={255}
                />
              </Field>
              <Field label="Phone number" required>
                <input
                  type="tel"
                  className="h-12 w-full rounded-xl border-2 border-input bg-background px-4 text-base"
                  value={form.phone}
                  onChange={(e) => update("phone", e.target.value)}
                  required
                  maxLength={40}
                />
              </Field>
              <Field label="Agency / brokerage">
                <input
                  className="h-12 w-full rounded-xl border-2 border-input bg-background px-4 text-base"
                  value={form.brokerage}
                  onChange={(e) => update("brokerage", e.target.value)}
                  maxLength={160}
                />
              </Field>
            </div>
            <Field label="Where is the listing? (city / area)">
              <input
                className="h-12 w-full rounded-xl border-2 border-input bg-background px-4 text-base"
                value={form.listingLocation}
                onChange={(e) => update("listingLocation", e.target.value)}
                placeholder="e.g. Preston Hollow, Dallas"
                maxLength={200}
              />
            </Field>
            <Field label="Anything else we should know?">
              <textarea
                className="min-h-28 w-full rounded-xl border-2 border-input bg-background px-4 py-3 text-base"
                value={form.notes}
                onChange={(e) => update("notes", e.target.value)}
                maxLength={1500}
              />
            </Field>
            <button
              type="submit"
              disabled={busy}
              className="inline-flex h-14 w-full items-center justify-center rounded-full bg-joy-blue px-8 text-lg font-bold text-primary-foreground shadow-[0_4px_0_0_#2a4ba3] transition-transform hover:-translate-y-0.5 active:translate-y-1 disabled:opacity-60"
            >
              {busy ? "Sending…" : "Request my walkthrough"}
            </button>
          </form>
        )}
      </div>
    </section>
  );
}

function Field({
  label,
  required,
  children,
}: {
  label: string;
  required?: boolean;
  children: React.ReactNode;
}) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-sm font-semibold text-foreground">
        {label}
        {required ? <span className="text-joy-blue"> *</span> : null}
      </span>
      {children}
    </label>
  );
}

const FAQS = [
  {
    q: "How does the walkthrough work?",
    a: "It's a website built for the listing. As the buyer scrolls, the tour moves through the property — from the approach outside to each room inside. No app, no headset, nothing to install.",
  },
  {
    q: "What do you need from me?",
    a: "The listing's photos and any video you already have, plus the key details. If your listing has a photographer, their shots are usually enough — we'll go over it on the call.",
  },
  {
    q: "Can it have my branding?",
    a: "Yes — your name, agency and photo go on the page, with a clear call-to-action so interested buyers contact you directly.",
  },
  {
    q: "How do buyers get to it?",
    a: "You get a simple link. Put it in the listing, your texts, your emails, your social posts — anywhere a buyer might see the property.",
  },
];

function Faq() {
  return (
    <section className="border-t border-border bg-surface">
      <div className="container-page py-20 sm:py-24">
        <div className="max-w-3xl">
          <p className="text-sm font-bold uppercase tracking-[0.22em] text-joy-teal">Questions</p>
          <h2 className="mt-4 font-display text-4xl leading-[0.95] tracking-tight sm:text-5xl">
            The short version
          </h2>
        </div>
        <div className="mt-10 grid gap-4 md:grid-cols-2">
          {FAQS.map((item) => (
            <details key={item.q} className="group rounded-2xl border-2 border-border bg-background p-6">
              <summary className="cursor-pointer list-none text-lg font-bold text-foreground marker:hidden">
                {item.q}
              </summary>
              <p className="mt-3 text-base leading-relaxed text-muted-foreground">{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

function StickyCta() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-border bg-background/95 p-3 backdrop-blur md:hidden">
      <a
        href="#request"
        className="flex h-12 items-center justify-center rounded-full bg-joy-blue text-base font-bold text-primary-foreground"
      >
        Get one for my listing
      </a>
    </div>
  );
}
