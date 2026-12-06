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
        "A quote-to-booking demo for a fictional air conditioning and solar installer. A visitor gets a price estimate and an AI text reply with their numbers, then picks a site inspection time and gets a booking reference.",
      detail: "Open the Automation X-Ray panel on the page to see what runs behind the form.",
      flow: ["Estimate form", "AI SMS reply", "Inspection time picker", "Booking reference"],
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
      id: "raffle",
      title: "Raffle Slot Form",
      status: "Live app",
      live: true,
      summary:
        "A slot booking app that runs on Cloudflare Pages and Google Apps Script, with no paid infrastructure. Visitors reserve numbers on a live 1-100 board, get a timed hold, and upload payment proof. An organizer approves or rejects each claim from a PIN-protected admin screen.",
      detail:
        "A script lock stops two people from claiming the same number. Each claim carries a token, so a retried submission on a flaky mobile connection returns the existing order. The board is cached against cold starts, the public view shows only masked names, and Playwright tests cover the flow end to end.",
      flow: [
        "Live 1-100 board",
        "Timed hold + script lock",
        "Proof upload (Drive)",
        "PIN admin review",
        "Public board update",
      ],
      stack: ["JavaScript", "Google Apps Script", "Google Sheets & Drive", "Cloudflare Pages", "Playwright"],
      links: [
        {
          label: "Open live app",
          href: "https://raffleslotform.pages.dev",
          display: "raffleslotform.pages.dev",
        },
        {
          label: "Source",
          href: "https://github.com/mdrpsn/raffle-web-form",
          display: "github.com/mdrpsn/raffle-web-form",
        },
      ],
    },
    {
      id: "video-pipeline",
      title: "Short-form video pipeline",
      status: "Local pipeline",
      note: "MCP server",
      summary:
        "A local MCP server that lets Claude edit short-form video. It reads a folder of raw clips and renders three versions of the same edit, each opening on a different hook, with burned-in brand captions and a CTA end card.",
      detail:
        "Claude picks the hooks from the word-level transcript and writes them to a timeline file. A revision re-renders only the variant that changed.",
      flow: [
        "Raw clips",
        "FFmpeg silence detection",
        "faster-whisper word timestamps",
        "Claude picks 3 hooks",
        "FFmpeg render 9:16 + 4:5",
      ],
      stack: ["Python", "faster-whisper", "FFmpeg"],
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
