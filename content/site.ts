// Single source of truth for every piece of copy and every link on the page.
// Edit text here; components only handle layout.

export type ExternalLink = {
  label: string;
  href: string;
  display?: string;
};

export type Project = {
  id: string;
  title: string;
  status: string;
  live?: boolean;
  note?: string;
  summary: string;
  detail?: string;
  flow: string[];
  stack?: string[];
  links?: ExternalLink[];
};

export type StackGroup = {
  title: string;
  items: string[];
};

export const site = {
  name: "Michael Rupisan",
  url: "https://michaelrupisan.vercel.app",
  sourceUrl: "https://github.com/mdrpsn/mike-rupisan-portfolio",

  meta: {
    title: "Michael Rupisan · AI Automation Engineer & Full-Stack Builder",
    description:
      "Automation workflows and the web apps in front of them. n8n, Python, MCP, Next.js. Project breakdowns with architecture and stack.",
  },

  nav: [
    { label: "Systems", href: "#systems" },
    { label: "Stack", href: "#stack" },
    { label: "Contact", href: "#contact" },
  ],

  hero: {
    kicker: [
      "Michael Rupisan",
      "AI Automation Engineer & Full-Stack Builder",
      "UTC+8 · Remote worldwide",
    ],
    headline: "Automation workflows and the web apps that sit in front of them.",
    subhead:
      "I build Next.js front ends wired into Python, FastAPI, and n8n automation backends. A form or app captures the input, a webhook hands it off, and the workflow qualifies, routes, or renders it. Below are three systems I built, with what each one runs on.",
    primaryCta: { label: "See the systems", href: "#systems" },
  },

  projects: [
    {
      id: "bayside",
      title: "Bayside Climate & Solar",
      status: "Live demo",
      live: true,
      note: "Fictional business",
      summary:
        "A quote-to-booking web app for a made-up air conditioning and solar installer, built to show automated lead qualification and instant scheduling. A visitor fills in a quote request, gets qualified, and picks an install slot in the same session.",
      detail:
        "Open the Automation X-Ray panel on the page to inspect the automation behind the form.",
      flow: ["Quote form", "Lead qualification", "Slot picker", "Booking confirmation"],
      stack: ["Next.js", "Tailwind CSS", "Vercel"],
      links: [
        {
          label: "Open live demo",
          href: "https://bayside-climate-solar.vercel.app",
          display: "bayside-climate-solar.vercel.app",
        },
      ],
    },
    {
      id: "video-pipeline",
      title: "Short-form video pipeline",
      status: "Local pipeline",
      summary:
        "Takes one long recording and cuts it into vertical short-form clips, each opening on a different hook. It runs locally as part of my own production workflow, with no hosted version.",
      flow: [
        "Source video",
        "faster-whisper word timestamps",
        "Hook + segment slicing",
        "FFmpeg vertical render",
      ],
      stack: ["Python", "faster-whisper", "FFmpeg"],
    },
    {
      id: "teahaus",
      title: "TEAHAUS POS",
      status: "Prototype",
      note: "Fictional brand",
      summary:
        "A point-of-sale interface for a fictional tea shop, with a manager back office locked behind a PIN. It is a prototype and is not in use at any store.",
      flow: ["Counter screen", "Manager PIN gate", "Back office"],
    },
  ] satisfies Project[],

  currentlyBuilding:
    "Restoflow, a POS and inventory platform for restaurants running more than one branch.",

  stack: [
    {
      title: "Automation & AI",
      items: [
        "n8n",
        "Model Context Protocol (MCP)",
        "Claude Code",
        "FastAPI",
        "Python",
        "Webhooks & API orchestration",
      ],
    },
    {
      title: "Web & Apps",
      items: ["Next.js", "TypeScript", "Tailwind CSS", "Supabase", "Vercel", "Cloudflare"],
    },
    {
      title: "Media pipelines",
      items: ["faster-whisper", "FFmpeg", "Remotion", "ElevenLabs TTS"],
    },
  ] satisfies StackGroup[],

  contact: {
    heading: "Hiring, or have a workflow you want automated?",
    body: "Send me a short description of the process on LinkedIn and I'll reply with how I'd build it. I'm open to full-time remote roles and contract work. Code for my public projects is on GitHub.",
    links: [
      {
        label: "LinkedIn",
        href: "https://www.linkedin.com/in/michaelrupisan/",
        display: "/in/michaelrupisan",
      },
      {
        label: "GitHub",
        href: "https://github.com/mdrpsn",
        display: "/mdrpsn",
      },
    ] satisfies ExternalLink[],
  },
};
