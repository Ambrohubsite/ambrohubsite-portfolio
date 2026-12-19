import { useEffect, useMemo, useState, type FormEvent } from "react";
import { ArrowRight, CalendarDays, CheckCircle2, Clock, Globe2 } from "lucide-react";
import { toast } from "sonner";
import { Reveal } from "./Reveal";
import {
  fetchCalendarFreeSlots,
  formatSlot,
  submitCalendarBooking,
  type FreeSlotsResponse,
} from "@/lib/booking";

/**
 * Discovery-call booking connected to the "FINAL PORTFOLIO" calendar.
 * Availability is loaded from the calendar; the visitor picks a day and time,
 * then submits their details to book the slot.
 */
const BOOKING_URL = "";
const WINDOW_DAYS = 14;
const DAY_MS = 24 * 60 * 60 * 1000;

function dayLabel(key: string) {
  const [y = 1970, m = 1, d = 1] = key.split("-").map(Number);
  return new Intl.DateTimeFormat(undefined, {
    weekday: "short",
    month: "short",
    day: "numeric",
  }).format(new Date(y, m - 1, d));
}

const fieldCls = (hasError: boolean) =>
  `w-full rounded-xl border bg-background/60 px-4 py-3.5 text-base font-medium text-foreground placeholder:text-muted-foreground/70 outline-none transition-colors focus:border-accent ${
    hasError ? "border-destructive" : "border-border"
  }`;

export function Booking() {
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [loadError, setLoadError] = useState(false);
  const [availability, setAvailability] = useState<FreeSlotsResponse | null>(null);
  const [selectedDay, setSelectedDay] = useState<string | null>(null);
  const [selectedSlot, setSelectedSlot] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [booked, setBooked] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  // Load availability for the next two weeks the first time the picker opens.
  useEffect(() => {
    if (!open || availability) return;
    let cancelled = false;
    const start = new Date();
    start.setHours(0, 0, 0, 0);
    setLoading(true);
    setLoadError(false);
    fetchCalendarFreeSlots(start.getTime(), start.getTime() + WINDOW_DAYS * DAY_MS)
      .then((data) => {
        if (!cancelled) setAvailability(data);
      })
      .catch(() => {
        if (!cancelled) setLoadError(true);
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [open, availability]);

  const days = useMemo(
    () =>
      availability
        ? Object.keys(availability)
            .filter((k) => (availability[k]?.slots?.length ?? 0) > 0)
            .sort()
        : [],
    [availability],
  );

  const slots = selectedDay && availability ? (availability[selectedDay]?.slots ?? []) : [];

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!selectedSlot) return;
    const data = new FormData(e.currentTarget);
    const firstName = String(data.get("first_name") || "").trim();
    const lastName = String(data.get("last_name") || "").trim();
    const email = String(data.get("email") || "").trim();
    const phone = String(data.get("phone") || "").trim();
    const notes = String(data.get("notes") || "").trim();

    const next: Record<string, string> = {};
    if (!firstName) next["first_name"] = "Please enter your first name.";
    if (!email) next["email"] = "Please enter your email.";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
      next["email"] = "Please enter a valid email.";
    setErrors(next);
    if (Object.keys(next).length) return;

    setSubmitting(true);
    submitCalendarBooking({
      firstName,
      lastName,
      email,
      phone,
      selectedSlot,
      notes: notes || undefined,
    })
      .then(() => {
        setBooked(true);
        toast.success("Your discovery call is booked.");
      })
      .catch(() => {
        toast.error("That time could not be booked. Please pick another slot.");
        setAvailability(null);
        setSelectedSlot(null);
      })
      .finally(() => setSubmitting(false));
  }

  return (
    <section id="booking" className="relative mx-auto max-w-7xl px-6 py-28">
      <Reveal className="flex items-center gap-4 text-sm uppercase tracking-[0.35em] text-muted-foreground">
        <span className="font-mono text-base" style={{ color: "var(--color-accent)" }}>
          / 09
        </span>
        Discovery Call
      </Reveal>
      <Reveal
        delay={0.1}
        className="mt-6 max-w-3xl font-display text-5xl leading-[0.95] tracking-tight text-foreground md:text-7xl"
      >
        BOOK A <span style={{ color: "var(--color-accent)" }}>DISCOVERY CALL.</span>
      </Reveal>
      <Reveal delay={0.15} className="mt-5 max-w-xl text-lg leading-[1.7] text-foreground/80">
        A focused 30-minute call to understand your business, map the right system, and decide
        whether we're a good fit — no pressure, no pitch.
      </Reveal>

      <Reveal delay={0.2} className="mt-12">
        <div className="grid gap-6 rounded-3xl border border-border bg-surface p-6 md:grid-cols-3 md:p-10">
          {[
            { icon: Clock, label: "30 minutes", sub: "Focused, on-time" },
            { icon: Globe2, label: "Remote", sub: "Anywhere in the world" },
            { icon: CalendarDays, label: "Your pick", sub: "Choose a time that fits" },
          ].map((f) => (
            <div key={f.label} className="flex flex-col gap-3">
              <f.icon size={24} style={{ color: "var(--color-accent)" }} />
              <p className="font-display text-2xl tracking-[0.04em] text-foreground">{f.label}</p>
              <p className="text-base text-muted-foreground">{f.sub}</p>
            </div>
          ))}
        </div>

        <div className="mt-8 flex flex-wrap gap-4">
          {BOOKING_URL ? (
            <a
              href={BOOKING_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 rounded-full bg-foreground px-7 py-4 text-sm font-semibold uppercase tracking-[0.18em] text-background transition-transform hover:scale-[1.02]"
            >
              Open Calendar <CalendarDays size={16} />
            </a>
          ) : (
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              className="group inline-flex items-center gap-2 rounded-full bg-foreground px-7 py-4 text-sm font-semibold uppercase tracking-[0.18em] text-background transition-transform hover:scale-[1.02]"
            >
              {open ? "Hide Available Times" : "Request a Time"} <CalendarDays size={16} />
            </button>
          )}
          <a
            href="#contact"
            className="inline-flex items-center gap-2 rounded-full border border-border px-7 py-4 text-sm font-semibold uppercase tracking-[0.18em] text-foreground transition-colors hover:border-foreground"
          >
            Or send a message
          </a>
        </div>

        {open && !BOOKING_URL && (
          <div className="mt-8 rounded-3xl border border-border bg-surface p-6 md:p-10">
            {booked ? (
              <div className="text-center">
                <CheckCircle2
                  size={40}
                  className="mx-auto"
                  style={{ color: "var(--color-accent)" }}
                />
                <h3 className="mt-6 font-display text-3xl tracking-[0.04em] text-foreground">
                  Your call is booked.
                </h3>
                <p className="mx-auto mt-3 max-w-md text-sm text-muted-foreground">
                  You'll receive a confirmation with the details shortly.
                </p>
              </div>
            ) : loading ? (
              <p className="text-sm text-muted-foreground">Loading available times…</p>
            ) : loadError ? (
              <p className="text-sm text-muted-foreground">
                Availability couldn't be loaded right now. Please{" "}
                <a href="#contact" className="underline" style={{ color: "var(--color-accent)" }}>
                  send a message
                </a>{" "}
                instead.
              </p>
            ) : days.length === 0 ? (
              <p className="text-sm text-muted-foreground">
                No open times in the next two weeks. Please{" "}
                <a href="#contact" className="underline" style={{ color: "var(--color-accent)" }}>
                  send a message
                </a>{" "}
                and we'll find a time.
              </p>
            ) : (
              <div className="grid gap-8 md:grid-cols-2">
                <div>
                  <p className="text-sm font-semibold uppercase tracking-[0.2em] text-foreground">
                    1 · Pick a day
                  </p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {days.map((d) => (
                      <button
                        key={d}
                        type="button"
                        onClick={() => {
                          setSelectedDay(d);
                          setSelectedSlot(null);
                        }}
                        className={`rounded-full border px-4 py-2.5 text-sm font-medium uppercase tracking-[0.12em] transition-colors ${
                          selectedDay === d
                            ? "border-accent bg-accent/10 text-foreground"
                            : "border-border text-muted-foreground hover:border-foreground/40 hover:text-foreground"
                        }`}
                      >
                        {dayLabel(d)}
                      </button>
                    ))}
                  </div>

                  {selectedDay && (
                    <>
                      <p className="mt-8 text-sm font-semibold uppercase tracking-[0.2em] text-foreground">
                        2 · Pick a time
                      </p>
                      <div className="mt-4 grid grid-cols-3 gap-2 sm:grid-cols-4">
                        {slots.map((s) => (
                          <button
                            key={s}
                            type="button"
                            onClick={() => setSelectedSlot(s)}
                            className={`rounded-xl border px-3 py-2.5 text-base font-medium transition-colors ${
                              selectedSlot === s
                                ? "border-accent bg-accent/10 text-foreground"
                                : "border-border text-muted-foreground hover:border-foreground/40 hover:text-foreground"
                            }`}
                          >
                            {formatSlot(s)}
                          </button>
                        ))}
                      </div>
                    </>
                  )}
                </div>

                <div>
                  <p className="text-sm font-semibold uppercase tracking-[0.2em] text-foreground">
                    3 · Your details
                  </p>
                  {selectedSlot ? (
                    <form onSubmit={onSubmit} noValidate className="mt-4 grid gap-4">
                      <div className="grid gap-4 sm:grid-cols-2">
                        <div>
                          <input
                            name="first_name"
                            placeholder="First name *"
                            autoComplete="given-name"
                            className={fieldCls(!!errors["first_name"])}
                          />
                          {errors["first_name"] && (
                            <p className="mt-1.5 text-sm font-medium text-destructive">
                              {errors["first_name"]}
                            </p>
                          )}
                        </div>
                        <input
                          name="last_name"
                          placeholder="Last name"
                          autoComplete="family-name"
                          className={fieldCls(false)}
                        />
                      </div>
                      <div>
                        <input
                          name="email"
                          type="email"
                          placeholder="Email *"
                          autoComplete="email"
                          className={fieldCls(!!errors["email"])}
                        />
                        {errors["email"] && (
                          <p className="mt-1.5 text-sm font-medium text-destructive">
                            {errors["email"]}
                          </p>
                        )}
                      </div>
                      <input
                        name="phone"
                        type="tel"
                        placeholder="Phone"
                        autoComplete="tel"
                        className={fieldCls(false)}
                      />
                      <textarea
                        name="notes"
                        rows={3}
                        placeholder="What would you like to cover?"
                        className={`${fieldCls(false)} resize-none`}
                      />
                      <button
                        type="submit"
                        disabled={submitting}
                        className="group inline-flex w-fit items-center gap-2 rounded-full bg-foreground px-7 py-4 text-sm font-semibold uppercase tracking-[0.18em] text-background transition-transform hover:scale-[1.02] disabled:opacity-60"
                      >
                        {submitting ? "Booking…" : "Confirm Booking"}
                        <ArrowRight
                          size={16}
                          className="transition-transform group-hover:translate-x-1"
                          style={{ color: "var(--color-accent)" }}
                        />
                      </button>
                    </form>
                  ) : (
                    <p className="mt-4 text-base text-muted-foreground">
                      Choose a time to continue.
                    </p>
                  )}
                </div>
              </div>
            )}
          </div>
        )}
      </Reveal>
    </section>
  );
}
