import { NAV_LINKS } from "@/lib/portfolio-data";
import { useActiveSection } from "@/hooks/use-motion";
import { cn } from "@/lib/utils";

const SECTION_IDS = NAV_LINKS.map((l) => l.id);

/** Compact desktop side section indicator on wide viewports. */
export function ScrollIndicator() {
  const active = useActiveSection(SECTION_IDS);

  return (
    <aside
      aria-label="Section navigation indicator"
      className="fixed right-5 top-1/2 z-40 hidden -translate-y-1/2 flex-col items-end gap-3 xl:flex"
    >
      <div className="relative flex flex-col items-end gap-2.5">
        <span
          aria-hidden="true"
          className="pointer-events-none absolute right-[5px] top-1 bottom-1 w-px bg-border/60"
        />
        {NAV_LINKS.map((link) => {
          const isActive = active === link.id;
          return (
            <a
              key={link.id}
              href={`#${link.id}`}
              aria-label={`Jump to ${link.label}`}
              className="group relative flex items-center gap-2.5 py-0.5"
            >
              <span
                className={cn(
                  "pointer-events-none rounded-md border border-border bg-card/90 px-2 py-0.5 font-mono text-[0.6rem] uppercase tracking-[0.14em] text-muted-foreground opacity-0 backdrop-blur-md transition-all duration-200 group-hover:opacity-100 group-focus-visible:opacity-100",
                  isActive && "border-signal/40 text-signal",
                )}
              >
                {link.label}
              </span>
              <span
                className={cn(
                  "relative z-10 h-2.5 w-2.5 rounded-full border transition-all duration-300",
                  isActive
                    ? "scale-125 border-signal bg-signal shadow-[0_0_12px_var(--signal)]"
                    : "border-border bg-background group-hover:border-signal/70",
                )}
              />
            </a>
          );
        })}
      </div>
    </aside>
  );
}
