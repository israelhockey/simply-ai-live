import { Link } from "@tanstack/react-router";
import type { ReactNode } from "react";

/** Shared building blocks for the dark "tech" agency pages. */

export function LogoMark({ className = "" }: { className?: string }) {
  return (
    <span
      className={`inline-flex items-center gap-2.5 font-tech text-[1.15rem] font-bold text-tech-text ${className}`}
    >
      <span
        aria-hidden="true"
        className="flex h-7 w-7 items-center justify-center rounded-md bg-tech-lime font-code text-[0.8rem] font-semibold text-tech-bg"
      >
        S/
      </span>
      Simply AI Live
    </span>
  );
}

export function Kicker({ children }: { children: ReactNode }) {
  return (
    <p className="font-code text-[0.8rem] text-tech-lime">
      {"//"} {children}
    </p>
  );
}

export function PrimaryButton({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <Link
      to="/contact"
      className={`inline-flex items-center justify-center rounded-lg bg-tech-lime px-6 py-4 text-base font-bold text-tech-bg transition hover:brightness-110 ${className}`}
    >
      {children}
    </Link>
  );
}

export function TechPage({ children }: { children: ReactNode }) {
  return <div className="tech-scope bg-tech-bg font-tech text-tech-text">{children}</div>;
}

export function CallCta({
  title = "Ready to put AI to work?",
  text = "Book a free call. We'll learn about your business and show you exactly where AI, ads and SEO can help — no pressure, no obligation.",
}: {
  title?: string;
  text?: string;
}) {
  return (
    <section className="container-page pb-24">
      <div className="flex flex-col gap-8 rounded-2xl border border-tech-line bg-tech-panel p-8 md:flex-row md:items-center md:justify-between md:p-14">
        <div className="max-w-2xl">
          <h2 className="text-3xl font-bold tracking-tight md:text-5xl">{title}</h2>
          <p className="mt-4 text-lg text-tech-muted">{text}</p>
        </div>
        <PrimaryButton className="shrink-0">Book a free call →</PrimaryButton>
      </div>
    </section>
  );
}

export function FaqList({ items }: { items: readonly { q: string; a: string }[] }) {
  return (
    <div className="divide-y divide-tech-line border-y border-tech-line">
      {items.map((item) => (
        <details key={item.q} className="group py-5">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-6 text-lg font-medium">
            {item.q}
            <span
              aria-hidden="true"
              className="font-code text-tech-lime transition group-open:rotate-45"
            >
              +
            </span>
          </summary>
          <p className="mt-3 max-w-3xl text-base leading-relaxed text-tech-muted">{item.a}</p>
        </details>
      ))}
    </div>
  );
}

/** JSON-LD helper: renders structured data for search engines. */
export function JsonLd({ data }: { data: unknown }) {
  return (
    <script
      type="application/ld+json"
      // Static, developer-authored JSON; "<" escaped so content can't close the tag.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
