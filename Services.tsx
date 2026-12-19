import { useState } from "react";
import { Reveal } from "./Reveal";
import { Plus, Minus } from "lucide-react";

const SERVICES = [
  {
    n: "01",
    title: "GOHIGHLEVEL ADMINISTRATION",
    points: [
      "GHL account setup",
      "Sub-account management",
      "CRM configuration",
      "Pipeline setup",
      "Calendar integration",
      "Custom fields and tags",
    ],
  },
  {
    n: "02",
    title: "FUNNEL & WEBSITE DEVELOPMENT",
    points: [
      "Sales funnels",
      "Lead generation funnels",
      "Landing pages",
      "Business websites",
      "Appointment booking pages",
      "Responsive website development",
    ],
  },
  {
    n: "03",
    title: "WORKFLOW AUTOMATION",
    points: [
      "Email automation",
      "SMS automation",
      "Lead nurturing",
      "Follow-up sequences",
      "Appointment reminders",
      "Workflow triggers and actions",
    ],
  },
  {
    n: "04",
    title: "CRM & BUSINESS SYSTEMS",
    points: [
      "Contact management",
      "Opportunity pipelines",
      "Form integrations",
      "Lead capture",
      "Customer onboarding",
      "Third-party integrations",
    ],
  },
];

export function Services() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section id="services" className="relative mx-auto max-w-7xl px-6 py-28">
      <Reveal className="flex items-center gap-4 text-xs uppercase tracking-[0.4em] text-muted-foreground">
        <span className="font-mono" style={{ color: "var(--color-accent)" }}>
          / 04
        </span>
        Services
      </Reveal>
      <Reveal
        delay={0.1}
        className="mt-6 font-display text-5xl leading-[0.95] text-foreground md:text-7xl"
      >
        WHAT I CAN <span style={{ color: "var(--color-accent)" }}>BUILD.</span>
      </Reveal>

      <div className="mt-12 grid gap-4">
        {SERVICES.map((s, i) => {
          const isOpen = open === i;
          return (
            <Reveal key={s.n} delay={i * 0.05} tilt={5}>
              <div
                className="cine-card cine-sweep group cursor-pointer rounded-2xl border border-border bg-surface px-5 py-5 md:px-6 md:py-6"
                onClick={() => setOpen(isOpen ? null : i)}
              >
                <div className="flex items-center gap-3 sm:gap-6">
                  <span
                    className="font-mono text-xs sm:text-sm"
                    style={{ color: "var(--color-accent)" }}
                  >
                    {s.n}
                  </span>
                  <h3 className="flex-1 font-display text-xl tracking-[0.02em] text-foreground transition-colors group-hover:text-foreground sm:text-2xl sm:tracking-[0.04em] md:text-4xl">
                    {s.title}
                  </h3>
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-border text-foreground transition-colors sm:h-11 sm:w-11">
                    {isOpen ? <Minus size={16} /> : <Plus size={18} />}
                  </span>
                </div>
                <div
                  className="grid transition-all duration-500 ease-out"
                  style={{
                    gridTemplateRows: isOpen ? "1fr" : "0fr",
                    opacity: isOpen ? 1 : 0,
                  }}
                >
                  <div className="overflow-hidden">
                    <ul className="grid gap-3 pb-4 pt-6 sm:grid-cols-2 lg:grid-cols-3">
                      {s.points.map((p) => (
                        <li
                          key={p}
                          className="flex items-center gap-3 text-sm text-muted-foreground"
                        >
                          <span
                            className="h-1.5 w-1.5 rounded-full"
                            style={{ background: "var(--color-accent)" }}
                          />
                          {p}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
