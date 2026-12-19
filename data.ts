export const ACCENT = "var(--color-accent)";

export const PORTRAIT_URL =
  "https://vibe.filesafe.space/1796743835668928173/attachments/7c55be69-5893-4a91-b98a-77f6262acea0.jpg";

export type Project = {
  id: string;
  title: string;
  category: string;
  description: string;
  tools: string[];
  image: string;
};

export const PROJECTS: Project[] = [
  {
    id: "aurelian-capital",
    title: "AURELIAN Capital — Business Funding & Credit Advisory",
    category: "Commercial Funding & Lead Qualification Funnel",
    description:
      "An executive corporate financial advisory platform and funding qualification funnel. Features dual service paths (Business Funding & Credit Improvement), 6 commercial financing products (Working Capital, Expansion, Equipment, Lines of Credit), structured inquiry capture, and an integrated 30-minute discovery call booking calendar.",
    tools: ["Financial Funnel", "Lead Qualification", "Calendar Booking", "Advisory CRM"],
    image:
      "https://vibe.filesafe.space/1796743835668928173/attachments/267b4380-f75a-4ea0-9123-b1d2323667b5.png",
  },
  {
    id: "ambrohub-real-estate",
    title: "AMBROHUB Real Estate — Luxury Private Brokerage",
    category: "High-Ticket Real Estate & Property Valuation Funnel",
    description:
      "An elite architectural brokerage website and property valuation funnel engineered for ultra-high-net-worth real estate. Features architectural residence showcases ($12.4M Villa Solène, $8.75M Observatory Penthouse, €6.2M Casa Olivetta), private VIP viewing appointment scheduling, and automated seller valuation inquiry routing.",
    tools: ["Brokerage Website", "Valuation Funnel", "VIP Scheduling", "Lead Qualification"],
    image:
      "https://vibe.filesafe.space/1796743835668928173/attachments/5aafcae2-f121-46b3-9f0a-b176001b0db7.png",
  },
  {
    id: "aurelia-resort",
    title: "AURELIA Resort & Villas — Luxury Hospitality",
    category: "Resort Landing Page & Villa Booking Engine",
    description:
      "A world-class tropical resort & private villas booking experience with interactive check-in/out reservation bar, immersive experiential gallery (Private Pool, Sunset Dining, Spa Cabana), concierge desk inquiry, and private event reservation systems.",
    tools: ["Hospitality Website", "Reservation Engine", "Concierge Routing", "Event Inquiries"],
    image:
      "https://vibe.filesafe.space/1796743835668928173/attachments/f8e6c19e-8d1d-469e-b6a2-cce321016adb.png",
  },
  {
    id: "ambrohub-home-services",
    title: "AMBROHUB Home Services — Multi-Trade Contractor Website",
    category: "Full-Service Website & Free Estimate Funnel",
    description:
      "A complete residential contractor and home maintenance platform engineered to convert homeowners into booked service estimates. Features multi-trade service categorization (Plumbing, Electrical, HVAC, Handyman Carpentry), direct click-to-call phone tracking, customer review highlights, and an automated free estimate quote-request funnel with trade-based lead routing.",
    tools: ["Website Builder", "Estimate Funnel", "Phone Call Tracking", "Lead Routing"],
    image:
      "https://vibe.filesafe.space/1796743835668928173/attachments/80a837c1-6ce7-4a24-b473-e4b0d79fa666.png",
  },
  {
    id: "gym-brohub-funnel",
    title: "Gym Brohub — 90-Day Transformation Funnel",
    category: "High-Converting Sales & Lead Funnel",
    description:
      "A high-impact, dark-neon fitness lead generation funnel built to convert cold visitors into 7-day trial members. Features an aggressive hero offer ('Transform Your Body in 90 Days'), a dynamic '10 Reasons to Join' carousel, social proof badges (4.9★ from 1,200+ reviews), and an embedded lead capture form with automated goal segmentation.",
    tools: ["Funnel Builder", "Lead Capture", "Custom CSS", "Form Automation"],
    image:
      "https://vibe.filesafe.space/1796743835668928173/attachments/49d27e53-bd31-4e7a-9927-542156dcdcfa.jpg",
  },
  {
    id: "bright-smile-clinic",
    title: "Bright Smile Dental Clinic — Full Funnel & Booking",
    category: "Healthcare Funnel & Live Calendar Integration",
    description:
      "An end-to-end patient acquisition website and appointment funnel. Features a high-converting hero for free dental consultations, integrated interactive Google Maps routing to Mirasol Building Manila, and a live two-step calendar booking engine with instant slot reservation, SMS confirmation, and double-booking protection.",
    tools: ["Website Builder", "Calendar System", "Map Integration", "Patient CRM"],
    image:
      "https://vibe.filesafe.space/1796743835668928173/attachments/cc394fbf-392a-46d9-9440-78c4d4cd7da5.jpg",
  },
  {
    id: "live-acoustic-performer",
    title: "Ambrocio J. Abellera II — Live Acoustic Performer",
    category: "Event Entertainment Landing Page & Booking Funnel",
    description:
      "A luxury, dark-gold event entertainment website and booking funnel created for live acoustic performances. Features warm cinematic visuals, event showcase navigation (Experience, Services, Why Book, Gallery, Process), seamless 'Check Availability' inquiry routing, and automated booking workflows tailored for intimate celebrations to grand corporate occasions.",
    tools: ["Landing Page Design", "Booking Funnel", "Calendar Automation", "Lead Capture"],
    image:
      "https://vibe.filesafe.space/1796743835668928173/attachments/c56292f7-4181-4401-b672-ff641ef275a5.png",
  },
  {
    id: "bright-smile-pipeline",
    title: "Bright Smile — CRM Opportunity Pipeline Architecture",
    category: "CRM Architecture & Lead Pipeline Management",
    description:
      "A fully structured CRM opportunity board built inside AmbroHub for Bright Smile. Visualizes real-time patient progression across 4 core pipeline stages: 'New Lead' (automated lead capture & qualification), 'Hot Lead' (engaged prospects prioritized for follow-up), 'Booked' (scheduled consultations with date/time stamps), and 'No-Show' (re-engagement nurturing sequence), ensuring zero leads slip through the cracks.",
    tools: ["CRM Pipelines", "Opportunity Tracking", "Lead Status Routing", "Stage Automation"],
    image:
      "https://vibe.filesafe.space/1796743835668928173/attachments/7a4c78b1-c66b-45e5-930f-6d29980cee7a.png",
  },
  {
    id: "gym-brohub-workflows",
    title: "Gym Brohub — Multi-Stage Automation Engine",
    category: "Workflow Automation & Pipeline Architecture",
    description:
      "A three-tiered automation architecture managing the entire member journey: (1) 'Booked' workflow routing opportunities with branch checks and confirmation alerts, (2) 'No-Show' multi-day nurturing sequence with timed follow-up nudges, and (3) 'Hot Lead' pipeline trigger updating stages, notifying sales staff, and syncing contact tags instantaneously.",
    tools: ["Workflows", "Pipelines", "Trigger Logic", "Email & SMS Sequences"],
    image:
      "https://vibe.filesafe.space/1796743835668928173/attachments/048f5022-ca38-4d9c-b93d-866299d1af6f.jpg",
  },
];

/* ---------- Featured Work 3D carousel cards ---------- */

/**
 * Each card carries its own `url` — the live preview of that project.
 * Cards without a `url` simply hide the "Live preview" link.
 */

export type FilterKey = "all" | "website" | "funnel" | "automation";

export type CarouselCard = {
  id: string;
  title: string;
  tag: string;
  description: string;
  image: string;
  /** Optional "before" screenshot for the comparison slider. */
  beforeImage?: string;
  /** Live preview URL for this project (link hidden when omitted). */
  url?: string;
  alt: string;
  /** oklch color string used to theme the card's glow */
  color: string;
  filters: Exclude<FilterKey, "all">[];
  automationId: string;
  overview: string;
  role: string;
  built: { label: string; items: string[] }[];
  result: string;
};

export const CARDS: CarouselCard[] = [
  {
    id: "aurelian-capital",
    title: "AURELIAN Capital",
    tag: "Funding & Credit Advisory Funnel",
    description:
      "An executive commercial credit advisory and business funding website with working capital solutions, structured loan qualification, and integrated discovery call booking.",
    image:
      "https://vibe.filesafe.space/1796743835668928173/attachments/267b4380-f75a-4ea0-9123-b1d2323667b5.png",
    url: "https://preview-1797041620644831134.vibepreview.app/",
    alt: "AURELIAN Capital commercial funding and credit advisory website and booking funnel",
    color: "oklch(0.80 0.16 82)",
    filters: ["website", "funnel", "automation"],
    automationId: "booked",
    overview:
      "A high-converting business funding and credit advisory platform engineered for commercial borrowers and entrepreneurs. Features dual service pathway routing (Business Funding & Credit Improvement), 6 commercial financing products, loan readiness questionnaires, and an automated 30-minute discovery call booking engine.",
    role: "Financial funnel architect, web designer & lead qualification specialist",
    built: [
      {
        label: "Pages",
        items: [
          "Executive navy & champagne gold brand framing and hero section",
          "Dual service pathway matrix (Business Funding & Credit Advisory)",
          "Commercial funding catalog (Working Capital, Lines of Credit, Equipment)",
          "Integrated 30-minute discovery call scheduling page",
        ],
      },
      {
        label: "Lead Capture",
        items: [
          "Structured 'Submit My Inquiry' loan qualification questionnaire",
          "Preferred contact method selector (Email, Phone call, Text message)",
          "Interactive 30-min consultation slot picker",
        ],
      },
      {
        label: "Automations",
        items: [
          "Instant borrower inquiry notification & advisor assignment",
          "Meeting invite dispatch with automated calendar confirmation",
          "Credit advisory opportunity pipeline tagging and qualification sync",
        ],
      },
    ],
    result: "+XX% qualified funding applications",
  },
  {
    id: "ambrohub-real-estate",
    title: "AMBROHUB Real Estate",
    tag: "Luxury Brokerage & Valuation Funnel",
    description:
      "An elite architectural brokerage website and property valuation funnel with architectural residence showcases, VIP viewing scheduling, and automated valuation inquiries.",
    image:
      "https://vibe.filesafe.space/1796743835668928173/attachments/5aafcae2-f121-46b3-9f0a-b176001b0db7.png",
    url: "https://preview-1797051493309460630.vibepreview.app/",
    alt: "AMBROHUB Real Estate luxury private brokerage website and valuation funnel",
    color: "oklch(0.82 0.155 85)",
    filters: ["website", "funnel", "automation"],
    automationId: "hot-lead",
    overview:
      "An ultra-luxury architectural real estate brokerage website and valuation funnel engineered to convert high-net-worth buyers into private viewings and property owners into confidential valuation consultations.",
    role: "Web designer, luxury funnel architect & CRM automation specialist",
    built: [
      {
        label: "Pages",
        items: [
          "Cinematic 'Homes of Consequence' luxury hero and brand framing",
          "Architectural residence collection ($12.4M Villa Solène, $8.75M Penthouse)",
          "Performance stats ticker ($2.4B Volume, 184 Homes, 14 Markets)",
          "Request a Valuation & VIP Private Viewing scheduling page",
        ],
      },
      {
        label: "Lead Capture",
        items: [
          "Seller home valuation qualification form",
          "VIP private showing request with preferred dates",
          "Direct concierge desk contact routing",
        ],
      },
      {
        label: "Automations",
        items: [
          "Instant seller lead dispatch & valuation assignment alert",
          "VIP viewing calendar confirmation & discrete SMS reminder series",
          "High-net-worth buyer pipeline tagging and opportunity tracking",
        ],
      },
    ],
    result: "+XX% qualified viewing bookings",
  },
  {
    id: "aurelia-resort",
    title: "AURELIA Resort & Villas",
    tag: "Luxury Hospitality & Booking Funnel",
    description:
      "A tropical paradise resort and villa booking platform with live reservation search, bespoke experiential gallery, concierge desk, and private event inquiry systems.",
    image:
      "https://vibe.filesafe.space/1796743835668928173/attachments/f8e6c19e-8d1d-469e-b6a2-cce321016adb.png",
    url: "https://preview-1797052017445209786.vibepreview.app/",
    alt: "AURELIA Resort & Villas luxury hospitality and villa reservation funnel",
    color: "oklch(0.78 0.16 162)",
    filters: ["website", "funnel", "automation"],
    automationId: "booked",
    overview:
      "A premier tropical destination resort website and booking engine designed to maximize direct villa reservations, guest concierge inquiries, and high-ticket private event bookings.",
    role: "Hospitality funnel designer, booking architect & guest automation specialist",
    built: [
      {
        label: "Pages",
        items: [
          "Cinematic 'Escape the Ordinary' paradise destination hero",
          "Interactive reservation search bar (Dates, Guests, Rooms, Villa Type)",
          "Experiential villa showcase (Poolside, Sunset Dining, Spa Cabana)",
          "Private events and destination wedding inquiry section",
        ],
      },
      {
        label: "Booking",
        items: [
          "Direct villa availability search and date selection engine",
          "Concierge desk inquiry form with room routing",
          "Private event quote questionnaire with guest count qualification",
        ],
      },
      {
        label: "Automations",
        items: [
          "Instant reservation confirmation with guest itinerary dispatch",
          "Pre-arrival concierge email and SMS sequence",
          "Post-stay review request and VIP guest loyalty tagging",
        ],
      },
    ],
    result: "+XX% direct villa reservations",
  },
  {
    id: "ambrohub-home-services",
    title: "AMBROHUB Home Services",
    tag: "Contractor Website & Estimate Funnel",
    description:
      "A complete residential home services platform with multi-trade service catalog (Plumbing, Electrical, HVAC, Carpentry), click-to-call tracking, and automated free estimate inquiries.",
    image:
      "https://vibe.filesafe.space/1796743835668928173/attachments/80a837c1-6ce7-4a24-b473-e4b0d79fa666.png",
    url: "https://preview-1797046934752796525.vibepreview.app/",
    alt: "AMBROHUB Home Services contractor website and estimate funnel",
    color: "oklch(0.78 0.165 68)",
    filters: ["website", "funnel", "automation"],
    automationId: "new-lead",
    overview:
      "A high-converting residential contractor website and estimate funnel engineered to turn homeowners into booked service calls for plumbing, electrical, HVAC, and handyman repairs.",
    role: "Website designer, funnel architect & lead automation specialist",
    built: [
      {
        label: "Pages",
        items: [
          "High-converting hero with direct call & estimate CTAs",
          "Multi-trade service catalog (Plumbing, Electrical, HVAC, Carpentry)",
          "Trust badges, customer reviews & Why Choose Us section",
          "Instant Free Estimate capture page",
        ],
      },
      {
        label: "Lead Capture",
        items: [
          "Free estimate request form with trade selection",
          "One-click phone call tracking header & banner",
          "Service address & urgency qualification",
        ],
      },
      {
        label: "Automations",
        items: [
          "Instant SMS/Email homeowner quote confirmation",
          "Contractor dispatch & team assignment notification",
          "Multi-day follow-up sequence for unbooked estimates",
        ],
      },
    ],
    result: "+XX% estimate requests",
  },
  {
    id: "car-brohub",
    title: "CAR BROHUB",
    tag: "Premium Car Care & Detailing Funnel",
    description:
      "A high-ticket automotive detailing website and booking funnel featuring service selection, pricing tiers, and automated appointment scheduling.",
    image:
      "https://vibe.filesafe.space/1796743835668928173/attachments/74aa35b0-bfbc-4bb2-bc9a-c5bef24da07c.png",
    url: "https://preview-1796904750339938846.vibepreview.app/",
    alt: "CAR BROHUB premium car care and detailing booking funnel",
    color: "oklch(0.78 0.16 215)",
    filters: ["website", "funnel", "automation"],
    automationId: "booked",
    overview:
      "A luxury automotive detailing landing page and booking funnel designed to turn vehicle owners into high-ticket detailing and ceramic coating appointments.",
    role: "Funnel builder, web designer & automation specialist",
    built: [
      {
        label: "Pages",
        items: [
          "Cinematic hero + Book Your Wash",
          "Services & Pricing grid",
          "Instant booking page",
        ],
      },
      {
        label: "Booking",
        items: ["Vehicle-type selector", "Calendar booking engine", "Automated SMS alerts"],
      },
      { label: "Forms", items: ["Detailing package quote", "Add-on service checkboxes"] },
      {
        label: "Automations",
        items: ["Confirmation workflow", "Reminder series", "Review request"],
      },
    ],
    result: "+XX% booked wash & detail slots",
  },
  {
    id: "bright-smile",
    title: "Bright Smile Dental Clinic",
    tag: "Website and Booking Funnel",
    description:
      "An end-to-end patient acquisition website and appointment funnel with live calendar booking, maps routing, and SMS confirmations.",
    image:
      "https://vibe.filesafe.space/1796743835668928173/attachments/cc394fbf-392a-46d9-9440-78c4d4cd7da5.jpg",
    url: "https://preview-1796314937042259577.vibepreview.app/",
    alt: "Bright Smile Dental Clinic website and booking funnel",
    color: "oklch(0.74 0.15 195)",
    filters: ["website", "funnel", "automation"],
    automationId: "booked",
    overview:
      "A healthcare lead-to-appointment system built so every patient inquiry is captured, confirmed, and followed up automatically.",
    role: "Funnel builder, web designer & automation specialist",
    built: [
      {
        label: "Pages",
        items: ["Hero + free-consultation offer", "Services grid", "Contact & location"],
      },
      {
        label: "Booking",
        items: ["Live two-step calendar", "Double-booking protection", "SMS confirmation"],
      },
      { label: "Forms", items: ["Lead capture form", "Goal segmentation"] },
      { label: "Automations", items: ["New-lead alert", "Reminder sequence", "No-show recovery"] },
    ],
    result: "+XX% booked consultations",
  },
  {
    id: "acoustic",
    title: "Live Acoustic Performer",
    tag: "Inquiry and Booking Funnel",
    description:
      "A luxury event-entertainment landing page with inquiry routing, availability checks, and booking workflows for intimate to corporate shows.",
    image:
      "https://vibe.filesafe.space/1796743835668928173/attachments/c56292f7-4181-4401-b672-ff641ef275a5.png",
    url: "https://preview-1795538767400879499.vibepreview.app/",
    alt: "Live Acoustic Performer event booking funnel",
    color: "oklch(0.82 0.155 85)",
    filters: ["website", "funnel", "automation"],
    automationId: "booked",
    overview:
      "A warm, cinematic booking funnel that routes event inquiries, checks availability, and nurtures leads until a show is confirmed.",
    role: "Funnel builder, designer & automation specialist",
    built: [
      { label: "Pages", items: ["Experience hero", "Services & Why Book", "Gallery & Process"] },
      { label: "Booking", items: ["Check Availability inquiry", "Routed booking workflow"] },
      { label: "Forms", items: ["Event inquiry capture", "Date & event-type fields"] },
      {
        label: "Automations",
        items: ["Inquiry reply", "Follow-up sequence", "Booking confirmation"],
      },
    ],
    result: "+XX% confirmed bookings",
  },
  {
    id: "gym-brohub",
    title: "GYM BROHUB",
    tag: "Free Pass Lead-Gen Funnel",
    description:
      "A high-impact fitness lead-generation funnel that converts cold visitors into 7-day trial members with segmented capture and instant follow-up.",
    image:
      "https://vibe.filesafe.space/1796743835668928173/attachments/49d27e53-bd31-4e7a-9927-542156dcdcfa.jpg",
    url: "https://preview-1796382835576690098.vibepreview.app/",
    alt: "Gym Brohub free pass lead-generation funnel",
    color: "oklch(0.72 0.18 45)",
    filters: ["funnel", "automation"],
    automationId: "hot-lead",
    overview:
      "An aggressive lead-gen funnel paired with a multi-stage automation engine that nurtures, books, and recovers no-shows.",
    role: "Funnel builder & automation architect",
    built: [
      {
        label: "Pages",
        items: ["90-day transformation hero", "10 Reasons carousel", "Lead capture form"],
      },
      { label: "Booking", items: ["7-day trial booking", "Goal-based segmentation"] },
      { label: "Forms", items: ["Free pass capture", "Goal field routing"] },
      {
        label: "Automations",
        items: ["Booked workflow", "No-show nurture", "Hot-lead pipeline trigger"],
      },
    ],
    result: "+XX% trial sign-ups",
  },
];

export const FILTERS: { key: FilterKey; label: string }[] = [
  { key: "all", label: "All" },
  { key: "website", label: "Websites" },
  { key: "funnel", label: "Funnels" },
  { key: "automation", label: "Automation" },
];

/* ---------- Automation Showcase workflows ---------- */

export { WORKFLOWS, type Workflow } from "./workflows.data";

export const MARQUEE_WORDS = [
  "GHL SPECIALIST",
  "FUNNEL BUILDER",
  "AUTOMATION EXPERT",
  "LANDING PAGE DESIGN",
  "CRM SYSTEMS",
  "LEAD GENERATION",
];

export const QUIZ = [
  {
    question: "What does your business need?",
    key: "need",
    options: [
      "A new website",
      "A sales funnel",
      "Lead generation",
      "Workflow automation",
      "Complete platform setup",
    ],
  },
  {
    question: "What is your current situation?",
    key: "situation",
    options: [
      "Starting a new business",
      "Already have a website",
      "Getting visitors but no leads",
      "Getting leads but no conversions",
      "Need to automate operations",
    ],
  },
  {
    question: "What is your main goal?",
    key: "goal",
    options: [
      "Generate more leads",
      "Increase sales",
      "Book more appointments",
      "Save time through automation",
      "Improve my online presence",
    ],
  },
  {
    question: "When would you like to start?",
    key: "timeline",
    options: ["Immediately", "Within 30 days", "Within 60 days", "Just exploring"],
  },
];
