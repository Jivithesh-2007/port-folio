import { createFileRoute } from "@tanstack/react-router";
import { useCallback } from "react";
import { Toaster } from "@/components/ui/sonner";
import { PROJECTS } from "@/lib/portfolio-data";
import { ExperienceProvider } from "@/components/experience/ExperienceProvider";
import { InteractiveCursor } from "@/components/experience/InteractiveCursor";
import { ScrollIndicator } from "@/components/experience/ScrollIndicator";
import { CommandPalette } from "@/components/experience/CommandPalette";
import { JaronAssistant } from "@/components/experience/JaronAssistant";
import { DevModeTerminal } from "@/components/experience/DevModeTerminal";
import { Preloader } from "@/components/portfolio/Preloader";
import { SiteNav } from "@/components/portfolio/SiteNav";
import { Hero } from "@/components/portfolio/Hero";
import { About } from "@/components/portfolio/About";
import { Skills } from "@/components/portfolio/Skills";
import { Projects } from "@/components/portfolio/Projects";
import { Timeline } from "@/components/portfolio/Timeline";
import { Achievements } from "@/components/portfolio/Achievements";
import { LeetCode } from "@/components/portfolio/LeetCode";
import { Certifications } from "@/components/portfolio/Certifications";
import { Contact } from "@/components/portfolio/Contact";
import { SiteFooter } from "@/components/portfolio/SiteFooter";

const TITLE = "Jivithesh A S — Applied AI, Robotics & Full Stack Engineer";
const DESCRIPTION =
  "Portfolio of Jivithesh A S: applied AI, machine learning, computer vision, robotics, developer tools, and full-stack software engineering. CSE undergraduate at Karunya University.";

const VALID_SLUGS = new Set(PROJECTS.map((p) => p.slug));

export const Route = createFileRoute("/")({
  validateSearch: (search: Record<string, unknown>): { project?: string } => {
    const raw = typeof search["project"] === "string" ? search["project"] : undefined;
    return raw && VALID_SLUGS.has(raw) ? { project: raw } : {};
  },
  component: Index,
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Person",
          name: "Jivithesh A S",
          jobTitle: "Applied AI, Robotics & Full Stack Engineer",
          email: "mailto:jivithesh448@gmail.com",
          alumniOf: "Karunya University",
          knowsAbout: [
            "Applied AI",
            "Machine Learning",
            "Computer Vision",
            "Robotics",
            "Full Stack Development",
          ],
          sameAs: [
            "https://github.com/Jivithesh-2007/",
            "https://www.linkedin.com/in/jivithesh/",
            "https://leetcode.com/u/30aYsYXBXU/",
          ],
        }),
      },
    ],
  }),
});

function Index() {
  const { project: selectedProject } = Route.useSearch();
  const navigate = Route.useNavigate();

  const setSelectedProject = useCallback(
    (slug: string | null) => {
      void navigate({
        search: slug ? { project: slug } : {},
        replace: false,
        resetScroll: false,
      });
    },
    [navigate],
  );

  const openProjectFromElsewhere = useCallback(
    (slug: string) => {
      setSelectedProject(slug);
      document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" });
    },
    [setSelectedProject],
  );

  return (
    <ExperienceProvider>
      <div className="min-h-screen bg-background">
        <Preloader />
        <InteractiveCursor />
        <SiteNav />
        <ScrollIndicator />
        <main>
          <Hero />
          <About />
          <Skills onSelectProject={openProjectFromElsewhere} />
          <Projects selectedSlug={selectedProject ?? null} onSelectSlug={setSelectedProject} />
          <Achievements />
          <Timeline />
          <LeetCode />
          <Certifications />
          <Contact />
        </main>
        <SiteFooter />
        <CommandPalette onOpenProject={openProjectFromElsewhere} />
        <JaronAssistant onOpenProject={openProjectFromElsewhere} />
        <DevModeTerminal onOpenProject={openProjectFromElsewhere} />
        <Toaster />
      </div>
    </ExperienceProvider>
  );
}
