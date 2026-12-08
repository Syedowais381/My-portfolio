/* ------------------------------------------------------------------
   Every word on the site lives here. Edit this file to update content.
   ------------------------------------------------------------------ */

export const SITE = {
  name: "Syed Owais Quadri",
  first: "SYED OWAIS",
  last: "QUADRI",
  role: "Software Engineer",
  tagline: "Full-stack & backend systems · CRM, automation & applied AI",
  location: "Kalaburagi, India",
  timezone: "Asia/Kolkata",
  email: "oquadri381@gmail.com",
  socials: {
    github: "https://github.com/Syedowais381",
    linkedin: "https://www.linkedin.com/in/syed-owais-quadri-60621922a/",
    instagram: "https://www.instagram.com/_ali_6618/",
    resume: "/resume.pdf",
  },
};

export const HERO_STATS = [
  { value: "70K", label: "Prospects indexed by a lead platform I built" },
  { value: "38", label: "Secured REST handlers in a multi-tenant ERP" },
  { value: "07", label: "Languages sandboxed in my code engine" },
];

export const ABOUT = {
  lead: "I build the parts of software people don't see: the APIs, the data pipelines and the automation that keep the screen honest.",
  body: [
    "I'm a Computer Science undergrad (B.E., May 2027) currently working as a CRM & Automation Specialist at Flobotify. Day to day that means Next.js client portals, OAuth and webhook integrations, and automation that agencies depend on.",
    "Outside work I build backend-heavy systems: a Docker-sandboxed code execution engine in Java 21 and Spring Boot, a multi-tenant ERP with Row-Level Security, and a telemetry pipeline that drives a 3D attack globe.",
    "I'm looking for Software Engineering roles focused on backend systems, integrations and scalable cloud architecture.",
  ],
  facts: [
    { k: "Based in", v: "Kalaburagi, IN" },
    { k: "Studying", v: "B.E. CSE · CGPA 8.2" },
    { k: "Graduating", v: "May 2027" },
    { k: "Currently", v: "Flobotify" },
  ],
};

export type Job = {
  company: string;
  role: string;
  period: string;
  status?: "current";
  stack: string[];
  points: string[];
};

export const EXPERIENCE: Job[] = [
  {
    company: "Flobotify",
    role: "CRM & Automation Specialist",
    period: "Nov 2026 — Present",
    status: "current",
    stack: ["Next.js", "TypeScript", "Supabase", "PostgreSQL", "n8n", "Pipedream", "GoHighLevel", "Playwright"],
    points: [
      "Own end-to-end CRM and automation delivery for agency clients in hospitality, events, property management and coaching, from solution design through handover.",
      "Build Next.js / TypeScript client portals and reporting dashboards on Supabase. Re-architected a multi-location analytics portal into a typed app with an agency-wide comparison view.",
      "Integrate Google Ads, Meta and GoHighLevel via REST, OAuth and webhooks, with scheduled data-sync pipelines that keep reporting current.",
      "Migrate clients between CRM platforms and build lifecycle automation for payments, nurture, reactivation and onboarding.",
      "Validate releases with Playwright E2E tests, unit tests and custom scrapers for data checks.",
    ],
  },
  {
    company: "Xryte Byte Technologies",
    role: "Software Developer Intern",
    period: "Aug 2026 — Nov 2026",
    stack: ["Next.js", "React", "Spring Boot", "REST", "Webhooks", "CI/CD"],
    points: [
      "Shipped client-facing full-stack apps in Next.js and React on top of Spring Boot REST endpoints and relational data models.",
      "Built automated CRM pipelines with webhook integrations and scheduled workers, cutting lead-processing and notification latency.",
      "Owned production modules, triaged defects and ran code reviews inside a Git-based CI/CD sprint cycle.",
    ],
  },
  {
    company: "Independent",
    role: "Freelance Software Developer",
    period: "Jan 2026 — Present",
    status: "current",
    stack: ["Next.js", "TypeScript", "Supabase", "PostgreSQL", "Apify", "Playwright"],
    points: [
      "Deliver custom full-stack apps and backend automation for real estate, travel and marketing clients, from requirements through cloud deployment.",
      "Built an automated LinkedIn lead-discovery platform with 10 optimized REST endpoints that filter and aggregate ~70,000 structured prospects.",
    ],
  },
];

export type Project = {
  slug: string;
  name: string;
  kind: string;
  year: string;
  summary: string;
  points: string[];
  stack: string[];
  metrics: { value: string; label: string }[];
  image?: string;
  video?: string;
  live?: string;
};

export const PROJECTS: Project[] = [
  {
    slug: "rig-base",
    name: "Rig-Base",
    kind: "Multi-tenant enterprise ERP",
    year: "2026 —",
    summary:
      "One governed workspace for finance, HR, inventory, CRM and supply chain, with tenant data kept isolated at the database layer.",
    points: [
      "Role-based access paired with PostgreSQL Row-Level Security for full data isolation between organizations.",
      "Stripe and Razorpay webhook flows for automated invoice billing.",
      "Gemini API integration that writes executive summaries from live data.",
    ],
    stack: ["Next.js", "TypeScript", "PostgreSQL", "Supabase", "Gemini", "Stripe", "Razorpay"],
    metrics: [
      { value: "6", label: "Business modules" },
      { value: "54", label: "Page routes" },
      { value: "38", label: "API handlers" },
    ],
    image: "/projects/rig-base-1.png",
    live: "https://rig-base.vercel.app/",
  },
  {
    slug: "codepulz",
    name: "CodePulz",
    kind: "Sandboxed code execution engine",
    year: "2025",
    summary:
      "Runs untrusted code inside ephemeral Docker containers and streams the terminal back to the browser in real time.",
    points: [
      "Every run is capped at 0.5 CPU / 256 MB with a strict 60-second timeout.",
      "Bidirectional WebSockets stream live terminal I/O to the React client.",
      "REST management endpoints for container health telemetry, documented with OpenAPI / Swagger.",
    ],
    stack: ["Java 21", "Spring Boot 3", "Docker", "WebSockets", "OpenAPI", "React"],
    metrics: [
      { value: "7", label: "Languages" },
      { value: "256MB", label: "Memory cap" },
      { value: "60s", label: "Hard timeout" },
    ],
    image: "/projects/codepulz-1.png",
  },
  {
    slug: "ddos-tracker",
    name: "DDoS Tracker",
    kind: "3D attack visualization",
    year: "2026",
    summary:
      "A telemetry ingestion service in Spring Boot feeding a WebGL globe that plots attack trajectories as they arrive.",
    points: [
      "High-throughput ingestion with Spring Data JPA, indexed for fast queries over high-volume attack metrics in MySQL.",
      "Three.js globe in Next.js plotting geographic attack paths in real time.",
      "Whole stack containerized with Docker Compose.",
    ],
    stack: ["Java 21", "Spring Boot", "JPA", "MySQL", "Three.js", "Docker Compose"],
    metrics: [
      { value: "3D", label: "WebGL globe" },
      { value: "RT", label: "Live trajectories" },
      { value: "1×", label: "Compose up" },
    ],
    video: "/projects/ddos-demo.mp4",
  },
];

export const SIDE_PROJECTS = [
  {
    name: "StreakTracker",
    note: "Realtime habit tracker with live leaderboards · Next.js + Supabase Realtime",
    live: "https://streak.aidaptics.com/",
    image: "/projects/streaktracker-1.png",
  },
  {
    name: "Consultancy site",
    note: "Conversion-focused engineering consultancy website · Next.js",
    live: "https://ckeng.netlify.app/",
    image: "/projects/consultancy-1.png",
  },
];

/** Automation systems shipped for freelance clients, rendered as pipelines. */
export const SYSTEMS = [
  {
    name: "Speed-to-lead engine",
    market: "Real estate",
    result: "< 90s first response",
    flow: ["Meta lead ads", "GoHighLevel", "n8n router", "WhatsApp", "Calendly"],
  },
  {
    name: "Data pipeline & outreach",
    market: "Travel",
    result: "80% faster sourcing",
    flow: ["Python sourcing", "Airtable scoring", "n8n + Make", "CRM sync", "Nurture"],
  },
  {
    name: "Creator lead scraper",
    market: "Growth ops",
    result: "~70K leads captured",
    flow: ["Targeting rules", "Apify + Playwright", "Python classify", "Airtable", "Outreach"],
  },
  {
    name: "Client reporting sync",
    market: "Agencies",
    result: "Always-current dashboards",
    flow: ["Google Ads / Meta", "OAuth + webhooks", "Scheduled sync", "Supabase", "Next.js portal"],
  },
];

export const SKILLS = [
  { group: "Languages", items: ["Java 21", "TypeScript", "JavaScript", "Python", "SQL"] },
  {
    group: "Backend & APIs",
    items: ["Spring Boot 3", "Spring Data JPA", "Hibernate", "FastAPI", "REST", "WebSockets", "Webhooks", "OAuth 2.0"],
  },
  { group: "Frontend", items: ["Next.js", "React", "Redux", "Tailwind", "Three.js"] },
  { group: "Data", items: ["PostgreSQL", "Supabase", "MySQL", "Row-Level Security", "Migrations"] },
  { group: "Cloud & DevOps", items: ["Docker", "Compose", "Vercel", "AWS EC2/S3", "Azure", "GitHub Actions", "Linux"] },
  { group: "Testing", items: ["Playwright", "Unit tests", "Scrapers", "Postman", "Swagger"] },
  {
    group: "AI & Automation",
    items: ["Gemini", "LangChain", "LangGraph", "RAG", "n8n", "Make", "Zapier", "Pipedream", "GoHighLevel"],
  },
];

export const TICKER = [
  "Spring Boot",
  "Next.js",
  "PostgreSQL",
  "Docker",
  "TypeScript",
  "Java 21",
  "WebSockets",
  "Supabase",
  "n8n",
  "Playwright",
  "LangGraph",
  "Three.js",
];

export const EDUCATION = {
  degree: "B.E. Computer Science & Engineering",
  school: "PDA College of Engineering, Kalaburagi",
  period: "Expected May 2027",
  score: "CGPA 8.2 / 10",
  coursework: ["Data Structures & Algorithms", "DBMS", "Operating Systems", "Computer Networks", "OOP"],
  focus: ["Backend engineering", "Distributed systems", "API & integration design", "Multi-tenant systems", "Applied AI"],
};
