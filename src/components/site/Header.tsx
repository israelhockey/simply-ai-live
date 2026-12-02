import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { useVariant } from "@/lib/variant";
import logoAsset from "@/assets/logo.png.asset.json";


const NAV = [
  { to: "/classes", label: "Classes" },
  { to: "/24-hour-website", label: "24hr Website" },
  { to: "/real-estate", label: "3D Home Tours" },
  { to: "/taster", label: "Free Taster" },
  { to: "/quiz", label: "Find My Class" },
  { to: "/prompts", label: "Prompts" },
  { to: "/tips", label: "Tips" },
  { to: "/resources", label: "Free Resources" },
  { to: "/tools", label: "Tools" },
  { to: "/business", label: "For Businesses" },
  { to: "/gift", label: "Gift a Class" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
] as const;

const PRIMARY: string[] = ["/classes", "/24-hour-website", "/real-estate", "/taster", "/quiz", "/prompts", "/tips", "/resources", "/business"];


export function Header() {
  const [open, setOpen] = useState(false);
  const variant = useVariant();
  const homeTo = variant === "b" ? "/learnaitoday" : "/";

  const isB = variant === "b";
  const ctaClass = isB
    ? "inline-flex shrink-0 items-center justify-center whitespace-nowrap rounded-md bg-joy-blue px-6 py-2.5 text-[0.95rem] font-semibold uppercase tracking-wide text-primary-foreground transition-all hover:brightness-110 hover:-translate-y-0.5"
    : "inline-flex shrink-0 items-center justify-center whitespace-nowrap rounded-full bg-joy-blue px-6 py-2.5 text-[0.95rem] font-bold text-primary-foreground shadow-[0_4px_0_0_#2a4ba3] transition-transform hover:-translate-y-0.5 active:translate-y-1";

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/95 backdrop-blur">
      <div className="container-page flex h-20 items-center gap-6">
        <Link to={homeTo} className="flex shrink-0 items-center gap-3" onClick={() => setOpen(false)}>
          <img
            src={logoAsset.url}
            alt="Simply AI Live"
            width={1920}
            height={647}
            className="h-9 w-auto sm:h-10"
          />
          <span className="sr-only">Simply AI Live home</span>
        </Link>

        <nav
          aria-label="Main"
          className="hidden flex-1 items-center justify-center gap-0.5 xl:flex"
        >
          {NAV.filter((i) => PRIMARY.includes(i.to)).map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className={`relative whitespace-nowrap px-3 py-2 text-[0.95rem] font-medium leading-none text-foreground/75 transition-colors hover:text-foreground after:absolute after:bottom-0 after:left-3 after:right-3 after:h-0.5 after:origin-center after:scale-x-0 after:bg-joy-blue after:transition-transform hover:after:scale-x-100 ${isB ? "" : "rounded-full"}`}
              activeProps={{ className: "text-foreground after:scale-x-100" }}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="ml-auto hidden xl:block">
          <Link to="/classes" className={ctaClass}>
            Book a Class
          </Link>
        </div>

        <button
          type="button"
          className="ml-auto inline-flex h-12 w-12 items-center justify-center rounded-xl border border-border xl:hidden"
          aria-expanded={open}
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>


      {open ? (
        <div className="border-t border-border bg-background xl:hidden">
          <nav aria-label="Main mobile" className="container-page flex flex-col gap-1 py-4">
            {NAV.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                onClick={() => setOpen(false)}
                className="rounded-lg px-3 py-3 text-lg font-medium text-foreground/90 hover:bg-secondary"
              >
                {item.label}
              </Link>
            ))}
            <Link
              to="/classes"
              onClick={() => setOpen(false)}
              className={`mt-2 inline-flex items-center justify-center bg-joy-blue px-5 py-4 text-lg font-bold text-primary-foreground ${isB ? "rounded-md uppercase tracking-wide" : "rounded-full"}`}
            >
              Book a Class
            </Link>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
