import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/privacy")({
  head: () => ({
    meta: [
      { property: "og:url", content: "https://simplyailive.com/privacy" },
      { title: 'Privacy Policy — Simply AI Live' },
      { name: "description", content: 'How Simply AI Live collects, uses and protects your personal information.' },
      { property: "og:title", content: 'Privacy Policy — Simply AI Live' },
      { property: "og:description", content: 'How Simply AI Live collects, uses and protects your personal information.' },
    ],
    links: [{ rel: "canonical", href: "https://simplyailive.com/privacy" }],
  }),
  component: Page,
});

const SECTIONS: { heading: string; body: string }[] = [
  {
    "heading": "What we collect",
    "body": "We collect the details you give us when you book a class, request a free resource or contact us: your name, email address, and optionally your phone number, country and what you would like to learn."
  },
  {
    "heading": "Why we collect it",
    "body": "To confirm your booking, send joining links and reminders, answer your questions, and \u2014 only if you ask us to \u2014 send occasional tips and news about classes."
  },
  {
    "heading": "Marketing choices",
    "body": "Marketing emails and WhatsApp messages are only sent if you tick the box. You can unsubscribe at any time using the link in any message or by contacting us."
  },
  {
    "heading": "Who can see it",
    "body": "Only our small team. We use trusted service providers to run the website, store data and take payments. We never sell your information."
  },
  {
    "heading": "How long we keep it",
    "body": "We keep booking records for as long as we need them for accounting and support, and marketing details until you unsubscribe."
  },
  {
    "heading": "Your rights",
    "body": "You can ask us for a copy of your information, ask us to correct it, or ask us to delete it. Write to us through the contact page and we will respond promptly."
  },
  {
    "heading": "Cookies",
    "body": "We use only the cookies needed to make the site work and to understand which pages are useful. We do not use advertising cookies."
  }
];

function Page() {
  return (
    <div className="container-page max-w-3xl py-14">
      <h1 className="font-display text-4xl font-semibold sm:text-5xl">Privacy policy</h1>
      <p className="mt-3 text-base text-muted-foreground">Last updated: February 2026</p>
      <div className="mt-10 space-y-8">
        {SECTIONS.map((section) => (
          <section key={section.heading}>
            <h2 className="font-display text-2xl font-semibold">{section.heading}</h2>
            <p className="mt-2 text-lg leading-relaxed text-foreground/90">{section.body}</p>
          </section>
        ))}
      </div>
    </div>
  );
}
