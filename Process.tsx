import { useEffect, useRef } from "react";
import { Reveal } from "./Reveal";
import { useInView } from "@/hooks/use-in-view";

const STEPS = [
  {
    n: "01",
    title: "DISCOVER",
    body: "Understand the business, goals, audience, and requirements.",
  },
  { n: "02", title: "PLAN", body: "Develop the strategy and map the customer journey." },
  { n: "03", title: "DESIGN", body: "Create the website or funnel layout and visual experience." },
  { n: "04", title: "BUILD", body: "Develop the pages, CRM, and necessary digital systems." },
  { n: "05", title: "AUTOMATE", body: "Connect forms, workflows, calendars, and email sequences." },
  {
    n: "06",
    title: "LAUNCH",
    body: "Test everything, optimize the experience, and prepare for launch.",
  },
];

export function Process() {
  const lineRef = useRef<HTMLDivElement | null>(null);
  const [lineViewRef, lineInView] = useInView<HTMLDivElement>({ once: false });

  useEffect(() => {
    if (lineRef.current) {
      lineRef.current.classList.toggle("in", lineInView);
    }
  }, [lineInView]);

  return (
    <section id="process" className="relative mx-auto max-w-7xl px-6 py-28">
      <Reveal className="flex items-center gap-4 text-xs uppercase tracking-[0.4em] text-muted-foreground">
        <span className="font-mono" style={{ color: "var(--color-accent)" }}>
          / 05
        </span>
        Working Process
      </Reveal>
      <Reveal
        delay={0.1}
        className="mt-6 max-w-3xl font-display text-4xl leading-[0.95] text-foreground md:text-6xl"
      >
        EVERY PROJECT HAS A PROCESS. EVERY DETAIL HAS A{" "}
        <span style={{ color: "var(--color-accent)" }}>PURPOSE.</span>
      </Reveal>

      <div className="relative mt-16">
        {/* animated connecting energy line (desktop) */}
        <div
          ref={(el) => {
            lineRef.current = el;
            lineViewRef.current = el;
          }}
          className="cine-line pointer-events-none absolute left-0 right-0 top-7 hidden h-px lg:block"
        />

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {STEPS.map((s, i) => (
            <ProcessStep key={s.n} step={s} delay={i * 0.08} />
          ))}
        </div>
      </div>
    </section>
  );
}

function ProcessStep({
  step,
  delay,
}: {
  step: { n: string; title: string; body: string };
  delay: number;
}) {
  const [ref, inView] = useInView<HTMLDivElement>({ once: false, rootMargin: "0px 0px -45% 0px" });
  return (
    <Reveal delay={delay} tilt={6}>
      <div
        ref={ref}
        className={`cine-step group relative rounded-2xl border border-border bg-surface p-6 ${inView ? "active" : ""}`}
      >
        <div className="flex items-center gap-4">
          <span
            className="cine-step-num flex h-14 w-14 items-center justify-center rounded-full border border-border bg-background font-mono text-sm"
            style={{ borderColor: "var(--color-accent)", color: "var(--color-accent)" }}
          >
            {step.n}
          </span>
          <h3 className="font-display text-2xl tracking-[0.1em] text-foreground">{step.title}</h3>
        </div>
        <p className="mt-4 pl-[4.5rem] text-sm leading-relaxed text-muted-foreground">
          {step.body}
        </p>
      </div>
    </Reveal>
  );
}
