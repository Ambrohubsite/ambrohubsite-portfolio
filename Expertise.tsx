import { useState } from "react";
import { Reveal } from "./Reveal";
import { useInView } from "@/hooks/use-in-view";
import { X, ZoomIn } from "lucide-react";

export type RoleCard = {
  n: string;
  tag: string;
  image: string;
  alt: string;
  explanation: string;
  points: string[];
};

export const ROLES: RoleCard[] = [
  {
    n: "01",
    tag: "PLAN • ANALYZE • STRATEGIZE • EXECUTE",
    image:
      "https://vibe.filesafe.space/1796743835668928173/attachments/d7ebd29d-0d03-4dca-afb2-46dcd4fbe632.png?v=2",
    alt: "AmbroHub Strategist — Turning ideas into winning strategies",
    explanation:
      "I analyze your target audience and core business goals to map out a clear digital strategy that guides every funnel and conversion point toward measurable growth.",
    points: [
      "Analyze market & audience",
      "Define goals",
      "Plan smart strategy",
      "Optimize performance",
      "Scale results",
    ],
  },
  {
    n: "02",
    tag: "CREATE • INSPIRE • CONVERT",
    image:
      "https://vibe.filesafe.space/1796743835668928173/attachments/97c245bd-27bf-4a27-86e5-b83657f16809.png?v=2",
    alt: "AmbroHub Design — Turn ideas into powerful designs. Bigger. Better.",
    explanation:
      "I create clean, modern, and user-focused landing page designs that present your brand with authority and guide visitors smoothly toward taking action.",
    points: ["UI/UX design", "Brand strategy", "Digital marketing", "High-converting layouts"],
  },
  {
    n: "03",
    tag: "PLAN • CREATE • AUTOMATE • GROW",
    image:
      "https://vibe.filesafe.space/1796743835668928173/attachments/b194d978-48fc-47f5-bf6d-a436eeedeb03.png?v=2",
    alt: "AmbroHub Build — Turn ideas into results. Build smarter. Grow faster.",
    explanation:
      "I build responsive funnels, websites, and pipeline systems with dependable technical architecture that converts traffic into booked appointments and qualified opportunities.",
    points: ["Build funnels", "Set automations", "Optimize strategy", "Scale your business"],
  },
  {
    n: "04",
    tag: "STREAMLINE • ENGAGE • CONVERT • SCALE",
    image:
      "https://vibe.filesafe.space/1796743835668928173/attachments/c3b189fd-49db-4819-882e-85a8396ae678.png?v=2",
    alt: "AmbroHub Automate — Automate your business. Grow effortlessly.",
    explanation:
      "I configure multi-channel follow-ups, appointment reminders, and CRM pipelines so every lead is engaged instantly without manual effort.",
    points: [
      "Set automations",
      "Integrate tools",
      "Optimize funnels",
      "Track performance",
      "Scale your business",
    ],
  },
];

export function Expertise() {
  const [activeImage, setActiveImage] = useState<RoleCard | null>(null);

  return (
    <section id="expertise" className="relative mx-auto max-w-7xl px-6 py-24 sm:py-28">
      <Reveal className="flex items-center gap-4 text-xs uppercase tracking-[0.4em] text-muted-foreground">
        <span className="font-mono" style={{ color: "var(--color-accent)" }}>
          / 01
        </span>
        My Expertise
      </Reveal>
      <Reveal
        delay={0.1}
        className="mt-6 max-w-3xl font-display text-4xl leading-[0.95] text-foreground sm:text-5xl md:text-7xl"
      >
        FOUR ROLES. ONE <span style={{ color: "var(--color-accent)" }}>SYSTEM.</span>
      </Reveal>

      <div className="relative mt-14 sm:mt-16">
        {/* Connecting ribbon */}
        <div
          className="pointer-events-none absolute left-0 right-0 top-1/2 hidden h-px lg:block"
          style={{
            background: "linear-gradient(90deg, transparent, var(--color-edge), transparent)",
          }}
        />

        {/* 4 Organized Role Cards with custom artwork and simple professional explanations */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {ROLES.map((role, i) => (
            <ExpertiseCard
              key={role.n}
              role={role}
              delay={i * 0.1}
              onOpen={() => setActiveImage(role)}
            />
          ))}
        </div>
      </div>

      {/* Lightbox Preview Modal */}
      {activeImage && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeImage.alt}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 backdrop-blur-md"
          onClick={() => setActiveImage(null)}
        >
          <div
            className="relative max-h-[92vh] max-w-5xl overflow-hidden rounded-3xl border border-white/15 bg-background shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setActiveImage(null)}
              className="absolute right-4 top-4 z-10 flex h-11 w-11 items-center justify-center rounded-full bg-black/75 text-foreground backdrop-blur-md transition-transform hover:scale-110 hover:text-accent"
              aria-label="Close preview"
            >
              <X size={20} />
            </button>
            <img
              src={activeImage.image}
              alt={activeImage.alt}
              className="max-h-[70vh] w-full object-contain"
            />
            <div className="border-t border-border bg-surface p-6">
              <div className="flex items-center gap-3">
                <span
                  className="font-mono text-xs uppercase tracking-[0.2em]"
                  style={{ color: "var(--color-accent)" }}
                >
                  Role {activeImage.n} • {activeImage.tag}
                </span>
              </div>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground sm:text-base">
                {activeImage.explanation}
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

function ExpertiseCard({
  role,
  delay,
  onOpen,
}: {
  role: RoleCard;
  delay: number;
  onOpen: () => void;
}) {
  const [ref, inView] = useInView<HTMLDivElement>({ once: false, rootMargin: "0px 0px -20% 0px" });

  return (
    <Reveal delay={delay} tilt={4}>
      <article
        ref={ref}
        className={`cine-card group relative flex h-full flex-col overflow-hidden rounded-3xl border border-border bg-surface transition-all duration-500 hover:border-accent hover:shadow-[0_12px_40px_rgba(0,245,255,0.18)] ${
          inView ? "active" : ""
        }`}
      >
        {/* Photo Container with Title already embedded in artwork */}
        <div className="relative aspect-[16/11] w-full overflow-hidden bg-black">
          <img
            src={role.image}
            alt={role.alt}
            loading="lazy"
            className="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
          />

          {/* Floating number badge */}
          <div className="absolute left-3 top-3 z-10 flex items-center gap-2">
            <span
              className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/20 bg-black/70 font-mono text-xs font-bold backdrop-blur-md transition-colors group-hover:border-accent"
              style={{ color: "var(--color-accent)" }}
            >
              {role.n}
            </span>
          </div>

          {/* Click to zoom button */}
          <button
            type="button"
            onClick={onOpen}
            className="absolute right-3 top-3 z-10 flex h-8 w-8 items-center justify-center rounded-xl border border-white/20 bg-black/70 text-foreground/80 opacity-0 backdrop-blur-md transition-all duration-300 group-hover:opacity-100 hover:scale-110 hover:text-accent"
            aria-label="View full artwork"
          >
            <ZoomIn size={15} />
          </button>

          {/* Bottom vignette blending into card body */}
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-surface via-surface/60 to-transparent" />
        </div>

        {/* Content & Professional Explanation */}
        <div className="relative flex flex-1 flex-col justify-between p-5 sm:p-6">
          <div>
            <p className="text-xs leading-relaxed text-foreground/90 sm:text-sm">
              {role.explanation}
            </p>

            {/* Core Competencies */}
            <div className="mt-3 flex flex-wrap gap-1.5">
              {role.points.map((pt) => (
                <span
                  key={pt}
                  className="inline-flex items-center gap-1 rounded-full border border-border bg-surface-2/60 px-2.5 py-0.5 font-mono text-[10px] text-muted-foreground"
                >
                  <span
                    className="h-1 w-1 rounded-full"
                    style={{ background: "var(--color-accent)" }}
                  />
                  {pt}
                </span>
              ))}
            </div>
          </div>

          {/* Card footer */}
          <div className="mt-4 flex items-center justify-between border-t border-border/60 pt-3">
            <span className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
              Role {role.n}
            </span>
            <button
              type="button"
              onClick={onOpen}
              className="inline-flex items-center gap-1 font-mono text-[11px] uppercase tracking-wider transition-colors hover:text-foreground"
              style={{ color: "var(--color-accent)" }}
            >
              Full View ↗
            </button>
          </div>
        </div>
      </article>
    </Reveal>
  );
}
