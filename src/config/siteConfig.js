/**
 * Portfolio Single-Source Configuration — Michael Rupisan
 * Update `email` below in one place to update click-to-copy and mailto brief links.
 */
export const siteConfig = {
  name: 'Michael Rupisan',
  role: 'Web Developer & AI Automation Builder',
  location: 'Davao City, Philippines',
  timezone: 'UTC+8 (Flexible US/AU/EU async overlap)',
  email: 'michaelrupisan2014@gmail.com',
  linkedinUrl: 'https://www.linkedin.com/in/aiautomationdev',

  hero: {
    kicker: 'Web Developer & AI Automation Builder · Davao City, Philippines',
    headline: 'Fast websites & automated lead-booking systems built for agencies and service businesses',
    subhead:
      'Sub-second static frontends paired with deterministic AI intake, strict webhook routing, and live calendar booking—engineered to convert inquiries before competitors reply.',
    primaryCta: 'View Live Demos',
    secondaryCta: 'Start a Project',
    proofPoints: [
      { label: 'Static Speed', value: '< 1s load · Zero CMS bloat' },
      { label: 'Automation', value: 'Deterministic JSON routing' },
      { label: 'Agency Ops', value: 'Clean repos + Loom handoffs' },
      { label: 'Hosting', value: 'Cloudflare Pages / Vercel ready' },
    ],
  },

  engagements: {
    agency: {
      id: 'agency',
      label: 'Agency White-Label Partner',
      badge: 'For Digital Agencies & Studios',
      headline: 'Reliable engineering capacity that ships clean, responsive builds under your brand.',
      summary:
        'Drop me into your delivery pipeline for landing pages, multi-page client sites, or custom AI lead-capture workflows. You keep client strategy and account management—I deliver production-ready code on tight turnarounds.',
      highlights: [
        {
          title: '48–72 Hour Sprint Turnarounds',
          detail: 'Scoped landing pages and interactive lead calculators built and staged quickly without cutting responsive quality.',
        },
        {
          title: 'Clean, Maintainable Code',
          detail: 'Semantic HTML, Tailwind CSS, Vite, or Next.js—structured so your internal team can edit or extend anything effortlessly.',
        },
        {
          title: 'Loom Walkthrough Handoffs',
          detail: 'Every delivery includes a crisp 3–5 minute Loom video covering config files, deployment steps, and webhook test logs.',
        },
        {
          title: 'Quiet Async Communication',
          detail: 'Clear written updates in Slack, Linear, or Notion with zero meeting bloat and reliable UTC+8 overlap for US, AU, and EU teams.',
        },
      ],
      deliverables: [
        'White-label Git repository or static dist/ handoff',
        'Mobile-first QA tested at 375px and 1440px',
        'Single-file client config so you can clone builds across accounts',
        'Zero-bloat webhook & n8n JSON blueprints',
      ],
      ctaText: 'Discuss White-Label Capacity',
      briefDefaultTrack: 'Agency White-Label Partner',
    },
    direct: {
      id: 'direct',
      label: 'Direct Business Build',
      badge: 'For Clinics & Local Service Operators',
      headline: 'Turn ad clicks and late-night website visitors into qualified, booked appointments automatically.',
      summary:
        'Most service businesses lose high-intent leads because replies take hours or pricing is hidden. I build fast conversion sites paired with 24/7 AI receptionists and instant quote tools that lock calendar slots while you focus on delivery.',
      highlights: [
        {
          title: 'Conversion-First Landing Pages',
          detail: 'Clear pricing visibility, transparent availability, and instant mobile load speeds tuned for paid search and Meta traffic.',
        },
        {
          title: '24/7 Deterministic AI Lead Capture',
          detail: 'Answers service and pricing questions using your exact approved rates—never hallucinating quotes—and books real slots.',
        },
        {
          title: 'Built-In Guardrails & Routing',
          detail: 'Medical or urgent requests trigger immediate escalation banners while standard leads flow straight into your calendar and CRM.',
        },
        {
          title: 'You Own Everything',
          detail: 'Deployed to free/low-cost static hosting with direct calendar and webhook integrations—no mandatory monthly software markup.',
        },
      ],
      deliverables: [
        'Custom mobile-first website deployed to your domain',
        'Interactive instant quote calculator or AI receptionist widget',
        'Calendar API + instant SMS/email lead notification flow',
        '1-on-1 handover guide so your front desk can update prices in minutes',
      ],
      ctaText: 'Scope My Business Build',
      briefDefaultTrack: 'Direct Business Build',
    },
  },

  stackGroups: [
    {
      category: 'Frontend & Speed',
      description: 'Lean, accessible interfaces engineered for sub-second mobile performance.',
      items: [
        { name: 'HTML / CSS / JS', note: 'Semantic markup, zero-bloat vanilla ES modules' },
        { name: 'Tailwind CSS', note: 'Responsive design systems & strict utility discipline' },
        { name: 'Next.js & Vite', note: 'Static MPA builds & modern React/Next deployments' },
      ],
    },
    {
      category: 'Automation & AI Triage',
      description: 'Predictable workflows with strict input validation and zero fragile glue.',
      items: [
        { name: 'Python / FastAPI', note: 'Typed validation microservices & schema enforcement' },
        { name: 'n8n Workflows', note: 'Self-hosted orchestration, retries & dead-letter alerts' },
        { name: 'Webhooks & Calendar APIs', note: 'Google Calendar, Cal.com, Slack & CRM sync' },
      ],
    },
  ],

  quoteEngine: {
    vehicles: [
      { id: 'sedan', label: 'Sedan / Coupe', subtitle: 'Civic, Camry, Model 3', multiplier: 1.0, timeOffsetHrs: 0 },
      { id: 'crossover', label: 'Crossover / Small SUV', subtitle: 'CR-V, RAV4, CX-5', multiplier: 1.18, timeOffsetHrs: 0.5 },
      { id: 'suv', label: 'Full-Size SUV / Pickup', subtitle: 'Fortuner, F-150, Tahoe', multiplier: 1.38, timeOffsetHrs: 1.0 },
      { id: 'van', label: 'Van / Oversized', subtitle: 'HiAce, Sprinter, Odyssey', multiplier: 1.55, timeOffsetHrs: 1.5 },
    ],
    tiers: [
      {
        id: 'express',
        label: 'Express Refresh',
        basePrice: 120,
        baseHours: 1.5,
        summary: 'Two-bucket hand wash, iron decontamination, deep vacuum, steam wipe-down & SiO2 spray sealant.',
      },
      {
        id: 'full',
        label: 'Full Interior & Exterior',
        basePrice: 245,
        baseHours: 3.5,
        summary: 'Hot-water carpet extraction, leather conditioning, clay bar treatment, one-step gloss polish & 6-month polymer protection.',
      },
      {
        id: 'ceramic',
        label: 'Paint Correction + 3-Yr Ceramic',
        basePrice: 590,
        baseHours: 6.5,
        summary: 'Single-stage swirl removal (75%+ clarity), IPA panel prep, and pro-grade 9H ceramic coating on paint & trim.',
      },
    ],
    addons: [
      { id: 'engine', label: 'Engine Bay Detail', price: 45, hours: 0.5 },
      { id: 'pet', label: 'Heavy Pet Hair Extraction', price: 55, hours: 0.75 },
      { id: 'headlights', label: 'Headlight Restoration', price: 65, hours: 0.5 },
    ],
  },

  architectureDemo: {
    stages: [
      {
        step: '01',
        title: 'Inbound Capture',
        tech: 'Static Form / AI Widget',
        detail: 'Captures lead intent, service selection, preferred slot, and contact details with client-side pre-checks.',
      },
      {
        step: '02',
        title: 'Schema & Guardrail Layer',
        tech: 'FastAPI + Pydantic / JSON Schema',
        detail: 'Enforces strict types, allowed service enums, and urgent-keyword triage before any downstream automation fires.',
      },
      {
        step: '03',
        title: 'Deterministic Router',
        tech: 'n8n + Idempotency Keys',
        detail: 'Deduplicates retries, scores urgency, and routes leads to the exact branch queue in under 200ms.',
      },
      {
        step: '04',
        title: 'Calendar & Notification',
        tech: 'Calendar API + CRM Webhook',
        detail: 'Locks the calendar slot, sends instant confirmation SMS/email, and posts a structured card to staff Slack.',
      },
    ],
    whyCustomPoints: [
      {
        title: 'Deterministic Schema Control',
        detail: 'Every payload is validated against a strict JSON Schema contract before hitting your calendar or CRM—eliminating broken fields and partial leads.',
      },
      {
        title: 'Sub-200ms Webhook Execution',
        detail: 'Lightweight FastAPI endpoints and direct webhook calls eliminate bloated middleware polling delays so leads receive confirmation within seconds.',
      },
      {
        title: 'Zero Third-Party Platform Lock-In',
        detail: 'Works seamlessly alongside whatever CRM, ad stack, or landing page builder your agency or client already prefers—no forced migrations or per-seat SaaS tax.',
      },
    ],
    tabs: {
      schema: `{
  "$schema": "https://json-schema.org/draft/2020-12/schema",
  "title": "InboundLeadBooking",
  "type": "object",
  "required": ["idempotency_key", "source", "service_id", "slot_iso", "urgency", "contact"],
  "additionalProperties": false,
  "properties": {
    "idempotency_key": { "type": "string", "minLength": 12 },
    "source": { "enum": ["web_widget", "quote_calculator", "landing_form"] },
    "service_id": { "enum": ["pico_laser", "teeth_whitening", "full_detail", "ceramic_coat"] },
    "slot_iso": { "type": "string", "format": "date-time" },
    "urgency": { "enum": ["standard", "priority", "medical_escalation"] },
    "quoted_range_usd": {
      "type": "object",
      "required": ["min", "max"],
      "properties": {
        "min": { "type": "number", "minimum": 0 },
        "max": { "type": "number", "minimum": 0 }
      }
    },
    "contact": {
      "type": "object",
      "required": ["name", "channel", "handle"],
      "properties": {
        "name": { "type": "string", "minLength": 2 },
        "channel": { "enum": ["sms", "email", "whatsapp"] },
        "handle": { "type": "string", "minLength": 5 }
      }
    }
  }
}`,
      webhook: `{
  "event": "lead.slot_locked",
  "latency_ms": 142,
  "schema_valid": true,
  "idempotency_key": "req_20261203_9f4a21c8",
  "source": "web_widget",
  "service_id": "pico_laser",
  "slot_iso": "2026-12-05T14:00:00+08:00",
  "urgency": "standard",
  "quoted_range_usd": { "min": 145, "max": 215 },
  "contact": {
    "name": "Camille Reyes",
    "channel": "sms",
    "handle": "+63-917-555-0194"
  },
  "downstream_actions": [
    { "target": "google_calendar_api", "status": "201_created" },
    { "target": "n8n_crm_router", "status": "200_ok" },
    { "target": "sms_confirmation", "status": "queued_1.2s" }
  ]
}`,
      guardrail: `{
  "event": "lead.guardrail_escalated",
  "latency_ms": 38,
  "schema_valid": true,
  "automation_halted": true,
  "trigger_rule": "medical_red_flag_keyword",
  "matched_terms": ["severe pain", "bleeding"],
  "urgency": "medical_escalation",
  "action_taken": "Displayed urgent safety banner + routed direct phone alert to on-duty clinic nurse",
  "calendar_booking_blocked": true
}`,
    },
  },
};
