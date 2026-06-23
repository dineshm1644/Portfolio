export const NAV_LINKS = [
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Architecture", href: "#architecture" },
  { label: "Certifications", href: "#certifications" },
  { label: "Contact", href: "#contact" },
] as const;

export const SOCIAL_LINKS = {
  github: "https://github.com/dineshm1644",
  linkedin: "https://www.linkedin.com/in/dinesh-m-025430258",
  email: "dineshm16404@gmail.com",
} as const;

export const STATS = [
  { label: "Years Experience", value: "1+" },
  { label: "ERP Modules Built", value: "6+" },
  { label: "API Endpoints", value: "100+" },
  { label: "Database Procedures", value: "200+" },
] as const;

export const SKILLS = {
  backend: {
    title: "Backend",
    icon: "Server",
    items: [
      { name: "C#", level: 90 },
      { name: ".NET 8", level: 90 },
      { name: "ASP.NET Core", level: 88 },
      { name: "Dapper", level: 85 },
      { name: "MS SQL Server", level: 92 },
      { name: "Stored Procedures", level: 90 },
    ],
  },
  frontend: {
    title: "Frontend",
    icon: "Monitor",
    items: [
      { name: "React.js", level: 88 },
      { name: "Next.js", level: 85 },
      { name: "TypeScript", level: 85 },
      { name: "Material UI", level: 82 },
      { name: "Zustand", level: 80 },
      { name: "Tailwind CSS", level: 85 },
    ],
  },
  tools: {
    title: "Tools & Integrations",
    icon: "Wrench",
    items: [
      { name: "Git / GitHub", level: 85 },
      { name: "Qlik BI", level: 75 },
      { name: "MSG91 APIs", level: 80 },
      { name: "Tally XML", level: 78 },
      { name: "Expo / React Native", level: 75 },
      { name: "WebView2", level: 72 },
    ],
  },
} as const;

export const EXPERIENCE_TIMELINE = [
  {
    period: "Aug 2024",
    title: "Backend Development Journey",
    description:
      "Started with C#, .NET 8, MS SQL Server. Built foundational APIs, learned repository pattern, Dapper ORM, and stored procedure architecture.",
    tech: ["C#", ".NET 8", "SQL Server", "Dapper"],
    icon: "Database",
  },
  {
    period: "Sep 2024",
    title: "API Development",
    description:
      "Engineered RESTful APIs with JWT authentication, refresh token rotation, role-based access control, and session management.",
    tech: ["ASP.NET Core", "JWT", "RBAC", "REST"],
    icon: "Code",
  },
  {
    period: "Oct 2024",
    title: "ERP Module Engineering",
    description:
      "Built Accounts & Inventory modules — 28 account groups, 24 voucher types, multi-godown stock management, barcode generation.",
    tech: ["SQL Server", "Stored Procedures", "Dapper"],
    icon: "Building2",
  },
  {
    period: "Dec 2024",
    title: "Frontend Development",
    description:
      "Expanded into React.js, Next.js, TypeScript, Material UI. Built Tally-like menu navigation, configurable dashboards, and form systems with Zod validation.",
    tech: ["React", "Next.js", "TypeScript", "MUI"],
    icon: "Monitor",
  },
  {
    period: "Feb 2025",
    title: "Full Stack ERP Development",
    description:
      "Owned end-to-end features across CRM, Payroll, and HR modules. Implemented lead-to-ledger conversion, statutory compliance, and KPI appraisal systems.",
    tech: ["Full Stack", "CRM", "Payroll", "GST"],
    icon: "Layers",
  },
  {
    period: "Apr 2025",
    title: "Mobile App Integration",
    description:
      "Built field-force management mobile app with Expo React Native — GPS tracking, offline sync, check-in/check-out, and on-field order collection.",
    tech: ["Expo", "React Native", "GPS", "Offline Sync"],
    icon: "Smartphone",
  },
  {
    period: "Present",
    title: "Business Automation Systems",
    description:
      "Engineering cross-module automation — invoice events trigger notifications, CRM deals auto-create ledgers, sales orders generate tasks. SMS/Email/WhatsApp via MSG91.",
    tech: ["MSG91", "Automation", "Webhooks", "WhatsApp"],
    icon: "Zap",
  },
] as const;

export const ERP_MODULES = [
  {
    title: "Accounts & Inventory",
    icon: "Calculator",
    color: "#6366f1",
    features: [
      "28 account groups & 24 voucher types",
      "Bill-wise tracking & cost centres",
      "Multi-godown stock management",
      "Barcode generation & batch/serial tracking",
    ],
  },
  {
    title: "CRM",
    icon: "Users",
    color: "#8b5cf6",
    features: [
      "Lead-to-ledger conversion pipeline",
      "Deal management & campaign tracking",
      "Auto-task generation from sales orders",
      "Customer interaction history",
    ],
  },
  {
    title: "Payroll & HR",
    icon: "Briefcase",
    color: "#a78bfa",
    features: [
      "PF, ESI, TDS, TCS compliance",
      "Salary structures & attendance",
      "Leave management system",
      "KRA/KPI-based appraisal system",
    ],
  },
  {
    title: "Mobile App",
    icon: "Smartphone",
    color: "#c4b5fd",
    features: [
      "GPS-based check-in/check-out",
      "Offline sync support",
      "On-field collection & order entry",
      "Visit tracking & route planning",
    ],
  },
  {
    title: "Communications",
    icon: "MessageSquare",
    color: "#818cf8",
    features: [
      "SMS notifications via MSG91",
      "Email automation",
      "WhatsApp integration",
      "Event-driven notification triggers",
    ],
  },
  {
    title: "Tally Integration",
    icon: "FileSpreadsheet",
    color: "#7c3aed",
    features: [
      "TallyPrime XML export",
      "Financial data synchronization",
      "Voucher mapping & reconciliation",
      "Automated batch processing",
    ],
  },
] as const;

export const ARCHITECTURE_LAYERS = [
  {
    title: "Frontend Layer",
    icon: "Monitor",
    description: "Next.js + React + TypeScript with MUI components, Zustand state management, and React Hook Form + Zod validation.",
    tech: ["Next.js", "React", "TypeScript", "MUI", "Zustand"],
    color: "#6366f1",
  },
  {
    title: "API Layer",
    icon: "Server",
    description: "ASP.NET Core 8 Web API with repository pattern, Dapper ORM, and RESTful endpoint design.",
    tech: [".NET 8", "ASP.NET Core", "Dapper", "REST"],
    color: "#8b5cf6",
  },
  {
    title: "Database Layer",
    icon: "Database",
    description: "SQL Server 2022 with stored procedures, CompID-based multi-company isolation, and optimized query execution.",
    tech: ["SQL Server 2022", "Stored Procedures", "CompID Isolation"],
    color: "#a78bfa",
  },
  {
    title: "Authentication",
    icon: "Shield",
    description: "JWT authentication with refresh token rotation, role-based access control, and session tracking.",
    tech: ["JWT", "Refresh Tokens", "RBAC", "Sessions"],
    color: "#c4b5fd",
  },
  {
    title: "Notification Services",
    icon: "Bell",
    description: "Event-driven SMS, Email, and WhatsApp notifications via MSG91 triggered by business events.",
    tech: ["MSG91", "SMS", "Email", "WhatsApp"],
    color: "#818cf8",
  },
  {
    title: "Mobile Sync",
    icon: "Smartphone",
    description: "Expo React Native with offline-first architecture, GPS tracking, and real-time data synchronization.",
    tech: ["Expo", "React Native", "GPS", "Offline Sync"],
    color: "#7c3aed",
  },
] as const;

export const CERTIFICATIONS = [
  {
    title: "AI Foundation",
    issuer: "Upgrad",
    icon: "Brain",
  },
  {
    title: "Python Fundamentals",
    issuer: "Certified Course",
    icon: "Code",
  },
  {
    title: "Java Training",
    issuer: "Professional Training",
    icon: "Coffee",
  },
  {
    title: "HTML Web Development",
    issuer: "Certified Course",
    icon: "Globe",
  },
] as const;
