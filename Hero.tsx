import { Reveal } from "./Reveal";
import { AmbroHeroHeadline } from "./AmbroHeroHeadline";
import { ArrowUpRight, Mail, MapPin, Globe2, CheckCircle2, Facebook, Linkedin } from "lucide-react";
import { MARQUEE_WORDS, PORTRAIT_URL } from "./data";
import { CONTACT } from "./brand";

/* Social chips shown above the portrait. A chip becomes a real link as soon as
   its URL is filled in `CONTACT`; otherwise it renders as a static badge. */
const SOCIALS = [
  {
    key: "facebook",
    label: "Facebook",
    href: CONTACT.facebook,
    Icon: Facebook,
    tone: "social-chip--cyan",
  },
  {
    key: "linkedin",
    label: "LinkedIn",
    href: CONTACT.linkedin,
    Icon: Linkedin,
    tone: "social-chip--chrome",
  },
] as const;

function Ticker() {
  // Duplicate the set so the translateX(-50%) loop is seamless.
  const row = [...MARQUEE_WORDS, ...MARQUEE_WORDS];
  return (
    <div className="relative w-full overflow-hidden border-y border-border py-5">
      {/* edge fades */}
      <div
        className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24"
        style={{ background: "linear-gradient(90deg, var(--background), transparent)" }}
      />
      <div
        className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24"
        style={{ background: "linear-gradient(270deg, var(--background), transparent)" }}
      />
      <div
        className="flex w-max whitespace-nowrap will-change-transform"
        style={{ animation: "marquee 36s linear infinite" }}
      >
        {row.map((w, i) => {
          const accent = i % 2 === 0 ? "var(--color-accent)" : "var(--crown)";
          return (
            <span
              key={i}
              className="flex items-center gap-6 px-6 font-display text-2xl tracking-[0.18em] text-foreground/80 md:text-3xl"
            >
              <span>{w}</span>
              <span style={{ color: accent, textShadow: `0 0 10px ${accent}` }}>✦</span>
            </span>
          );
        })}
      </div>
    </div>
  );
}

function PortraitCard() {
  return (
    <Reveal
      delay={0.25}
      className="relative w-full max-w-sm justify-self-center lg:justify-self-end"
    >
      {/* Social logos — sit at the top of the portrait */}
      <div className="mb-3 flex items-center justify-center gap-3 sm:justify-end">
        {SOCIALS.map(({ key, label, href, Icon, tone }) => {
          const chipClass = `social-chip ${tone}`;
          const inner = (
            <>
              <Icon size={18} aria-hidden="true" />
              <span className="sr-only">{label}</span>
            </>
          );
          return href ? (
            <a
              key={key}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${label} profile`}
              title={`Open my ${label} profile`}
              className={chipClass}
            >
              {inner}
            </a>
          ) : (
            <span key={key} aria-label={label} title={label} className={chipClass}>
              {inner}
            </span>
          );
        })}
      </div>

      {/* glow */}
      <div
        className="portrait-glow absolute -inset-3 -z-10 rounded-3xl opacity-40 blur-2xl"
        style={{ background: "var(--color-accent-glow)" }}
      />
      <div className="portrait-stage relative overflow-hidden rounded-3xl border border-border">
        <img
          src={PORTRAIT_URL}
          alt="Ambrocio J. Abellera II — GoHighLevel Certified Admin"
          loading="lazy"
          className="aspect-[3/4] w-full object-cover object-top transition-transform duration-700 hover:scale-105"
          style={{ transform: "scaleX(-1)" }}
        />
        <div className="absolute inset-0 bg-linear-to-t from-background/70 via-transparent to-transparent" />
      </div>

      {/* Clickable Certified Admin Button with User's Name */}
      <div className="mt-4">
        <a
          href="https://my-certificates.com/certificates/6b0f28e76746e0401e5d938a"
          target="_blank"
          rel="noopener noreferrer"
          className="group relative flex w-full items-center justify-between gap-3 overflow-hidden rounded-2xl border border-border bg-surface/80 p-4 backdrop-blur-md transition-all duration-300 hover:border-accent hover:bg-surface-2 hover:shadow-[0_0_24px_var(--color-accent-glow)]"
        >
          <div className="flex items-center gap-3">
            <span
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl font-display text-lg font-bold"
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
                  className="font-mono text-xs uppercase tracking-[0.2em]"
                  style={{ color: "var(--color-accent)" }}
                >
                  Certified Admin
                </span>
                <span className="h-1.5 w-1.5 rounded-full" style={{ background: "var(--crown)" }} />
              </div>
              <div
                className="font-display text-lg font-semibold leading-tight tracking-[0.02em] text-foreground sm:text-xl"
                style={{ textShadow: "0 0 18px var(--color-accent-glow)" }}
              >
                Ambrocio J. Abellera II
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <span className="hidden font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground transition-colors group-hover:text-foreground sm:inline">
              View
            </span>
            <div
              className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-border transition-transform duration-300 group-hover:scale-110 group-hover:border-accent"
              style={{ color: "var(--color-accent)" }}
            >
              <CheckCircle2 size={16} />
            </div>
          </div>
        </a>
      </div>

      <div className="mt-3 flex flex-wrap gap-3 text-xs uppercase tracking-[0.2em] text-muted-foreground">
        <span className="loc-badge inline-flex items-center gap-2 rounded-full border border-border px-4 py-2">
          <span className="loc-icon" style={{ color: "var(--color-accent)" }}>
            <MapPin size={14} />
          </span>
          Philippines
        </span>
        <span className="loc-badge inline-flex items-center gap-2 rounded-full border border-border px-4 py-2">
          <span className="loc-icon" style={{ color: "var(--crown)" }}>
            <Globe2 size={14} />
          </span>
          Worldwide
        </span>
      </div>
    </Reveal>
  );
}

export function Hero() {
  return (
    <section id="hero" className="relative w-full overflow-hidden pt-32">
      {/* drifting particles */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        {[...Array(14)].map((_, i) => (
          <span
            key={i}
            className="absolute rounded-full"
            style={{
              width: `${4 + (i % 3) * 3}px`,
              height: `${4 + (i % 3) * 3}px`,
              left: `${(i * 7.3) % 95}%`,
              top: `${(i * 13.7) % 80}%`,
              background:
                i % 4 === 0
                  ? "var(--color-accent)"
                  : i % 4 === 1
                    ? "var(--crown)"
                    : "var(--color-muted-foreground)",
              opacity: 0.4,
              animation: `drift ${8 + (i % 5) * 2}s ease-in-out ${i * 0.4}s infinite`,
            }}
          />
        ))}
      </div>

      <div className="mx-auto max-w-7xl px-6">
        <Reveal className="flex flex-wrap items-center gap-x-3 gap-y-2 text-[10px] uppercase tracking-[0.3em] text-muted-foreground sm:text-xs sm:tracking-[0.4em]">
          <span
            className="inline-block h-2 w-2 rounded-full"
            style={{ background: "var(--crown)" }}
          />
          <span className="inline-block h-px w-8" style={{ background: "var(--color-accent)" }} />
          <span style={{ color: "var(--color-accent)" }}>GoHighLevel Specialist</span>
          <span className="hidden text-muted-foreground sm:inline">·</span>
          <span style={{ color: "var(--crown)" }}>Funnel Builder</span>
          <span className="hidden text-muted-foreground sm:inline">·</span>
          <span style={{ color: "var(--color-accent)" }}>Automation Expert</span>
        </Reveal>

        <div className="mt-8 grid gap-10 lg:grid-cols-[1.4fr_0.85fr] lg:items-center lg:gap-14">
          {/* Left: headline + description + buttons */}
          <div>
            <AmbroHeroHeadline />

            <Reveal
              as="p"
              delay={0.2}
              className="mt-10 max-w-md text-base leading-relaxed text-muted-foreground"
            >
              I help businesses create high-converting funnels, professional websites, and automated
              systems that simplify their operations and generate more opportunities.
            </Reveal>

            <Reveal delay={0.3} className="mt-8 grid max-w-xl grid-cols-1 gap-3 sm:grid-cols-2">
              <a
                href="#work"
                className="group inline-flex h-13 items-center justify-center gap-2 rounded-full px-6 text-sm font-semibold uppercase tracking-[0.18em] transition-all hover:scale-[1.02]"
                style={{
                  background: "linear-gradient(135deg, var(--color-accent), var(--crown))",
                  color: "var(--background)",
                  boxShadow: "0 0 24px var(--accent-glow)",
                }}
              >
                Explore My Work
                <ArrowUpRight
                  size={16}
                  className="transition-transform group-hover:translate-x-0.5"
                />
              </a>
              <a
                href="#contact"
                className="group inline-flex h-13 items-center justify-center gap-2 rounded-full border border-border bg-surface/60 px-6 text-sm font-semibold uppercase tracking-[0.18em] text-foreground backdrop-blur-md transition-all hover:border-accent hover:shadow-[0_0_20px_var(--color-accent-glow)]"
              >
                <Mail size={16} style={{ color: "var(--crown)" }} />
                Let's Work Together
              </a>
            </Reveal>
          </div>

          {/* Right: portrait + certified admin button */}
          <PortraitCard />
        </div>
      </div>

      <div className="mt-20">
        <Ticker />
      </div>
    </section>
  );
}
