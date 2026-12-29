import { toast } from "sonner";
import resume from "@/assets/resume.pdf.asset.json";
import { assetUrl } from "@/lib/asset-url";
import { NAV_LINKS, PROJECTS } from "@/lib/portfolio-data";
import { useTheme } from "@/hooks/use-theme";
import {
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import { useExperience } from "./ExperienceProvider";

export function CommandPalette({ onOpenProject }: { onOpenProject: (slug: string) => void }) {
  const { activeOverlay, closeOverlays, cycleMotionMode, motionMode, openJaron, openDevMode } =
    useExperience();
  const { theme, toggle: toggleTheme } = useTheme();

  const open = activeOverlay === "command-palette";

  const goSection = (id: string) => {
    closeOverlays();
    window.setTimeout(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    }, 30);
  };

  const openProject = (slug: string) => {
    closeOverlays();
    window.setTimeout(() => {
      onOpenProject(slug);
    }, 30);
  };

  return (
    <CommandDialog
      open={open}
      onOpenChange={(next) => {
        if (!next) closeOverlays();
      }}
    >
      <CommandInput placeholder="Type a command, project, or section..." />
      <CommandList>
        <CommandEmpty>No matching results found.</CommandEmpty>

        <CommandGroup heading="Navigation">
          {NAV_LINKS.map((link) => (
            <CommandItem key={link.id} onSelect={() => goSection(link.id)}>
              Go to {link.label}
            </CommandItem>
          ))}
        </CommandGroup>

        <CommandGroup heading="Projects">
          {PROJECTS.map((project) => (
            <CommandItem key={project.id} onSelect={() => openProject(project.slug)}>
              <span className="mr-2 font-mono text-xs text-signal">{project.spec}</span>
              {project.title}
            </CommandItem>
          ))}
        </CommandGroup>

        <CommandGroup heading="Quick Actions">
          <CommandItem
            onSelect={() => {
              closeOverlays();
              window.open(assetUrl(resume.url), "_blank", "noopener,noreferrer");
            }}
          >
            View Resume (PDF)
          </CommandItem>
          <CommandItem
            onSelect={async () => {
              closeOverlays();
              try {
                await navigator.clipboard.writeText("jivithesh448@gmail.com");
                toast.success("Email address copied");
              } catch {
                toast.error("Could not copy email");
              }
            }}
          >
            Copy Email Address
          </CommandItem>
          <CommandItem
            onSelect={() => {
              closeOverlays();
              window.open("https://github.com/Jivithesh-2007/", "_blank", "noopener,noreferrer");
            }}
          >
            Open GitHub Profile
          </CommandItem>
          <CommandItem
            onSelect={() => {
              closeOverlays();
              window.open(
                "https://www.linkedin.com/in/jivithesh/",
                "_blank",
                "noopener,noreferrer",
              );
            }}
          >
            Open LinkedIn Profile
          </CommandItem>
          <CommandItem
            onSelect={() => {
              toggleTheme();
              closeOverlays();
            }}
          >
            Toggle Theme (current: {theme})
          </CommandItem>
          <CommandItem
            onSelect={() => {
              cycleMotionMode();
              closeOverlays();
            }}
          >
            Cycle Motion Mode (current: {motionMode})
          </CommandItem>
          <CommandItem onSelect={() => openJaron()}>Open JARON Portfolio Guide</CommandItem>
          <CommandItem onSelect={() => openDevMode()}>Open Developer Mode</CommandItem>
          <CommandItem onSelect={() => openProject("robot-navigation")}>
            Try Path Planning Simulator
          </CommandItem>
          <CommandItem onSelect={() => openProject("netroute")}>
            Try Network Failure Simulator
          </CommandItem>
        </CommandGroup>
      </CommandList>
    </CommandDialog>
  );
}
