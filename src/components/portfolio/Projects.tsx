import { useState } from "react";
import { ArrowUpRight, ExternalLink, Layers, Target } from "lucide-react";
import { PROJECTS, type Project } from "@/lib/portfolio-data";
import { cn } from "@/lib/utils";
import { Modal } from "./Modal";
import { Reveal, Section } from "./Section";

const FILTERS = ["ALL", "APPLIED AI", "AI & ROBOTICS", "SYSTEMS & TOOLS", "FULLSTACK"] as const;

export function Projects() {
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>("ALL");
  const [active, setActive] = useState<Project | null>(null);
  const visible = PROJECTS.filter((p) => filter === "ALL" || p.category === filter);

  return (
    <Section
      id="projects"
      label="Selected Work"
      title="Projects built end to end"
      subtitle="Applied AI, robotics, developer tools and full-stack systems."
      className="border-y border-border"
    >
      <div className="mb-10 flex flex-wrap gap-2">
        {FILTERS.map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={cn(
              "rounded-full border px-4 py-2 font-mono text-[0.68rem] uppercase tracking-[0.16em] transition-all duration-300 hover:-translate-y-0.5",
              filter === f
                ? "border-signal bg-signal/15 text-signal"
                : "border-border bg-card/60 text-muted-foreground hover:border-signal/50 hover:text-foreground",
            )}
          >
            {f}
          </button>
        ))}
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {visible.map((project, i) => {
          const visibleStack = project.stack.slice(0, 3);
          const remainingCount = project.stack.length - visibleStack.length;

          return (
            <Reveal key={project.id} delay={i * 70} className="scene-3d">
              <button
                onClick={() => setActive(project)}
                className="cert-card group glass flex h-full w-full flex-col rounded-2xl p-6 text-left"
              >
                <div className="relative flex h-full w-full flex-col">
                  <div className="flex items-center justify-between gap-3">
                    <span className="mono-label text-signal">{project.spec}</span>
                    <ArrowUpRight className="h-4 w-4 shrink-0 text-muted-foreground transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-signal" />
                  </div>
                  <span className="mono-label mt-3 inline-block w-fit rounded-full border border-border bg-secondary/60 px-2.5 py-1 text-muted-foreground">
                    {project.category}
                  </span>
                  <h3 className="mt-4 font-display text-lg font-bold leading-snug">
                    {project.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                    {project.description}
                  </p>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {visibleStack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-border bg-secondary/60 px-2 py-1 font-mono text-[0.65rem] text-muted-foreground"
                      >
                        {tech}
                      </span>
                    ))}
                    {remainingCount > 0 ? (
                      <span className="rounded-md border border-border bg-secondary/60 px-2 py-1 font-mono text-[0.65rem] text-signal">
                        +{remainingCount}
                      </span>
                    ) : null}
                  </div>
                  <span className="mono-label mt-auto inline-flex items-center gap-2 pt-6 text-muted-foreground transition-colors duration-300 group-hover:text-signal">
                    View details
                  </span>
                </div>
              </button>
            </Reveal>
          );
        })}
      </div>

      <Modal
        open={active !== null}
        onClose={() => setActive(null)}
        label={active ? `${active.spec} · ${active.category}` : ""}
        title={active?.title ?? ""}
      >
        {active ? (
          <div className="space-y-7">
            <p className="mono-label text-signal">{active.tagline}</p>

            <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
              {active.overview}
            </p>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="glass-soft rounded-xl p-4">
                <p className="mono-label text-muted-foreground">My role</p>
                <p className="mt-2 text-sm font-medium">{active.role}</p>
              </div>
              <div className="glass-soft rounded-xl p-4">
                <p className="mono-label text-muted-foreground">Status</p>
                <p className="mt-2 text-sm font-medium">{active.status}</p>
              </div>
            </div>

            <div>
              <p className="mono-label flex items-center gap-2 text-signal">
                <Target className="h-3.5 w-3.5" /> Key highlights
              </p>
              <ul className="mt-4 space-y-3">
                {active.highlights.map((h) => (
                  <li key={h} className="flex gap-3 text-sm leading-relaxed text-muted-foreground">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-signal" />
                    {h}
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <p className="mono-label flex items-center gap-2 text-signal">
                <Layers className="h-3.5 w-3.5" /> Full stack
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                {active.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-md border border-border bg-secondary/60 px-2.5 py-1 font-mono text-[0.68rem] uppercase tracking-[0.12em] text-muted-foreground"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {active.githubUrl || active.liveUrl || active.videoUrl ? (
              <div className="flex flex-wrap items-center gap-5 border-t border-border/70 pt-5">
                {active.githubUrl ? (
                  <a
                    href={active.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mono-label inline-flex items-center gap-1.5 text-muted-foreground transition-colors duration-300 hover:text-signal"
                  >
                    View on GitHub
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                ) : null}
                {active.liveUrl ? (
                  <a
                    href={active.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mono-label inline-flex items-center gap-1.5 text-muted-foreground transition-colors duration-300 hover:text-signal"
                  >
                    Live Demo
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                ) : null}
                {active.videoUrl ? (
                  <a
                    href={active.videoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mono-label inline-flex items-center gap-1.5 text-muted-foreground transition-colors duration-300 hover:text-signal"
                  >
                    Video
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                ) : null}
              </div>
            ) : null}
          </div>
        ) : null}
      </Modal>
    </Section>
  );
}
