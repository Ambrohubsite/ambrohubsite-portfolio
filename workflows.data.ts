export type Workflow = {
  id: string;
  project: string;
  title: string;
  summary: string;
  steps: { name: string; detail: string }[];
  image: string;
  accent: string;
};

export const WORKFLOWS: Workflow[] = [
  {
    id: "new-lead",
    project: "Stage 01 — New Lead Ingestion",
    title: "NEW LEAD WORKFLOW — Ingestion, Tagging & Nurture Sequence",
    summary:
      "Automated lead capture triggered immediately upon form submission. Routes incoming prospects, applies segmented tags, assigns team ownership, creates pipeline opportunities, and deploys a multi-day automated email follow-up sequence.",
    steps: [
      {
        name: "Form Submission Trigger",
        detail:
          "Listens for incoming submissions from landing page & funnel forms to instantly initiate the automation pipeline.",
      },
      {
        name: "Contact Tagging & Assignment",
        detail:
          "Applies designated status tags (Default Path) and routes lead ownership directly to the assigned team member.",
      },
      {
        name: "Opportunity Pipeline Creation",
        detail:
          "Generates and synchronizes a new opportunity card inside the CRM sales pipeline with lead value tracking.",
      },
      {
        name: "Immediate Auto-Email & Team Alert",
        detail:
          "Fires an instant acknowledgement email to the lead while dispatching an internal notification alert to staff.",
      },
      {
        name: "Multi-Day Nurturing Cadence",
        detail:
          "Executes timed delays (Wait 1 Day, Wait 2 Days) with automated value-driven follow-up emails to drive conversion.",
      },
    ],
    image:
      "https://vibe.filesafe.space/1796743835668928173/attachments/5f365ffd-6000-43a0-ae28-dda6e72ec56f.png",
    accent: "oklch(0.85 0.17 200)",
  },
  {
    id: "hot-lead",
    project: "Stage 02 — High-Priority Routing",
    title: "HOT LEAD WORKFLOW — Speed-to-Lead, Task Creation & Multi-Channel Alert",
    summary:
      "Triggered when a lead shows high intent. Immediately prioritizes the contact, advances pipeline status, alerts sales reps via internal notifications, assigns an urgent follow-up task, and deploys a 5-minute timed email + SMS sequence.",
    steps: [
      {
        name: "High-Intent Contact Tag Trigger",
        detail:
          "Activates instantly when a contact is tagged as a qualified, high-intent 'Hot Lead' from behavioral actions.",
      },
      {
        name: "User Assignment & Pipeline Update",
        detail:
          "Assigns the hot prospect to a dedicated specialist and advances the opportunity to the 'Hot Lead' pipeline column.",
      },
      {
        name: "Internal Staff Notification",
        detail:
          "Sends real-time high-priority alerts across desktop and mobile to ensure sub-minute response times.",
      },
      {
        name: "Hot Lead Customer Email",
        detail:
          "Dispatches a personalized, direct outreach email offering immediate priority assistance and booking links.",
      },
      {
        name: "5-Min Wait, Task Creation & SMS",
        detail:
          "Pauses 5 minutes, automatically creates a #1 priority task for the rep, and sends a direct conversational SMS.",
      },
    ],
    image:
      "https://vibe.filesafe.space/1796743835668928173/attachments/affc3919-9a66-403c-b0f4-7b264ccd8897.png",
    accent: "oklch(0.82 0.165 85)",
  },
  {
    id: "booked",
    project: "Stage 03 — Appointment Confirmation",
    title: "BOOKED WORKFLOW — Instant Confirmation & 24-Hour Reminder Cadence",
    summary:
      "Triggered the second a client books a slot on the calendar. Fires instant booking confirmation emails, alerts the team with event details, and initiates a 24-hour countdown reminder to maximize show-up rates.",
    steps: [
      {
        name: "Customer Booked Appointment Trigger",
        detail:
          "Fires instantly upon calendar slot selection with timezone synchronization and calendar event generation.",
      },
      {
        name: "Send Booking Confirmation Email",
        detail:
          "Dispatches an instant branded confirmation email with date, time, video meeting link, and reschedule controls.",
      },
      {
        name: "Internal Booking Notification",
        detail:
          "Alerts the assigned specialist with complete attendee details, booking answers, and calendar time-slot.",
      },
      {
        name: "24-Hour Countdown Wait",
        detail:
          "Automated delay timer calculates the exact 24-hour interval prior to the scheduled consultation.",
      },
      {
        name: "Pre-Meeting Internal Alert",
        detail:
          "Sends a 24-hour preparatory alert to team members ensuring all attendee discovery briefs are reviewed.",
      },
    ],
    image:
      "https://vibe.filesafe.space/1796743835668928173/attachments/7d73295e-9485-4434-8c2d-c2e49b70fcd9.png",
    accent: "oklch(0.80 0.16 162)",
  },
  {
    id: "no-show",
    project: "Stage 04 — Attendance Recovery",
    title: "NO-SHOW WORKFLOW — Automated Re-Engagement & Re-Booking Engine",
    summary:
      "Engineered to recover missed appointments automatically. When a consultation is marked as No-Show, the workflow updates the pipeline, notifies staff, and deploys timed re-engagement emails to guide the prospect back to re-book.",
    steps: [
      {
        name: "Appointment Status Trigger (No-Show)",
        detail:
          "Detects when an appointment status is updated to 'No-Show' or 'Invalid' in the CRM calendar.",
      },
      {
        name: "Pipeline Stage Re-Allocation",
        detail:
          "Moves the opportunity card into the dedicated 'No-Show Recovery' pipeline column to track re-engagement ROI.",
      },
      {
        name: "Internal Team Notification",
        detail:
          "Notifies the account executive that the prospect missed their slot, logging activity for follow-up context.",
      },
      {
        name: "Polite Re-Engagement Email",
        detail:
          "Dispatches a friendly, friction-free 'Sorry we missed each other' message with a one-click direct re-booking link.",
      },
      {
        name: "Automated Second-Chance Follow-Up",
        detail:
          "Applies a timed delay to monitor if a new booking occurs, sending a gentle secondary nudge if unbooked.",
      },
    ],
    image:
      "https://vibe.filesafe.space/1796743835668928173/attachments/7b5996f4-c503-41cd-9cf7-f8465ba0d9da.png",
    accent: "oklch(0.72 0.18 45)",
  },
  {
    id: "calendar-dispatch",
    project: "Stage 05 — Multi-Calendar Dispatch Engine",
    title: "CALENDAR DISPATCH — Live Multi-Calendar Synchronization & Slot Allocation",
    summary:
      "Centralized calendar dispatch view capturing real-time scheduled appointments across 5 unified calendars (Ambrocio's Calendar, Portfolio Calendar, Dental Clinic, Gym Brohub, Portfolio 2). Manages automated slot allocation, timezone management, and conflict-free booking synchronization.",
    steps: [
      {
        name: "5-Calendar Unified Dispatch",
        detail:
          "Consolidates schedules across client funnels, discovery calls, dental consultations, and fitness trials into a single master operational view.",
      },
      {
        name: "Conflict-Free Slot Allocation",
        detail:
          "Automatic buffer rules and cross-calendar availability verification prevent overlapping reservations across all accounts.",
      },
      {
        name: "Real-Time Booking Status & Meeting View",
        detail:
          "Provides at-a-glance weekly visibility over active appointments (Edryn, Angelica, Ej Cruz, Cecilia, Kim Tan, Steven, Gerald, Elmo, Teodore, Nina, Kat).",
      },
      {
        name: "Granular View & Type Filtering",
        detail:
          "Filter by appointment type (All, Appointments, Blocked slots) and individual calendar channels for rapid schedule optimization.",
      },
      {
        name: "Direct Pipeline & Trigger Linkage",
        detail:
          "Selected slots automatically advance CRM opportunity cards and initiate 24-hour countdown reminders to ensure maximum show-up rates.",
      },
    ],
    image:
      "https://vibe.filesafe.space/1796743835668928173/attachments/03439b49-20d0-49f3-b79f-3c4d6edeae2d.png",
    accent: "oklch(0.82 0.17 195)",
  },
  {
    id: "opportunity-pipeline",
    project: "Stage 06 — CRM Opportunity Pipeline Board",
    title: "OPPORTUNITY PIPELINE — Real-Time Kanban Board & Stage Progression",
    summary:
      "Production CRM opportunity board visualizing real-time deal flow across 4 core pipeline stages: 'New Lead' (inbound capture & qualification), 'Hot Lead' (priority follow-up), 'Booked' (scheduled consultations), and 'No-Show' (re-engagement sequence), ensuring zero leads slip through the cracks.",
    steps: [
      {
        name: "4-Stage Visual Kanban Architecture",
        detail:
          "Real-time pipeline columns tracking leads from initial ingestion (New Lead) through qualification (Hot Lead) to Booked consultations and No-Show recovery.",
      },
      {
        name: "Source Attribution & Contact Profiling",
        detail:
          "Tracks lead source (e.g. ai_studio), assigned staff ownership, prospect details, and appointment dates directly on each deal card.",
      },
      {
        name: "Embedded Multi-Channel Action Badges",
        detail:
          "Enables instant one-click outreach with direct phone call, SMS, email, internal notes, tasks, and appointment booking shortcuts.",
      },
      {
        name: "Stage-Triggered Automation Synchronization",
        detail:
          "Advancing cards between stages automatically fires relevant workflows—tagging contacts, assigning tasks, and triggering follow-up cadences.",
      },
      {
        name: "Pipeline Opportunity Filtering & Search",
        detail:
          "Advanced filter and search controls to sort deals by assigned user, lead value, activity status, or consultation schedule.",
      },
    ],
    image:
      "https://vibe.filesafe.space/1796743835668928173/attachments/ba32e4bc-920c-4148-a130-44e2bc7c76de.png",
    accent: "oklch(0.82 0.165 85)",
  },
];
