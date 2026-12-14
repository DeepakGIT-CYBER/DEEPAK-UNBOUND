import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

type ViewingCut = "recruiter" | "systems" | "research";

interface Episode {
  code: string;
  title: string;
  subtitle: string;
  match: string;
  badge: string;
  stack: string[];
  summary: string;
  highlights: string[];
  githubUrl: string;
  thumbnail: string;
}

interface IntroSlide {
  label: string;
  headline: string;
  caption: string;
  metric: string;
}

const PORTRAIT_URL = "/deepak-portrait.jpg";

const VIEWING_CUTS: Record<
  ViewingCut,
  {
    title: string;
    subtitle: string;
    focusBanner: string;
  }
> = {
  recruiter: {
    title: "Recruiter Cut",
    subtitle: "Internships, core skills, flagship builds & direct contact",
    focusBanner:
      "Fast-track view: 6-month Data Science & AI internship (Apr–Sep 2026), Cloud Engineer internship, production Python/FastAPI/RAG/MLOps builds, and direct contact.",
  },
  systems: {
    title: "AI & Systems Cut",
    subtitle: "RAG, LangGraph, ChromaDB, Ollama, FastAPI & OCI MLOps",
    focusBanner:
      "Architecture view: PII-aware RAG security gateways (AQLYNTOR), multi-agent research workbenches (AEGIS 3.0), LangGraph + ChromaDB assistants, and containerized MLOps.",
  },
  research: {
    title: "Research & Credentials Cut",
    subtitle: "M.Tech CSE (AI & ML), IJERST paper & Oracle certifications",
    focusBanner:
      "Academic & verified view: M.Tech CSE (AI & ML) at Aurora Deemed to be University, peer-reviewed IJERST publication (Oct 2026), and Oracle Cloud AI/Vector Search credentials.",
  },
};

const INTRO_SLIDES: IntroSlide[] = [
  {
    label: "ACT I • THE ORIGIN",
    headline: "GAJULA DEEPAK — DEEPAK: UNBOUND",
    caption:
      "AI & ML engineer and backend developer from Hyderabad building reliable RAG pipelines, governance gateways, and cloud-native ML systems.",
    metric: "M.Tech CSE (AI & ML)",
  },
  {
    label: "ACT II • PRODUCTION & INTERNSHIPS",
    headline: "MULTI-STAGE PIPELINES & FASTAPI SERVICES",
    caption:
      "6-month Data Science & AI internship at ConglomerateIT Services (Apr–Sep 2026) plus Cloud Engineer internship at Rejolt EdTech.",
    metric: "6 Mos DS/AI Intern",
  },
  {
    label: "ACT III • FLAGSHIP SERIES",
    headline: "AQLYNTOR • AEGIS 3.0 • RAG & MLOPS",
    caption:
      "From PII masking and red-teaming sandboxes to LangGraph + ChromaDB support agents and peer-reviewed MLOps workflows.",
    metric: "IJERST Oct 2026",
  },
];

const EPISODES: Episode[] = [
  {
    code: "S01 · E01",
    title: "AQLYNTOR v12.0",
    subtitle: "AI Security Gateway & PII Governance",
    match: "98% Match",
    badge: "Featured",
    stack: ["FastAPI", "RAG", "Docker", "Prometheus", "GitHub Actions"],
    summary:
      "Open-source AI security gateway and PII governance framework featuring RAG PII masking, automated red-teaming sandboxes, and Prometheus telemetry.",
    highlights: [
      "Real-time PII detection and masking across RAG & LLM pipelines",
      "Automated red-teaming sandboxes for adversarial & policy checks",
      "Prometheus telemetry and automated CI/CD via GitHub Actions",
    ],
    githubUrl: "https://github.com/DeepakGIT-CYBER",
    thumbnail:
      "https://images.unsplash.com/photo-1555949963-aa79dcee981c?auto=format&fit=crop&w=900&q=80",
  },
  {
    code: "S01 · E02",
    title: "AEGIS 3.0",
    subtitle: "AI Research & Evaluation Workbench",
    match: "97% Match",
    badge: "Watch Now",
    stack: ["Python", "FastAPI", "SQLAlchemy", "SQLite", "Ollama", "Next.js", "TypeScript"],
    summary:
      "Open-source AI research and evaluation workbench with SHIELD LAB, Companion Lab, Memory & Control, and Governance Hub modules.",
    highlights: [
      "Modular evaluation workflows across SHIELD LAB & Companion Lab",
      "Persistent memory & control inspection with SQLAlchemy and SQLite",
      "Local model execution via Ollama with a Next.js & TypeScript interface",
    ],
    githubUrl: "https://github.com/DeepakGIT-CYBER",
    thumbnail:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=900&q=80",
  },
  {
    code: "S01 · E03",
    title: "Zepto Support Assistant",
    subtitle: "Policy-Grounded RAG Assistant",
    match: "96% Match",
    badge: "Top Pick",
    stack: ["Python", "FastAPI", "LangGraph", "ChromaDB"],
    summary:
      "Policy-oriented retrieval-augmented generation assistant engineered for context-grounded support workflows.",
    highlights: [
      "Policy-aware retrieval powered by ChromaDB vector search",
      "Multi-step agent orchestration using LangGraph",
      "FastAPI backend for structured, context-grounded responses",
    ],
    githubUrl: "https://github.com/DeepakGIT-CYBER/zepto-capstone",
    thumbnail:
      "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=900&q=80",
  },
  {
    code: "S01 · E04",
    title: "EcoTwin AI",
    subtitle: "Multi-Agent Smart City Digital Twin",
    match: "95% Match",
    badge: "Series",
    stack: ["Python", "Multi-Agent AI", "Data Pipelines"],
    summary:
      "Multi-agent digital twin framework for smart-city risk prediction and sustainable decision support.",
    highlights: [
      "Coordinated multi-agent simulation for urban risk & sustainability",
      "Structured data pipelines feeding scenario evaluations",
      "Decision-support framework for city and infrastructure planning",
    ],
    githubUrl: "https://github.com/DeepakGIT-CYBER",
    thumbnail:
      "https://images.unsplash.com/photo-1480714378408-67cf0d13bc1b?auto=format&fit=crop&w=900&q=80",
  },
  {
    code: "S01 · E05",
    title: "Sentiment Analysis MLOps App",
    subtitle: "Peer-Reviewed Production Pipeline",
    match: "96% Match",
    badge: "IJERST 2026",
    stack: ["Python", "FastAPI", "TextBlob", "Docker", "CI/CD"],
    summary:
      "Sentiment analysis web app and REST API with automated CI/CD workflows, published in IJERST (Vol. 22, Issue 4(1), Oct 2026).",
    highlights: [
      "Published in IJERST (Vol. 22, Issue 4(1), Oct 2026)",
      "FastAPI REST endpoints, TextBlob classification & feedback UI",
      "Containerized with Docker and automated via CI/CD workflows",
    ],
    githubUrl: "https://github.com/DeepakGIT-CYBER/sentiment-mlops",
    thumbnail:
      "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=900&q=80",
  },
];

const EXPERIENCE = [
  {
    season: "SEASON 03",
    role: "Data Science & AI Intern",
    org: "ConglomerateIT Services Pvt. Ltd. (Hyderabad)",
    period: "Apr 2026 – Sep 2026 (6 Months — Completed)",
    details:
      "Built data-processing workflows, multi-stage pipelines, and model-output validation.",
  },
  {
    season: "SEASON 02",
    role: "Cloud Engineer Intern",
    org: "Rejolt EdTech (Hyderabad)",
    period: "Sep 2025 – Nov 2025",
    details:
      "Developed FastAPI REST endpoints, TextBlob sentiment classification, and a feedback web interface.",
  },
  {
    season: "SEASON 01",
    role: "M.Tech CSE (AI & ML) & B.Tech EEE",
    org: "Aurora Deemed to be University & Vardhaman College of Engineering",
    period: "AI/ML & Cloud Track",
    details:
      "Focused on machine learning, distributed systems, database optimization, and cloud infrastructure.",
  },
];

const TECH_GROUPS = [
  {
    title: "Backend & Languages",
    items: [
      "Python",
      "FastAPI",
      "REST APIs",
      "SQL",
      "PostgreSQL",
      "SQLite",
      "HTML",
      "CSS",
      "JavaScript",
      "TypeScript",
    ],
  },
  {
    title: "AI, RAG & Agents",
    items: [
      "RAG",
      "LangGraph",
      "ChromaDB",
      "Ollama",
      "TextBlob",
      "Scikit-Learn",
      "OpenCV",
      "TensorFlow",
    ],
  },
  {
    title: "Cloud & DevOps",
    items: [
      "Oracle Cloud (OCI)",
      "Docker",
      "Git",
      "GitHub",
      "GitHub Actions",
      "CI/CD",
      "Next.js",
    ],
  },
];

const CREDENTIALS = [
  {
    title: 'Published Author: "Sentimental Analysis App with MLOps"',
    issuer: "IJERST (Vol. 22, Issue 4(1), Oct 2026)",
    meta: "Peer-Reviewed Research",
  },
  {
    title: "OCI 2025 Generative AI Professional",
    issuer: "Oracle Cloud",
    meta: "Score: 72%",
  },
  {
    title: "Oracle AI Vector Search Professional",
    issuer: "Oracle Cloud",
    meta: "Score: 74%",
  },
  {
    title: "OCI 2025 AI Foundations Associate",
    issuer: "Oracle Cloud",
    meta: "Score: 83%",
  },
  {
    title: "AI & ML Certificate Program",
    issuer: "Vishlesan i-Hub, IIT Patna & Masai",
    meta: "Applied AI/ML",
  },
  {
    title: "Deloitte Australia Data Analytics Simulation",
    issuer: "Forage",
    meta: "Completed Oct 2025",
  },
  {
    title: "Public Speaking (Intro & Speaking to Inform)",
    issuer: "University of Washington • Coursera",
    meta: "Verified Coursework",
  },
];

export default function App() {
  const [viewingCut, setViewingCut] = useState<ViewingCut>("recruiter");
  const [selectedEpisode, setSelectedEpisode] = useState<Episode | null>(null);
  const [introOpen, setIntroOpen] = useState(false);
  const [introIndex, setIntroIndex] = useState(0);
  const [introPaused, setIntroPaused] = useState(false);
  const [resumeOpen, setResumeOpen] = useState(false);
  const [portraitFailed, setPortraitFailed] = useState(false);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setIntroOpen(false);
        setResumeOpen(false);
        setSelectedEpisode(null);
      }
      if (introOpen && e.key === "ArrowRight") {
        setIntroIndex((prev) => (prev + 1) % INTRO_SLIDES.length);
      }
      if (introOpen && e.key === "ArrowLeft") {
        setIntroIndex((prev) => (prev - 1 + INTRO_SLIDES.length) % INTRO_SLIDES.length);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [introOpen]);

  useEffect(() => {
    if (!introOpen || introPaused) return;
    const timer = window.setInterval(() => {
      setIntroIndex((prev) => (prev + 1) % INTRO_SLIDES.length);
    }, 4200);
    return () => window.clearInterval(timer);
  }, [introOpen, introPaused]);

  const openIntro = () => {
    setIntroIndex(0);
    setIntroPaused(false);
    setIntroOpen(true);
  };

  const activeSlide = INTRO_SLIDES[introIndex];

  return (
    <div id="top" className="min-h-screen bg-[#07070a] text-[#f4f1ec] selection:bg-[#e5132b] selection:text-white">
      {/* Top Bar */}
      <header className="sticky top-0 z-40 border-b border-white/10 bg-[#07070a]/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-5 py-3.5">
          <div className="flex items-center gap-7">
            <a href="#top" className="flex flex-col leading-none">
              <span className="font-display text-2xl tracking-wider text-[#e5132b]">
                DEEPAK: UNBOUND
              </span>
              <span className="text-[10px] font-semibold tracking-[0.22em] text-zinc-400">
                GAJULA DEEPAK • SERIES
              </span>
            </a>

            <nav className="hidden items-center gap-5 text-sm text-zinc-300 md:flex">
              <a href="#episodes" className="hover:text-white">
                Episodes
              </a>
              <a href="#experience" className="hover:text-white">
                Experience
              </a>
              <a href="#stack" className="hover:text-white">
                Tech Stack
              </a>
              <a href="#credentials" className="hover:text-white">
                Credentials
              </a>
            </nav>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              onClick={() => setResumeOpen(true)}
              className="rounded border border-white/20 bg-white/5 px-3 py-1.5 text-xs font-medium text-zinc-200 transition hover:border-white/40 hover:bg-white/10"
            >
              View Resume
            </button>
            <a
              href="https://www.linkedin.com"
              target="_blank"
              rel="noreferrer"
              className="rounded border border-white/20 bg-white/5 px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-white/15"
            >
              LinkedIn ↗
            </a>
            <a
              href="https://github.com/DeepakGIT-CYBER"
              target="_blank"
              rel="noreferrer"
              className="rounded bg-[#e5132b] px-3.5 py-1.5 text-xs font-semibold text-white transition hover:bg-[#c81025]"
            >
              GitHub ↗
            </a>
          </div>
        </div>
      </header>

      {/* Hero Billboard */}
      <section className="relative overflow-hidden border-b border-white/10 bg-gradient-to-br from-[#2d070d] via-[#0d0a0f] to-[#07070a]">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-5 py-12 lg:grid-cols-12 lg:py-16">
          <div className="space-y-5 lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded bg-[#e5132b]/15 px-3 py-1 text-xs font-bold tracking-wider text-[#ff4d61] ring-1 ring-[#e5132b]/40">
              <span className="inline-block h-4 w-4 rounded-sm bg-[#e5132b] text-center font-display text-sm leading-4 text-white">
                D
              </span>
              FEATURED ORIGINAL • GAJULA DEEPAK
            </div>

            <div>
              <h1 className="font-display text-5xl leading-none tracking-wide text-white sm:text-7xl">
                DEEPAK: UNBOUND
              </h1>
              <p className="mt-2 text-sm font-semibold tracking-wide text-[#ff6b7b] sm:text-base">
                AI &amp; ML Engineer • RAG &amp; Agentic Systems • Cloud &amp; Backend Developer
              </p>
            </div>

            <p className="max-w-2xl text-sm leading-relaxed text-zinc-300 sm:text-base">
              Postgraduate AI &amp; ML researcher and backend engineer building RAG pipelines,
              AI governance gateways, multi-agent systems, and cloud-native ML workflows.
            </p>

            <p className="text-xs text-zinc-400 sm:text-sm">
              M.Tech in Computer Science &amp; Engineering (AI &amp; ML) — Aurora Deemed to be
              University, Hyderabad • Hyderabad, Telangana, India
            </p>

            {/* Primary Actions */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                onClick={openIntro}
                className="inline-flex items-center gap-2 rounded bg-white px-5 py-2.5 text-sm font-bold text-[#07070a] transition hover:bg-zinc-200"
              >
                <span>▶</span>
                <span>Play Intro</span>
              </button>

              <button
                onClick={() => setResumeOpen(true)}
                className="inline-flex items-center gap-2 rounded bg-zinc-800/90 px-5 py-2.5 text-sm font-semibold text-white ring-1 ring-white/15 transition hover:bg-zinc-700"
              >
                <span>ⓘ</span>
                <span>View Resume</span>
              </button>

              <a
                href="mailto:deepakreddy162@gmail.com"
                className="inline-flex items-center gap-2 rounded border border-white/15 px-4 py-2.5 text-xs font-medium text-zinc-200 transition hover:border-white/35 hover:text-white"
              >
                ✉ deepakreddy162@gmail.com
              </a>
            </div>
          </div>

          {/* Right Portrait Panel */}
          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-2xl border border-white/15 bg-[#121218] shadow-2xl">
              {!portraitFailed ? (
                <img
                  src={PORTRAIT_URL}
                  alt="Gajula Deepak"
                  onError={() => setPortraitFailed(true)}
                  className="aspect-[4/4.2] w-full object-cover object-top"
                />
              ) : (
                <div className="flex aspect-[4/4.2] w-full flex-col items-center justify-center bg-gradient-to-b from-[#2b0910] to-[#111117] p-6 text-center">
                  <div className="font-display text-4xl text-white">GAJULA DEEPAK</div>
                  <p className="mt-2 text-xs text-zinc-400">
                    Upload <code className="text-zinc-200">public/deepak-portrait.jpg</code> to
                    display your portrait here.
                  </p>
                </div>
              )}
              <div className="flex items-center justify-between border-t border-white/10 bg-black/75 px-4 py-3 text-xs text-zinc-300">
                <span className="font-semibold text-white">Gajula Deepak</span>
                <span className="text-emerald-400">99% Match • Hyderabad, India</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <main className="mx-auto max-w-7xl space-y-16 px-5 py-12">
        {/* Select Viewing Mode */}
        <section className="space-y-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-zinc-400">
              Select Viewing Mode
            </p>
            <h2 className="font-display text-2xl text-white sm:text-3xl">
              Tailor Your Session
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
            {(Object.keys(VIEWING_CUTS) as ViewingCut[]).map((cutKey) => {
              const cut = VIEWING_CUTS[cutKey];
              const active = viewingCut === cutKey;
              return (
                <button
                  key={cutKey}
                  onClick={() => setViewingCut(cutKey)}
                  className={`rounded-xl border p-4 text-left transition ${
                    active
                      ? "border-[#e5132b] bg-[#e5132b]/10 ring-1 ring-[#e5132b]/50"
                      : "border-white/10 bg-[#111117] hover:border-white/25"
                  }`}
                >
                  <div className="font-display text-xl text-white">{cut.title}</div>
                  <div className="mt-1 text-xs text-zinc-400">{cut.subtitle}</div>
                </button>
              );
            })}
          </div>

          <div className="rounded-xl border border-white/10 bg-[#111117]/90 px-4 py-3 text-xs leading-relaxed text-zinc-300">
            <span className="mr-2 font-bold text-[#ff4d61]">ACTIVE CUT:</span>
            {VIEWING_CUTS[viewingCut].focusBanner}
          </div>
        </section>

        {/* Season 01 — Featured Builds */}
        <section id="episodes" className="space-y-5">
          <div className="flex flex-wrap items-end justify-between gap-2">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#e5132b]">
                Season 01 • Featured Builds
              </p>
              <h2 className="font-display text-3xl text-white sm:text-4xl">
                Episodes &amp; Flagship Systems
              </h2>
            </div>
            <p className="text-xs text-zinc-400">Click any episode card for full details</p>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
            {EPISODES.map((ep) => (
              <motion.button
                key={ep.code}
                whileHover={{ y: -4 }}
                onClick={() => setSelectedEpisode(ep)}
                className="group flex flex-col overflow-hidden rounded-xl border border-white/10 bg-[#111117] text-left transition hover:border-[#e5132b]/70"
              >
                <div className="relative aspect-video w-full overflow-hidden bg-zinc-900">
                  <img
                    src={ep.thumbnail}
                    alt={ep.title}
                    className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                  />
                  <span className="absolute left-2 top-2 rounded bg-black/80 px-2 py-0.5 text-[10px] font-semibold text-zinc-200">
                    {ep.code}
                  </span>
                  <span className="absolute right-2 top-2 rounded bg-[#e5132b] px-2 py-0.5 text-[10px] font-bold text-white">
                    {ep.badge}
                  </span>
                </div>

                <div className="flex flex-1 flex-col justify-between p-4">
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="font-display text-xl text-white">{ep.title}</h3>
                      <span className="text-[11px] font-semibold text-emerald-400">
                        {ep.match}
                      </span>
                    </div>
                    <p className="mt-0.5 text-xs font-medium text-zinc-300">{ep.subtitle}</p>
                    <p className="mt-2 line-clamp-3 text-xs leading-relaxed text-zinc-400">
                      {ep.summary}
                    </p>
                  </div>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {ep.stack.slice(0, 3).map((tech) => (
                      <span
                        key={tech}
                        className="rounded bg-white/5 px-2 py-0.5 text-[10px] text-zinc-300 ring-1 ring-white/10"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.button>
            ))}
          </div>
        </section>

        {/* Career & Academic Arc */}
        <section id="experience" className="space-y-5">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#e5132b]">
              Career &amp; Academic Arc
            </p>
            <h2 className="font-display text-3xl text-white sm:text-4xl">
              Experience &amp; Education
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {EXPERIENCE.map((item) => (
              <div
                key={item.season}
                className="rounded-xl border border-white/10 bg-[#111117] p-5"
              >
                <div className="text-xs font-bold tracking-wider text-[#e5132b]">
                  {item.season}
                </div>
                <h3 className="mt-1 font-display text-2xl text-white">{item.role}</h3>
                <div className="mt-1 text-xs font-medium text-zinc-300">{item.org}</div>
                <div className="mt-0.5 text-xs text-zinc-400">{item.period}</div>
                <p className="mt-3 text-xs leading-relaxed text-zinc-300">{item.details}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Technical Stack */}
        <section id="stack" className="space-y-5">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#e5132b]">
              Toolset
            </p>
            <h2 className="font-display text-3xl text-white sm:text-4xl">Technical Stack</h2>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {TECH_GROUPS.map((group) => (
              <div
                key={group.title}
                className="rounded-xl border border-white/10 bg-[#111117] p-5"
              >
                <h3 className="font-display text-xl text-white">{group.title}</h3>
                <div className="mt-3 flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <span
                      key={item}
                      className="rounded-md bg-white/5 px-2.5 py-1 text-xs text-zinc-200 ring-1 ring-white/10"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Certifications & Research */}
        <section id="credentials" className="space-y-5">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#e5132b]">
              Verified &amp; Published
            </p>
            <h2 className="font-display text-3xl text-white sm:text-4xl">
              Certifications &amp; Research
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {CREDENTIALS.map((cred) => (
              <div
                key={cred.title}
                className="rounded-xl border border-white/10 bg-[#111117] p-4"
              >
                <div className="text-[11px] font-semibold text-[#ff4d61]">{cred.meta}</div>
                <div className="mt-1 text-sm font-semibold text-white">{cred.title}</div>
                <div className="mt-1 text-xs text-zinc-400">{cred.issuer}</div>
              </div>
            ))}
          </div>
        </section>
      </main>

      <footer className="border-t border-white/10 bg-[#050507] px-5 py-6 text-center text-xs text-zinc-400">
        DEEPAK: UNBOUND • Gajula Deepak • Hyderabad, Telangana, India
      </footer>

      {/* Play Intro Highlight Reel Modal */}
      <AnimatePresence>
        {introOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIntroOpen(false)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
          >
            <motion.div
              initial={{ scale: 0.96, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.96, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-2xl rounded-2xl border border-white/15 bg-gradient-to-b from-[#1d090e] to-[#111117] p-6 shadow-2xl"
            >
              <div className="flex items-center justify-between border-b border-white/10 pb-3">
                <span className="text-xs font-bold tracking-[0.2em] text-[#ff4d61]">
                  {activeSlide.label}
                </span>
                <button
                  onClick={() => setIntroOpen(false)}
                  className="rounded px-2 py-1 text-sm text-zinc-400 hover:bg-white/10 hover:text-white"
                >
                  ✕
                </button>
              </div>

              <div className="py-6">
                <div className="inline-block rounded bg-white/10 px-2.5 py-1 text-[11px] font-semibold text-emerald-400">
                  {activeSlide.metric}
                </div>
                <h3 className="mt-3 font-display text-3xl text-white sm:text-4xl">
                  {activeSlide.headline}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-zinc-300">
                  {activeSlide.caption}
                </p>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-4">
                <div className="flex items-center gap-2">
                  <button
                    onClick={() =>
                      setIntroIndex(
                        (prev) => (prev - 1 + INTRO_SLIDES.length) % INTRO_SLIDES.length
                      )
                    }
                    className="rounded border border-white/15 px-3 py-1.5 text-xs text-white hover:bg-white/10"
                  >
                    ← Prev
                  </button>
                  <button
                    onClick={() => setIntroPaused((p) => !p)}
                    className="rounded border border-white/15 px-3 py-1.5 text-xs text-white hover:bg-white/10"
                  >
                    {introPaused ? "▶ Resume" : "❚❚ Pause"}
                  </button>
                  <button
                    onClick={() => setIntroIndex((prev) => (prev + 1) % INTRO_SLIDES.length)}
                    className="rounded border border-white/15 px-3 py-1.5 text-xs text-white hover:bg-white/10"
                  >
                    Next →
                  </button>
                </div>

                <div className="flex items-center gap-1.5">
                  {INTRO_SLIDES.map((s, idx) => (
                    <button
                      key={s.label}
                      onClick={() => setIntroIndex(idx)}
                      aria-label={s.label}
                      className={`h-2 rounded-full transition-all ${
                        idx === introIndex ? "w-6 bg-[#e5132b]" : "w-2 bg-white/25"
                      }`}
                    />
                  ))}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* View Resume Modal */}
      <AnimatePresence>
        {resumeOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setResumeOpen(false)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
          >
            <motion.div
              initial={{ scale: 0.96, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.96, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="max-h-[85vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-white/15 bg-[#111117] p-6"
            >
              <div className="flex items-start justify-between gap-4 border-b border-white/10 pb-4">
                <div>
                  <h3 className="font-display text-3xl text-white">GAJULA DEEPAK</h3>
                  <p className="text-xs text-zinc-400">
                    AI &amp; ML Engineer • RAG &amp; Agentic Systems • Backend &amp; Cloud •
                    Hyderabad, Telangana, India • deepakreddy162@gmail.com
                  </p>
                </div>
                <button
                  onClick={() => setResumeOpen(false)}
                  className="rounded px-2 py-1 text-sm text-zinc-400 hover:bg-white/10 hover:text-white"
                >
                  ✕
                </button>
              </div>

              <div className="mt-4 space-y-4 text-xs leading-relaxed text-zinc-300">
                <div>
                  <div className="font-bold uppercase tracking-wider text-[#ff4d61]">
                    Summary
                  </div>
                  <p className="mt-1">
                    Postgraduate M.Tech CSE (AI &amp; ML) student and backend developer building
                    RAG pipelines, AI security &amp; PII governance frameworks, multi-agent systems,
                    and cloud-native ML workflows.
                  </p>
                </div>

                <div>
                  <div className="font-bold uppercase tracking-wider text-[#ff4d61]">
                    Internships &amp; Education
                  </div>
                  <ul className="mt-1.5 space-y-2">
                    <li>
                      <strong className="text-white">Data Science &amp; AI Intern</strong> —
                      ConglomerateIT Services Pvt. Ltd., Hyderabad (Apr 2026 – Sep 2026, 6 Months —
                      Completed): Data-processing workflows, multi-stage pipelines, model-output
                      validation.
                    </li>
                    <li>
                      <strong className="text-white">Cloud Engineer Intern</strong> — Rejolt
                      EdTech, Hyderabad (Sep 2025 – Nov 2025): FastAPI REST endpoints, TextBlob
                      sentiment classification, feedback web interface.
                    </li>
                    <li>
                      <strong className="text-white">Education</strong> — M.Tech CSE (AI &amp; ML)
                      at Aurora Deemed to be University &amp; B.Tech EEE at Vardhaman College of
                      Engineering.
                    </li>
                  </ul>
                </div>

                <div>
                  <div className="font-bold uppercase tracking-wider text-[#ff4d61]">
                    Flagship Builds &amp; Publication
                  </div>
                  <p className="mt-1">
                    AQLYNTOR v12.0, AEGIS 3.0, Zepto Support Assistant, EcoTwin AI, and peer-reviewed
                    paper <em>&ldquo;Sentimental Analysis App with MLOps&rdquo;</em> in IJERST
                    (Vol. 22, Issue 4(1), Oct 2026).
                  </p>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap gap-3">
                <button
                  onClick={() => window.print()}
                  className="rounded bg-white px-4 py-2 text-xs font-bold text-black hover:bg-zinc-200"
                >
                  Print / Save PDF
                </button>
                <a
                  href="https://github.com/DeepakGIT-CYBER"
                  target="_blank"
                  rel="noreferrer"
                  className="rounded border border-white/20 px-4 py-2 text-xs font-semibold text-white hover:bg-white/10"
                >
                  GitHub Profile ↗
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Episode Detail Modal */}
      <AnimatePresence>
        {selectedEpisode && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedEpisode(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
          >
            <motion.div
