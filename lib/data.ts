import type {
  Achievement,
  Certification,
  JourneyMilestone,
  Project,
  SkillCategory,
  SocialLink,
} from "./types";

export const profile = {
  name: "Naveen",
  fullName: "Naveen Kumar B",
  role: "AI & Full-Stack Developer",
  education: "B.Sc. Artificial Intelligence & Data Science",
  statement:
    "Engineering intelligent, data-driven software products where practical AI meets resilient full-stack architecture.",
  availability: "Open to collaborations, internships & hackathons",
  locationNote: "India",
};

export const navigationLinks = [
  { index: "01", label: "About", href: "#about" },
  { index: "02", label: "Skills", href: "#skills" },
  { index: "03", label: "Projects", href: "#projects" },
  { index: "04", label: "Journey", href: "#journey" },
  { index: "05", label: "Certificates", href: "#certifications" },
  { index: "06", label: "Highlights", href: "#achievements" },
  { index: "07", label: "Contact", href: "#contact" },
];

export const aboutPillars = [
  {
    index: "A1",
    title: "Artificial Intelligence",
    description:
      "Designing practical AI-powered applications—from LLM-assisted workflows and eligibility analysis to anomaly detection.",
    tags: ["Generative AI", "LLMs", "Gemini API", "Data Science"],
  },
  {
    index: "A2",
    title: "Full-Stack Engineering",
    description:
      "Architecting end-to-end systems connecting responsive Next.js interfaces with Spring Boot and FastAPI services.",
    tags: ["Next.js", "TypeScript", "Spring Boot", "FastAPI"],
  },
  {
    index: "A3",
    title: "Data & Spatial Systems",
    description:
      "Modeling relational, caching, and geospatial data layers to turn raw public or domain data into clear decisions.",
    tags: ["PostgreSQL", "PostGIS", "Redis", "Geospatial Analysis"],
  },
];

export const skillCategories: SkillCategory[] = [
  {
    id: "languages",
    index: "01",
    title: "Programming Languages",
    subtitle: "Core languages for systems, web, and data workflows",
    accent: "lime",
    skills: [
      {
        name: "Python",
        context: "AI services, FastAPI backends & data analytics",
        usedInProjects: ["CultiRoot", "SchemyBase", "PublicSpend AI"],
      },
      {
        name: "TypeScript",
        context: "Type-safe full-stack web interfaces",
        usedInProjects: ["RepairVerse AI", "CultiRoot"],
      },
      {
        name: "Java",
        context: "Object-oriented systems & Spring Boot APIs",
        usedInProjects: ["RepairVerse AI"],
      },
      {
        name: "JavaScript",
        context: "Interactive browser logic & modern ES modules",
        usedInProjects: ["RepairVerse AI", "CultiRoot"],
      },
      {
        name: "C",
        context: "Foundational algorithms & data structures",
      },
    ],
  },
  {
    id: "frontend",
    index: "02",
    title: "Frontend Development",
    subtitle: "Expressive interfaces & accessible component systems",
    accent: "cyan",
    skills: [
      {
        name: "Next.js",
        context: "App Router, SSR & modern full-stack React apps",
        usedInProjects: ["RepairVerse AI", "CultiRoot"],
      },
      {
        name: "React",
        context: "Declarative UI & stateful interactive flows",
        usedInProjects: ["RepairVerse AI", "CultiRoot"],
      },
      {
        name: "Tailwind CSS",
        context: "Design-token styling & responsive compositions",
        usedInProjects: ["RepairVerse AI"],
      },
      {
        name: "HTML & CSS",
        context: "Semantic markup & modern layout primitives",
      },
    ],
  },
  {
    id: "backend",
    index: "03",
    title: "Backend Development",
    subtitle: "Resilient APIs & domain-driven service layers",
    accent: "lime",
    skills: [
      {
        name: "FastAPI",
        context: "High-throughput Python APIs for AI & data services",
        usedInProjects: ["CultiRoot", "SchemyBase"],
      },
      {
        name: "Spring Boot",
        context: "Structured Java backend services & business logic",
        usedInProjects: ["RepairVerse AI"],
      },
      {
        name: "REST APIs",
        context: "Clean contract design & service integration",
        usedInProjects: ["RepairVerse AI", "CultiRoot", "SchemyBase"],
      },
    ],
  },
  {
    id: "databases",
    index: "04",
    title: "Databases",
    subtitle: "Relational, geospatial, and high-speed data stores",
    accent: "cyan",
    skills: [
      {
        name: "PostgreSQL",
        context: "Primary relational data modeling & integrity",
        usedInProjects: ["RepairVerse AI", "CultiRoot", "SchemyBase"],
      },
      {
        name: "PostGIS",
        context: "Geospatial indexing & location-aware queries",
        usedInProjects: ["CultiRoot"],
      },
      {
        name: "Redis",
        context: "Low-latency caching & ephemeral state",
        usedInProjects: ["CultiRoot"],
      },
      {
        name: "SQL",
        context: "Structured querying, joins & schema design",
        usedInProjects: ["RepairVerse AI", "CultiRoot", "SchemyBase"],
      },
    ],
  },
  {
    id: "ai-ml",
    index: "05",
    title: "AI & Machine Learning",
    subtitle: "Applied intelligence, LLMs & analytical pipelines",
    accent: "lime",
    skills: [
      {
        name: "Artificial Intelligence",
        context: "Problem formulation & intelligent product workflows",
        usedInProjects: ["RepairVerse AI", "SchemyBase", "PublicSpend AI"],
      },
      {
        name: "Generative AI & LLMs",
        context: "Reasoning pipelines, guidance & structured extraction",
        usedInProjects: ["RepairVerse AI", "SchemyBase"],
      },
      {
        name: "AI APIs (Gemini)",
        context: "Multimodal & text intelligence integration",
        usedInProjects: ["RepairVerse AI"],
      },
      {
        name: "Data Science & Analytics",
        context: "Pattern discovery & anomaly identification",
        usedInProjects: ["PublicSpend AI"],
      },
      {
        name: "Machine Learning",
        context: "Predictive modeling & foundational ML concepts",
      },
    ],
  },
  {
    id: "tools",
    index: "06",
    title: "Tools & Technologies",
    subtitle: "Development workflow, containerization & AI-assisted IDEs",
    accent: "cyan",
    skills: [
      {
        name: "Git & GitHub",
        context: "Version control, branching & collaborative workflows",
      },
      {
        name: "Docker",
        context: "Reproducible environments & containerized services",
        usedInProjects: ["CultiRoot"],
      },
      {
        name: "VS Code & Cursor",
        context: "Primary engineering & AI-augmented editors",
      },
      {
        name: "OpenCode",
        context: "Terminal-first AI coding workflow",
      },
    ],
  },
];

export const projects: Project[] = [
  {
    id: "repairverse-ai",
    number: "01",
    title: "RepairVerse AI",
    category: "AI • Circular Economy",
    accent: "lime",
    shortDescription:
      "An AI-powered electronic repair platform designed to make device repair simpler, more affordable, and accessible while supporting the circular economy.",
    problemSolved:
      "Electronic waste continues to grow because everyday users lack accessible diagnostics, transparent repair guidance, and clear pathways to extend device lifespans instead of replacing hardware.",
    technologies: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "Spring Boot",
      "PostgreSQL",
      "Gemini API",
    ],
    keyFeatures: [
      "AI-assisted device issue triage powered by Gemini API",
      "Structured repair guidance aimed at lowering repair barriers",
      "Full-stack architecture bridging Next.js UI with Spring Boot & PostgreSQL",
      "Circular-economy focus encouraging device longevity over disposal",
    ],
    contribution:
      "Architected and actively developing the full-stack product—spanning the Next.js/TypeScript interface, Spring Boot backend, PostgreSQL schema, and Gemini API integration. (Editable in lib/data.ts)",
    status: "Active Development",
    architectureNote: "Next.js Client → Spring Boot API → PostgreSQL + Gemini AI",
    // githubUrl: "https://github.com/...",
    // liveUrl: "https://...",
  },
  {
    id: "cultiroot",
    number: "02",
    title: "CultiRoot",
    category: "Full-Stack • AI & Spatial",
    accent: "cyan",
    shortDescription:
      "An intelligent platform designed around multiple cultivation and culture domains with modern backend infrastructure and data-driven capabilities.",
    problemSolved:
      "Cultivation and domain-specific culture workflows often rely on fragmented records and lack spatial context, making data-driven planning and resource coordination difficult.",
    technologies: [
      "Next.js",
      "FastAPI",
      "PostgreSQL",
      "PostGIS",
      "Redis",
      "Docker",
    ],
    keyFeatures: [
      "Multi-domain cultivation and culture data modeling",
      "Geospatial querying and mapping capabilities via PostGIS",
      "High-speed caching layer with Redis and FastAPI endpoints",
      "Containerized service orchestration with Docker",
    ],
    contribution:
      "Designing and building the full-stack infrastructure, spatial database layer with PostGIS, Redis caching, and containerized FastAPI backend. (Editable in lib/data.ts)",
    status: "Active Development",
    architectureNote: "Next.js → FastAPI → PostgreSQL / PostGIS + Redis (Docker)",
    // githubUrl: "https://github.com/...",
    // liveUrl: "https://...",
  },
  {
    id: "schemybase",
    number: "03",
    title: "SchemyBase",
    category: "AI • GovTech",
    accent: "lime",
    shortDescription:
      "An AI-powered platform for discovering government schemes, analysing eligibility gaps, and creating personalized funding-readiness roadmaps for entrepreneurs.",
    problemSolved:
      "Entrepreneurs frequently miss out on public grants and support programs because scheme criteria are scattered, dense, and hard to map against an early-stage venture's readiness.",
    technologies: ["AI", "Python", "FastAPI", "PostgreSQL", "LLMs"],
    keyFeatures: [
      "Intelligent government scheme discovery matched to venture profiles",
      "Automated eligibility gap analysis highlighting missing requirements",
      "Personalized funding-readiness roadmaps generated with LLMs",
      "Structured scheme repository backed by PostgreSQL & FastAPI",
    ],
    contribution:
      "Defined the product architecture and AI eligibility-gap reasoning flow using Python, FastAPI, PostgreSQL, and LLMs. (Editable in lib/data.ts)",
    status: "Concept / Development",
    architectureNote: "Entrepreneur Profile → FastAPI + LLM Engine → Gap Roadmap",
    // githubUrl: "https://github.com/...",
    // liveUrl: "https://...",
  },
  {
    id: "publicspend-ai",
    number: "04",
    title: "PublicSpend AI",
    category: "AI • Public Finance",
    accent: "cyan",
    shortDescription:
      "An AI-assisted public expenditure monitoring platform designed to identify anomalies, suspicious spending patterns, and geographic or temporal inconsistencies.",
    problemSolved:
      "Public expenditure datasets are massive and complex, making it difficult for analysts and oversight teams to spot irregular disbursements or regional/time-based anomalies manually.",
    technologies: [
      "AI",
      "Data Analytics",
      "Geospatial Analysis",
      "Python",
    ],
    keyFeatures: [
      "Anomaly detection across public expenditure records",
      "Geographic inconsistency mapping with geospatial analysis",
      "Temporal pattern tracking to surface unusual spending spikes",
      "Data-driven transparency workflow built around Python analytics",
    ],
    contribution:
      "Designing the analytical concept and Python-based anomaly & geospatial pattern exploration pipeline. (Editable in lib/data.ts)",
    status: "Concept / Development",
    architectureNote: "Expenditure Data → Python Analytics + Geospatial → Anomaly Signals",
    // githubUrl: "https://github.com/...",
    // liveUrl: "https://...",
  },
];

export const journeyMilestones: JourneyMilestone[] = [
  {
    id: "education",
    index: "01",
    phase: "Education",
    period: "Ongoing",
    title: "B.Sc. Artificial Intelligence & Data Science",
    description:
      "Building strong academic foundations across programming, data structures, data science, artificial intelligence, and software engineering.",
    highlights: ["Core CS & Math", "AI Foundations", "Data Science"],
    accent: "lime",
  },
  {
    id: "learning",
    index: "02",
    phase: "Learning",
    period: "Hands-On Mastery",
    title: "Expanding Full-Stack & Data Engineering Skills",
    description:
      "Moving beyond coursework by learning modern frontend frameworks, backend APIs, relational and spatial databases, and containerized workflows.",
    highlights: ["Next.js & TypeScript", "Spring Boot & FastAPI", "PostgreSQL & PostGIS"],
    accent: "cyan",
  },
  {
    id: "building",
    index: "03",
    phase: "Building",
    period: "Product Lab",
    title: "Real-World Project Development",
    description:
      "Translating practical problems into working software products—including RepairVerse AI, CultiRoot, SchemyBase, and PublicSpend AI.",
    highlights: ["RepairVerse AI", "CultiRoot", "SchemyBase", "PublicSpend AI"],
    accent: "lime",
  },
  {
    id: "now",
    index: "04",
    phase: "Now",
    period: "Current Focus",
    title: "AI + Full-Stack Systems Engineering",
    description:
      "Focused on shipping thoughtful AI-integrated applications, sharpening system design, and seeking meaningful internships, hackathons, and collaborations.",
    highlights: ["Production Craft", "System Design", "Open to Opportunities"],
    accent: "cyan",
  },
];

export const certifications: Certification[] = [
  {
    id: "coursera-dsa-c",
    index: "CERT // 01",
    title: "Data Structures in C",
    issuer: "Coursera",
    type: "Course Certificate",
    documentLabel: "Coursera Verified Coursework",
    focusArea: "Memory, Pointers & Core Data Structures",
    // completionDate: "Add completion date in lib/data.ts",
    // verificationUrl: "https://coursera.org/verify/...",
    isEditableNote: "Add completion date & verification URL in lib/data.ts",
  },
  {
    id: "oracle-java",
    index: "CERT // 02",
    title: "Java Foundation",
    issuer: "Oracle",
    type: "Java Learning / Certification",
    documentLabel: "Oracle Java Foundation Credential",
    focusArea: "Object-Oriented Programming & Java Core",
    // completionDate: "Add completion date in lib/data.ts",
    // verificationUrl: "https://...",
    isEditableNote: "Add completion date & verification URL in lib/data.ts",
  },
  {
    id: "udemy-tech",
    index: "CERT // 03",
    title: "Additional Technical Certification",
    issuer: "Udemy",
    type: "Course Certificate",
    documentLabel: "Udemy Technical Coursework",
    focusArea: "Practical Software & Development Skills",
    // completionDate: "Add completion date in lib/data.ts",
    // verificationUrl: "https://udemy.com/certificate/...",
    isEditableNote: "Update exact course title, date & URL in lib/data.ts",
  },
];

export const achievements: Achievement[] = [
  {
    id: "product-building",
    index: "M01",
    category: "Product Engineering",
    title: "Real-World Product Building",
    description:
      "Designing and developing four distinct software products addressing practical challenges across circular-economy repair, cultivation systems, government scheme readiness, and public finance monitoring.",
    scope: "4 Active & Concept Products",
    accent: "lime",
  },
  {
    id: "hackathon-solving",
    index: "M02",
    category: "Problem Solving",
    title: "Hackathon Problem Solving",
    description:
      "Exploring complex hackathon problem statements and translating ambiguous domain requirements into structured, feasible AI and full-stack software architectures.",
    scope: "Rapid Prototyping & Architecture",
    accent: "cyan",
  },
  {
    id: "technical-growth",
    index: "M03",
    category: "Continuous Growth",
    title: "Multi-Stack Technical Depth",
    description:
      "Continuously expanding engineering capabilities across Java, Python, TypeScript, modern web frameworks, geospatial databases, and applied Generative AI.",
    scope: "AI + Full-Stack + Spatial Data",
    accent: "lime",
  },
];

export const socialLinks: SocialLink[] = [
  {
    id: "email",
    label: "Email",
    handle: "Update email in lib/data.ts",
    href: undefined,
    isConfigured: false,
  },
  {
    id: "github",
    label: "GitHub",
    handle: "Update GitHub URL in lib/data.ts",
    href: undefined,
    isConfigured: false,
  },
  {
    id: "linkedin",
    label: "LinkedIn",
    handle: "Update LinkedIn URL in lib/data.ts",
    href: undefined,
    isConfigured: false,
  },
];
