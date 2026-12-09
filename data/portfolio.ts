export const personalInfo = {
  name: "Jaskeerat Singh",
  location: "Chandigarh, India",
  email: "ijassandhu.dev@gmail.com",
  github: "https://github.com/ijassandhu",
  linkedin: "https://www.linkedin.com/in/ijassandhu/",
  resume:
    "https://drive.google.com/file/d/18XPU4D74J7lR20I2T7-4IQF__MlvljSv/view?usp=drive_link",
} as const;

export const heroContent = {
  eyebrow: "AI ENGINEER / MCP / ENTERPRISE AI INTEGRATION",
  headline:
    "I build production AI that works on a company's real data: connected to their email, calls and ERP, with access control from day one.",
  paragraph:
    "Currently building AskCruz, live at EOXS, 3GM Steel and Sabre Alloys in the US and Canada.",
  supporting:
    "Based in Chandigarh, India, working remotely with US teams. Open to AI Engineer roles and freelance projects.",
} as const;

export const heroProof = {
  label: "In production at",
  companies: ["EOXS", "3GM Steel", "Sabre Alloys"],
  region: "US & Canada",
} as const;

export const navLinks = [
  { label: "Work", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
] as const;

// About section photo carousel. Entries with src: null render as a
// placeholder slide until real photos are added to public/images/.
export const aboutPhotos = [
  { src: "/images/about-rooftop.jpg", alt: "Jaskeerat Singh on a rooftop at night", position: "center 62%" },
  { src: "/images/about-sunset.jpg", alt: "Jaskeerat watching the sunset on a beach", position: "70% center" },
  { src: "/images/about-coast.jpg", alt: "Jaskeerat standing on rocks by the sea", position: "center 55%" },
  { src: "/images/about-night.jpg", alt: "Jaskeerat on a hilltop at night", position: "center 40%" },
] as const;

export const aboutCards = {
  ai: {
    label: "AI Interest",
    title: "AI Agents",
    body: "Especially agents that can act safely on real company data: connected through MCP, limited by what each user is allowed to see, and confirming before they change anything.",
  },
  content: {
    label: "Content",
    title: "Off the Clock",
    body: "I make short Instagram videos: music, comedy and cinematic clips.",
  },
  hobbies: {
    label: "Outside Work",
    title: "What I Enjoy",
    items: ["Chess", "Music", "Travelling"],
  },
  location: {
    label: "Location & Availability",
    title: "Chandigarh, India",
    body: "Working remotely with US and Canadian teams. Open to AI Engineer roles and freelance projects.",
    footnote: "B.Tech in Computer Science · Graduated 2026",
  },
} as const;

export const credibilityItems = [
  "MCP & Claude",
  "Enterprise AI",
  "Document AI",
  "AI Automation",
] as const;

export const profileSkillTags = ["MCP", "Claude", "OAuth", "Document AI"] as const;

export const aboutContent = {
  personalLine:
    "Outside of shipping AI, I travel, play chess and make short videos.",
  paragraphs: [
    "My work connects AI to the systems a company already runs on: MCP servers, OAuth sign-in, role-based access, and ingestion pipelines that turn mailboxes, calls and ERP data into a knowledge base people can query.",
    "AI that's reliable on messy real-world data, respects who's allowed to see what, and that people use every day, not just in a demo.",
    "I work AI-first. I design the architecture, set the constraints and write the prompts, then direct Claude Code to implement. I review, test and own everything that ships to production.",
  ],
  highlights: [
    {
      title: "Production AI Systems",
      description: "Shipped to real companies in the US and Canada, not just demos.",
    },
    {
      title: "Claude + MCP Integrations",
      description: "Connecting Claude to ERPs, email and internal tools with access control.",
    },
    {
      title: "AI-Native Engineering",
      description: "I design the architecture and direct Claude Code; I review, test and own what ships.",
    },
  ],
  education: {
    degree: "B.Tech in Computer Science",
    institution: "Chandigarh Group of Colleges, Landran",
    period: "2022 - 2026 (Graduated)",
  },
} as const;

export const experiences = [
  {
    role: "AI Engineer",
    company: "AskCruz",
    location: "New York, USA (Remote)",
    period: "Sep 2026 - Present",
    current: true,
    bullets: [
      "One of three engineers building AskCruz, an AI company-knowledge layer that runs inside Claude. It's live at EOXS, 3GM Steel and Sabre Alloys, used by 41 people.",
      "At one distribution client, leadership uses it daily for meeting prep, morning briefs and sales reports.",
      "Built and owned the MCP connectors and the OAuth sign-in layer (Dynamic Client Registration, token-based access tiers, audited write access).",
      "Delivered the technical rollout for Sabre Alloys on DigitalOcean: 16 mailboxes ingested, and role-based access for 19 users limited by ERP menu.",
      "Built the ingestion pipelines that turned 44,000+ email threads and 2,700 call transcripts into a 3,300-page knowledge wiki in Postgres.",
    ],
  },
  {
    role: "AI Engineer",
    company: "EOXS",
    location: "New York, USA (Remote)",
    period: "Mar 2026 - Sep 2026",
    current: false,
    bullets: [
      "Built an LLM extraction pipeline for steel mill test reports (MTRs) for Brannon Steel, with layout-specific prompts, validation and retry logic.",
      "Cut a spec-matching query from 511s to 16s in testing, and added prompt caching for an estimated 40-45% lower chatbot cost.",
      "Worked on the early AskCruz pilot inside EOXS: MCP connectors, OAuth setup and data ingestion.",
    ],
  },
] as const;

export const skillCategories = [
  {
    label: "AI",
    skills: ["Claude (API, Claude Code, Skills)", "MCP", "Prompt Engineering", "RAG", "Document Extraction"],
  },
  {
    label: "Backend",
    skills: ["Python", "FastAPI", "Starlette", "uvicorn"],
  },
  {
    label: "Data",
    skills: ["PostgreSQL", "Full-text Search (pg_trgm)", "SQL Migrations", "MongoDB"],
  },
  {
    label: "Auth & Security",
    skills: ["OAuth 2.0 (Dynamic Client Registration)", "Role-based Access", "Token Management"],
  },
  {
    label: "Infrastructure",
    skills: ["DigitalOcean", "Hetzner", "Ubuntu", "nginx", "systemd", "Let's Encrypt", "Vercel"],
  },
  {
    label: "Integrations",
    skills: ["Odoo", "Gmail Pub/Sub", "Zoho", "Fireflies", "Fathom", "n8n"],
  },
] as const;

export const projects = [
  {
    title: "AskCruz: Claude ↔ Company Systems over MCP",
    type: "Enterprise AI / MCP Integration",
    description:
      "AskCruz connects Claude to a company's email, calls and ERP through MCP, so each employee sees only what their role allows. Live at EOXS, 3GM Steel and Sabre Alloys, used by 41 people.",
    stack: ["MCP", "OAuth 2.0", "Python", "PostgreSQL", "Starlette", "Claude"],
    bullets: [
      "Built MCP servers and a unified OAuth sign-in connector, where each user's token sets their access tier.",
      "Gave Claude write access to the team's Odoo workspace, with two-step confirmation and every change recorded under the user who made it.",
    ],
    link: "",
    linkLabel: "",
  },
  {
    title: "Sabre Alloys: Company-wide AI Rollout",
    type: "Client Deployment / Knowledge Ingestion",
    description:
      "A Houston specialty-metals distributor's knowledge was spread across 16 inboxes and its Odoo ERP. Rolled out in December 2026, nearly the whole company can now query its own data in Claude.",
    stack: ["DigitalOcean", "FastAPI", "PostgreSQL", "Odoo", "Claude Haiku & Sonnet"],
    bullets: [
      "Set up a dedicated production server with OAuth for both MCP and Odoo, and built raw and wiki ingestion for 16 employee mailboxes.",
      "Implemented role-based access for 19 users (5 leadership, 14 standard), with each user's AI access limited to their own Odoo menus.",
    ],
    link: "",
    linkLabel: "",
  },
  {
    title: "MTR Extraction for EOXS / Brannon Steel",
    type: "Document AI / LLM Automation",
    description:
      "Mill test report PDFs come in a different layout from each manufacturer, so their data was typed in by hand. An LLM extraction pipeline replaced manual entry with automated processing.",
    stack: ["LLMs", "PDF Processing", "JSON Validation", "n8n"],
    bullets: [
      "Built extraction with layout-specific prompts for each manufacturer's MTR format.",
      "Added validation and retry logic to produce reliable, structured JSON for downstream workflows.",
    ],
    link: "",
    linkLabel: "",
  },
] as const;
