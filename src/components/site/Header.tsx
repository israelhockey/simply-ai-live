import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { LogoMark } from "./tech";

const NAV = [
  { to: "/services", label: "/services" },
  { to: "/", hash: "process", label: "/how-it-works" },
  { to: "/about", label: "/about" },
  { to: "/contact", label: "/contact" },
] as const;

export function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="tech-scope sticky top-0 z-40 border-b border-tech-line/60 bg-tech-bg/90 font-tech backdrop-blur">
      <div className="container-page flex h-[72px] items-center gap-6">
        <Link
          to="/"
          className="shrink-0"
          onClick={() => setOpen(false)}
          aria-label="Simply AI Live home"
        >
          <LogoMark />
        </Link>

        <nav aria-label="Main" className="hidden flex-1 items-center justify-center gap-7 md:flex">
          {NAV.map((item) => (
            <Link
              key={item.label}
              to={item.to}
              {...("hash" in item ? { hash: item.hash } : {})}
              className="font-code text-sm text-tech-dim transition-colors hover:text-tech-lime"
              activeOptions={{ exact: item.to === "/", includeHash: true }}
              activeProps={{ className: "text-tech-text" }}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <Link
          to="/contact"
          className="ml-auto hidden rounded-lg bg-tech-lime px-5 py-2.5 text-[0.95rem] font-bold text-tech-bg transition hover:brightness-110 md:inline-flex"
        >
          Book a call
        </Link>

        <button
          type="button"
          className="ml-auto inline-flex h-11 w-11 items-center justify-center rounded-lg border border-tech-line text-tech-text md:hidden"
          aria-expanded={open}
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open ? (
        <div className="border-t border-tech-line bg-tech-bg md:hidden">
          <nav aria-label="Main mobile" className="container-page flex flex-col gap-1 py-4">
            {NAV.map((item) => (
              <Link
                key={item.label}
                to={item.to}
                {...("hash" in item ? { hash: item.hash } : {})}
                onClick={() => setOpen(false)}
                className="rounded-lg px-3 py-3 font-code text-base text-tech-muted hover:bg-tech-panel hover:text-tech-text"
              >
                {item.label}
              </Link>
            ))}
            <Link
              to="/contact"
              onClick={() => setOpen(false)}
              className="mt-2 inline-flex items-center justify-center rounded-lg bg-tech-lime px-5 py-4 text-lg font-bold text-tech-bg"
            >
              Book a free call
            </Link>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
