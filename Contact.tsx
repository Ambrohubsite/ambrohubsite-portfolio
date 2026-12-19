import { useState, type FormEvent } from "react";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { Reveal } from "./Reveal";
import { toast } from "sonner";
import type { FunnelAnswers } from "./FunnelFinder";

/* ---- Form tracking (Connect to CRM) ----
 * trackingId/locationId/projectId are the connection values for this project.
 * Standard fields use standard CRM keys; non-standard fields use the custom
 * field ids registered via the form-tracking integration.
 */
const TRACKING_ID = "tk_50b8de55f10d414392b9d2f1d9b4ad43";
const LOCATION_ID = "GUcPA6CTNHlitaJj78ft";
const PROJECT_ID = "1796743835668928173";
const CF_PROJECT_TYPE = "uwuAXwGXVMr6qvQXfGo2";
const CF_TIMELINE = "mZkNNKUDpt5ovIlk0aZ0";
const CF_FUNNEL_ANSWERS = "NyBKR2MBcPA0HhG6BxAt";

type StandardTrackingFieldKey = string;
type RegisteredCustomFieldId = string;
type TrackingCustomField = { value?: unknown; label: string };

const getTrackingSessionId = () => {
  try {
    const sid = document.cookie.match(/(?:^|;\s*)__vibe_sid=([0-9a-f-]{36})(?:;|$)/)?.[1];
    if (sid) return sid;
  } catch {
    /* sandboxed iframe — fall through to a fresh id */
  }
  return crypto.randomUUID();
};

function postTrackingEvent(
  trackingPayload: Record<string, unknown> & {
    formData: Record<StandardTrackingFieldKey, unknown>;
    formLabels: Record<StandardTrackingFieldKey, string>;
  },
  options: {
    customFields?: Record<RegisteredCustomFieldId, TrackingCustomField>;
  } = {},
) {
  const { customFields = {} } = options;
  const eventPayload = {
    ...trackingPayload,
    formData: { ...trackingPayload.formData },
    formLabels: { ...trackingPayload.formLabels },
  };
  const body = new FormData();

  for (const [key, field] of Object.entries(customFields)) {
    if (field.value === undefined || field.value === "") continue;
    eventPayload.formData[key] = field.value;
    eventPayload.formLabels[key] = field.label;
  }

  for (const key of Object.keys(eventPayload.formData)) {
    eventPayload.formLabels[key] ||= key;
  }

  body.append("event", JSON.stringify(eventPayload));

  fetch("https://backend.leadconnectorhq.com/external-tracking/events", {
    method: "POST",
    headers: { version: "2021-07-28" },
    body,
  }).catch(() => {});
}

const PROJECT_TYPES = [
  "A new website",
  "A sales funnel",
  "Lead generation",
  "Workflow automation",
  "Complete platform setup",
];

const TIMELINES = ["Immediately", "Within 30 days", "Within 60 days", "Just exploring"];

type Props = { funnelAnswers: FunnelAnswers };

export function Contact({ funnelAnswers }: Props) {
  const [sent, setSent] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  function validate(form: HTMLFormElement) {
    const next: Record<string, string> = {};
    const data = new FormData(form);
    const email = String(data.get("email") || "").trim();
    const first = String(data.get("first_name") || "").trim();
    if (!first) next["first_name"] = "Please enter your first name.";
    if (!email) next["email"] = "Please enter your email.";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
      next["email"] = "Please enter a valid email.";
    setErrors(next);
    return Object.keys(next).length === 0;
  }

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    if (!validate(form)) return;
    setSubmitting(true);
    const data = new FormData(form);
    const firstName = String(data.get("first_name") || "").trim();
    const lastName = String(data.get("last_name") || "").trim();
    const email = String(data.get("email") || "").trim();
    const phone = String(data.get("phone") || "").trim();
    const projectType = String(data.get("project_type") || "").trim();
    const timeline = String(data.get("timeline") || "").trim();
    const message = String(data.get("calendar_notes") || "").trim();

    const funnelSummary = Object.entries(funnelAnswers)
      .map(([k, v]) => `${k}: ${v}`)
      .join(" | ");

    const trackingPayload = {
      type: "external_form_submission",
      timestamp: Date.now(),
      formId: "contact-form",
      formData: {
        first_name: firstName,
        last_name: lastName,
        email,
        ...(phone ? { phone } : {}),
        calendar_notes: message,
      },
      formLabels: {
        first_name: "First name",
        last_name: "Last name",
        email: "Email",
        ...(phone ? { phone: "Phone" } : {}),
        calendar_notes: "Message",
      },
      url: window.location.href,
      title: document.title,
      path: window.location.pathname,
      userAgent: navigator.userAgent,
      trackingId: TRACKING_ID,
      locationId: LOCATION_ID,
      projectId: PROJECT_ID,
      sessionId: getTrackingSessionId(),
      properties: {
        deviceType: /Mobile|Android|iPhone/i.test(navigator.userAgent) ? "mobile" : "desktop",
        source: "ai_studio",
        projectId: PROJECT_ID,
        formName: "Contact Form",
      },
    };

    postTrackingEvent(trackingPayload, {
      customFields: {
        [CF_PROJECT_TYPE]: { value: projectType, label: "Project Type" },
        [CF_TIMELINE]: { value: timeline, label: "Timeline" },
        [CF_FUNNEL_ANSWERS]: {
          value: funnelSummary,
          label: "Funnel Finder Answers",
        },
      },
    });

    setSubmitting(false);
    setSent(true);
    toast.success("Thanks — your inquiry was sent.");
    form.reset();
  }

  const fieldCls = (name: string) =>
    `w-full rounded-xl border bg-background/60 px-4 py-3.5 text-base font-medium text-foreground placeholder:text-muted-foreground/70 outline-none transition-colors focus:border-accent ${
      errors[name] ? "border-destructive" : "border-border"
    }`;

  return (
    <section id="contact" className="relative mx-auto max-w-7xl px-6 py-28">
      <Reveal className="flex items-center gap-4 text-xs uppercase tracking-[0.4em] text-muted-foreground">
        <span className="font-mono" style={{ color: "var(--color-accent)" }}>
          / 08
        </span>
        Contact
      </Reveal>
      <Reveal
        delay={0.1}
        className="mt-6 max-w-3xl font-display text-5xl leading-[0.95] text-foreground md:text-7xl"
      >
        LET'S BUILD SOMETHING <span style={{ color: "var(--color-accent)" }}>TOGETHER.</span>
      </Reveal>
      <Reveal delay={0.15} className="mt-5 max-w-xl text-lg leading-[1.7] text-foreground/80">
        Tell me about your project. I'll reply within one business day with a clear next step.
      </Reveal>

      <Reveal delay={0.2} className="mt-12">
        {sent ? (
          <div className="rounded-3xl border border-border bg-surface p-10 text-center">
            <CheckCircle2 size={40} className="mx-auto" style={{ color: "var(--color-accent)" }} />
            <h3 className="mt-6 font-display text-3xl tracking-[0.04em] text-foreground">
              Your inquiry is in.
            </h3>
            <p className="mx-auto mt-3 max-w-md text-base text-foreground/80">
              Thanks for reaching out. I'll review your details and get back to you shortly.
            </p>
            <button
              onClick={() => setSent(false)}
              className="mt-8 inline-flex items-center gap-2 rounded-full border border-border px-5 py-2.5 text-xs uppercase tracking-[0.2em] text-muted-foreground transition-colors hover:text-foreground"
            >
              Send another <ArrowRight size={14} />
            </button>
          </div>
        ) : (
          <form
            onSubmit={onSubmit}
            noValidate
            className="grid gap-5 rounded-3xl border border-border bg-surface p-6 md:grid-cols-2 md:p-10"
          >
            <div>
              <label
                htmlFor="first_name"
                className="text-sm font-semibold uppercase tracking-[0.18em] text-foreground/90"
              >
                First name *
              </label>
              <input
                id="first_name"
                name="first_name"
                className={`mt-2 ${fieldCls("first_name")}`}
                placeholder="Jordan"
                autoComplete="given-name"
              />
              {errors["first_name"] && (
                <p className="mt-1.5 text-sm font-medium text-destructive">
                  {errors["first_name"]}
                </p>
              )}
            </div>
            <div>
              <label
                htmlFor="last_name"
                className="text-sm font-semibold uppercase tracking-[0.18em] text-foreground/90"
              >
                Last name
              </label>
              <input
                id="last_name"
                name="last_name"
                className={`mt-2 ${fieldCls("last_name")}`}
                placeholder="Rivera"
                autoComplete="family-name"
              />
            </div>
            <div>
              <label
                htmlFor="email"
                className="text-sm font-semibold uppercase tracking-[0.18em] text-foreground/90"
              >
                Email *
              </label>
              <input
                id="email"
                name="email"
                type="email"
                className={`mt-2 ${fieldCls("email")}`}
                placeholder="you@company.com"
                autoComplete="email"
              />
              {errors["email"] && (
                <p className="mt-1.5 text-sm font-medium text-destructive">{errors["email"]}</p>
              )}
            </div>
            <div>
              <label
                htmlFor="phone"
                className="text-sm font-semibold uppercase tracking-[0.18em] text-foreground/90"
              >
                Phone
              </label>
              <input
                id="phone"
                name="phone"
                type="tel"
                className={`mt-2 ${fieldCls("phone")}`}
                placeholder="+63 ..."
                autoComplete="tel"
              />
            </div>
            <div>
              <label
                htmlFor="project_type"
                className="text-sm font-semibold uppercase tracking-[0.18em] text-foreground/90"
              >
                Project type
              </label>
              <select
                id="project_type"
                name="project_type"
                className={`mt-2 ${fieldCls("project_type")}`}
              >
                <option value="">Select…</option>
                {PROJECT_TYPES.map((p) => (
                  <option key={p} value={p}>
                    {p}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label
                htmlFor="timeline"
                className="text-sm font-semibold uppercase tracking-[0.18em] text-foreground/90"
              >
                Timeline
              </label>
              <select id="timeline" name="timeline" className={`mt-2 ${fieldCls("timeline")}`}>
                <option value="">Select…</option>
                {TIMELINES.map((t) => (
                  <option key={t} value={t}>
                    {t}
                  </option>
                ))}
              </select>
            </div>
            <div className="md:col-span-2">
              <label
                htmlFor="calendar_notes"
                className="text-sm font-semibold uppercase tracking-[0.18em] text-foreground/90"
              >
                Message
              </label>
              <textarea
                id="calendar_notes"
                name="calendar_notes"
                rows={4}
                className={`mt-2 ${fieldCls("calendar_notes")} resize-none`}
                placeholder="Tell me about your business and what you need…"
              />
            </div>

            {Object.keys(funnelAnswers).length > 0 && (
              <div className="md:col-span-2 rounded-xl border border-dashed border-border bg-background/40 p-4">
                <p className="text-sm font-semibold uppercase tracking-[0.18em] text-foreground/90">
                  Funnel Finder answers
                </p>
                <ul className="mt-2 space-y-1 text-sm text-foreground">
                  {Object.entries(funnelAnswers).map(([k, v]) => (
                    <li key={k} className="flex gap-2">
                      <span className="font-mono" style={{ color: "var(--color-accent)" }}>
                        →
                      </span>
                      <span className="text-muted-foreground">{k}:</span>
                      <span>{v}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div className="md:col-span-2">
              <button
                type="submit"
                disabled={submitting}
                className="group inline-flex items-center gap-2 rounded-full bg-foreground px-7 py-4 text-sm font-semibold uppercase tracking-[0.18em] text-background transition-transform hover:scale-[1.02] disabled:opacity-60"
              >
                {submitting ? "Sending…" : "Start a Project"}
                <ArrowRight
                  size={16}
                  className="transition-transform group-hover:translate-x-1"
                  style={{ color: "var(--color-accent)" }}
                />
              </button>
            </div>
          </form>
        )}
      </Reveal>
    </section>
  );
}
