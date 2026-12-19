import { useState } from "react";
import { ArrowRight, RotateCcw } from "lucide-react";
import { Reveal } from "./Reveal";
import { QUIZ } from "./data";

export type FunnelAnswers = Record<string, string>;

type Props = {
  answers: FunnelAnswers;
  onAnswer: (key: string, value: string) => void;
  onReset: () => void;
};

const RECOMMENDATIONS: Record<string, { service: string; summary: string }> = {
  "A new website": {
    service: "Funnel & Website Development",
    summary:
      "A conversion-focused website built around your offer, with booking and lead capture included.",
  },
  "A sales funnel": {
    service: "Funnel & Website Development",
    summary:
      "A sales funnel that moves visitors from interest to purchase through a guided offer sequence.",
  },
  "Lead generation": {
    service: "Lead Generation Funnels + Workflow Automation",
    summary: "A lead capture funnel paired with automated follow-up so every opt-in is nurtured.",
  },
  "Workflow automation": {
    service: "Workflow Automation",
    summary: "Connected workflows for email, SMS, reminders, and follow-up that cut manual work.",
  },
  "Complete platform setup": {
    service: "GoHighLevel Administration",
    summary: "End-to-end setup of sub-accounts, CRM, pipelines, calendars, and automation.",
  },
};

export function FunnelFinder({ answers, onAnswer, onReset }: Props) {
  const allAnswered = QUIZ.every((q) => answers[q.key]);
  const [step, setStep] = useState(() => (allAnswered ? QUIZ.length : 0));
  const done = step >= QUIZ.length;
  const current = QUIZ[step];

  function choose(value: string) {
    if (!current) return;
    onAnswer(current.key, value);
    setStep((s) => s + 1);
  }

  function restart() {
    onReset();
    setStep(0);
  }

  const firstQuestion = QUIZ[0];
  const recommendation =
    done && firstQuestion ? (RECOMMENDATIONS[answers[firstQuestion.key] ?? ""] ?? null) : null;

  return (
    <section id="finder" className="relative mx-auto max-w-7xl px-6 py-28">
      <Reveal className="flex items-center gap-4 text-xs uppercase tracking-[0.4em] text-muted-foreground">
        <span className="font-mono" style={{ color: "var(--color-accent)" }}>
          / 06
        </span>
        Funnel Finder
      </Reveal>
      <Reveal
        delay={0.1}
        className="mt-6 max-w-3xl font-display text-5xl leading-[0.95] text-foreground md:text-7xl"
      >
        FIND YOUR <span style={{ color: "var(--color-accent)" }}>FUNNEL.</span>
      </Reveal>
      <Reveal delay={0.15} className="mt-4 max-w-xl text-muted-foreground">
        Answer four quick questions and get a tailored recommendation.
      </Reveal>

      <div className="mt-12 overflow-hidden rounded-3xl border border-border bg-surface p-6 md:p-10">
        {/* progress */}
        <div className="mb-8 flex items-center gap-3">
          {QUIZ.map((q, i) => (
            <div
              key={q.key}
              className="h-1 flex-1 rounded-full transition-colors duration-500"
              style={{
                background: i < step || done ? "var(--color-accent)" : "var(--color-border)",
              }}
            />
          ))}
        </div>

        {!done && current && (
          <div key={step} className="animate-in fade-in slide-in-from-bottom-4 duration-500">
            <p className="font-mono text-xs uppercase tracking-[0.3em] text-muted-foreground">
              Question {step + 1} of {QUIZ.length}
            </p>
            <h3 className="mt-3 font-display text-2xl tracking-[0.02em] text-foreground sm:text-3xl sm:tracking-[0.04em] md:text-4xl">
              {current.question}
            </h3>
            <div className="mt-8 grid gap-3 md:grid-cols-2">
              {current.options.map((opt) => {
                const selected = answers[current.key] === opt;
                return (
                  <button
                    key={opt}
                    onClick={() => choose(opt)}
                    aria-pressed={selected}
                    className="group flex items-center justify-between rounded-xl border border-border bg-background/40 px-5 py-4 text-left text-foreground transition-all hover:-translate-y-0.5 hover:border-foreground/40"
                  >
                    <span>{opt}</span>
                    <ArrowRight
                      size={16}
                      className="opacity-0 transition-opacity group-hover:opacity-100"
                      style={{ color: "var(--color-accent)" }}
                    />
                  </button>
                );
              })}
            </div>
            {step > 0 && (
              <button
                onClick={() => setStep((s) => s - 1)}
                className="mt-8 text-xs uppercase tracking-[0.2em] text-muted-foreground transition-colors hover:text-foreground"
              >
                ← Back
              </button>
            )}
          </div>
        )}

        {done && recommendation && (
          <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
            <p className="font-mono text-xs uppercase tracking-[0.3em] text-muted-foreground">
              Your recommendation
            </p>
            <h3 className="mt-3 font-display text-2xl tracking-[0.02em] text-foreground sm:text-3xl sm:tracking-[0.04em] md:text-5xl">
              {recommendation.service}
            </h3>
            <p className="mt-4 max-w-2xl text-sm text-muted-foreground sm:text-base">
              {recommendation.summary}
            </p>

            <ul className="mt-8 grid gap-3 md:grid-cols-2">
              {QUIZ.map((q) => (
                <li key={q.key} className="rounded-xl border border-border bg-background/40 p-4">
                  <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">
                    {q.question}
                  </p>
                  <p className="mt-2 text-foreground">{answers[q.key]}</p>
                </li>
              ))}
            </ul>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-full bg-foreground px-6 py-3 text-sm font-semibold uppercase tracking-[0.18em] text-background transition-transform hover:scale-[1.03]"
              >
                Contact Me <ArrowRight size={16} />
              </a>
              <button
                onClick={restart}
                className="inline-flex items-center gap-2 rounded-full border border-border px-6 py-3 text-sm uppercase tracking-[0.18em] text-muted-foreground transition-colors hover:text-foreground"
              >
                <RotateCcw size={14} /> Start over
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
