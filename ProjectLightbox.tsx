import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, ChevronRight, ExternalLink, X } from "lucide-react";
import { BeforeAfterSlider } from "./BeforeAfterSlider";
import { type CarouselCard } from "./data";

/**
 * Full-screen project preview: before/after comparison, full screenshot,
 * project thumbnail strip, build breakdown and the live-preview link.
 */
export function ProjectLightbox({
  card,
  cards,
  activeIndex,
  onSelect,
  onClose,
  onPrev,
  onNext,
  onSeeAutomation,
}: {
  card: CarouselCard;
  cards: CarouselCard[];
  activeIndex: number;
  onSelect: (index: number) => void;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
  onSeeAutomation: (id: string) => void;
}) {
  // "compare" shows the before/after slider, "full" shows the untouched shot.
  const [mode, setMode] = useState<"compare" | "full">("compare");

  // Keep the active thumbnail in view as the visitor jumps between projects.
  const stripRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = stripRef.current?.querySelector<HTMLElement>('[data-active="true"]');
    el?.scrollIntoView({ block: "nearest", inline: "center", behavior: "smooth" });
  }, [activeIndex]);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${card.title} full project`}
      className="cover-modal-backdrop fixed inset-0 z-[120] flex items-center justify-center overflow-y-auto bg-black/90 p-4 backdrop-blur-xl sm:p-8"
      onClick={onClose}
    >
      <button
        type="button"
        onClick={onClose}
        aria-label="Close preview"
        className="absolute right-4 top-4 z-10 flex h-12 w-12 items-center justify-center rounded-full border border-border bg-background/80 text-foreground backdrop-blur-md transition hover:border-accent"
      >
        <X size={18} />
      </button>

      <div
        className="cover-modal-panel relative w-full max-w-5xl rounded-3xl border border-border bg-surface/95 shadow-2xl"
        style={{ "--cover-color": card.color } as React.CSSProperties}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="grid max-h-[86vh] overflow-y-auto md:grid-cols-2">
          {/* Image stage — before/after comparison or the full screenshot */}
          <div className="relative flex flex-col bg-black/70">
            <div className="flex flex-wrap items-center gap-2 border-b border-border/60 bg-background/70 px-3 py-2.5 backdrop-blur-md">
              <button
                type="button"
                onClick={() => setMode("compare")}
                aria-pressed={mode === "compare"}
                className={`cover-chip rounded-full px-3.5 py-1.5 text-[10px] font-semibold uppercase tracking-[0.18em] ${
                  mode === "compare" ? "is-active text-foreground" : "text-muted-foreground"
                }`}
              >
                Before / After
              </button>
              <button
                type="button"
                onClick={() => setMode("full")}
                aria-pressed={mode === "full"}
                className={`cover-chip rounded-full px-3.5 py-1.5 text-[10px] font-semibold uppercase tracking-[0.18em] ${
                  mode === "full" ? "is-active text-foreground" : "text-muted-foreground"
                }`}
              >
                Full view
              </button>
              <a
                href={card.image}
                target="_blank"
                rel="noreferrer"
                className="ml-auto text-[10px] font-semibold uppercase tracking-[0.18em] text-muted-foreground transition hover:text-foreground"
              >
                Open full size
              </a>
            </div>

            <div className="relative h-[42vh] md:h-[68vh]">
              {mode === "compare" ? (
                <BeforeAfterSlider
                  beforeSrc={card.beforeImage ?? card.image}
                  afterSrc={card.image}
                  alt={card.alt}
                  color={card.color}
                  draftBefore={!card.beforeImage}
                />
              ) : (
                <img
                  src={card.image}
                  alt={card.alt}
                  className="h-full w-full object-contain object-top"
                  draggable={false}
                />
              )}
            </div>

            {/* Thumbnail strip — jump straight to any project */}
            <div className="border-t border-border/60 bg-background/70 px-3 py-3 backdrop-blur-md">
              <div
                ref={stripRef}
                role="tablist"
                aria-label="All projects"
                className="cover-thumb-strip flex items-center gap-2 overflow-x-auto"
              >
                {cards.map((c, i) => {
                  const on = i === activeIndex;
                  return (
                    <button
                      key={c.id}
                      type="button"
                      role="tab"
                      aria-selected={on}
                      aria-label={`Preview ${c.title}`}
                      title={c.title}
                      data-active={on ? "true" : "false"}
                      onClick={() => onSelect(i)}
                      className={`cover-thumb shrink-0 ${on ? "is-active" : ""}`}
                      style={{ "--cover-color": c.color } as React.CSSProperties}
                    >
                      <img
                        src={c.image}
                        alt=""
                        loading="lazy"
                        draggable={false}
                        className="h-full w-full object-cover object-top"
                      />
                      <span className="cover-thumb-index">{String(i + 1).padStart(2, "0")}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Detail */}
          <div className="flex flex-col gap-5 p-6 sm:p-8">
            <div>
              <p
                className="text-[11px] font-semibold uppercase tracking-[0.2em]"
                style={{ color: card.color }}
              >
                {card.tag}
              </p>
              <h3 className="mt-2 font-display text-3xl tracking-[0.02em] text-foreground sm:text-4xl">
                {card.title}
              </h3>
            </div>

            <p className="text-sm leading-relaxed text-muted-foreground">{card.overview}</p>

            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">
                My role
              </p>
              <p className="mt-1 text-sm text-foreground">{card.role}</p>
            </div>

            <div className="rounded-2xl border border-border bg-surface-2/60 p-4">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">
                What I built
              </p>
              <div className="mt-3 grid gap-3 sm:grid-cols-2">
                {card.built.map((b) => (
                  <div key={b.label}>
                    <p className="text-xs font-bold text-foreground">{b.label}</p>
                    <ul className="mt-1 space-y-1">
                      {b.items.map((it) => (
                        <li
                          key={it}
                          className="flex items-start gap-2 text-xs text-muted-foreground"
                        >
                          <span
                            className="mt-1 h-1 w-1 shrink-0 rounded-full"
                            style={{ background: card.color }}
                          />
                          {it}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex items-center justify-between rounded-xl border border-border px-4 py-3">
              <span className="text-xs uppercase tracking-[0.18em] text-muted-foreground">
                Result
              </span>
              <span
                className="font-display text-xl tracking-wide"
                style={{ color: card.color, textShadow: `0 0 14px ${card.color}` }}
              >
                {card.result}
              </span>
            </div>

            <div className="mt-auto flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => onSeeAutomation(card.automationId)}
                className="inline-flex items-center gap-2 rounded-full border px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.18em] text-foreground transition"
                style={{
                  borderColor: `color-mix(in oklab, ${card.color} 55%, transparent)`,
                  boxShadow: `0 0 0 -6px ${card.color}`,
                }}
              >
                See the automation
                <ChevronRight size={15} style={{ color: card.color }} />
              </button>
              {card.url && (
                <a
                  href={card.url}
                  target="_blank"
                  rel="noreferrer noopener"
                  aria-label={`Open the live preview of ${card.title} in a new tab`}
                  className="cover-live inline-flex items-center gap-2 rounded-full border px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.18em] text-foreground transition"
                  style={{
                    borderColor: `color-mix(in oklab, ${card.color} 55%, transparent)`,
                    background: `color-mix(in oklab, ${card.color} 12%, transparent)`,
                  }}
                >
                  Live preview
                  <ExternalLink size={14} style={{ color: card.color }} />
                </a>
              )}
              <div className="ml-auto flex gap-2">
                <button
                  type="button"
                  onClick={onPrev}
                  aria-label="Previous project"
                  className="cover-nav flex h-10 w-10 items-center justify-center rounded-full border border-border bg-surface text-foreground"
                >
                  <ArrowLeft size={16} />
                </button>
                <button
                  type="button"
                  onClick={onNext}
                  aria-label="Next project"
                  className="cover-nav flex h-10 w-10 items-center justify-center rounded-full border border-border bg-surface text-foreground"
                >
                  <ArrowRight size={16} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
