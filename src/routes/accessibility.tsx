import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/accessibility")({
  head: () => ({
    meta: [
      { property: "og:url", content: "https://simplyailive.com/accessibility" },
      { title: 'Accessibility Statement — Simply AI Live' },
      { name: "description", content: 'How we make our website and classes easier to use for everyone.' },
      { property: "og:title", content: 'Accessibility Statement — Simply AI Live' },
      { property: "og:description", content: 'How we make our website and classes easier to use for everyone.' },
    ],
    links: [{ rel: "canonical", href: "https://simplyailive.com/accessibility" }],
  }),
  component: Page,
});

const SECTIONS: { heading: string; body: string }[] = [
  {
    "heading": "Our commitment",
    "body": "We design for people of every age and comfort level with technology. Large text, clear contrast and simple language come first."
  },
  {
    "heading": "On this website",
    "body": "Text can be enlarged in your browser, every control can be reached with a keyboard, and buttons are large enough to tap comfortably."
  },
  {
    "heading": "In our classes",
    "body": "We speak slowly, repeat key steps, share written notes, and welcome questions by voice or chat. Captions can be turned on in every online class."
  },
  {
    "heading": "Need something else?",
    "body": "If a font is too small, a colour is hard to read, or you need materials in another format, tell us and we will adapt."
  }
];

function Page() {
  return (
    <div className="container-page max-w-3xl py-14">
      <h1 className="font-display text-4xl font-semibold sm:text-5xl">Accessibility</h1>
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
