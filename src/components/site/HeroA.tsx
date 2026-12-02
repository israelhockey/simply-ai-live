import { useEffect, useRef, useState } from "react";
import { Link } from "@tanstack/react-router";
import heroScene from "@/assets/hero-3d-desk.jpg";

const STEPS = [
  {
    n: "1",
    title: "Pick a class",
    text: "Choose a live session that fits your week. Small groups, friendly pace.",
    chip: "bg-joy-blue text-primary-foreground",
    note: "No experience needed",
  },
  {
    n: "2",
    title: "Join from home",
    text: "One click on the day. A real teacher, on screen, answering your questions.",
    chip: "bg-joy-teal text-primary-foreground",
    note: "Just a laptop or tablet",
  },
  {
    n: "3",
    title: "Use it that evening",
    text: "Leave with notes, prompts and something you can actually use straight away.",
    chip: "bg-joy-yellow text-foreground",
    note: "Notes sent afterwards",
  },
] as const;

const TYPED = [
  "write a friendly email…",
  "plan meals for the week…",
  "check if this message is a scam…",
  "sort out my business admin…",
];

function useTyped() {
  const [text, setText] = useState("");
  const [i, setI] = useState(0);

  useEffect(() => {
    const full = TYPED[i % TYPED.length]!;
    let pos = 0;
    let hold: ReturnType<typeof setTimeout>;
    const tick = setInterval(() => {
      pos += 1;
      setText(full.slice(0, pos));
      if (pos >= full.length) {
        clearInterval(tick);
        hold = setTimeout(() => setI((v) => v + 1), 1800);
      }
    }, 55);
    return () => {
      clearInterval(tick);
      clearTimeout(hold);
    };
  }, [i]);

  return text;
}

export function HeroA() {
  const [active, setActive] = useState(0);
  const typed = useTyped();
  const sceneRef = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const timer = setInterval(() => setActive((v) => (v + 1) % STEPS.length), 5000);
    return () => clearInterval(timer);
  }, []);

  const step = STEPS[active]!;

  return (
    <section className="container-page relative py-12 lg:py-16">
      <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)]">
        {/* Copy */}
        <div className="relative z-10 text-center lg:text-left">
          <p className="inline-flex items-center gap-2 rounded-full bg-joy-teal/15 px-4 py-2 text-sm font-bold uppercase tracking-widest text-joy-teal">
            <span className="inline-block h-2 w-2 animate-pulse rounded-full bg-joy-teal" />
            Live classes · No jargon
          </p>
          <h1 className="mt-5 font-display text-6xl leading-[0.92] text-foreground sm:text-7xl xl:text-8xl">
            AI MADE <span className="text-joy-blue">SIMPLE</span>
          </h1>
          <p className="mx-auto mt-5 max-w-xl text-xl text-muted-foreground lg:mx-0 sm:text-2xl">
            Friendly live classes that show you how to actually use AI — at home or in your small
            business. No silly questions here.
          </p>

          {/* Typed prompt bar */}
          <div className="mx-auto mt-7 flex max-w-xl items-center gap-3 rounded-full border-2 border-border bg-card px-5 py-3 text-left shadow-soft lg:mx-0">
            <span className="text-sm font-bold uppercase tracking-wider text-joy-blue">Ask AI</span>
            <span className="truncate text-lg text-foreground/80">
              {typed}
              <span className="ml-0.5 inline-block h-5 w-[2px] animate-pulse bg-joy-blue align-middle" />
            </span>
          </div>

          <div className="mt-7 flex flex-col justify-center gap-4 sm:flex-row lg:justify-start">
            <Link
              to="/classes"
              className="inline-flex items-center justify-center rounded-full bg-joy-blue px-9 py-4 text-lg font-bold text-primary-foreground shadow-[0_4px_0_0_#2a4ba3] transition-transform active:translate-y-1"
            >
              Book a class
            </Link>
            <Link
              to="/resources"
              className="inline-flex items-center justify-center rounded-full border-4 border-joy-yellow bg-card px-9 py-4 text-lg font-bold text-foreground transition-colors hover:bg-secondary"
            >
              Get the free starter kit
            </Link>
          </div>

          {/* Interactive steps */}
          <div className="mt-9 grid items-stretch gap-3 sm:grid-cols-3">
            {STEPS.map((s, i) => {
              const on = i === active;
              return (
                <button
                  key={s.n}
                  type="button"
                  onMouseEnter={() => setActive(i)}
                  onFocus={() => setActive(i)}
                  onClick={() => setActive(i)}
                  aria-pressed={on}
                  className={`flex h-full flex-col rounded-[28px] border-2 p-4 text-left transition-all ${
                    on
                      ? "-translate-y-1 border-transparent bg-card shadow-lift"
                      : "border-border bg-transparent hover:bg-card/60"
                  }`}
                >
                  <span
                    className={`inline-flex h-9 w-9 items-center justify-center rounded-full font-display text-2xl ${s.chip}`}
                  >
                    {s.n}
                  </span>
                  <p className="mt-2 text-lg font-bold leading-tight text-foreground">{s.title}</p>
                  <p
                    className={`mt-1 text-base transition-colors ${
                      on ? "text-foreground/80" : "text-muted-foreground"
                    }`}
                  >
                    {s.text}
                  </p>
                </button>
              );
            })}
          </div>
        </div>

        {/* Scene */}
        <div
          ref={sceneRef}
          onMouseMove={(e) => {
            const r = e.currentTarget.getBoundingClientRect();
            setTilt({
              x: ((e.clientX - r.left) / r.width - 0.5) * 12,
              y: ((e.clientY - r.top) / r.height - 0.5) * -10,
            });
          }}
          onMouseLeave={() => setTilt({ x: 0, y: 0 })}
          className="relative [perspective:1200px]"
        >
          <div
            className="relative overflow-hidden rounded-[44px] border-4 border-card bg-surface shadow-lift transition-transform duration-300 ease-out"
            style={{ transform: `rotateY(${tilt.x}deg) rotateX(${tilt.y}deg)` }}
          >
            <img
              src={heroScene}
              alt="Colourful 3D illustration of a home desk with a laptop showing a friendly AI assistant"
              width={1536}
              height={1024}
              className="h-full w-full object-cover"
            />
            {/* Floating live card tied to the active step */}
            <div className="pointer-events-none absolute inset-x-4 bottom-4 sm:inset-x-6 sm:bottom-6">
              <div
                key={step.n}
                className="animate-in fade-in slide-in-from-bottom-3 rounded-[28px] bg-card/95 p-5 shadow-lift backdrop-blur duration-500"
              >
                <div className="flex items-center gap-3">
                  <span
                    className={`inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full font-display text-2xl ${step.chip}`}
                  >
                    {step.n}
                  </span>
                  <div>
                    <p className="text-lg font-bold leading-tight text-foreground">{step.title}</p>
                    <p className="text-base text-muted-foreground">{step.note}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="float-badge absolute -left-3 top-8 rounded-full bg-joy-yellow px-4 py-2 text-base font-bold text-foreground shadow-lift">
            Small groups
          </div>
          <div className="float-badge-slow absolute -right-2 bottom-24 rounded-full bg-joy-pink px-4 py-2 text-base font-bold text-primary-foreground shadow-lift">
            Ask anything
          </div>
        </div>
      </div>
    </section>
  );
}
