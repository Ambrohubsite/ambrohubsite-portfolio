import { useEffect, useState } from "react";
import { ArrowRight } from "lucide-react";
import { BRAND } from "./brand";

type Props = { onEnter: () => void };

/**
 * Cinematic opening. Animation runs on timers; no audio.
 */
export function CinematicIntro({ onEnter }: Props) {
  const [phase, setPhase] = useState(0); // 0 idle, 1 logo, 2 title, 3 tagline, 4 CTA
  const [leaving, setLeaving] = useState(false);

  useEffect(() => {
    const timers = [200, 900, 1700, 2500].map((ms, i) =>
      window.setTimeout(() => setPhase(i + 1), ms),
    );
    // Auto-enter the portfolio after the full intro sequence completes,
    // so visitors don't need to click the button to proceed.
    const autoEnter = window.setTimeout(() => enter(), 6000);
    timers.push(autoEnter);
    return () => timers.forEach((t) => window.clearTimeout(t));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function enter() {
    if (leaving) return;
    setLeaving(true);
    window.setTimeout(onEnter, 800);
  }

  return (
    <div
      role="dialog"
      aria-label="Introduction"
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center overflow-hidden bg-background"
      style={{
        opacity: leaving ? 0 : 1,
        transform: leaving ? "scale(1.06)" : "scale(1)",
        transition: "opacity 0.8s ease, transform 0.8s cubic-bezier(0.22,1,0.36,1)",
      }}
    >
      <div
        className="pointer-events-none absolute h-[70vw] w-[70vw] rounded-full blur-[120px]"
        style={{
          background: "radial-gradient(circle, var(--color-accent-glow), transparent 70%)",
          animation: "glow-pulse 4s ease-in-out infinite",
        }}
      />

      {/* Brand Logo with cinematic scale & electric glow */}
      <div
        className="relative flex flex-col items-center"
        style={{
          opacity: phase >= 1 ? 1 : 0,
          transform: phase >= 1 ? "scale(1)" : "scale(0.75)",
          transition:
            "opacity 1s cubic-bezier(0.16, 1, 0.3, 1), transform 1.2s cubic-bezier(0.16, 1, 0.3, 1)",
        }}
      >
        <div className="relative group">
          {/* Subtle cyan & gold ambient light burst matching the crown & neon A */}
          <div
            className="absolute -inset-6 rounded-3xl blur-2xl opacity-70 transition-opacity"
            style={{
              background:
                "radial-gradient(circle, rgba(0,229,255,0.45) 0%, rgba(245,158,11,0.2) 65%, transparent 80%)",
            }}
          />

          {/* 3D lightning field around the logo */}
          <div className="lightning-stage">
            <div className="lightning-core" />
            {[
              { ring: "lightning-ring--a", bolts: 8, delay: 0 },
              { ring: "lightning-ring--b", bolts: 6, delay: 1.2 },
              { ring: "lightning-ring--c", bolts: 5, delay: 0.6 },
            ].map((layer, li) => (
              <div key={li} className={`lightning-ring ${layer.ring}`}>
                {[...Array(layer.bolts)].map((_, bi) => {
                  const angle = (360 / layer.bolts) * bi;
                  return (
                    <span
                      key={bi}
                      className="lightning-bolt"
                      style={{
                        transform: `translate(-50%, 0) rotate(${angle}deg)`,
                        animationDelay: `${layer.delay + bi * 0.18}s`,
                        height: `${48 + (bi % 3) * 8}%`,
                      }}
                    />
                  );
                })}
              </div>
            ))}
          </div>

          <div className="relative overflow-hidden rounded-2xl border border-cyan-400/30 bg-card/70 p-2.5 shadow-[0_0_45px_rgba(0,229,255,0.35)] backdrop-blur-md">
            <img
              src={BRAND.logoUrl}
              alt="AMBROHUB Logo"
              className="h-28 w-28 object-contain sm:h-36 sm:w-36 md:h-44 md:w-44 rounded-xl transition-transform duration-700 group-hover:scale-105"
            />
          </div>
        </div>
      </div>

      <h1
        className="mt-8 max-w-6xl px-6 text-center font-display text-[16vw] leading-[0.88] tracking-[0.06em] md:text-[11vw] lg:text-[9vw]"
        style={{
          opacity: phase >= 2 ? 1 : 0,
          transform: phase >= 2 ? "scale(1)" : "scale(0.6)",
          transformOrigin: "center center",
          transition:
            "opacity 1.1s cubic-bezier(0.16, 1, 0.3, 1), transform 1.3s cubic-bezier(0.16, 1, 0.3, 1)",
        }}
      >
        <span
          className="bg-linear-to-r from-cyan-300 via-sky-300 to-cyan-400 bg-clip-text text-transparent"
          style={{
            filter: "drop-shadow(0 0 35px rgba(0, 229, 255, 0.45))",
          }}
        >
          AMBRO
          <span
            style={{
              backgroundImage: "linear-gradient(135deg, var(--crown), var(--crown-deep))",
              WebkitBackgroundClip: "text",
              backgroundClip: "text",
              color: "transparent",
              filter: "drop-shadow(0 0 28px var(--crown-glow))",
            }}
          >
            HUB
          </span>
        </span>
      </h1>

      <p
        className="mx-auto mt-6 max-w-2xl px-6 text-center text-xs uppercase leading-relaxed tracking-[0.2em] text-muted-foreground md:text-sm"
        style={{
          opacity: phase >= 3 ? 1 : 0,
          transform: phase >= 3 ? "translateY(0)" : "translateY(0.6em)",
          transition: "opacity 0.8s ease 0.2s, transform 0.8s cubic-bezier(0.22,1,0.36,1) 0.2s",
        }}
      >
        {BRAND.tagline}
      </p>

      <button
        onClick={enter}
        className="group relative mt-12 flex items-center gap-3 overflow-hidden rounded-full border border-cyan-400/60 bg-transparent px-9 py-4 text-sm font-semibold uppercase tracking-[0.25em] text-cyan-200 transition-transform hover:scale-[1.04]"
        style={{
          opacity: phase >= 4 ? 1 : 0,
          transform: phase >= 4 ? "translateY(0)" : "translateY(1em)",
          transition: "opacity 0.8s ease, transform 0.8s cubic-bezier(0.22,1,0.36,1)",
          pointerEvents: phase >= 4 ? "auto" : "none",
          boxShadow: "0 0 22px rgba(0,229,255,0.35), inset 0 0 14px rgba(0,229,255,0.18)",
        }}
      >
        <span
          aria-hidden
          className="absolute inset-0 -z-10 bg-gradient-to-r from-cyan-500/15 via-sky-400/5 to-cyan-500/15 opacity-70"
        />
        <span
          aria-hidden
          className="absolute inset-0 -z-20 animate-pulse"
          style={{
            background:
              "radial-gradient(circle at 50% 120%, rgba(0,229,255,0.35), transparent 70%)",
          }}
        />
        Enter Portfolio
        <ArrowRight
          size={18}
          className="transition-transform group-hover:translate-x-1"
          style={{ color: "var(--color-accent)" }}
        />
      </button>
    </div>
  );
}
