import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

const MIN = 0;
const MAX = 100;

/** One-time intro sweep: divider glides out from center and settles back. */
const SWEEP_MS = 1900;
const SWEEP_FROM = 50;
const SWEEP_PEAK = 72;

const easeInOut = (t: number) => (t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2);

/**
 * Draggable before/after comparison stage used inside the project preview
 * lightbox. Left of the divider shows the "before" design, right shows the
 * finished build. Works with mouse, touch and keyboard, and only animates
 * transform/opacity so it stays GPU-friendly.
 */
export function BeforeAfterSlider({
  beforeSrc,
  afterSrc,
  alt,
  color,
  draftBefore = false,
  beforeLabel = "Before",
  afterLabel = "After",
}: {
  beforeSrc: string;
  afterSrc: string;
  alt: string;
  color: string;
  /** True when the "before" shot is a draft treatment of the same screenshot. */
  draftBefore?: boolean;
  beforeLabel?: string;
  afterLabel?: string;
}) {
  const stageRef = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState(SWEEP_FROM);
  const [dragging, setDragging] = useState(false);
  const [touched, setTouched] = useState(false);
  const [sweeping, setSweeping] = useState(false);
  // Once the visitor interacts, the intro sweep never takes over again.
  const interacted = useRef(false);

  /* ---- one-time auto sweep on open (skipped for reduced motion) ---- */
  useEffect(() => {
    if (typeof window === "undefined") return;
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;

    setSweeping(true);
    const start = performance.now();
    let raf = 0;

    const tick = (now: number) => {
      if (interacted.current) {
        setSweeping(false);
        return;
      }
      const t = Math.min(1, (now - start) / SWEEP_MS);
      // Out to the peak, then back to center.
      const value =
        t < 0.5
          ? SWEEP_FROM + (SWEEP_PEAK - SWEEP_FROM) * easeInOut(t / 0.5)
          : SWEEP_PEAK + (SWEEP_FROM - SWEEP_PEAK) * easeInOut((t - 0.5) / 0.5);
      setPos(value);
      if (t < 1) {
        raf = requestAnimationFrame(tick);
      } else {
        setSweeping(false);
      }
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  const stopSweep = useCallback(() => {
    interacted.current = true;
    setSweeping(false);
  }, []);

  const setFromClientX = useCallback((clientX: number) => {
    const el = stageRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    if (!rect.width) return;
    const next = ((clientX - rect.left) / rect.width) * 100;
    setPos(Math.min(MAX, Math.max(MIN, next)));
  }, []);

  const onPointerDown = (e: React.PointerEvent) => {
    stopSweep();
    setDragging(true);
    setTouched(true);
    (e.currentTarget as HTMLElement).setPointerCapture?.(e.pointerId);
    setFromClientX(e.clientX);
  };

  const onPointerMove = (e: React.PointerEvent) => {
    if (!dragging) return;
    setFromClientX(e.clientX);
  };

  const endDrag = () => setDragging(false);

  const onKeyDown = (e: React.KeyboardEvent) => {
    const step = e.shiftKey ? 10 : 2;
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      stopSweep();
      setTouched(true);
      setPos((p) => Math.max(MIN, p - step));
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      stopSweep();
      setTouched(true);
      setPos((p) => Math.min(MAX, p + step));
    } else if (e.key === "Home") {
      e.preventDefault();
      stopSweep();
      setTouched(true);
      setPos(MIN);
    } else if (e.key === "End") {
      e.preventDefault();
      stopSweep();
      setTouched(true);
      setPos(MAX);
    }
  };

  return (
    <div
      ref={stageRef}
      role="slider"
      tabIndex={0}
      aria-label={`${alt} — before and after comparison`}
      aria-valuemin={MIN}
      aria-valuemax={MAX}
      aria-valuenow={Math.round(pos)}
      aria-valuetext={`${Math.round(pos)}% before, ${100 - Math.round(pos)}% after`}
      onKeyDown={onKeyDown}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={endDrag}
      onPointerCancel={endDrag}
      className={`ba-stage relative h-full w-full select-none overflow-hidden outline-none ${
        sweeping ? "is-sweeping" : ""
      }`}
      style={{ touchAction: "pan-y", cursor: dragging ? "grabbing" : "ew-resize" }}
    >
      {/* BEFORE — base layer */}
      <img
        src={beforeSrc}
        alt={`${alt} — ${beforeLabel.toLowerCase()} design`}
        draggable={false}
        className={`absolute inset-0 h-full w-full object-cover object-top ${
          draftBefore ? "ba-draft" : ""
        }`}
      />
      {draftBefore && <div aria-hidden className="ba-grid pointer-events-none absolute inset-0" />}

      {/* AFTER — revealed from the divider to the right edge */}
      <div aria-hidden className="absolute inset-0" style={{ clipPath: `inset(0 0 0 ${pos}%)` }}>
        <img
          src={afterSrc}
          alt=""
          draggable={false}
          className="h-full w-full object-cover object-top"
        />
      </div>

      {/* Divider + handle */}
      <div
        aria-hidden
        className="ba-divider pointer-events-none absolute inset-y-0"
        style={{ left: `${pos}%` }}
      >
        <span className="ba-line" style={{ background: color, boxShadow: `0 0 18px ${color}` }} />
        <span
          className="ba-knob"
          style={{ borderColor: color, boxShadow: `0 0 24px -2px ${color}` }}
        >
          <ChevronLeft size={13} style={{ color }} />
          <ChevronRight size={13} style={{ color }} />
        </span>
      </div>

      {/* Corner labels */}
      <span className="ba-chip left-3 top-3">{beforeLabel}</span>
      <span
        className="ba-chip right-3 top-3"
        style={{ borderColor: `color-mix(in oklab, ${color} 55%, transparent)` }}
      >
        <span className="ba-dot" style={{ background: color, boxShadow: `0 0 8px ${color}` }} />
        {afterLabel}
      </span>

      {/* First-use hint */}
      {!touched && <span className="ba-hint">Drag to compare</span>}
    </div>
  );
}
