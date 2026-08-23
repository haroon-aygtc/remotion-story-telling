// Central design tokens for the intro video.
// Aesthetic: premium AI / full-stack engineering — deep space navy,
// electric cyan primary, warm amber secondary (mirrors the AxonStream brand).

export const COLORS = {
  bg0: "#05070E",
  bg1: "#0A0F1E",
  bg2: "#111A32",
  navy: "#0B1E3D",
  ink: "#0A1022",

  cyan: "#38E1FF",
  cyanDeep: "#12B6E8",
  amber: "#FFB020",
  amberDeep: "#FF8A2B",

  white: "#F4F8FF",
  mist: "#AEBBD6",
  slate: "#67759A",
  line: "rgba(120,150,200,0.18)",

  glass: "rgba(20,32,58,0.55)",
  glassBorder: "rgba(120,170,255,0.22)",
};

export const GRAD = {
  cyan: `linear-gradient(135deg, ${COLORS.cyan}, ${COLORS.cyanDeep})`,
  amber: `linear-gradient(135deg, ${COLORS.amber}, ${COLORS.amberDeep})`,
  cyanAmber: `linear-gradient(120deg, ${COLORS.cyan} 0%, #7CC7FF 45%, ${COLORS.amber} 100%)`,
};

// Resume-derived content model.
export const DATA = {
  name: "HAROON BADSHAH",
  first: "HAROON",
  last: "BADSHAH",
  role: "FULL STACK DEVELOPER",
  role2: "& AI SYSTEMS ENGINEER",
  location: "Dubai, United Arab Emirates",
  tagline: "Scalable · Cloud-native · AI-powered platforms",

  stats: [
    { value: "5+", label: "YEARS EXPERIENCE" },
    { value: "30%", label: "FASTER REAL-TIME PERF" },
    { value: "10K+", label: "DAILY AUTOMATIONS" },
    { value: "500+", label: "USERS SHIPPED TO" },
  ],

  keywords: [
    "RAG",
    "MULTI-AGENT ORCHESTRATION",
    "REAL-TIME SYSTEMS",
    "EVENT-DRIVEN ARCHITECTURE",
    "LANGCHAIN",
    "CLOUD-NATIVE",
  ],

  stack: [
    "Laravel 12",
    "Node.js",
    "React / Next.js",
    "PostgreSQL",
    "Redis",
    "LangChain",
    "OpenAI / Gemini",
    "TypeScript",
  ],

  timeline: [
    {
      date: "JUN 2024 — NOW",
      title: "AI SYSTEMS & PLATFORM ENGINEER",
      org: "AxonStreamAI · Dubai",
    },
    {
      date: "APR 2023 — JUN 2024",
      title: "FULL STACK DEVELOPER",
      org: "Al Yalayis Govt. Transaction Center · Dubai",
    },
    {
      date: "DEC 2022 — APR 2023",
      title: "FULL STACK WEB DEVELOPER",
      org: "BLS Solutions · Islamabad",
    },
    {
      date: "JUN 2021 — NOV 2022",
      title: "SENIOR DEVELOPER",
      org: "Seven Koncepts · Rawalpindi",
    },
  ],

  ai: [
    "Multi-agent orchestration pipelines",
    "Intent → Retriever → Tool → Memory → Guardrail",
    "pgvector ingestion · real-time data flows",
    "RAG + memory-context assistants",
  ],

  contacts: {
    email: "badshah.dev@outlook.com",
    phone: "+971 56 142 0597",
    linkedin: "linkedin.com/in/haroon-badshah",
    github: "github.com/haroon-aygtc",
  },
};
