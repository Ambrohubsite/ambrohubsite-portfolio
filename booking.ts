// Calendar booking helpers for the "FINAL PORTFOLIO CALENDAR" integration.
const BOOKING_API_URL = "https://backend.leadconnectorhq.com";
const VIBE_API_URL = "https://backend.leadconnectorhq.com/vibe-ai";

export const CALENDAR_ID = "Sdif0zkFYVmDThWAAFnp";
export const LOCATION_ID = "GUcPA6CTNHlitaJj78ft";

export type FreeSlotsResponse = Record<string, { slots: string[] }>;

export const getBrowserTimezone = () => Intl.DateTimeFormat().resolvedOptions().timeZone;

const clampAvailabilityRange = (startMs: number, endMs: number) => {
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const startDate = Math.max(startMs, today.getTime());
  const maxEndDate = startDate + 31 * 24 * 60 * 60 * 1000;
  const endDate = Math.min(Math.max(endMs, startDate), maxEndDate);

  return { startDate, endDate };
};

export async function fetchCalendarFreeSlots(
  startMs: number,
  endMs: number,
): Promise<FreeSlotsResponse> {
  const { startDate, endDate } = clampAvailabilityRange(startMs, endMs);
  const params = new URLSearchParams({
    startDate: String(startDate),
    endDate: String(endDate),
    timezone: getBrowserTimezone(),
  });

  const res = await fetch(`${BOOKING_API_URL}/calendars/${CALENDAR_ID}/free-slots?${params}`);
  if (!res.ok) throw new Error("Failed to fetch calendar availability");
  return res.json();
}

export type BookingPayload = {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  selectedSlot: string;
  notes?: string | undefined;
};

export async function submitCalendarBooking(payload: BookingPayload) {
  const body = {
    locationId: LOCATION_ID,
    calendarId: CALENDAR_ID,
    firstName: payload.firstName,
    lastName: payload.lastName,
    email: payload.email,
    phone: payload.phone,
    selectedSlot: payload.selectedSlot,
    selectedTimezone: getBrowserTimezone(),
    sessionId: crypto.randomUUID(),
    customFields: [],
    ...(payload.notes ? { notes: payload.notes } : {}),
  };

  const res = await fetch(`${VIBE_API_URL}/booking/submit`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  if (!res.ok) throw new Error("Booking submission failed");
  return res.json();
}

/** Format an ISO slot string into a friendly local time label. */
export function formatSlot(slotIso: string) {
  const d = new Date(slotIso);
  return new Intl.DateTimeFormat(undefined, {
    hour: "numeric",
    minute: "2-digit",
  }).format(d);
}

/** YYYY-MM-DD key in the visitor's local timezone for a Date. */
export function dateKey(d: Date) {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}
