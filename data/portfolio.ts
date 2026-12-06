export const personalInfo = {
  name: "Jaskeerat Singh",
  location: "Chandigarh, India",
  email: "ijassandhu.dev@gmail.com",
  github: "https://github.com/ijassandhu",
  linkedin: "https://www.linkedin.com/in/jaskeerat-singh-77b3b3260/",
  resume:
    "https://drive.google.com/file/d/1duJKH-nCWsQop9CJTUpe8dp_22dS9EnQ/view?usp=drive_link",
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

export const navLinks = [
  { label: "Work", href: "#projects" },
  { label: "Services", href: "#services" },
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
] as const;

export const credibilityItems = [
  "MCP & Claude",
  "Enterprise AI",
  "Document AI",
  "AI Automation",
] as const;

export const profileSkillTags = ["MCP", "Claude", "OAuth", "Document AI"] as const;

export const aboutContent = {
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
      "One of three engineers building AskCruz, an AI company-knowledge layer that runs inside Claude. It's live at EOXS, 3GM Steel and Sabre Alloys.",
      "Built and owned the MCP connectors and the OAuth sign-in layer (Dynamic Client Registration, token-based access tiers, audited write access).",
      "Delivered the technical rollout for Sabre Alloys: 16 mailboxes ingested, and role-based access for 19 users limited by ERP menu.",
      "Built the ingestion pipelines that turn email, call and team-conversation data into a knowledge wiki stored in Postgres.",
      "Deployed and operated production services on DigitalOcean, including monitoring and latency fixes.",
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
      "Replaced manual data entry with structured JSON output for downstream business workflows.",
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
      "Claude can't see a company's email, calls or ERP, and when it can, each employee should only see what their role allows. AskCruz ships inside Claude through MCP and skill files, and is in production at EOXS, 3GM Steel and Sabre Alloys.",
    stack: ["MCP", "OAuth 2.0", "Python", "PostgreSQL", "Starlette", "Claude"],
    bullets: [
      "Built MCP servers and a unified OAuth sign-in connector (Dynamic Client Registration, 1-hour access and 30-day refresh tokens) where each user's token sets their access tier.",
      "Gave Claude write access to the team's Odoo workspace, with two-step confirmation and every change recorded under the user who made it.",
      "In production at EOXS, 3GM Steel and Sabre Alloys.",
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
    link: "https://github.com/ijassandhu/Brannon-Steel",
    linkLabel: "Code",
  },
] as const;
