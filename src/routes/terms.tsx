import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/terms")({
  head: () => ({
    meta: [
      { property: "og:url", content: "https://simplyailive.com/terms" },
      { title: 'Terms of Service — Simply AI Live' },
      { name: "description", content: 'Class booking and Website Plan terms: $0 down, 10 monthly payments of $79 starting at launch, ownership and cancellation.' },
      { property: "og:title", content: 'Terms of Service — Simply AI Live' },
      { property: "og:description", content: 'Class booking and Website Plan terms: $0 down, 10 monthly payments of $79 starting at launch, ownership and cancellation.' },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
    links: [{ rel: "canonical", href: "https://simplyailive.com/terms" }],
  }),
  component: Page,
});

const SECTIONS: { heading: string; body: string }[] = [
  {
    heading: "Website Plan — applying and launch",
    body: "$0 down. $79/month. Yours to keep after 10 months. Nothing is charged when you apply or while we design your draft. Your first draft is ready within 24 hours of receiving your details, plus a round of changes. Your first $79 payment happens when your site goes live. Not happy with your first draft? Cancel before launch and you pay nothing.",
  },
  {
    heading: "Website Plan — what's included",
    body: "Up to 5 pages, written and designed for you; mobile, tablet and desktop support; a contact form that emails you new leads; your photos, logo and text, or help creating them; basic Google setup; hosting, security and updates while on the plan; and 2 small edits per month.",
  },
  {
    heading: "Website ownership and optional Care Plan",
    body: "After 10 monthly payments of $79 ($790 total), the website is fully yours. You can move it anywhere or stay on our optional Care Plan for $39/month, covering hosting, security, small monthly edits and support. The Care Plan is optional, not an automatic requirement after month 10.",
  },
  {
    heading: "Cancelling your Website Plan",
    body: "Cancel anytime. To keep your website, pay the remaining balance of the $790. If you'd rather not, the site simply goes offline with nothing further owed. Your domain name always stays yours.",
  },
  {
    heading: "Your domain",
    body: "Pointing a domain you already own is free. We can register a new one for you for $60. Your domain always stays yours, including if you cancel the Website Plan.",
  },
  {
    "heading": "Booking a class",
    "body": "A booking is confirmed once you complete registration and, where a class is paid, once payment is received. You will receive a booking reference."
  },
  {
    "heading": "Joining a class",
    "body": "Joining details are sent to the email address you give us. Please check your spam folder if you do not see them, and contact us if anything is missing."
  },
  {
    "heading": "Your conduct",
    "body": "Our classes are welcoming spaces. We ask everyone to be respectful. We may remove anyone who behaves abusively, without refund."
  },
  {
    "heading": "Our materials",
    "body": "Class slides, handouts and resources are for your personal use. Please do not resell or republish them."
  },
  {
    "heading": "Changes by us",
    "body": "If we must move or cancel a class, we will tell you as soon as possible and offer another date or a full refund."
  },
  {
    "heading": "Limits",
    "body": "We teach how to use AI tools; we do not provide legal, medical or financial advice, and AI tools can make mistakes. Always check important information."
  },
  {
    "heading": "Third-party tools",
    "body": "Tools we recommend are run by other companies under their own terms and prices."
  }
];

function Page() {
  return (
    <div className="container-page max-w-3xl py-14">
      <h1 className="font-display text-4xl font-semibold sm:text-5xl">Terms of service</h1>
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
