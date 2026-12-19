import { useCallback, useEffect, useRef, useState } from "react";
import { Reveal } from "./Reveal";
import { ArrowLeft, ArrowRight, ArrowUpRight, Maximize2, X } from "lucide-react";
import { PROJECTS } from "./data";

export function PortfolioShowcase() {
  const [index, setIndex] = useState(0);
  const [drag, setDrag] = useState(0);
  const [open, setOpen] = useState(false);
  const startX = useRef<number | null>(null);
  const moved = useRef(false);

  const go = useCallback((dir: number) => {
    setIndex((i) => (i + dir + PROJECTS.length) % PROJECTS.length);
  }, []);

  const project = PROJECTS[index] ?? PROJECTS[0]!;

  function onDown(e: React.PointerEvent) {
    startX.current = e.clientX;
    moved.current = false;
    (e.target as HTMLElement).setPointerCapture?.(e.pointerId);
  }
  function onMove(e: React.PointerEvent) {
    if (startX.current === null) return;
    const delta = e.clientX - startX.current;
    if (Math.abs(delta) > 6) moved.current = true;
    setDrag(delta);
  }
  function onUp() {
    if (Math.abs(drag) > 80) {
      go(drag < 0 ? 1 : -1);
    }
    startX.current = null;
    setDrag(0);
  }

  // Lock body scroll + close on Escape while lightbox is open
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [open, go]);

  return (
    <section id="work" className="relative mx-auto max-w-7xl px-6 py-28">
      <Reveal className="flex items-center gap-4 text-xs uppercase tracking-[0.4em] text-muted-foreground">
        <span className="font-mono" style={{ color: "var(--color-accent)" }}>
          / 03
        </span>
        Selected Work
      </Reveal>
      <Reveal
        delay={0.1}
        className="mt-6 font-display text-5xl leading-[0.95] text-foreground md:text-7xl"
      >
        MY WORK SPEAKS FOR <span style={{ color: "var(--color-accent)" }}>ITSELF.</span>
      </Reveal>

      <div className="mt-12 grid gap-8 lg:grid-cols-[1.1fr_1fr] lg:items-center">
        {/* Image carousel / preview */}
        <div
          className="cine-sweep group relative overflow-hidden rounded-3xl border border-border bg-surface"
          onPointerDown={onDown}
          onPointerMove={onMove}
          onPointerUp={onUp}
          onPointerCancel={onUp}
          style={{ cursor: "grab", touchAction: "pan-y" }}
        >
          {/* Subtle neon corner accent */}
          <div
            className="pointer-events-none absolute -top-24 -left-24 h-48 w-48 rounded-full opacity-30 blur-3xl transition-opacity duration-500 group-hover:opacity-60"
            style={{ background: "var(--color-accent)" }}
          />

          <div
            className="flex transition-transform duration-500"
            style={{
              transform: `translateX(calc(-${index * 100}% + ${drag}px))`,
            }}
          >
            {PROJECTS.map((p) => (
              <div key={p.id} className="w-full shrink-0">
                <button
                  type="button"
                  onClick={() => {
                    if (!moved.current) {
                      setIndex(PROJECTS.indexOf(p));
                      setOpen(true);
                    }
                  }}
                  className="relative block aspect-[16/10] w-full overflow-hidden bg-black/60 md:aspect-[16/11]"
                  aria-label={`Expand ${p.title}`}
                >
                  <img
                    src={p.image}
                    alt={p.title}
                    loading="lazy"
                    className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]"
                    draggable={false}
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-background/85 via-background/10 to-transparent" />
                  <div className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-white/5" />
                </button>
              </div>
            ))}
          </div>

          {/* Expand hint */}
          <div className="pointer-events-none absolute left-4 top-4 z-10 flex items-center gap-2 rounded-full border border-border bg-background/70 px-3 py-1.5 text-[10px] uppercase tracking-[0.25em] text-muted-foreground backdrop-blur-md transition-opacity duration-300 group-hover:opacity-100 opacity-0 md:opacity-100">
            <Maximize2 size={11} style={{ color: "var(--color-accent)" }} />
            Tap to view full
          </div>

          <div className="absolute bottom-4 right-4 z-10 flex gap-2">
            <button
              onClick={() => go(-1)}
              aria-label="Previous project"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-border bg-background/80 text-foreground backdrop-blur-md transition-all hover:border-accent hover:shadow-[0_0_16px_var(--color-accent-glow)] active:scale-95"
            >
              <ArrowLeft size={16} />
            </button>
            <button
              onClick={() => go(1)}
              aria-label="Next project"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-border bg-background/80 text-foreground backdrop-blur-md transition-all hover:border-accent hover:shadow-[0_0_16px_var(--color-accent-glow)] active:scale-95"
            >
              <ArrowRight size={16} />
            </button>
          </div>
        </div>

        {/* Details */}
        <div>
          <div className="flex items-baseline gap-3 font-mono text-sm text-muted-foreground">
            <span style={{ color: "var(--color-accent)" }}>
              {String(index + 1).padStart(2, "0")}
            </span>
            <span className="h-px flex-1 bg-border" />
            <span>{String(PROJECTS.length).padStart(2, "0")}</span>
          </div>

          <h3 className="mt-6 font-display text-4xl tracking-[0.04em] text-foreground md:text-5xl">
            {project.title}
          </h3>
          <p className="mt-2 text-xs uppercase tracking-[0.3em] text-muted-foreground">
            {project.category}
          </p>
          <p className="mt-5 text-base leading-relaxed text-muted-foreground">
            {project.description}
          </p>

          <div className="mt-6 flex flex-wrap gap-2">
            {project.tools.map((t) => (
              <span
                key={t}
                className="rounded-full border border-border px-3 py-1 text-xs text-muted-foreground"
              >
                {t}
              </span>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={() => setOpen(true)}
              className="group inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.18em] text-foreground"
            >
              View Project
              <ArrowUpRight
                size={16}
                className="transition-transform group-hover:translate-x-0.5"
                style={{ color: "var(--color-accent)" }}
              />
            </button>
          </div>

          {/* dots */}
          <div className="mt-8 flex gap-2">
            {PROJECTS.map((_, i) => (
              <button
                key={i}
                onClick={() => setIndex(i)}
                aria-label={`Go to project ${i + 1}`}
                className="h-1.5 rounded-full transition-all"
                style={{
                  width: i === index ? 28 : 10,
                  background: i === index ? "var(--color-accent)" : "var(--color-border)",
                }}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Lightbox / full view */}
      {open && (
        <div
          className="fixed inset-0 z-[120] flex items-center justify-center bg-background/90 p-4 backdrop-blur-xl sm:p-8"
          role="dialog"
          aria-modal="true"
          aria-label={`${project.title} full preview`}
          onClick={() => setOpen(false)}
        >
          {/* Close */}
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setOpen(false);
            }}
            aria-label="Close preview"
            className="absolute right-4 top-4 z-10 flex h-12 w-12 items-center justify-center rounded-full border border-border bg-background/80 text-foreground backdrop-blur-md transition-all hover:border-accent hover:shadow-[0_0_18px_var(--color-accent-glow)] active:scale-95"
          >
            <X size={18} />
          </button>

          {/* Nav */}
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              go(-1);
            }}
            aria-label="Previous project"
            className="absolute left-3 top-1/2 z-10 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-border bg-background/80 text-foreground backdrop-blur-md transition-all hover:border-accent hover:shadow-[0_0_18px_var(--color-accent-glow)] active:scale-95 sm:left-6"
          >
            <ArrowLeft size={18} />
          </button>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              go(1);
            }}
            aria-label="Next project"
            className="absolute right-3 top-1/2 z-10 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-border bg-background/80 text-foreground backdrop-blur-md transition-all hover:border-accent hover:shadow-[0_0_18px_var(--color-accent-glow)] active:scale-95 sm:right-6"
          >
            <ArrowRight size={18} />
          </button>

          {/* Image + caption */}
          <div
            className="relative flex max-h-full w-full max-w-5xl flex-col items-center"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative max-h-[78vh] w-full overflow-hidden rounded-2xl border border-border bg-black/60 shadow-[0_0_60px_-10px_var(--color-accent-glow)]">
              <img
                src={project.image}
                alt={project.title}
                className="max-h-[78vh] w-full object-contain object-top"
                draggable={false}
              />
            </div>
            <div className="mt-4 w-full text-center">
              <h4 className="font-display text-2xl tracking-[0.03em] text-foreground md:text-3xl">
                {project.title}
              </h4>
              <p className="mt-1 text-xs uppercase tracking-[0.3em] text-muted-foreground">
                {project.category}
              </p>
              <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-muted-foreground">
                {project.description}
              </p>
              <div className="mt-3 flex flex-wrap justify-center gap-2">
                {project.tools.map((t) => (
                  <span
                    key={t}
                    className="rounded-full border border-border px-3 py-1 text-xs text-muted-foreground"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
