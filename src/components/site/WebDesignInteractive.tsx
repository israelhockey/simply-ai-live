import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Monitor, Smartphone, Tablet, X, MoveHorizontal, Lock } from "lucide-react";
import { SHOWCASE, SHOWCASE_FILTERS, type ShowcaseCategory, type ShowcaseItem } from "@/lib/content/web-design";
import beforeSite from "@/assets/webdesign/before-old-site.jpg";
import afterSite from "@/assets/webdesign/after-new-site.jpg";

/* ------------------------------------------------------------------ */
/* Live browser mockup: cycles through real examples with a typed URL  */
/* ------------------------------------------------------------------ */

const DOMAINS: Record<string, string> = {
  "3d-product": "aurora-labs.com",
  restaurant: "the-copper-table.com",
  clinic: "brightwell-clinic.com",
  shop: "northfold-supply.com",
  portfolio: "studio-mara.com",
  local: "hallam-heating.co.uk",
  tech: "getlayerly.io",
  events: "the-old-mill-venue.com",
};

export function LiveBrowser() {
  const [index, setIndex] = useState(0);
  const [typed, setTyped] = useState("");
  const item = SHOWCASE[index]!;
  const domain = DOMAINS[item.id] ?? "yourbusiness.com";

  useEffect(() => {
    setTyped("");
    let char = 0;
    const type = window.setInterval(() => {
      char += 1;
      setTyped(domain.slice(0, char));
      if (char >= domain.length) window.clearInterval(type);
    }, 45);
    const next = window.setTimeout(() => setIndex((i) => (i + 1) % SHOWCASE.length), 4200);
    return () => {
      window.clearInterval(type);
      window.clearTimeout(next);
    };
  }, [index, domain]);

  return (
    <div className="overflow-hidden rounded-[28px] border-4 border-joy-ink/10 bg-joy-ink shadow-lift">
      <div className="flex items-center gap-3 bg-joy-ink px-4 py-3">
        <span className="flex gap-1.5">
          <span className="h-3 w-3 rounded-full bg-[#ff5f57]" />
          <span className="h-3 w-3 rounded-full bg-[#febc2e]" />
          <span className="h-3 w-3 rounded-full bg-[#28c840]" />
        </span>
        <span className="flex min-w-0 flex-1 items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-sm text-white/80">
          <Lock className="h-3.5 w-3.5 shrink-0" aria-hidden />
          <span className="truncate font-medium">{typed}</span>
          <span className="inline-block h-4 w-[2px] animate-pulse bg-white/70" aria-hidden />
        </span>
      </div>
      <div className="relative aspect-[4/3] bg-muted">
        {SHOWCASE.map((s, i) => (
          <img
            key={s.id}
            src={s.image}
            alt={i === index ? `${s.title} website example` : ""}
            aria-hidden={i !== index}
            width={1200}
            height={912}
            loading={i === 0 ? "eager" : "lazy"}
            className={`absolute inset-0 h-full w-full object-cover object-top transition-opacity duration-700 ${
              i === index ? "opacity-100" : "opacity-0"
            }`}
          />
        ))}
        <div className="absolute bottom-3 left-3 rounded-full bg-joy-ink/80 px-4 py-1.5 text-sm font-semibold text-white backdrop-blur">
          {item.title} · {item.style}
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* 24 hour countdown clock                                             */
/* ------------------------------------------------------------------ */

export function CountdownClock() {
  const [secs, setSecs] = useState(24 * 3600);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const id = window.setInterval(() => setSecs((s) => (s <= 1 ? 24 * 3600 : s - 1)), 1000);
    return () => window.clearInterval(id);
  }, []);

  const h = Math.floor(secs / 3600);
  const m = Math.floor((secs % 3600) / 60);
  const s = secs % 60;
  const pad = (n: number) => String(n).padStart(2, "0");

  return (
    <div className="inline-flex items-center gap-2" aria-hidden={!mounted}>
      {[
        { v: pad(h), l: "hrs" },
        { v: pad(m), l: "min" },
        { v: pad(s), l: "sec" },
      ].map((unit) => (
        <span
          key={unit.l}
          className="flex min-w-[68px] flex-col items-center rounded-2xl bg-joy-ink px-3 py-2 text-white tabular-nums"
        >
          <span className="font-display text-4xl leading-none">{unit.v}</span>
          <span className="text-[11px] font-semibold uppercase tracking-widest opacity-70">{unit.l}</span>
        </span>
      ))}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Before / after drag slider                                          */
/* ------------------------------------------------------------------ */

export function BeforeAfter() {
  const [pos, setPos] = useState(50);
  const ref = useRef<HTMLDivElement>(null);
  const dragging = useRef(false);

  const move = useCallback((clientX: number) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const next = ((clientX - rect.left) / rect.width) * 100;
    setPos(Math.min(100, Math.max(0, next)));
  }, []);

  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      if (dragging.current) move(e.clientX);
    };
    const onUp = () => {
      dragging.current = false;
    };
    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);
    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
    };
  }, [move]);

  return (
    <div
      ref={ref}
      className="relative aspect-[4/3] w-full cursor-ew-resize touch-none overflow-hidden rounded-[32px] border-4 border-card bg-card shadow-lift select-none"
      onPointerDown={(e) => {
        dragging.current = true;
        move(e.clientX);
      }}
    >
      <img
        src={afterSite}
        alt="A modern website we built"
        loading="lazy"
        width={1200}
        height={912}
        className="absolute inset-0 h-full w-full object-cover object-top"
      />
      <div className="absolute inset-0 overflow-hidden" style={{ width: `${pos}%` }}>
        <img
          src={beforeSite}
          alt="A dated, hard to read website"
          loading="lazy"
          width={1200}
          height={912}
          className="absolute inset-0 h-full w-full object-cover object-top"
          style={{ width: ref.current ? `${ref.current.clientWidth}px` : "100%" }}
        />
      </div>

      <span className="pointer-events-none absolute left-4 top-4 rounded-full bg-joy-ink/85 px-4 py-1.5 text-sm font-bold uppercase tracking-widest text-white">
        Before
      </span>
      <span className="pointer-events-none absolute right-4 top-4 rounded-full bg-joy-blue px-4 py-1.5 text-sm font-bold uppercase tracking-widest text-primary-foreground">
        After · 24 hrs
      </span>

      <div className="pointer-events-none absolute inset-y-0 w-1 bg-white shadow-lift" style={{ left: `${pos}%` }}>
        <span className="absolute top-1/2 left-1/2 flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white text-joy-ink shadow-lift">
          <MoveHorizontal className="h-6 w-6" aria-hidden />
        </span>
      </div>

      <input
        type="range"
        min={0}
        max={100}
        value={pos}
        onChange={(e) => setPos(Number(e.target.value))}
        aria-label="Drag to compare the old website with the new one"
        className="absolute bottom-3 left-1/2 h-8 w-2/3 -translate-x-1/2 opacity-0"
      />
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Infinite scrolling wall                                             */
/* ------------------------------------------------------------------ */

export function ShowcaseMarquee() {
  const row = [...SHOWCASE, ...SHOWCASE];
  return (
    <div className="relative overflow-hidden py-4" aria-hidden>
      <div className="marquee-track flex w-max gap-5">
        {row.map((item, i) => (
          <div
            key={`${item.id}-${i}`}
            className="w-[280px] shrink-0 overflow-hidden rounded-3xl border-4 border-card bg-card shadow-soft sm:w-[360px]"
          >
            <img
              src={item.image}
              alt=""
              loading="lazy"
              width={1200}
              height={912}
              className="h-[200px] w-full object-cover object-top sm:h-[240px]"
            />
          </div>
        ))}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Tilt gallery + device preview lightbox                              */
/* ------------------------------------------------------------------ */

type Device = "desktop" | "tablet" | "phone";

const DEVICE_CLASS: Record<Device, string> = {
  desktop: "w-full max-w-4xl aspect-[4/3]",
  tablet: "w-full max-w-md aspect-[3/4]",
  phone: "w-full max-w-[280px] aspect-[9/16]",
};

function TiltCard({ item, onOpen }: { item: ShowcaseItem; onOpen: () => void }) {
  const [style, setStyle] = useState<React.CSSProperties>({});

  return (
    <figure
      className="group relative h-full"
      style={{ perspective: "1200px" }}
    >
      <button
        type="button"
        onClick={onOpen}
        onMouseMove={(e) => {
          const r = e.currentTarget.getBoundingClientRect();
          const x = (e.clientX - r.left) / r.width - 0.5;
          const y = (e.clientY - r.top) / r.height - 0.5;
          setStyle({ transform: `rotateY(${x * 8}deg) rotateX(${-y * 8}deg) scale(1.015)` });
        }}
        onMouseLeave={() => setStyle({ transform: "rotateY(0deg) rotateX(0deg) scale(1)" })}
        className="flex h-full w-full flex-col overflow-hidden rounded-[32px] border-4 border-card bg-card text-left shadow-lift transition-transform duration-200 ease-out"
        style={style}
      >
        <div
          className={"relative overflow-hidden bg-muted aspect-[4/3]"}
        >
          <img
            src={item.image}
            alt={`${item.title} website design example`}
            loading="lazy"
            width={1200}
            height={912}
            className="h-full w-full object-cover object-top"
          />
          <span className="absolute inset-x-0 bottom-0 flex translate-y-full items-center justify-center bg-joy-ink/85 py-3 text-base font-bold text-white transition-transform duration-300 group-hover:translate-y-0">
            Open live preview
          </span>
        </div>
        <figcaption className="flex flex-1 flex-col p-6">
          <p className="text-sm font-bold uppercase tracking-[0.18em] text-joy-blue">{item.style}</p>
          <h3 className="mt-2 font-display text-3xl leading-none">{item.title}</h3>
          <p className="mt-3 text-base leading-relaxed text-muted-foreground">{item.blurb}</p>
        </figcaption>
      </button>
    </figure>

  );
}

export function ShowcaseGallery() {
  const [filter, setFilter] = useState<"all" | ShowcaseCategory>("all");
  const [open, setOpen] = useState<ShowcaseItem | null>(null);
  const [device, setDevice] = useState<Device>("desktop");

  const items = useMemo(
    () => (filter === "all" ? SHOWCASE : SHOWCASE.filter((i) => i.category === filter)),
    [filter],
  );

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <>
      <div className="mt-8 flex flex-wrap gap-3">
        {SHOWCASE_FILTERS.map((f) => (
          <button
            key={f.id}
            type="button"
            onClick={() => setFilter(f.id)}
            aria-pressed={filter === f.id}
            className={`rounded-full border-2 px-5 py-2.5 text-base font-semibold transition-colors ${
              filter === f.id
                ? "border-joy-blue bg-joy-blue text-primary-foreground"
                : "border-border bg-card text-foreground hover:border-joy-blue"
            }`}
          >
            {f.label}
          </button>
        ))}
      </div>

      <div className="mt-8 grid gap-6 md:grid-cols-2">
        {items.map((item) => (
          <TiltCard key={item.id} item={item} onOpen={() => setOpen(item)} />
        ))}
      </div>

      {open ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${open.title} preview`}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center gap-5 bg-joy-ink/90 p-4 backdrop-blur"
          onClick={() => setOpen(null)}
        >
          <div
            className="flex flex-wrap items-center justify-center gap-2"
            onClick={(e) => e.stopPropagation()}
          >
            {(
              [
                { id: "desktop" as Device, Icon: Monitor, label: "Computer" },
                { id: "tablet" as Device, Icon: Tablet, label: "Tablet" },
                { id: "phone" as Device, Icon: Smartphone, label: "Phone" },
              ]
            ).map(({ id, Icon, label }) => (
              <button
                key={id}
                type="button"
                onClick={() => setDevice(id)}
                aria-pressed={device === id}
                className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-base font-semibold transition-colors ${
                  device === id ? "bg-white text-joy-ink" : "bg-white/15 text-white hover:bg-white/25"
                }`}
              >
                <Icon className="h-5 w-5" aria-hidden /> {label}
              </button>
            ))}
            <button
              type="button"
              onClick={() => setOpen(null)}
              className="inline-flex items-center gap-2 rounded-full bg-white/15 px-5 py-2.5 text-base font-semibold text-white hover:bg-white/25"
            >
              <X className="h-5 w-5" aria-hidden /> Close
            </button>
          </div>

          <div
            className={`${DEVICE_CLASS[device]} overflow-hidden rounded-[28px] border-8 border-joy-ink bg-black shadow-lift transition-all duration-300`}
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={open.image}
              alt={`${open.title} website example on ${device}`}
              width={1200}
              height={912}
              className="h-full w-full object-cover object-top"
            />
          </div>

          <p className="text-center text-base font-medium text-white/85" onClick={(e) => e.stopPropagation()}>
            {open.title} — {open.blurb}
          </p>
        </div>
      ) : null}
    </>
  );
}
