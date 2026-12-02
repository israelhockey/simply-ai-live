import { Link } from "@tanstack/react-router";
import { SERVICES } from "@/lib/content/agency";
import { LogoMark } from "./tech";

export function Footer() {
  return (
    <footer className="tech-scope border-t border-tech-line bg-tech-bg font-tech text-tech-text">
      <div className="container-page grid gap-10 py-14 md:grid-cols-2 lg:grid-cols-4">
        <div className="lg:col-span-2">
          <LogoMark />
          <p className="mt-4 max-w-sm text-base text-tech-muted">
            A boutique AI agency. We help businesses implement AI, generate leads, rank on Google
            and build the websites and tools that tie it all together.
          </p>
          <Link
            to="/contact"
            className="mt-6 inline-flex rounded-lg bg-tech-lime px-5 py-3 text-base font-bold text-tech-bg transition hover:brightness-110"
          >
            Book a free call
          </Link>
        </div>

        <div>
          <h2 className="font-code text-sm text-tech-dim">/services</h2>
          <ul className="mt-4 space-y-2 text-base text-tech-muted">
            {SERVICES.map((s) => (
              <li key={s.slug}>
                <Link
                  to="/services/$slug"
                  params={{ slug: s.slug }}
                  className="hover:text-tech-lime"
                >
                  {s.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="font-code text-sm text-tech-dim">/company</h2>
          <ul className="mt-4 space-y-2 text-base text-tech-muted">
            <li>
              <Link to="/about" className="hover:text-tech-lime">
                About
              </Link>
            </li>
            <li>
              <Link to="/contact" className="hover:text-tech-lime">
                Contact
              </Link>
            </li>
            <li>
              <Link to="/privacy" className="hover:text-tech-lime">
                Privacy policy
              </Link>
            </li>
            <li>
              <Link to="/terms" className="hover:text-tech-lime">
                Terms
              </Link>
            </li>
            <li>
              <Link to="/accessibility" className="hover:text-tech-lime">
                Accessibility
              </Link>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-tech-line">
        <div className="container-page flex flex-col gap-2 py-6 font-code text-xs text-tech-dim sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Simply AI Live. All rights reserved.</p>
          <p>simplyailive.com</p>
        </div>
      </div>
    </footer>
  );
}
