import { useCallback, useEffect, useRef, useState } from "react";
import { Reveal } from "./Reveal";
import { WORKFLOWS } from "./data";
import { ChevronLeft, ChevronRight, Maximize2, Pause, Play, X } from "lucide-react";

/** Time each workflow stays on screen before auto-advancing. */
const ROTATE_MS = 6500;

export function AutomationShowcase({
  activeId,
  setActiveId,
  scrollRequest = 0,
}: {
  activeId: string;
  setActiveId: (id: string) => void;
  /** Increment this to request a scroll into the section (e.g. from a project modal). */
  scrollRequest?: number;
}) {
  const sectionRef = useRef<HTMLElement>(null);
  const barRef = useRef<HTMLDivElement>(null);
  const [fullscreenImage, setFullscreenImage] = useState<{ src: string; title: string } | null>(
    null,
  );

  /* ---------------- state for the auto-rotator ---------------- */
  const [hovered, setHovered] = useState(false);
  const [userPaused, setUserPaused] = useState(false);
  const [reduced, setReduced] = useState(false);
  const [inView, setInView] = useState(false);

  const activeIndex = Math.max(
    0,
    WORKFLOWS.findIndex((w) => w.id === activeId),
  );
  const active = WORKFLOWS[activeIndex] ?? WORKFLOWS[0]!;

  const go = useCallback(
    (dir: number) => {
      const next = (activeIndex + dir + WORKFLOWS.length) % WORKFLOWS.length;
      setActiveId(WORKFLOWS[next]!.id);
    },
    [activeIndex, setActiveId],
  );

  // Only scroll when an external action asks for it — never on auto-rotation.
  useEffect(() => {
    if (!scrollRequest) return;
    sectionRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  }, [scrollRequest]);

  // Respect prefers-reduced-motion.
  useEffect(() => {
    if (typeof window === "undefined" || !window.matchMedia) return;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReduced(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  // Pause the rotator while the section is off-screen (saves CPU).
  useEffect(() => {
    const el = sectionRef.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      setInView(true);
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry) setInView(entry.isIntersecting);
      },
      { threshold: 0.2 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const paused = hovered || userPaused || reduced || !!fullscreenImage || !inView;
  const pausedRef = useRef(paused);
  useEffect(() => {
    pausedRef.current = paused;
  }, [paused]);

  /**
   * Single rAF loop drives both the auto-rotation and the progress bar, so the
   * bar always matches the real time left. Pausing freezes both together.
   */
  useEffect(() => {
    if (reduced) return;
    let raf = 0;
    let last = performance.now();
    let acc = 0;

    const tick = (now: number) => {
      const dt = Math.min(now - last, 120);
      last = now;

      if (!pausedRef.current && !document.hidden) {
        acc += dt;
        if (acc >= ROTATE_MS) {
          acc = 0;
          go(1);
        }
      }
      if (barRef.current) {
        barRef.current.style.transform = `scaleX(${Math.min(acc / ROTATE_MS, 1)})`;
      }
      raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [go, reduced]);

  return (
    <section
      id="automation"
      ref={sectionRef}
      className="relative mx-auto max-w-7xl px-6 py-24 sm:py-28"
    >
      <Reveal className="flex items-center gap-4 text-xs uppercase tracking-[0.4em] text-muted-foreground">
        <span className="font-mono" style={{ color: "var(--color-accent)" }}>
          / 03b
        </span>
        Automation Showcase
      </Reveal>
      <Reveal
        delay={0.08}
        className="mt-5 max-w-3xl font-display text-4xl leading-[0.95] text-foreground sm:text-5xl md:text-7xl"
      >
        THE <span style={{ color: "var(--color-accent)" }}>AUTOMATION</span> BEHIND IT.
      </Reveal>
      <Reveal delay={0.16} className="mt-3 text-base text-muted-foreground sm:text-lg">
        Workflows that capture, nurture, and convert — without manual work.
      </Reveal>

      {/* Tabs */}
      <div className="mt-8 flex flex-wrap gap-2.5">
        {WORKFLOWS.map((w) => {
          const on = w.id === active.id;
          return (
            <button
              key={w.id}
              type="button"
              onClick={() => setActiveId(w.id)}
              aria-pressed={on}
              className="cover-chip rounded-full px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.16em]"
              style={
                on
                  ? {
                      borderColor: `color-mix(in oklab, ${w.accent} 60%, transparent)`,
                      background: `color-mix(in oklab, ${w.accent} 14%, transparent)`,
                      color: "var(--color-foreground)",
                      boxShadow: `0 0 16px -4px ${w.accent}`,
                    }
                  : { color: "var(--color-muted-foreground)" }
              }
            >
              {w.project}
            </button>
          );
        })}
      </div>

      {/* Thumbnail strip — every automation screenshot is visible at a glance,
          so any photo can be found and opened with one tap. */}
      <div className="mt-6 -mx-1 flex snap-x gap-3 overflow-x-auto px-1 pb-2">
        {WORKFLOWS.map((w) => {
          const on = w.id === active.id;
          return (
            <button
              key={w.id}
              type="button"
              onClick={() => setActiveId(w.id)}
              aria-pressed={on}
              aria-label={`Show the ${w.project} automation screenshot`}
              className="group w-[136px] shrink-0 snap-start overflow-hidden rounded-xl border text-left transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-2"
              style={{
                borderColor: on ? w.accent : "var(--color-border)",
                boxShadow: on ? `0 0 18px -4px ${w.accent}` : "none",
                opacity: on ? 1 : 0.6,
                outlineColor: w.accent,
              }}
            >
              <span className="block aspect-[16/10] w-full overflow-hidden bg-black/60">
                <img
                  src={w.image}
                  alt={`${w.project} automation screenshot`}
                  loading="lazy"
                  className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                />
              </span>
              <span
                className="block truncate px-2 py-1.5 text-[10px] font-semibold uppercase tracking-[0.12em]"
                style={{ color: on ? "var(--color-foreground)" : "var(--color-muted-foreground)" }}
              >
                {w.project}
              </span>
            </button>
          );
        })}
      </div>

      {/* Auto-rotate controls + time-until-next progress */}
      <div className="mt-5 flex items-center gap-3">
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => go(-1)}
            aria-label="Previous automation"
            className="cover-nav flex h-9 w-9 items-center justify-center rounded-full border border-border bg-surface text-foreground"
          >
            <ChevronLeft size={16} />
          </button>
          <button
            type="button"
            onClick={() => go(1)}
            aria-label="Next automation"
            className="cover-nav flex h-9 w-9 items-center justify-center rounded-full border border-border bg-surface text-foreground"
          >
            <ChevronRight size={16} />
          </button>
        </div>

        <div
          className="relative h-[3px] flex-1 overflow-hidden rounded-full"
          style={{ background: "color-mix(in oklab, var(--accent) 14%, transparent)" }}
          aria-hidden="true"
        >
          <div
            ref={barRef}
            className="absolute inset-0 origin-left rounded-full"
            style={{
              background:
                "linear-gradient(90deg, var(--accent), color-mix(in oklab, var(--accent) 70%, white))",
              boxShadow: "0 0 10px var(--accent-glow)",
              transform: "scaleX(0)",
            }}
          />
        </div>

        {!reduced && (
          <button
            type="button"
            onClick={() => setUserPaused((p) => !p)}
            aria-label={userPaused ? "Resume auto-rotation" : "Pause auto-rotation"}
            aria-pressed={userPaused}
            className="cover-nav flex h-9 w-9 items-center justify-center rounded-full border border-border bg-surface text-foreground"
          >
            {userPaused ? <Play size={14} /> : <Pause size={14} />}
          </button>
        )}

        <span className="font-mono text-xs text-muted-foreground">
          {String(activeIndex + 1).padStart(2, "0")} / {String(WORKFLOWS.length).padStart(2, "0")}
        </span>
      </div>

      {/* Active workflow panel */}
      <div
        key={active.id}
        className="mt-10 grid gap-8 lg:grid-cols-2 lg:items-center"
        style={{ "--cover-color": active.accent } as React.CSSProperties}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        onFocusCapture={() => setHovered(true)}
        onBlurCapture={() => setHovered(false)}
      >
        {/* Image */}
        <Reveal tilt={4}>
          <div
            className="group relative cursor-pointer overflow-hidden rounded-3xl border bg-surface transition-all duration-300 hover:scale-[1.01]"
            style={{ borderColor: `color-mix(in oklab, ${active.accent} 45%, transparent)` }}
            onClick={() => setFullscreenImage({ src: active.image, title: active.title })}
          >
            <div className="aspect-[16/10] w-full overflow-hidden bg-black/70">
              <img
                key={active.image}
                src={active.image}
                alt={`${active.project} automation`}
                loading="lazy"
                className="animate-in fade-in h-full w-full object-cover object-top duration-700 transition-transform group-hover:scale-105"
              />
            </div>
            <div
              className="pointer-events-none absolute inset-0"
              style={{
                background: `radial-gradient(120% 80% at 50% 0%, color-mix(in oklab, ${active.accent} 22%, transparent), transparent 70%)`,
              }}
            />
            {/* View Fullscreen button overlay */}
            <div className="absolute right-3.5 bottom-3.5 flex items-center gap-1.5 rounded-full border border-white/20 bg-black/80 px-3 py-1.5 text-xs font-semibold text-white backdrop-blur-md transition-all group-hover:border-cyan-400 group-hover:text-cyan-300">
              <Maximize2 className="h-3.5 w-3.5" />
              <span>Click to enlarge</span>
            </div>
          </div>
        </Reveal>

        {/* Steps */}
        <div>
          <p
            className="text-[11px] font-semibold uppercase tracking-[0.2em]"
            style={{ color: active.accent }}
          >
            {active.project}
          </p>
          <h3 className="mt-2 font-display text-3xl tracking-[0.02em] text-foreground sm:text-4xl">
            {active.title}
          </h3>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{active.summary}</p>

          <div className="mt-6 space-y-3">
            {active.steps.map((s, i) => (
              <div
                key={s.name}
                className="flex items-start gap-4 rounded-2xl border border-border bg-surface-2/50 p-4"
              >
                <span
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl font-mono text-sm font-bold"
                  style={{
                    border: `1px solid color-mix(in oklab, ${active.accent} 50%, transparent)`,
                    color: active.accent,
                  }}
                >
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div>
                  <p className="text-sm font-bold text-foreground">{s.name}</p>
                  <p className="mt-0.5 text-xs leading-relaxed text-muted-foreground">{s.detail}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Fullscreen Lightbox Modal */}
      {fullscreenImage && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 p-4 backdrop-blur-xl sm:p-8"
          onClick={() => setFullscreenImage(null)}
        >
          <button
            type="button"
            onClick={() => setFullscreenImage(null)}
            className="absolute top-5 right-5 z-20 flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-black/70 text-white transition-colors hover:border-cyan-400 hover:text-cyan-300"
            aria-label="Close"
          >
            <X className="h-5 w-5" />
          </button>
          <div
            className="relative max-h-[90vh] max-w-6xl overflow-hidden rounded-2xl border border-white/10 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={fullscreenImage.src}
              alt={fullscreenImage.title}
              className="max-h-[85vh] w-auto max-w-full rounded-2xl object-contain"
            />
            <div className="absolute right-0 bottom-0 left-0 bg-gradient-to-t from-black/90 to-transparent p-4">
              <p className="text-center font-display text-base tracking-wide text-white sm:text-lg">
                {fullscreenImage.title}
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
