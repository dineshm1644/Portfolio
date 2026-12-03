/* ------------------------------------------------------------------ */
/*  Portfolio content — single source of truth (from Dinesh M resume)  */
/*  Internal system sizes and performance figures (tables, procedures, */
/*  controllers, pages, screens, visit/IRN counts, timings) are        */
/*  intentionally not listed.                                          */
/* ------------------------------------------------------------------ */

export const PROFILE = {
  name: "Dinesh M",
  firstName: "Dinesh",
  lastName: "M",
  role: "Full Stack Developer",
  company: "Finefix Info Tech Pvt Ltd",
  companyShort: "Finefix Info Tech",
  location: "Avinashi, Tiruppur",
  locationFull: "Avinashi, Tiruppur – 641654, Tamil Nadu, India",
  phone: "+91 63796 44300",
  phoneRaw: "+916379644300",
  email: "dineshm16404@gmail.com",
  github: "https://github.com/dineshm1644",
  githubHandle: "dineshm1644",
  linkedin: "https://www.linkedin.com/in/dinesh-m-025430258",
  linkedinHandle: "dinesh-m-025430258",
  resumeUrl: "/Dinesh_M_Resume.pdf",
  photo: "/dineshimg.jpeg",
  since: "Aug 2024",
  tagline:
    "I design the database, write the API and ship the screens — end-to-end ERP software that real businesses run on every day.",
  languages: ["Tamil", "English"],
  strengths: ["Problem-solving", "Time management", "Team collaboration", "ERP solutions"],
} as const;

export const NAV_LINKS = [
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Architecture", href: "#architecture" },
  { label: "Credentials", href: "#credentials" },
  { label: "Contact", href: "#contact" },
] as const;

export const HERO_ROLES = [
  "ERP platforms",
  ".NET 8 APIs",
  "Next.js clients",
  "SQL Server schemas",
  "Expo mobile apps",
] as const;

export const HERO_STATS = [
  { value: 2, suffix: "+", label: "Years shipping ERP" },
  { value: 5, suffix: "", label: "ERP products" },
  { value: 3, suffix: "", label: "Platforms · web, mobile, desktop" },
  { value: 10, suffix: "+", label: "Integrations wired" },
] as const;

/* Layers of the interactive stack in the hero, bottom to top */
export const STACK_LAYERS = [
  { key: "db", title: "SQL Server 2022", sub: "Procedures · SSDT", color: "#fbbf24", icon: "Database" },
  { key: "api", title: ".NET 8 Web API", sub: "Dapper · JWT · SignalR", color: "#a78bfa", icon: "Server" },
  { key: "web", title: "Next.js 16", sub: "React 19 · TypeScript", color: "#8b5cf6", icon: "Monitor" },
  { key: "mobile", title: "Expo mobile", sub: "React Native · Expo", color: "#22d3ee", icon: "Smartphone" },
] as const;

export const TECH_ROW_A = [
  "C#", ".NET 8", "ASP.NET Core Web API", "Dapper", "SQL Server 2022", "T-SQL",
  "SSDT", "JWT", "SignalR", "QuestPDF", "ClosedXML", "PuppeteerSharp", "Node.js",
] as const;

export const TECH_ROW_B = [
  "TypeScript", "Next.js 16", "React 19", "MUI v7", "Zustand", "TanStack Table",
  "React Hook Form", "Zod", "Expo SDK 58", "React Native", "expo-router",
  "GST e-Invoice", "TallyPrime XML", "MSG91", "Qlik", "Stimulsoft", "Syncfusion", "Claude Code",
] as const;

export const JOURNEY = [
  {
    phase: "01",
    period: "Aug 2024 – May 2025",
    title: "Backend",
    text: "C# .NET 8 services, MS SQL stored procedures, REST APIs and BI reports for ERP modules on Spin Suit ERP.",
    tags: ["C#", ".NET 8", "SQL Server", "Qlik"],
  },
  {
    phase: "02",
    period: "Jun 2025 – Oct 2025",
    title: "Frontend",
    text: "Moved into frontend while migrating the Woven ERP Windows desktop application to the web.",
    tags: ["React", "Next.js", "TypeScript", "MUI"],
  },
  {
    phase: "03",
    period: "Nov 2025 – Present",
    title: "Full Stack",
    text: "Own the whole stack: SQL Server, .NET 8 APIs, Next.js/React web clients and an Expo/React Native mobile app.",
    tags: ["Full stack", "Expo", "SignalR", "GST"],
  },
] as const;

export interface Highlight {
  id: string;
  size: "sm" | "wide";
  title: string;
  detail: string;
  icon: string;
}

export const HIGHLIGHTS: Highlight[] = [
  {
    id: "ownership",
    size: "wide",
    icon: "Layers",
    title: "End-to-end ownership",
    detail:
      "Designed the SSDT data model, the .NET 8 API (Dapper over stored procedures, JWT with refresh tokens) and the Next.js client of Fine ERP as primary developer — live for a client since April 2026.",
  },
  {
    id: "gst",
    size: "sm",
    icon: "Shield",
    title: "GST e-invoicing",
    detail: "IRN and e-way bill generation with token caching, retry and failure logging for invoices and credit notes.",
  },
  {
    id: "reports",
    size: "sm",
    icon: "FileSpreadsheet",
    title: "Statutory & financial reports",
    detail: "GSTR-1, GSTR-3B, HSN Summary, Balance Sheet, P&L, Trial Balance and payroll statements on virtualised grids with Excel/PDF export.",
  },
  {
    id: "collections",
    size: "sm",
    icon: "PhoneCall",
    title: "Receivables follow-up",
    detail: "Due buckets, promise-to-pay tracking, credit-limit enforcement and automatic order blocking for daily collection calls.",
  },
  {
    id: "mobile",
    size: "sm",
    icon: "Smartphone",
    title: "Offline-tolerant field app",
    detail: "GPS check-in/out, PIN + biometric login, push notifications, map views and automation-raised follow-ups.",
  },
  {
    id: "integrations",
    size: "sm",
    icon: "Plug",
    title: "Integrations",
    detail: "MSG91 SMS/WhatsApp, SMTP email, SignalR chat, TallyPrime XML, QuestPDF and PuppeteerSharp PDFs.",
  },
  {
    id: "ai",
    size: "sm",
    icon: "Sparkles",
    title: "AI-assisted development",
    detail:
      "Claude Code produces first implementations of procedures, endpoints and screens on Fine ERP and Garments ERP; every change is code-reviewed and tested before release.",
  },
];

export const EXPERIENCE = {
  company: "Finefix Info Tech Pvt Ltd",
  role: "Full Stack Developer",
  period: "Aug 2024 – Present",
  location: "Tiruppur, Tamil Nadu",
  phases: [
    {
      period: "Aug 2024 – May 2025",
      title: "Backend Developer",
      product: "Spin Suit ERP",
      text: "Built C# .NET 8 services, MS SQL stored procedures, REST APIs and BI reports (Qlik, Stimulsoft, Syncfusion) for ERP modules.",
      tags: ["C#", ".NET 8", "MS SQL", "REST", "Qlik", "Stimulsoft", "Syncfusion"],
    },
    {
      period: "Jun 2025 – Oct 2025",
      title: "Frontend transition",
      product: "Woven ERP",
      text: "Moved into frontend development while migrating the Woven ERP Windows desktop application to the web.",
      tags: ["React", "Next.js", "TypeScript", "MUI"],
    },
    {
      period: "Nov 2025 – Sep 2026",
      title: "Full Stack Developer",
      product: "Fine ERP — web & mobile",
      text: "Independently built the Fine ERP web application as primary developer, live for a client since April 2026, then delivered its field-force mobile app on Expo/React Native.",
      tags: ["SQL Server", ".NET 8", "Next.js", "Expo", "GST e-Invoice", "SignalR", "Claude Code"],
    },
    {
      period: "Oct 2026 – Present",
      title: "Full Stack Developer",
      product: "Garments ERP",
      text: "Working full stack on a multi-company garments manufacturing ERP: SQL Server stored procedures, ASP.NET Core APIs and Next.js/React screens.",
      tags: ["ASP.NET Core", "SQL Server", "Next.js 16", "React 19", "TanStack", "QuestPDF", "Claude Code"],
    },
  ],
  highlights: [
    "Independently built Fine ERP web as primary developer.",
    "Delivered both web and mobile applications, with GST e-invoicing, TallyPrime export, SMS/WhatsApp/email and SignalR integrations.",
    "Currently working full stack on Garments ERP.",
  ],
} as const;

export type ProjectVisual = "garments" | "mobile" | "fineweb" | "woven" | "spinsuit";

export interface Project {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  period: string;
  role: string;
  status: string;
  /** Overview: what the product is, without internal process flows */
  summary: string;
  metrics: { value: string; label: string }[];
  /** Technical scope, kept short */
  highlights: string[];
  stack: string[];
  accent: string;
  accentSoft: string;
  visual: ProjectVisual;
  /** Built with Claude Code as an AI pair programmer */
  ai?: boolean;
}

export const PROJECTS: Project[] = [
  {
    id: "garments-erp",
    index: "01",
    title: "Garments ERP",
    subtitle: "Garments manufacturing",
    period: "Oct 2026 – Present",
    role: "Full Stack Developer",
    status: "In progress",
    summary:
      "A multi-company ERP for garments manufacturers that brings production, inventory, job work, sales, purchase and accounts into one platform, with GST and TallyPrime built in.",
    metrics: [
      { value: "Multi-company", label: "architecture" },
      { value: "Manufacturing", label: "domain" },
      { value: "GST + Tally", label: "integrated" },
      { value: "Web", label: "platform" },
    ],
    highlights: [
      "Full-stack delivery: SQL Server stored procedures, ASP.NET Core Web API and Next.js/React screens in a multi-company codebase.",
      "Platform services: QuestPDF print formats, Excel imports, GST e-invoice / e-way bill and TallyPrime integrations.",
      "AI-assisted development with Claude Code: first implementations of procedures, endpoints and screens, code-reviewed and tested before merge.",
    ],
    stack: ["ASP.NET Core Web API", "SQL Server", "Next.js 16", "React 19", "TypeScript", "MUI", "TanStack", "SignalR", "QuestPDF", "Claude Code"],
    accent: "#f59e0b",
    accentSoft: "rgba(245, 158, 11, 0.14)",
    visual: "garments",
    ai: true,
  },
  {
    id: "fine-erp-mobile",
    index: "02",
    title: "Fine ERP Mobile",
    subtitle: "Field-force companion app",
    period: "May 2026 – Sep 2026",
    role: "Full Stack Developer",
    status: "Shipped",
    summary:
      "Offline-tolerant companion app for Fine ERP that lets field staff record visits, collections and daily plans against live ERP data.",
    metrics: [
      { value: "Offline", label: "tolerant" },
      { value: "GPS", label: "check-in / out" },
      { value: "Biometric", label: "+ PIN login" },
      { value: "Push", label: "notifications" },
    ],
    highlights: [
      "GPS visit check-in/out, day plan vs actual, collections, product catalogues and payslips.",
      "PIN and biometric login with secure token storage, push notifications and map-based views.",
      "Integrated with the .NET 8 REST APIs and SQL Server procedures; ERP automation raises follow-up tasks on the agent's device.",
    ],
    stack: ["Expo SDK 58", "React Native", "expo-router", "expo-location", "expo-camera", "expo-notifications", "local-authentication", "secure-store", "react-native-maps", ".NET 8 API", "SQL Server"],
    accent: "#22d3ee",
    accentSoft: "rgba(34, 211, 238, 0.14)",
    visual: "mobile",
  },
  {
    id: "fine-erp-web",
    index: "03",
    title: "Fine ERP Web",
    subtitle: "Independent, end-to-end ownership",
    period: "Nov 2025 – Apr 2026",
    role: "Primary developer",
    status: "Live since Apr 2026",
    summary:
      "GST-compliant ERP for Indian businesses covering financial accounting, inventory, CRM, payroll and communications, built on a Tally-like transaction model with multi-company isolation.",
    metrics: [
      { value: "Live", label: "since Apr 2026" },
      { value: "GST", label: "e-invoicing" },
      { value: "Multi-company", label: "isolation" },
      { value: "Web", label: "platform" },
    ],
    highlights: [
      "Full-stack ownership: SSDT data model, .NET 8 API with Dapper over stored procedures and JWT refresh-token auth, and the Next.js client.",
      "GST e-invoicing: IRN and e-way bill generation with token caching, retry and failure logging for invoices and credit notes.",
      "Statutory and financial reporting: GSTR-1, GSTR-3B, HSN Summary, Balance Sheet, P&L, Trial Balance and payroll statements on virtualised TanStack grids with server-rendered Excel/PDF export.",
      "Performance engineering: rewrote the Outstanding Receivables report as a single set-based pass for sub-second response, without index changes.",
      "Accounting correctness: aligned discount accounting with Tally semantics and migrated historical vouchers in one transaction with per-voucher balance checks and full rollback.",
      "Receivables follow-up module: due buckets, promise-to-pay tracking, credit-limit enforcement and automatic order blocking.",
      "Integrations: MSG91 SMS/WhatsApp, SMTP email, SignalR chat and TallyPrime XML export; QuestPDF and PuppeteerSharp for invoice, payslip and sticker PDFs.",
      "AI-assisted development with Claude Code across the stack — procedure drafts, controller scaffolding, screen generation and refactors — with code review and testing before every release.",
    ],
    stack: [".NET 8", "C#", "SQL Server 2022", "Dapper", "Next.js 16", "React 19", "TypeScript", "MUI v7", "TanStack Table", "Zustand", "React Hook Form", "Zod", "SignalR", "QuestPDF", "ClosedXML", "Claude Code"],
    accent: "#8b5cf6",
    accentSoft: "rgba(139, 92, 246, 0.16)",
    visual: "fineweb",
    ai: true,
  },
  {
    id: "woven-erp",
    index: "04",
    title: "Woven ERP",
    subtitle: "Windows desktop → web migration",
    period: "Jun 2025 – Oct 2025",
    role: "Frontend Developer",
    status: "Delivered",
    summary:
      "Migration of an existing Windows desktop ERP to a web application — the project where backend-only work turned into full-stack work.",
    metrics: [
      { value: "Desktop", label: "from" },
      { value: "Web", label: "to" },
      { value: "5 mo", label: "duration" },
    ],
    highlights: [
      "Rebuilt desktop forms as React, Next.js, TypeScript and MUI screens.",
      "First hands-on frontend project; began the move from backend-only to full-stack ownership.",
    ],
    stack: ["React", "Next.js", "TypeScript", "MUI", ".NET 8", "SQL Server"],
    accent: "#34d399",
    accentSoft: "rgba(52, 211, 153, 0.14)",
    visual: "woven",
  },
  {
    id: "spin-suit-erp",
    index: "05",
    title: "Spin Suit ERP",
    subtitle: "Backend services & BI reporting",
    period: "Sep 2024 – May 2025",
    role: "Backend Developer",
    status: "Delivered",
    summary:
      "Backend services in C# .NET 8 with MS SQL stored procedures for ERP modules, plus BI dashboards and reports.",
    metrics: [
      { value: ".NET 8", label: "services" },
      { value: "REST", label: "APIs" },
      { value: "BI", label: "dashboards" },
    ],
    highlights: [
      "Designed RESTful APIs consumed by web front ends.",
      "Built BI dashboards and reports with Qlik, Stimulsoft and Syncfusion.",
    ],
    stack: ["C#", ".NET 8", "MS SQL Server", "Qlik", "Stimulsoft", "Syncfusion"],
    accent: "#f472b6",
    accentSoft: "rgba(244, 114, 182, 0.14)",
    visual: "spinsuit",
  },
];

export const SKILL_GROUPS = [
  { id: "languages", title: "Languages", icon: "Braces", items: ["C#", "T-SQL", "TypeScript", "C"] },
  { id: "backend", title: "Backend", icon: "Server", items: [".NET 8", "ASP.NET Core Web API", "REST APIs", "Dapper", "JWT", "SignalR", "Node.js"] },
  { id: "frontend", title: "Frontend & Mobile", icon: "Monitor", items: ["React.js", "Next.js", "TypeScript", "HTML", "CSS", "MUI", "Zustand", "TanStack Table", "React Hook Form", "Zod", "React Native", "Expo"] },
  { id: "database", title: "Database", icon: "Database", items: ["MS SQL Server", "Stored Procedures", "SSDT"] },
  { id: "reporting", title: "Reporting", icon: "FileSpreadsheet", items: ["Qlik", "Stimulsoft", "Syncfusion", "QuestPDF", "ClosedXML"] },
  { id: "ai", title: "AI-assisted development", icon: "Sparkles", items: ["Claude Code", "Claude.ai", "AI pair programming", "Spec-driven prompting", "AI-assisted refactoring", "AI-assisted code review"] },
  { id: "tools", title: "Tools", icon: "Wrench", items: ["Git", "GitHub", "Azure DevOps", "Visual Studio", "VS Code"] },
  { id: "integrations", title: "Integrations", icon: "Plug", items: ["GST e-invoice / e-way bill", "TallyPrime XML", "MSG91 SMS / WhatsApp", "WebView2"] },
] as const;

/* How Claude Code is used day to day — rendered as the workflow panel in Skills */
export const AI_PAIRING = {
  title: "AI-assisted engineering workflow",
  intro:
    "Claude Code runs inside my editor on Fine ERP and Garments ERP. It produces the first implementation of a T-SQL procedure, an ASP.NET Core endpoint or a Next.js screen from a written specification; I own the architecture, the code review, the testing and the release.",
  usedOn: ["Fine ERP", "Garments ERP"],
  steps: [
    { k: "01", title: "Specify", text: "Requirements, schema contracts, validation rules and edge cases captured as a precise technical brief." },
    { k: "02", title: "Generate", text: "Stored procedure, API endpoint and UI scaffolded to the project's conventions: naming, DTOs, error handling and access control." },
    { k: "03", title: "Review and verify", text: "Line-by-line code review, execution-plan inspection and tests against production-shaped data." },
    { k: "04", title: "Release", text: "Merged through pull request, built, deployed and supported in production like any other change." },
  ],
  transcript: [
    { role: "user", text: "Implement lot-wise FIFO stock valuation as a stored procedure. Scope by company, exclude party-owned stock, return per-lot quantity and cost." },
    { role: "claude", text: "Implemented the procedure as a single set-based pass with a running balance per lot, a company filter and party-owned lots excluded. Added the Dapper repository method, the controller action and the TanStack Table screen." },
    { role: "user", text: "The execution plan shows a lookup per lot. Remove the correlated subqueries and keep the plan stable." },
    { role: "claude", text: "Replaced the correlated lookups with a temp-table join keyed on company and lot. The plan is now a single hash join with the same result set." },
  ],
  guardrails: ["Code review on every change", "Execution plans verified", "Tested on production-shaped data", "Project conventions enforced"],
} as const;

export const ORBIT_RINGS = [
  { radius: 92, duration: 28, items: ["C#", "T-SQL", "TypeScript", "React"] },
  { radius: 150, duration: 42, items: [".NET 8", "SQL Server", "Next.js", "Expo", "Dapper", "SignalR"] },
  { radius: 208, duration: 60, items: ["GST", "Tally", "MSG91", "QuestPDF", "Qlik", "Zustand", "TanStack", "Claude"] },
] as const;

export const ARCH_NODES = {
  client: { title: "Next.js 16 client", sub: "React 19 · MUI · TanStack · Zustand" },
  mobile: { title: "Expo mobile", sub: "React Native · expo-router" },
  api: { title: ".NET 8 Web API", sub: "REST · Dapper · JWT refresh tokens" },
  db: { title: "SQL Server 2022", sub: "stored procedures · SSDT · multi-company" },
  integrations: [
    { key: "gst", title: "GST e-Invoice", sub: "IRN + e-way bill" },
    { key: "tally", title: "TallyPrime", sub: "XML masters & vouchers" },
    { key: "msg", title: "MSG91 · SMTP", sub: "SMS / WhatsApp / email" },
    { key: "signalr", title: "SignalR", sub: "chat & live events" },
    { key: "pdf", title: "QuestPDF", sub: "invoices · payslips · stickers" },
  ],
} as const;

export const EDUCATION = {
  school: "Dr. N.G.P Arts and Science College",
  degree: "B.Sc. Computer Technology",
  period: "2021 – 2024",
  score: "85.91%",
  scoreLabel: "GPA",
} as const;

export const CERTIFICATIONS = [
  { title: "Python Fundamentals", issuer: "Great Learning Academy", year: "2023", icon: "Code2" },
  { title: "Java Training", issuer: "Spoken Tutorial", year: "2022", icon: "Coffee" },
  { title: "C Training", issuer: "Spoken Tutorial", year: "2022", icon: "Terminal" },
  { title: "HTML Web Development", issuer: "Infosys Springboard", year: "2022", icon: "Globe" },
] as const;

export const ACHIEVEMENT = {
  title: "Automatic Timetable Generator",
  kind: "Research paper",
  venue: "International Conference on Technological Innovation",
  host: "K.P.R College of Arts and Science",
} as const;

export const SOCIAL_LINKS = {
  github: PROFILE.github,
  linkedin: PROFILE.linkedin,
  email: PROFILE.email,
} as const;
