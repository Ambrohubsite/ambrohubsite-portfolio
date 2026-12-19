import { Menu } from "lucide-react";
import { BRAND } from "./brand";
import { BrandName } from "./BrandName";

const LINKS = [
  { href: "#work", label: "Work" },
  { href: "#services", label: "Services" },
  { href: "#process", label: "Process" },
  { href: "#about", label: "About" },
  { href: "#contact", label: "Contact" },
];

export function Header() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-border/60 bg-background/60 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-6 py-4">
        <a href="#top" className="flex items-center gap-3">
          <span className="header-logo-stage relative inline-flex">
            <span
              aria-hidden
              className="header-logo-halo pointer-events-none absolute -inset-1 rounded-xl"
            />
            <img
              src={BRAND.logoUrl}
              alt={BRAND.name}
              className="header-logo-frame relative h-9 w-9 rounded-lg object-contain border border-cyan-400/30 bg-card/60 shadow-[0_0_12px_rgba(0,229,255,0.35)]"
            />
          </span>
          <BrandName className="hidden font-display text-xl tracking-[0.15em] text-foreground sm:block" />
        </a>

        <nav aria-label="Primary" className="hidden items-center gap-7 md:flex">
          {LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-xs uppercase tracking-[0.2em] text-muted-foreground transition-colors hover:text-foreground"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href="#contact"
            className="cta-electric group relative inline-flex items-center gap-2 overflow-hidden rounded-full border border-cyan-400/40 bg-cyan-400/10 px-5 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-cyan-300 transition-all hover:scale-[1.03] hover:border-cyan-400 hover:text-white"
          >
            <span
              aria-hidden
              className="cta-electric-glow pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
            />
            <span className="relative">Let's talk</span>
          </a>
          <details className="group relative md:hidden">
            <summary
              aria-label="Open menu"
              className="flex h-9 w-9 cursor-pointer list-none items-center justify-center rounded-full border border-border text-foreground"
            >
              <Menu size={16} />
            </summary>
            <div className="absolute right-0 top-12 flex w-44 flex-col rounded-2xl border border-border bg-card p-2 shadow-2xl">
              {LINKS.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  className="rounded-xl px-4 py-3 text-xs uppercase tracking-[0.2em] text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
                >
                  {l.label}
                </a>
              ))}
            </div>
          </details>
        </div>
      </div>
    </header>
  );
}
