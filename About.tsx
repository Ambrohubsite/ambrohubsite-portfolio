import { Reveal } from "./Reveal";
import { MapPin, Globe2, CheckCircle2 } from "lucide-react";
import { PORTRAIT_URL } from "./data";
import { useInView } from "@/hooks/use-in-view";

const SKILLS = [
  "Funnel Architecture",
  "Landing Page Design",
  "CRM Configuration",
  "Workflow Automation",
  "Email & SMS Sequences",
  "Pipeline Setup",
  "Calendar & Booking",
  "Lead Generation",
];

export function About() {
  return (
    <section id="about" className="relative mx-auto max-w-7xl px-6 py-28">
      <Reveal className="flex items-center gap-4 text-sm uppercase tracking-[0.35em] text-muted-foreground">
        <span className="font-mono text-base" style={{ color: "var(--color-accent)" }}>
          / 02
        </span>
        About Me
      </Reveal>

      <div className="mt-12 grid gap-14 lg:grid-cols-[0.85fr_1fr] lg:items-center">
        {/* Image & Certified Badge */}
        <Reveal className="relative">
          <div
            className="portrait-glow absolute -inset-3 -z-10 rounded-3xl opacity-40 blur-2xl"
            style={{ background: "var(--color-accent-glow)" }}
          />
          <AboutImage />

          {/* Clickable Certified Admin Button with User's Name */}
          <div className="mt-5">
            <a
              href="https://my-certificates.com/certificates/6b0f28e76746e0401e5d938a"
              target="_blank"
              rel="noopener noreferrer"
              className="group relative flex w-full items-center justify-between gap-3 overflow-hidden rounded-2xl border border-border bg-surface/80 p-5 backdrop-blur-md transition-all duration-300 hover:border-accent hover:bg-surface-2 hover:shadow-[0_0_24px_var(--color-accent-glow)]"
            >
              <div className="flex items-center gap-4">
                <span
                  className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl font-display text-xl font-bold"
                  style={{
                    background: "linear-gradient(135deg, var(--color-accent), var(--crown))",
                    color: "var(--background)",
                  }}
                >
                  ★
                </span>
                <div className="text-left">
                  <div className="flex items-center gap-2">
                    <span
                      className="font-mono text-sm uppercase tracking-[0.18em]"
                      style={{ color: "var(--color-accent)" }}
                    >
                      Certified Admin
                    </span>
                    <span className="h-2 w-2 rounded-full" style={{ background: "var(--crown)" }} />
                  </div>
                  <div
                    className="font-display text-2xl font-semibold leading-tight tracking-[0.02em] text-foreground sm:text-3xl"
                    style={{ textShadow: "0 0 22px var(--color-accent-glow)" }}
                  >
                    Ambrocio J. Abellera II
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <span className="hidden font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground transition-colors group-hover:text-foreground sm:inline">
                  View
                </span>
                <div
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-border transition-transform duration-300 group-hover:scale-110 group-hover:border-accent"
                  style={{ color: "var(--color-accent)" }}
                >
                  <CheckCircle2 size={18} />
                </div>
              </div>
            </a>
          </div>

          <div className="mt-4 flex flex-wrap gap-3 text-sm uppercase tracking-[0.18em] text-muted-foreground">
            <span className="loc-badge inline-flex items-center gap-2 rounded-full border border-border px-5 py-2.5">
              <MapPin size={16} className="loc-icon" style={{ color: "var(--color-accent)" }} />{" "}
              Philippines
            </span>
            <span className="loc-badge inline-flex items-center gap-2 rounded-full border border-border px-5 py-2.5">
              <Globe2 size={16} className="loc-icon" style={{ color: "var(--color-crown)" }} />{" "}
              Working Worldwide
            </span>
          </div>
        </Reveal>

        {/* Text */}
        <div>
          <Reveal
            as="h2"
            className="font-display text-5xl leading-[1.02] tracking-tight text-foreground md:text-6xl lg:text-7xl"
          >
            MORE THAN JUST BUILDING PAGES.{" "}
            <span style={{ color: "var(--color-accent)" }}>I BUILD SYSTEMS THAT WORK.</span>
          </Reveal>

          <Reveal as="p" delay={0.1} className="mt-10 text-lg leading-[1.75] text-foreground/90">
            I'm a GoHighLevel Specialist who builds automated business systems that make sure every
            lead gets captured, followed up with, nurtured, and guided toward booking — without you
            having to chase anyone manually.
          </Reveal>
          <Reveal as="p" delay={0.15} className="mt-5 text-lg leading-[1.75] text-muted-foreground">
            With 2 years of hands-on experience building inside GoHighLevel, I've developed systems
            for coaches, agencies, and service-based businesses that want to streamline operations,
            improve lead management, and turn more inquiries into opportunities.
          </Reveal>

          <Reveal delay={0.2} className="mt-10">
            <h3 className="text-sm uppercase tracking-[0.28em] text-foreground">
              Technical Expertise
            </h3>
            <ul className="mt-5 grid grid-cols-2 gap-x-8 gap-y-4">
              {SKILLS.map((s) => (
                <li key={s} className="flex items-center gap-3 text-base text-foreground/90">
                  <CheckCircle2
                    size={18}
                    className="shrink-0"
                    style={{ color: "var(--color-accent)" }}
                  />
                  {s}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function AboutImage() {
  const [ref, inView] = useInView<HTMLDivElement>({ once: true, rootMargin: "0px 0px -8% 0px" });
  return (
    <div
      ref={ref}
      className="relative mx-auto w-full max-w-sm overflow-hidden rounded-3xl border border-border sm:max-w-md lg:max-w-none"
      style={{
        opacity: inView ? 1 : 0,
        transform: inView ? "translateY(0) scale(1)" : "translateY(24px) scale(1.04)",
        transition:
          "opacity 0.8s cubic-bezier(0.22,1,0.36,1), transform 1s cubic-bezier(0.22,1,0.36,1)",
        willChange: "opacity, transform",
      }}
    >
      <div className="portrait-stage aspect-[4/5] w-full">
        <img
          src={PORTRAIT_URL}
          alt="Ambrocio J. Abellera II — Certified Admin"
          loading="lazy"
          className="h-full w-full object-cover object-top"
        />
      </div>
      <div className="absolute inset-0 bg-linear-to-t from-background/70 via-transparent to-transparent" />
    </div>
  );
}
