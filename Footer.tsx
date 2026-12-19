import { RotateCcw } from "lucide-react";
import { BRAND, CONTACT } from "./brand";
import { BrandName } from "./BrandName";

const NAV = [
  { href: "#work", label: "Work" },
  { href: "#services", label: "Services" },
  { href: "#process", label: "Process" },
  { href: "#about", label: "About" },
  { href: "#contact", label: "Contact" },
];

export function Footer({ onReplayIntro }: { onReplayIntro: () => void }) {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-border">
      <div className="mx-auto grid max-w-7xl gap-12 px-6 py-16 md:grid-cols-3">
        <div>
          <div className="flex items-center gap-3">
            <img
              src={BRAND.logoUrl}
              alt={BRAND.name}
              className="h-10 w-10 rounded-lg object-contain border border-cyan-400/30 bg-card/60 shadow-[0_0_12px_rgba(0,229,255,0.35)]"
            />
            <BrandName className="font-display text-2xl tracking-[0.15em] text-foreground" />
          </div>
          <p className="mt-6 max-w-sm text-sm leading-relaxed text-muted-foreground">
            GoHighLevel specialist building funnels, websites, and automated systems that help
            businesses attract, engage, and convert customers.
          </p>
        </div>

        <nav aria-label="Footer" className="grid grid-cols-2 gap-4 text-sm">
          {NAV.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-muted-foreground transition-colors hover:text-foreground"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="flex flex-col gap-4 text-sm">
          {CONTACT.email && (
            <a href={`mailto:${CONTACT.email}`} className="text-foreground hover:text-primary">
              {CONTACT.email}
            </a>
          )}
          <p className="text-muted-foreground">{BRAND.location} · Working worldwide</p>
          <div className="flex flex-wrap gap-4">
            {CONTACT.linkedin && (
              <a
                href={CONTACT.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-foreground"
              >
                LinkedIn
              </a>
            )}
            {CONTACT.facebook && (
              <a
                href={CONTACT.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-foreground"
              >
                Facebook
              </a>
            )}
          </div>
          <button
            onClick={onReplayIntro}
            className="mt-2 inline-flex w-fit items-center gap-2 rounded-full border border-border px-4 py-2 text-xs uppercase tracking-[0.2em] text-muted-foreground transition-colors hover:text-foreground"
          >
            <RotateCcw size={14} /> Replay Intro
          </button>
        </div>
      </div>
      <div className="border-t border-border">
        <p className="mx-auto max-w-7xl px-6 py-6 text-xs text-muted-foreground">
          © {year} {BRAND.name}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
