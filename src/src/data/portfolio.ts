export type ViewerMode = "recruiter" | "ai-engineer" | "researcher";

export interface ProjectItem {
  id: string;
  code: string;
  title: string;
  subtitle: string;
  description: string;
  highlights: string[];
  stack: string[];
  githubUrl: string;
  accent: string;
}

export interface ExperienceItem {
  season: string;
  role: string;
  org: string;
  period: string;
  summary: string;
}

export interface CredentialItem {
  title: string;
  issuer: string;
  detail: string;
}

export const PROFILE = {
  seriesTitle: "DEEPAK: UNBOUND",
  fullName: "Gajula Deepak",
  alias: "Deepak Reddy",
  handle: "DeepakGIT-CYBER",
  location: "Hyderabad, Telangana, India",
  email: "deepakreddy162@gmail.com",
  linkedin: "https://www.linkedin.com/in/deepak-reddy-463753269",
  github: "https://github.com/DeepakGIT-CYBER",
  tagline: "AI & ML Engineer • RAG & Agentic Systems • Cloud & Backend Developer",
  bio: "Postgraduate AI & ML researcher and backend engineer building RAG pipelines, AI governance gateways, multi-agent systems, and cloud-native ML workflows.",
  education: "M.Tech in Computer Science & Engineering (AI & ML) — Aurora Deemed to be University, Hyderabad",
  publication: 'Published Author: "Sentimental Analysis App with MLOps" — IJERST (Vol. 22, Issue 4(1), Oct 2026)',
};

export const VIEWER_MODES: { id: ViewerMode; label: string; note: string }[] = [
  { id: "recruiter", label: "Recruiter Cut", note: "Internships, core skills, flagship builds & direct contact" },
  { id: "ai-engineer", label: "AI & Systems Cut", note: "RAG, LangGraph, ChromaDB, Ollama, FastAPI & OCI MLOps" },
  { id: "researcher", label: "Research & Credentials Cut", note: "M.Tech CSE (AI & ML), IJERST paper & Oracle certifications" },
];

export const EXPERIENCE: ExperienceItem[] = [
  {
    season: "SEASON 03",
    role: "Data Science & AI Intern",
    org: "ConglomerateIT Services Pvt. Ltd. (Hyderabad)",
    period: "Apr 2026 – Sep 2026 (6 Months — Completed)",
    summary: "Built data-processing workflows, multi-stage pipelines, and model-output validation.",
  },
  {
    season: "SEASON 02",
    role: "Cloud Engineer Intern",
    org: "Rejolt EdTech (Hyderabad)",
    period: "Sep 2025 – Nov 2025",
    summary: "Developed FastAPI REST endpoints, TextBlob sentiment classification, and a feedback web interface.",
  },
  {
    season: "SEASON 01",
    role: "M.Tech CSE (AI & ML) & B.Tech EEE",
    org: "Aurora Deemed to be University & Vardhaman College of Engineering",
    period: "AI/ML & Cloud Track",
    summary: "Focused on machine learning, distributed systems, database optimization, and cloud infrastructure.",
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: "aqlyntor",
    code: "S01 · E01",
    title: "AQLYNTOR v12.0",
    subtitle: "AI Security Gateway & PII Governance",
    description:
      "Open-source AI security gateway and PII governance framework featuring RAG PII masking, automated red-teaming sandboxes, and Prometheus telemetry.",
    highlights: ["RAG PII masking", "Automated red-teaming sandboxes", "Prometheus telemetry & CI/CD"],
    stack: ["FastAPI", "RAG", "Docker", "Prometheus", "GitHub Actions"],
    githubUrl: "https://github.com/DeepakGIT-CYBER/AQLYNTOR",
    accent: "#e5132b",
  },
  {
    id: "aegis",
    code: "S01 · E02",
    title: "AEGIS 3.0",
    subtitle: "AI Research & Evaluation Workbench",
    description:
      "Open-source AI research and evaluation workbench with SHIELD LAB, Companion Lab, Memory & Control, and Governance Hub modules.",
    highlights: ["SHIELD LAB & Companion Lab", "Memory & Control layer", "Governance Hub"],
    stack: ["Python", "FastAPI", "SQLAlchemy", "SQLite", "Ollama", "Next.js", "TypeScript"],
    githubUrl: "https://github.com/DeepakGIT-CYBER",
    accent: "#ff3d5a",
  },
  {
    id: "zepto-rag",
    code: "S01 · E03",
    title: "Zepto Support Assistant",
    subtitle: "Policy-Grounded RAG Assistant",
    description:
      "Policy-oriented retrieval-augmented generation assistant engineered for context-grounded support workflows.",
    highlights: ["Policy-aware retrieval", "Multi-step agent graph", "Vector search grounding"],
    stack: ["Python", "FastAPI", "LangGraph", "ChromaDB"],
    githubUrl: "https://github.com/DeepakGIT-CYBER",
    accent: "#d9b46a",
  },
  {
    id: "ecotwin",
    code: "S01 · E04",
    title: "EcoTwin AI",
    subtitle: "Multi-Agent Smart City Digital Twin",
    description:
      "Multi-agent digital twin framework for smart-city risk prediction and sustainable decision support.",
    highlights: ["Multi-agent coordination", "Risk prediction simulation", "Decision-support pipelines"],
    stack: ["Python", "Multi-Agent AI", "Data Pipelines"],
    githubUrl: "https://github.com/DeepakGIT-CYBER",
    accent: "#38bdf8",
  },
  {
    id: "sentiment-mlops",
    code: "S01 · E05",
    title: "Sentiment Analysis MLOps App",
    subtitle: "Peer-Reviewed Production Pipeline",
    description:
      'Sentiment analysis web app and REST API with automated CI/CD workflows, published in IJERST (Oct 2026).',
    highlights: ["FastAPI + TextBlob service", "Automated CI/CD pipeline", "IJERST Vol. 22, Issue 4(1)"],
    stack: ["Python", "FastAPI", "TextBlob", "Docker", "CI/CD"],
    githubUrl: "https://github.com/DeepakGIT-CYBER",
    accent: "#a855f7",
  },
];

export const CREDENTIALS: CredentialItem[] = [
  { title: "OCI 2025 Generative AI Professional", issuer: "Oracle Cloud", detail: "Score: 72%" },
  { title: "Oracle AI Vector Search Professional", issuer: "Oracle Cloud", detail: "Score: 74%" },
  { title: "OCI 2025 AI Foundations Associate", issuer: "Oracle Cloud", detail: "Score: 83%" },
  { title: "AI & ML Certificate Program", issuer: "Vishlesan i-Hub, IIT Patna & Masai", detail: "Applied AI/ML" },
  { title: "Deloitte Australia Data Analytics Simulation", issuer: "Forage", detail: "Completed Oct 2025" },
  { title: "Public Speaking (Intro & Speaking to Inform)", issuer: "University of Washington", detail: "Coursera" },
];

export const TECH_STACK: Record<string, string[]> = {
  "Backend & Languages": ["Python", "FastAPI", "REST APIs", "SQL", "PostgreSQL", "SQLite", "HTML", "CSS", "JavaScript", "TypeScript"],
  "AI, RAG & Agents": ["RAG", "LangGraph", "ChromaDB", "Ollama", "TextBlob", "Scikit-Learn", "OpenCV", "TensorFlow"],
  "Cloud & DevOps": ["Oracle Cloud (OCI)", "Docker", "Git", "GitHub", "GitHub Actions", "CI/CD", "Next.js"],
};
