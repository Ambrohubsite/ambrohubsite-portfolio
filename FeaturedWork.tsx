import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Reveal } from "./Reveal";
import { ArrowLeft, ArrowRight, ArrowUpRight, ExternalLink, Maximize2 } from "lucide-react";
import { CARDS, FILTERS, type CarouselCard, type FilterKey } from "./data";
import { ProjectLightbox } from "./ProjectLightbox";

const AUTO_MS = 4000;
const RESUME_MS = 3000;
const TILT = 35;

function prefersReduced() {
  if (typeof window === "undefined" || !window.matchMedia) return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function useIsPhone() {
  const [phone, setPhone] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(max-width: 480px)");
    const onChange = () => setPhone(mq.matches);
    onChange();
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);
  return phone;
}

/** Shortest circular offset from `active` to `i` over a ring of length n. */
function ringOffset(i: number, active: number, n: number) {
  let d = i - active;
  const half = Math.floor(n / 2);
  if (d > half) d -= n;
  if (d < -half) d += n;
  return d;
}

export function FeaturedWork({ onSeeAutomation }: { onSeeAutomation: (id: string) => void }) {
  const phone = useIsPhone();
  const [filter, setFilter] = useState<FilterKey>("all");

  const filtered = useMemo(
    () =>
      filter === "all"
        ? CARDS
        : CARDS.filter((c) => c.filters.includes(filter as Exclude<FilterKey, "all">)),
    [filter],
  );

  // Active index is clamped to the current list length.
  const [active, setActive] = useState(0);
  useEffect(() => {
    if (active > filtered.length - 1) setActive(0);
  }, [filtered.length, active]);

  const go = useCallback(
    (dir: number) => setActive((i) => (i + dir + filtered.length) % filtered.length),
    [filtered.length],
  );
  const goTo = useCallback(
    (i: number) => setActive((i + filtered.length) % filtered.length),
    [filtered.length],
  );

  /* ---- auto-rotate + pause/resume ---- */
  const [paused, setPaused] = useState(false);
  const [progressKey, setProgressKey] = useState(0);
  const resumeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const reduced = useRef(false);

  useEffect(() => {
    reduced.current = prefersReduced();
  }, []);

  // Restart progress bar whenever the active card or filter changes.
  useEffect(() => {
    setProgressKey((k) => k + 1);
  }, [active, filter, paused]);

  useEffect(() => {
    if (reduced.current || paused || phone || filtered.length < 2) return;
    const id = setInterval(() => setActive((i) => (i + 1) % filtered.length), AUTO_MS);
    return () => clearInterval(id);
  }, [paused, phone, filtered.length]);

  const pauseTemp = useCallback(() => {
    setPaused(true);
    if (resumeTimer.current) clearTimeout(resumeTimer.current);
    resumeTimer.current = setTimeout(() => setPaused(false), RESUME_MS);
  }, []);

  /* ---- drag / swipe (pointer events) ---- */
  const startX = useRef<number | null>(null);
  const lastX = useRef(0);
  const vel = useRef(0);
  const dragging = useRef(false);
  const captured = useRef(false);
  const dragDx = useRef(0);
  // Set when a real drag ends, so its trailing click never opens the modal.
  const suppressClick = useRef(false);
  const [grabbing, setGrabbing] = useState(false);
  const [dragPx, setDragPx] = useState(0);

  const finishDrag = useCallback(() => {
    if (!dragging.current) return;
    dragging.current = false;
    captured.current = false;
    setGrabbing(false);
    const moved = dragDx.current;
    dragDx.current = 0;
    setDragPx(0);
    if (Math.abs(moved) > 6) suppressClick.current = true;
    pauseTemp();
    // snap to nearest card based on horizontal distance + momentum
    const dir =
      Math.abs(moved) > 60 || Math.abs(vel.current) > 4 ? -Math.sign(moved || vel.current) : 0;
    if (dir !== 0) go(dir);
  }, [go, pauseTemp]);

  const onPointerDown = (e: React.PointerEvent) => {
    if (phone) return;
    dragging.current = true;
    captured.current = false;
    dragDx.current = 0;
    suppressClick.current = false;
    startX.current = e.clientX;
    lastX.current = e.clientX;
    setGrabbing(true);
    // Safety net: finish the drag even if the pointer is released off the track.
    window.addEventListener("pointerup", finishDrag, { once: true });
  };
  const onPointerMove = (e: React.PointerEvent) => {
    if (!dragging.current || startX.current === null) return;
    const dx = e.clientX - startX.current;
    // Capture the pointer only once a real drag starts. Capturing on
    // pointerdown retargets the click to the track, which would stop the
    // card click and the "View project" button from ever firing.
    if (!captured.current && Math.abs(dx) > 6) {
      captured.current = true;
      (e.currentTarget as HTMLElement).setPointerCapture?.(e.pointerId);
    }
    dragDx.current = dx;
    setDragPx(dx);
    vel.current = e.clientX - lastX.current;
    lastX.current = e.clientX;
  };
  const onPointerUp = () => finishDrag();

  /* ---- keyboard ---- */
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") go(1);
      else if (e.key === "ArrowLeft") go(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [go]);

  const activeCard = filtered[active] ?? filtered[0]!;

  /* ---- lightbox ---- */
  const [open, setOpen] = useState(false);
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

  // Card transforms
  const transformsFor = (i: number) => {
    const off = ringOffset(i, active, filtered.length);
    const abs = Math.abs(off);
    const t = off / (filtered.length / 2 || 1);
    const baseShift = 58; // % horizontal shift per offset
    const x = off * baseShift;
    const z = -abs * 130;
    const ry = off === 0 ? 0 : -Math.sign(off) * TILT;
    const scale = off === 0 ? 1 : Math.max(0.6, 0.92 - abs * 0.16);
    const opacity = off === 0 ? 1 : abs >= 2 ? 0.12 : 0.45;
    const blur = abs === 0 ? 0 : abs >= 2 ? 5 : 2;
    return { x, z, ry, scale, opacity, blur, off, t };
  };

  return (
    <section id="work" className="relative mx-auto max-w-7xl px-6 py-24 sm:py-28">
      <Reveal className="flex items-center gap-4 text-xs uppercase tracking-[0.4em] text-muted-foreground">
        <span className="font-mono" style={{ color: "var(--color-accent)" }}>
          / 03
        </span>
        Featured Work
      </Reveal>
      <Reveal
        delay={0.08}
        className="mt-5 max-w-3xl font-display text-4xl leading-[0.95] text-foreground sm:text-5xl md:text-7xl"
      >
        FEATURED <span style={{ color: "var(--color-accent)" }}>WORK</span>
      </Reveal>
      <Reveal delay={0.16} className="mt-3 text-base text-muted-foreground sm:text-lg">
        Funnels and systems I&rsquo;ve built.
      </Reveal>

      {/* Filter chips */}
      <div className="mt-8 flex flex-wrap gap-2.5">
        {FILTERS.map((f) => {
          const on = filter === f.key;
          return (
            <button
              key={f.key}
              type="button"
              onClick={() => {
                setFilter(f.key);
                setActive(0);
              }}
              aria-pressed={on}
              className={`cover-chip rounded-full px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] ${
                on ? "is-active text-foreground" : "text-muted-foreground"
              }`}
            >
              {f.label}
            </button>
          );
        })}
      </div>

      {/* 3D coverflow stage */}
      <div
        className="cover-stage mt-12 select-none"
        onMouseEnter={() => !phone && setPaused(true)}
        onMouseLeave={() => !phone && setPaused(false)}
      >
        <div
          className={`cover-track ${grabbing ? "is-grabbing" : ""}`}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerUp}
          onPointerCancel={onPointerUp}
          style={{ touchAction: "pan-y" }}
        >
          {filtered.map((card, i) => {
            const tr = transformsFor(i);
            const isCenter = tr.off === 0;
            return (
              <article
                key={card.id}
                className={`cover-card ${isCenter ? "is-center" : ""} ${
                  grabbing && Math.abs(tr.off) === 0 ? "is-grabbing" : ""
                }`}
                style={
                  {
                    transform:
                      phone || !grabbing
                        ? `translate(-50%, -50%) translate3d(${tr.x}%, 0, ${tr.z}px) rotateY(${tr.ry}deg) scale(${tr.scale})${
                            isCenter ? "" : ` translateX(${dragPx * 0.6}px)`
                          }`
                        : `translate(-50%, -50%) translate3d(${tr.x}%, 0, ${tr.z}px) rotateY(${tr.ry}deg) scale(${tr.scale})`,
                    opacity: tr.opacity,
                    filter: tr.blur ? `blur(${tr.blur}px)` : undefined,
                    zIndex: isCenter ? 30 : 20 - Math.abs(tr.off),
                    "--cover-color": card.color,
                  } as React.CSSProperties
                }
                onClick={() => {
                  if (suppressClick.current) {
                    suppressClick.current = false;
                    return;
                  }
                  if (phone || isCenter) {
                    setOpen(true);
                    return;
                  }
                  goTo(i);
                }}
                aria-hidden={!isCenter && Math.abs(tr.off) > 1}
              >
                <div className="cover-shell">
                  <div className="cover-glow" />
                  {/* Image */}
                  <div className="relative aspect-[16/11] w-full overflow-hidden bg-black/70">
                    <img
                      src={card.image}
                      alt={card.alt}
                      loading={i < 2 ? "eager" : "lazy"}
                      draggable={false}
                      className="h-full w-full object-cover object-top transition-transform duration-700"
                    />
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                    {isCenter && (
                      <div className="absolute right-3 top-3 flex items-center gap-1.5 rounded-full border border-white/15 bg-black/60 px-2.5 py-1 text-[10px] uppercase tracking-[0.2em] text-foreground/80 backdrop-blur-md">
                        <Maximize2 size={11} style={{ color: "var(--cover-color)" }} /> Tap to view
                      </div>
                    )}
                  </div>
                  {/* Body */}
                  <div className="p-5">
                    <p
                      className="text-[11px] font-semibold uppercase tracking-[0.18em]"
                      style={{ color: card.color }}
                    >
                      {card.tag}
                    </p>
                    <h3 className="mt-2 font-display text-2xl tracking-[0.02em] text-foreground">
                      {card.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                      {card.description}
                    </p>
                    <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2">
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          if (suppressClick.current) {
                            suppressClick.current = false;
                            return;
                          }
                          setOpen(true);
                        }}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-foreground"
                        aria-label={`View ${card.title} project`}
                      >
                        View project
                        <ArrowUpRight size={14} style={{ color: card.color }} />
                      </button>
                      {card.url && (
                        <a
                          href={card.url}
                          target="_blank"
                          rel="noreferrer noopener"
                          onClick={(e) => e.stopPropagation()}
                          onPointerDown={(e) => e.stopPropagation()}
                          className="cover-live inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground transition hover:text-foreground"
                          aria-label={`Open the live preview of ${card.title} in a new tab`}
                        >
                          Live preview
                          <ExternalLink size={13} />
                        </a>
                      )}
                    </div>
                  </div>
                  <div className="cover-sheen" />
                </div>
              </article>
            );
          })}
        </div>

        {/* Progress bar */}
        {!phone && filtered.length > 1 && (
          <div className="cover-progress mt-8 max-w-md">
            <div
              key={progressKey}
              className={`cover-progress-bar ${paused ? "" : "run"}`}
              style={{ animationDuration: `${AUTO_MS}ms` }}
            />
          </div>
        )}
      </div>

      {/* Controls */}
      {!phone && filtered.length > 1 && (
        <div className="mt-8 flex items-center justify-between">
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => {
                pauseTemp();
                go(-1);
              }}
              aria-label="Previous project"
              className="cover-nav flex h-12 w-12 items-center justify-center rounded-full border border-border bg-surface text-foreground"
            >
              <ArrowLeft size={18} />
            </button>
            <button
              type="button"
              onClick={() => {
                pauseTemp();
                go(1);
              }}
              aria-label="Next project"
              className="cover-nav flex h-12 w-12 items-center justify-center rounded-full border border-border bg-surface text-foreground"
            >
              <ArrowRight size={18} />
            </button>
          </div>

          {/* Dots + counter */}
          <div className="flex items-center gap-3">
            <div className="flex gap-2">
              {filtered.map((c, i) => (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => {
                    pauseTemp();
                    goTo(i);
                  }}
                  aria-label={`Go to project ${i + 1}`}
                  className="cover-dot h-2 rounded-full"
                  style={{
                    width: i === active ? 28 : 10,
                    background: i === active ? "var(--accent)" : "var(--border)",
                  }}
                />
              ))}
            </div>
            <span className="font-mono text-xs text-muted-foreground">
              {String(active + 1).padStart(2, "0")} / {String(filtered.length).padStart(2, "0")}
            </span>
          </div>
        </div>
      )}

      {/* Lightbox modal */}
      {open && activeCard && (
        <ProjectLightbox
          card={activeCard}
          cards={filtered}
          activeIndex={active}
          onSelect={(i) => goTo(i)}
          onClose={() => setOpen(false)}
          onPrev={() => go(-1)}
          onNext={() => go(1)}
          onSeeAutomation={(id) => {
            setOpen(false);
            onSeeAutomation(id);
          }}
        />
      )}
    </section>
  );
}
