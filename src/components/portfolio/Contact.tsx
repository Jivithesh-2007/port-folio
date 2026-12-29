import { useState } from "react";
import { Copy, Github, Linkedin, Mail, Send, SquareCode } from "lucide-react";
import { SOCIAL_LINKS } from "@/lib/portfolio-data";
import { toast } from "sonner";
import { useTilt } from "@/hooks/use-motion";
import { useExperience } from "@/components/experience/ExperienceProvider";
import { Reveal, Section } from "./Section";

export function Contact() {
  const { effectiveMotion } = useExperience();
  const tiltRef = useTilt<HTMLDivElement>(effectiveMotion === "full" ? 5 : 0);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState<string | null>(null);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText("jivithesh448@gmail.com");
      toast.success("Email address copied");
    } catch {
      toast.error("Could not copy email address");
    }
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!name.trim() || !email.trim() || !subject.trim() || !message.trim()) {
      setError("Please fill in your name, email, subject, and message.");
      return;
    }
    setError(null);
    const body = `From: ${name.trim()} (${email.trim()})\n\n${message.trim()}`;
    const mailtoUrl = `mailto:jivithesh448@gmail.com?subject=${encodeURIComponent(subject.trim())}&body=${encodeURIComponent(body)}`;
    window.location.href = mailtoUrl;
    toast.info("Opening your email client", {
      description: "Please send the pre-filled draft from your email app.",
    });
  };

  return (
    <Section
      id="contact"
      label="Contact"
      title="Let’s build something together"
      subtitle="Open to internships, collaborations and engineering conversations"
    >
      <div className="grid gap-8 lg:grid-cols-[0.85fr_1.15fr]">
        <Reveal className="scene-3d">
          <div ref={tiltRef} className="tilt-3d glass h-full rounded-3xl p-7">
            <p className="mono-label text-signal">Contact details</p>
            <h3 className="mt-4 font-display text-2xl font-bold">
              Available for new opportunities.
            </h3>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
              Whether it is a full-stack build, an applied ML idea or a robotics prototype, I am
              happy to talk through the problem and how I can help.
            </p>
            <div className="layer-lift mt-8 rounded-2xl border border-border bg-card/70 p-4">
              <div className="flex items-center justify-between gap-2">
                <p className="mono-label text-muted-foreground">Direct email</p>
                <button
                  type="button"
                  onClick={copyEmail}
                  aria-label="Copy email address"
                  className="mono-label inline-flex items-center gap-1 rounded-full border border-border px-2.5 py-0.5 text-[0.6rem] text-muted-foreground transition-colors hover:border-signal/60 hover:text-signal"
                >
                  <Copy className="h-3 w-3" />
                  Copy
                </button>
              </div>
              <a
                href="mailto:jivithesh448@gmail.com"
                className="mt-2 flex items-center gap-2 text-sm font-medium transition-colors hover:text-signal"
              >
                <Mail className="h-4 w-4 shrink-0 text-signal" />
                <span className="truncate">jivithesh448@gmail.com</span>
              </a>
            </div>

            <div className="mt-4 grid gap-3">
              {SOCIAL_LINKS.filter((link) => link.label !== "Email").map((link) => {
                const Icon =
                  link.label === "GitHub"
                    ? Github
                    : link.label === "LinkedIn"
                      ? Linkedin
                      : SquareCode;
                return (
                  <a
                    key={link.label}
                    href={link.href}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="layer-lift group flex items-center gap-3 rounded-2xl border border-border bg-card/70 p-4 transition-colors hover:border-signal/60"
                  >
                    <Icon className="h-4 w-4 shrink-0 text-signal" />
                    <span className="min-w-0">
                      <span className="mono-label block text-muted-foreground">{link.label}</span>
                      <span className="mt-1 block truncate text-sm font-medium transition-colors group-hover:text-signal">
                        {link.handle}
                      </span>
                    </span>
                  </a>
                );
              })}
            </div>
          </div>
        </Reveal>

        <Reveal delay={100}>
          <form onSubmit={handleSubmit} noValidate className="glass rounded-3xl p-7">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <p className="mono-label text-signal">Compose email</p>
              <p className="mono-label text-muted-foreground">Opens your email client</p>
            </div>

            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <Field
                label="Your name"
                name="name"
                value={name}
                onChange={setName}
                placeholder="Your name"
              />
              <Field
                label="Email address"
                name="email"
                type="email"
                value={email}
                onChange={setEmail}
                placeholder="you@example.com"
              />
            </div>
            <div className="mt-4">
              <Field
                label="Message subject"
                name="subject"
                value={subject}
                onChange={setSubject}
                placeholder="Internship / project collaboration"
              />
            </div>
            <div className="mt-4">
              <label className="mono-label text-muted-foreground" htmlFor="message">
                Message body
              </label>
              <textarea
                id="message"
                name="message"
                rows={5}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Tell me about the project, role, or engineering problem..."
                className="mt-2 w-full resize-none rounded-xl border border-input bg-secondary/50 px-3.5 py-3 text-sm outline-none transition-colors placeholder:text-muted-foreground/70 focus:border-signal"
              />
            </div>

            {error ? (
              <p role="alert" className="mt-3 text-xs text-signal">
                {error}
              </p>
            ) : null}

            <button
              type="submit"
              className="group mt-6 inline-flex items-center gap-2 rounded-full bg-primary px-5 py-3 font-mono text-xs uppercase tracking-[0.16em] text-primary-foreground transition-transform duration-300 hover:-translate-y-0.5"
            >
              Open email draft
              <Send className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
            </button>
          </form>
        </Reveal>
      </div>
    </Section>
  );
}

function Field({
  label,
  name,
  type = "text",
  value,
  onChange,
  placeholder,
}: {
  label: string;
  name: string;
  type?: string;
  value: string;
  onChange: (val: string) => void;
  placeholder: string;
}) {
  return (
    <div>
      <label className="mono-label text-muted-foreground" htmlFor={name}>
        {label}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        required
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="mt-2 w-full rounded-xl border border-input bg-secondary/50 px-3.5 py-3 text-sm outline-none transition-colors placeholder:text-muted-foreground/70 focus:border-signal"
      />
    </div>
  );
}
