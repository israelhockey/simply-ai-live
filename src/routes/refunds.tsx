import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/refunds")({
  head: () => ({
    meta: [
      { property: "og:url", content: "https://simplyailive.com/refunds" },
      { title: 'Refunds & Rescheduling — Simply AI Live' },
      { name: "description", content: 'Website Plan cancellation: nothing charged before launch, remaining balance to keep your site, optional $39/month Care Plan, plus class refund policies.' },
      { property: "og:title", content: 'Refunds & Rescheduling — Simply AI Live' },
      { property: "og:description", content: 'Website Plan cancellation: nothing charged before launch, remaining balance to keep your site, optional $39/month Care Plan, plus class refund policies.' },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
    links: [{ rel: "canonical", href: "https://simplyailive.com/refunds" }],
  }),
  component: Page,
});

const SECTIONS: { heading: string; body: string }[] = [
  {
    heading: "Website Plan — before launch",
    body: "$0 down. $79/month. Yours to keep after 10 months. Nothing is charged when you apply or while we design your draft. First draft within 24 hours of receiving your details, plus a round of changes. Not happy with your first draft? Cancel before launch and you pay nothing. Your first $79 payment happens when your site goes live.",
  },
  {
    heading: "Website Plan — cancel anytime",
    body: "The plan is 10 monthly payments of $79 ($790 total). Cancel anytime: to keep your website, pay the remaining balance of the $790. If you'd rather not, the site simply goes offline with nothing further owed. Your domain name always stays yours.",
  },
  {
    heading: "After 10 payments",
    body: "The website is fully yours after 10 payments ($790 total). Move it anywhere, or choose the optional $39/month Care Plan for hosting, security, small monthly edits and support. Your domain stays yours. Pointing an existing domain is free; registering a new domain through us costs $60.",
  },
  {
    "heading": "Classes — changing your date",
    "body": "Let us know at least 24 hours before the class and we will move you to any other date, free of charge."
  },
  {
    "heading": "Classes — cancelling",
    "body": "Cancel at least 48 hours before the class for a full refund. Within 48 hours, we will offer a credit for a future class."
  },
  {
    "heading": "If you cannot attend",
    "body": "If something unexpected happens, contact us. We would rather find you another date than see you miss out."
  },
  {
    "heading": "Classes — if we cancel",
    "body": "If we cancel or reschedule a class, you may take another date or receive a full refund \u2014 your choice."
  },
  {
    "heading": "Free classes",
    "body": "Free classes cost nothing to change. Please tell us if you cannot come so someone else can take your place."
  },
  {
    "heading": "How refunds are paid",
    "body": "Refunds are returned to the original payment method, usually within five to ten working days."
  }
];

function Page() {
  return (
    <div className="container-page max-w-3xl py-14">
      <h1 className="font-display text-4xl font-semibold sm:text-5xl">Refunds and rescheduling</h1>
      <p className="mt-3 text-base text-muted-foreground">Last updated: November 2, 2026</p>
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
