import { Link } from "@tanstack/react-router";
import { Clock, MapPin, Users } from "lucide-react";
import type { ClassWithSessions } from "@/lib/types";
import {
  CATEGORY_LABELS,
  formatFormat,
  formatPrice,
  formatShort,
  multiZoneLine,
} from "@/lib/format";
import { classBrand } from "@/lib/content/class-brand";

const ACCENTS = [
  { bar: "bg-joy-pink", chip: "bg-joy-pink/12 text-joy-pink", btn: "bg-joy-pink" },
  { bar: "bg-joy-blue", chip: "bg-joy-blue/12 text-joy-blue", btn: "bg-joy-blue" },
  { bar: "bg-joy-teal", chip: "bg-joy-teal/15 text-[#10564a]", btn: "bg-joy-teal" },
  { bar: "bg-joy-yellow", chip: "bg-joy-yellow/25 text-[#8a5d00]", btn: "bg-joy-yellow" },
] as const;

export function ClassCard({
  klass,
  timezone,
  accentIndex = 0,
}: {
  klass: ClassWithSessions;
  timezone: string;
  accentIndex?: number;
}) {
  const next = klass.sessions[0];
  const seatsLeft = next ? Math.max(next.capacity - next.seats_taken, 0) : null;
  const accent = ACCENTS[accentIndex % ACCENTS.length]!;
  const yellowBtn = accent.btn === "bg-joy-yellow";
  const brand = classBrand(klass.slug);

  return (
    <article className="flex h-full flex-col overflow-hidden rounded-[32px] border-2 border-border bg-card shadow-soft transition-transform duration-200 hover:-translate-y-1 hover:shadow-lift">
      <div className="relative h-40 overflow-hidden" style={{ backgroundColor: brand.tint }}>
        <img
          src={brand.image}
          alt=""
          aria-hidden
          loading="lazy"
          width={1280}
          height={720}
          className="h-full w-full object-cover"
        />
        <span
          className="absolute bottom-3 left-3 rounded-lg px-3 py-1 text-sm font-bold uppercase tracking-wide text-white"
          style={{ backgroundColor: brand.tint }}
        >
          {brand.label}
        </span>
      </div>
      <div className="flex flex-1 flex-col p-6">
        <div className="flex flex-wrap items-center gap-2">
          <span
            className={`rounded-lg px-3 py-1 text-sm font-bold uppercase tracking-wide ${accent.chip}`}
          >
            {CATEGORY_LABELS[klass.category] ?? klass.category}
          </span>
          {klass.is_free ? (
            <span className="rounded-lg bg-accent px-3 py-1 text-sm font-bold uppercase tracking-wide text-accent-foreground">
              Free
            </span>
          ) : null}
        </div>

        <h3 className="mt-4 font-display text-3xl text-foreground">{klass.title}</h3>
        <p className="mt-2 text-base text-muted-foreground">{klass.outcome}</p>

        <ul className="mt-5 space-y-2 text-base text-foreground/80">
          <li className="flex items-center gap-2">
            <Clock className="h-5 w-5 text-muted-foreground" aria-hidden />
            {klass.duration_minutes} minutes
          </li>
          <li className="flex items-center gap-2">
            <MapPin className="h-5 w-5 text-muted-foreground" aria-hidden />
            {formatFormat(klass.format)}
          </li>
          {next ? (
            <>
              <li className="flex items-center gap-2">
                <Users className="h-5 w-5 text-muted-foreground" aria-hidden />
                Next date: {formatShort(next.starts_at, timezone)}
                {seatsLeft !== null && seatsLeft <= 5
                  ? ` · ${seatsLeft === 0 ? "Full" : `${seatsLeft} seats left`}`
                  : ""}
              </li>
              <li className="text-sm text-muted-foreground">
                {multiZoneLine(next.starts_at)}
              </li>
            </>
          ) : (
            <li className="text-muted-foreground">New dates coming soon</li>
          )}
        </ul>

        <div className="mt-6 flex items-center justify-between gap-4 border-t-2 border-border pt-5">
          <span className="font-display text-3xl text-foreground">
            {formatPrice(klass.is_free ? 0 : klass.base_price_cents, klass.currency)}
          </span>
          <Link
            to="/classes/$slug"
            params={{ slug: klass.slug }}
            className={`inline-flex items-center rounded-2xl px-6 py-3 text-base font-bold transition-opacity hover:opacity-90 ${accent.btn} ${yellowBtn ? "text-foreground" : "text-primary-foreground"}`}
          >
            View class
          </Link>
        </div>
      </div>
    </article>
  );
}
