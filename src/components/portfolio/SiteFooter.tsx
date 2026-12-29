import { ArrowUp } from "lucide-react";
import { SOCIAL_LINKS } from "@/lib/portfolio-data";

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden border-t border-border bg-surface-2/60">
      <div className="pointer-events-none absolute inset-0 dot-matrix opacity-20" />
      <div className="relative mx-auto grid w-full max-w-6xl gap-6 px-5 py-12 sm:px-8 md:grid-cols-[minmax(0,1fr)_auto] md:items-center">
        <div className="min-w-0">
          <div className="flex items-center gap-2.5">
            <span className="grid h-7 w-7 place-items-center rounded-full border border-signal/40 bg-signal/10 font-mono text-xs font-bold text-signal">
              J
            </span>
            <p className="font-display text-sm font-bold tracking-[0.18em]">
              JIVITHESH<span className="text-signal">.DEV</span>
            </p>
          </div>
          <p className="mt-2 text-sm text-muted-foreground">
            Applied AI · Robotics · Full-Stack Engineering · Coimbatore, India
          </p>
        </div>

        <div className="flex flex-col gap-4 md:items-end">
          <nav aria-label="Footer social links" className="flex flex-wrap items-center gap-2">
            {SOCIAL_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target={link.href.startsWith("mailto:") ? undefined : "_blank"}
                rel="noreferrer noopener"
                className="mono-label rounded-full border border-border bg-card/70 px-3.5 py-2 text-muted-foreground transition-all duration-300 hover:-translate-y-0.5 hover:border-signal/60 hover:text-signal"
              >
                {link.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              aria-label="Back to top"
              className="mono-label inline-flex items-center gap-1.5 rounded-full border border-border bg-card/70 px-3.5 py-2 text-muted-foreground transition-all duration-300 hover:-translate-y-0.5 hover:border-signal/60 hover:text-signal"
            >
              <ArrowUp className="h-3.5 w-3.5 text-signal" />
              Top
            </button>
          </nav>
          <p className="mono-label text-muted-foreground">
            © {year} Jivithesh A S. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
