import { useEffect, useState } from "react";
import { Reveal, WordsReveal } from "./Reveal";
import { useInView } from "@/hooks/use-in-view";

const STATS = [
  { value: 8, label: "Showcase projects" },
  { value: 4, label: "Service areas" },
  { value: 6, label: "Process stages" },
  { value: 4, label: "Core expertise roles" },
];

function Counter({ to, label }: { to: number; label: string }) {
  const [ref, inView] = useInView<HTMLDivElement>();
  const [n, setN] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      setN(to);
      return;
    }
    let raf = 0;
    const start = performance.now();
    const duration = 1400;
    const tick = (t: number) => {
      const p = Math.min((t - start) / duration, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      setN(Math.round(to * eased));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, to]);

  return (
    <div ref={ref} className="border-t border-border pt-6">
      <p className="font-display text-5xl leading-none text-foreground sm:text-6xl md:text-7xl">
        {n}
        <span style={{ color: "var(--color-accent)" }}>+</span>
      </p>
      <p className="mt-3 text-[11px] uppercase tracking-[0.2em] text-muted-foreground sm:text-xs">
        {label}
      </p>
    </div>
  );
}

export function Results() {
  return (
    <section id="results" className="relative mx-auto max-w-7xl px-6 py-28">
      <Reveal className="flex items-center gap-4 text-xs uppercase tracking-[0.4em] text-muted-foreground">
        <span className="font-mono" style={{ color: "var(--color-accent)" }}>
          / 07
        </span>
        Results
      </Reveal>
      <WordsReveal
        className="mt-6 font-display text-5xl leading-[0.95] text-foreground md:text-7xl"
        text="THE WORK. THE DETAILS. THE RESULTS."
      />

      <div className="mt-16 grid grid-cols-2 gap-x-8 gap-y-12 md:grid-cols-4">
        {STATS.map((s) => (
          <Counter key={s.label} to={s.value} label={s.label} />
        ))}
      </div>
    </section>
  );
}
