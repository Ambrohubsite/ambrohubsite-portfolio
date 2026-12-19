import { useState, type ReactNode } from "react";
import { ArrowRight, CalendarDays } from "lucide-react";
import { Reveal } from "./Reveal";

type Props = { children: ReactNode };

/**
 * Cinematic door reveal. The CTA headline sits on two door panels; pressing
 * either button slides the doors apart and expands the contact/booking area
 * beneath it, then scrolls there.
 */
export function FinalCTA({ children }: Props) {
  const [open, setOpen] = useState(false);

  function openDoors(target: string) {
    setOpen(true);
    window.setTimeout(() => {
      document.getElementById(target)?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 700);
  }

  const doorBase =
    "absolute inset-y-0 w-1/2 bg-surface-2 transition-transform duration-[1100ms] ease-[cubic-bezier(0.77,0,0.18,1)] will-change-transform";

  return (
    <section id="cta" className="relative overflow-hidden border-t border-border">
      {/* Compact CTA block — the doors cover only this area */}
      <div className="relative">
        <div
          className="relative z-30 px-6 py-14 transition-opacity duration-500 sm:py-16"
          style={{ opacity: open ? 0 : 1, pointerEvents: open ? "none" : "auto" }}
        >
          <Reveal className="mx-auto max-w-4xl text-center">
            <p className="text-xs uppercase tracking-[0.4em] text-muted-foreground">Let's build</p>
            <h2 className="mt-4 font-display text-4xl leading-[0.9] text-foreground sm:text-6xl md:text-7xl">
              READY TO BUILD SOMETHING{" "}
              <span style={{ color: "var(--color-accent)" }}>THAT WORKS?</span>
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-muted-foreground">
              Let's create a professional website, high-converting funnel, or automated system that
              helps your business move forward.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <button
                onClick={() => openDoors("contact")}
                className="group inline-flex items-center gap-2 rounded-full bg-foreground px-7 py-4 text-sm font-semibold uppercase tracking-[0.18em] text-background transition-transform hover:scale-[1.03]"
              >
                Start a Project
                <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
              </button>
              <button
                onClick={() => openDoors("booking")}
                className="inline-flex items-center gap-2 rounded-full border border-foreground/30 px-7 py-4 text-sm font-semibold uppercase tracking-[0.18em] text-foreground transition-colors hover:border-foreground"
              >
                <CalendarDays size={16} style={{ color: "var(--color-accent)" }} />
                Book a Discovery Call
              </button>
            </div>
          </Reveal>
        </div>

        {/* Doors */}
        <div
          className="absolute inset-0 z-20"
          aria-hidden={open}
          style={{ pointerEvents: open ? "none" : "auto" }}
        >
          <div
            className={`${doorBase} left-0 border-r border-border`}
            style={{ transform: open ? "translateX(-101%)" : "translateX(0)" }}
          >
            <div
              className="absolute inset-0 opacity-50"
              style={{
                background:
                  "repeating-linear-gradient(90deg, transparent 0 60px, var(--color-edge) 60px 61px)",
              }}
            />
          </div>
          <div
            className={`${doorBase} right-0 border-l border-border`}
            style={{ transform: open ? "translateX(101%)" : "translateX(0)" }}
          >
            <div
              className="absolute inset-0 opacity-50"
              style={{
                background:
                  "repeating-linear-gradient(90deg, transparent 0 60px, var(--color-edge) 60px 61px)",
              }}
            />
          </div>
        </div>
      </div>

      {/* Contact / booking area — collapsed until the doors open */}
      <div
        className="grid transition-[grid-template-rows,visibility] duration-[1100ms] ease-[cubic-bezier(0.77,0,0.18,1)]"
        style={{
          gridTemplateRows: open ? "1fr" : "0fr",
          visibility: open ? "visible" : "hidden",
        }}
        aria-hidden={!open}
      >
        <div className="overflow-hidden">
          <div className="px-6 pb-16 pt-2">
            <div className="mx-auto max-w-7xl">{children}</div>
          </div>
        </div>
      </div>
    </section>
  );
}
