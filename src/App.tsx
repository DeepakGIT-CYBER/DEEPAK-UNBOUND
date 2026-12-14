import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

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

const PORTRAIT_SOURCES = [
  "https://raw.githubusercontent.com/DeepakGIT-CYBER/DEEPAK-UNBOUND/main/Deepak_Reddy_Professional_Portrait_2026_optimized_950.png",
  "/Deepak_Reddy_Professional_Portrait_2026_optimized_950.png",
  "/deepak-portrait.jpg",
];

const INTRO_SLIDES: IntroSlide[] = [
  {
    label: "ACT I • THE ORIGIN",
    headline: "GAJULA DEEPAK — THE SERIES",
    caption:
      "AI/ML Researcher, Python Developer & Backend Engineer from Narayanpet & Hyderabad, Telangana, India. Exploring RAG, AI-agent governance, and human-centred AI.",
    metric: "2026 • Ultra 4K • 99% Match",
  },
  {
    label: "ACT II • INTERNSHIPS & EXPERIENCE",
    headline: "DATA SCIENCE, AI & CLOUD ENGINEERING",
    caption:
      "Data Science & AI Intern at ConglomerateIT Services (8 Mar 2026 – 8 Sep 2026) and Cloud Engineer Intern at Rejolt EdTech (Sep 2025 – Nov 2025).",
    metric: "Python • FastAPI • NLP • TextBlob",
  },
  {
    label: "ACT III • RESEARCH, BUILDS & CREDENTIALS",
    headline: "AEGIS 3.0 • AQLYNTOR • IJERST 2026",
    caption:
      "M.Tech CSE (AI & ML) at Aurora Higher Education & Research Academy (85% aggregate), IJERST Oct 2026 publication, and Oracle Cloud AI & Vector Search certifications.",
    metric: "Oracle Certified • M.Tech CSE",
  },
];

const EPISODES: Episode[] = [
  {
    code: "S01:E01",
    title: "AQLYNTOR v12.0",
    subtitle: "AI Agent Governance & Security Framework",
    match: "98% Match",
    badge: "Top Pick",
    stack: ["FastAPI", "RAG", "Docker", "RBAC & Guardrails"],
    summary:
      "Evolving independent engineering project examining policy enforcement, permission controls, and security boundaries for autonomous AI-agent workflows.",
    highlights: [
      "Documented modules covering RBAC, RAG guardrails, audit logging, monitoring & security inspection",
      "Explores policy boundaries & permission controls for autonomous AI-agent workflows",
      "Independent engineering project; advanced repository claims are not presented as validated production outcomes",
    ],
    githubUrl: "https://github.com/DeepakGIT-CYBER",
    thumbnail:
      "https://images.unsplash.com/photo-1555949963-aa79dcee981c?auto=format&fit=crop&w=900&q=80",
  },
  {
    code: "S01:E02",
    title: "AEGIS 3.0",
    subtitle: "Citizen-Centred AI Research Platform",
    match: "97% Match",
    badge: "Watch Now",
    stack: ["Python", "FastAPI", "SQLite", "Next.js / TS"],
    summary:
      "Research workbench examining how adults understand, challenge, correct, and govern problematic or over-reliant AI-companion interactions.",
    highlights: [
      "Four documented workbench areas: SHIELD Lab, Companion Lab, Memory & Control, and Governance Hub",
      "Covers study framing, behavioural observation, interaction state, consent, policy boundaries & auditability",
      "Python/FastAPI & SQLite backend, Next.js/TypeScript frontend & automated verification (independent prep)",
    ],
    githubUrl: "https://github.com/DeepakGIT-CYBER",
    thumbnail:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=900&q=80",
  },
  {
    code: "S01:E03",
    title: "Zepto Support Assistant",
    subtitle: "Context-Grounded RAG Agent",
    match: "96% Match",
    badge: "Top Pick",
    stack: ["Python", "FastAPI", "LangGraph", "ChromaDB"],
    summary:
      "Policy-focused retrieval-augmented generation workflow that retrieves information about delivery, cancellation, and refund procedures.",
    highlights: [
      "Grounded retrieval over delivery, cancellation, and refund policy procedures",
      "Built with Python, FastAPI, LangGraph, and ChromaDB",
      "Designed for accurate, policy-aligned support responses",
    ],
    githubUrl: "https://github.com/DeepakGIT-CYBER",
    thumbnail:
      "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=900&q=80",
  },
  {
    code: "S01:E04",
    title: "REVORA & Hospital AR",
    subtitle: "Fitness Dashboard & Indoor AR Prototype",
    match: "95% Match",
    badge: "Portfolio",
    stack: ["Web & AR", "Firebase", "Python", "UI Systems"],
    summary:
      "REVORA Fitness and Nutrition Dashboard (client profiles, body measurements, goals, nutrition planning, Firebase config — private repo) and Hospital AR Navigation System (indoor hospital navigation prototype).",
    highlights: [
      "REVORA: Web-based fitness & nutrition dashboard (private GitHub repository)",
      "Hospital AR Navigation System: Academic web prototype for indoor hospital wayfinding",
      "Additional work in object recognition, image processing & CT/MRI-related simulation concepts",
    ],
    githubUrl: "https://github.com/DeepakGIT-CYBER",
    thumbnail:
      "https://images.unsplash.com/photo-1480714378408-67cf0d13bc1b?auto=format&fit=crop&w=900&q=80",
  },
  {
    code: "S01:E05",
    title: "Sentiment Analysis MLOps",
    subtitle: "IJERST Published Paper & M.Tech Project",
    match: "96% Match",
    badge: "IJERST 2026",
    stack: ["Python", "FastAPI", "TextBlob", "Docker"],
    summary:
      "Published in IJERST (Vol. 22, Issue 4(1), pp. 86–92, Oct 14, 2026) with Dr. B. Pannalal. Classifies text into positive, negative, or neutral with polarity score via FastAPI and HTML/CSS/JS UI.",
    highlights: [
      "Published 14 Oct 2026 in IJERST (ISSN: 2319-5991, Vol. 22, Issue 4(1), pp. 86–92)",
      "TextBlob polarity & subjectivity, FastAPI REST API, JSON I/O, Swagger docs & Docker packaging",
      "Deployed on Render; GitHub Actions workflow configured for Google Cloud Run (unverified)",
    ],
    githubUrl: "https://github.com/DeepakGIT-CYBER",
    thumbnail:
      "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=900&q=80",
  },
];

const EXPERIENCE = [
  {
    season: "SEASON 03",
    role: "Data Science and AI Intern",
    org: "ConglomerateIT Services Pvt. Ltd., Hyderabad, India",
    period: "8 March 2026 – 8 September 2026",
    details:
      "Processed data using Python, applied ML fundamentals, reviewed model outputs for relevance, and practised data preparation, NLP, sentiment analysis, and AI application workflows.",
  },
  {
    season: "SEASON 02",
    role: "Cloud Engineer Intern",
    org: "Rejolt EdTech Private Limited, Hyderabad, India",
    period: "September 2025 – November 2025",
    details:
      "Built Python backend request-processing components, integrated TextBlob with FastAPI endpoints for sentiment polarity, created HTML/CSS/JS UI components, and explored Docker & cloud development.",
  },
  {
    season: "SEASON 01",
    role: "M.Tech CSE (AI & ML) & B.Tech EEE",
    org: "Aurora Higher Education & Research Academy (2024–2026, 85% Agg.) • Vardhaman College / JNTUH (5.98/10 CGPA)",
    period: "Postgraduate AI/ML & Engineering Track",
    details:
      "M.Tech academic requirements completed (formal degree certificate pending); B.Tech EEE Second Class.",
  },
];

const TECH_GROUPS = [
  {
    title: "Programming & AI Application Dev",
    items: [
      "Python",
      "SQL",
      "JavaScript",
      "HTML",
      "CSS",
      "FastAPI",
      "REST APIs",
      "RAG",
      "LangGraph",
      "ChromaDB",
    ],
  },
  {
    title: "AI, ML & Research",
    items: [
      "Machine Learning",
      "Deep Learning",
      "NLP",
      "Sentiment Analysis",
      "TextBlob",
      "Technical Documentation",
      "Literature Review",
      "Experimental Analysis",
    ],
  },
  {
    title: "Cloud, Dev Tools & Coursework",
    items: [
      "Oracle Cloud (OCI)",
      "Docker",
      "Git",
      "GitHub",
      "Firebase",
      "Cloud Computing",
      "DevOps",
      "Cyber Security",
    ],
  },
];

const CREDENTIALS = [
  {
    title: 'Published Author: "Sentimental Analysis App with MLOps"',
    issuer: "IJERST Vol. 22, Issue 4(1), pp. 86–92 • ISSN: 2319-5991 (14 Oct 2026)",
    meta: "Publication",
  },
  {
    title: "OCI 2025 Generative AI Professional (1Z0-1127-25)",
    issuer: "Oracle Cloud",
    meta: "Score: 72%",
  },
  {
    title: "Oracle AI Vector Search Professional (1Z0-184-25)",
    issuer: "Oracle Cloud",
    meta: "Score: 74%",
  },
  {
    title: "OCI 2025 AI Foundations Associate (1Z0-1122-25 • OC7442188)",
    issuer: "Oracle Cloud",
    meta: "Score: 83%",
  },
  {
    title: "Deloitte Australia Data Analytics Job Simulation",
    issuer: "Forage • October 2025",
    meta: "Simulation",
  },
  {
    title: "Microsoft Office Specialist Associate (Office 2019)",
    issuer: "Word, Excel, and PowerPoint",
    meta: "MOS Associate",
  },
  {
    title: "Public Speaking (Intro 96%, Persuade 92%, Inspire 85.22%, Inform 79.89%)",
    issuer: "University of Washington • Coursera",
    meta: "Verified Courses",
  },
];

export default function App() {
  const [selectedEpisode, setSelectedEpisode] = useState<Episode | null>(null);
  const [introOpen, setIntroOpen] = useState(false);
  const [introIndex, setIntroIndex] = useState(0);
  const [introPaused, setIntroPaused] = useState(false);
  const [resumeOpen, setResumeOpen] = useState(false);
  const [portraitIdx, setPortraitIdx] = useState(0);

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

  const slide = INTRO_SLIDES[introIndex];
  const currentPortraitSrc = PORTRAIT_SOURCES[portraitIdx] ?? null;

  return (
    <div
      id="top"
      className="min-h-screen bg-[#07070a] text-[#f4f1ec] selection:bg-[#e5132b] selection:text-white"
    >
      {/* Top Bar */}
      <header className="sticky top-0 z-40 border-b border-white/10 bg-[#07070a]/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-5 py-3">
          <div className="flex items-center gap-7">
            <a href="#top" className="flex flex-col leading-none">
              <span className="font-display text-2xl tracking-wider text-[#e5132b]">
                DEEPAK
              </span>
              <span className="text-[10px] font-semibold tracking-[0.25em] text-zinc-400">
                THE SERIES
              </span>
            </a>

            <nav className="hidden items-center gap-5 text-xs font-medium text-zinc-300 md:flex lg:text-sm">
              <a href="#top" className="font-semibold text-white hover:text-[#e5132b]">
                Home
              </a>
              <a href="#episodes" className="hover:text-white">
                Episodes (Projects)
              </a>
              <a href="#stack" className="hover:text-white">
                Tech Stack
              </a>
              <a href="#experience" className="hover:text-white">
                Experience
              </a>
              <a href="#credentials" className="hover:text-white">
                Certifications
              </a>
            </nav>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => setResumeOpen(true)}
              className="rounded border border-white/20 bg-white/5 px-3 py-1.5 text-xs font-medium text-zinc-200 hover:bg-white/10"
            >
              Resume
            </button>
            <a
              href="https://github.com/DeepakGIT-CYBER"
              target="_blank"
              rel="noreferrer"
              className="rounded border border-white/25 bg-white/10 px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-white/20"
            >
              GitHub Profile ↗
            </a>
          </div>
        </div>
      </header>

      {/* Hero Billboard */}
      <section className="relative overflow-hidden border-b border-white/10 bg-gradient-to-br from-[#35070e] via-[#12090d] to-[#07070a]">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-8 px-5 py-10 lg:grid-cols-12 lg:py-14">
          <div className="space-y-4 lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded bg-[#e5132b]/20 px-3 py-1 text-xs font-bold tracking-wider text-[#ff576a] ring-1 ring-[#e5132b]/40">
              <span className="inline-block h-4 w-4 rounded-sm bg-[#e5132b] text-center font-display text-sm leading-4 text-white">
                D
              </span>
              TOP 1 DEVELOPER SERIES
            </div>

            <div>
              <h1 className="font-display text-5xl leading-none tracking-wide text-white sm:text-7xl">
                GAJULA DEEPAK
              </h1>
              <p className="font-display text-2xl tracking-[0.22em] text-[#e5132b] sm:text-3xl">
                THE SERIES • DEEPAK: UNBOUND
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-zinc-300 sm:text-sm">
              <span className="text-zinc-200">2026</span>
              <span>•</span>
              <span>AI/ML Researcher</span>
              <span>•</span>
              <span className="font-semibold text-emerald-400">99% Match</span>
              <span>•</span>
              <span>Python Developer</span>
              <span>•</span>
              <span>Backend &amp; OCI</span>
            </div>

            <p className="max-w-2xl text-sm leading-relaxed text-zinc-200 sm:text-base">
              Computer Science postgraduate specialising in Artificial Intelligence and Machine
              Learning, with internship and project experience in Python, NLP, sentiment analysis,
              FastAPI, RAG, and AI-agent governance. Narayanpet &amp; Hyderabad, Telangana, India.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                onClick={openIntro}
                className="inline-flex items-center gap-2 rounded bg-white px-5 py-2.5 text-sm font-bold text-[#07070a] transition hover:bg-zinc-200"
              >
                <span>▶</span>
                <span>Play Intro</span>
              </button>

              <button
                onClick={() => setResumeOpen(true)}
                className="inline-flex items-center gap-2 rounded bg-zinc-800/90 px-5 py-2.5 text-sm font-semibold text-white ring-1 ring-white/20 transition hover:bg-zinc-700"
              >
                <span>ⓘ</span>
                <span>View Resume</span>
              </button>

              <a
                href="#credentials"
                className="rounded border border-white/15 bg-black/40 px-3.5 py-2 text-xs font-semibold text-zinc-200 hover:border-white/35"
              >
                Oracle Certified • GenAI &amp; Vector Search
              </a>

              <a
                href="#experience"
                className="rounded border border-white/15 bg-black/40 px-3.5 py-2 text-xs font-semibold text-zinc-200 hover:border-white/35"
              >
                M.Tech CSE (AI &amp; ML) • 85%
              </a>
            </div>
          </div>

          {/* Right Portrait */}
          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-2xl border border-white/15 bg-[#121218] shadow-2xl">
              {currentPortraitSrc ? (
                <img
                  src={currentPortraitSrc}
                  alt="Gajula Deepak"
                  onError={() => setPortraitIdx((i) => i + 1)}
                  className="aspect-[4/4.1] w-full object-cover object-top"
                />
              ) : (
                <div className="flex aspect-[4/4.1] w-full flex-col items-center justify-center bg-gradient-to-b from-[#2f080f] to-[#111117] p-6 text-center">
                  <div className="font-display text-4xl text-white">GAJULA DEEPAK</div>
                  <p className="mt-2 text-xs text-zinc-300">
                    AI/ML Researcher • Python Developer • Backend Engineering
                  </p>
                </div>
              )}
              <div className="flex items-center justify-between border-t border-white/10 bg-black/75 px-4 py-2.5 text-xs text-zinc-300">
                <span>Gajula Deepak • Telangana, India</span>
                <a href="mailto:deepakreddy162@gmail.com" className="text-[#ff576a] hover:underline">
                  deepakreddy162@gmail.com
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <main className="mx-auto max-w-7xl space-y-14 px-5 py-10">
        {/* Continue Exploring — Graphic Episode Cards */}
        <section id="episodes" className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="flex items-center gap-2 font-display text-2xl tracking-wide text-white sm:text-3xl">
              <span className="text-[#e5132b]">▶</span>
              <span>Continue Exploring (Flagship Projects — Season 1)</span>
            </h2>
            <span className="text-xs text-zinc-400">Click any card to inspect details</span>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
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
                </div>

                <div className="flex flex-1 flex-col justify-between p-3.5">
                  <div>
                    <h3 className="font-display text-lg tracking-wide text-white">{ep.title}</h3>
                    <p className="mt-0.5 text-[11px] text-zinc-300">{ep.subtitle}</p>
                    <p className="mt-1.5 text-[11px] text-zinc-400">
                      {ep.stack.slice(0, 3).join(", ")} •{" "}
                      <span className="font-semibold text-emerald-400">{ep.badge}</span>
                    </p>
                  </div>
                </div>
              </motion.button>
            ))}
          </div>

          <div className="rounded-lg border border-white/10 bg-[#111117]/80 px-4 py-2.5 text-xs text-zinc-300">
            <span className="font-bold text-[#ff576a]">Trending Now:</span> Python • FastAPI •
            LangGraph • ChromaDB • RAG • TextBlob • Oracle Cloud (OCI) • Docker • SQL
          </div>
        </section>

        {/* Experience & Education */}
        <section id="experience" className="space-y-4">
          <h2 className="font-display text-2xl text-white sm:text-3xl">
            Experience &amp; Education
          </h2>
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

        {/* Tech Stack */}
        <section id="stack" className="space-y-4">
          <h2 className="font-display text-2xl text-white sm:text-3xl">Technical Stack</h2>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {TECH_GROUPS.map((group) => (
              <div
                key={group.title}
                className="rounded-xl border border-white/10 bg-[#111117] p-5"
              >
                <h3 className="font-display text-xl text-white">{group.title}</h3>
                <div className="mt-3 flex flex-wrap gap-2">
                  {group.items.map((skill) => (
                    <span
                      key={skill}
                      className="rounded bg-white/5 px-2.5 py-1 text-xs text-zinc-200 ring-1 ring-white/10"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Certifications & Research */}
        <section id="credentials" className="space-y-4">
          <h2 className="font-display text-2xl text-white sm:text-3xl">
            Certifications &amp; Research
          </h2>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {CREDENTIALS.map((cred) => (
              <div
                key={cred.title}
                className="rounded-xl border border-white/10 bg-[#111117] p-4"
              >
                <div className="text-[11px] font-semibold text-[#ff576a]">{cred.meta}</div>
                <div className="mt-1 text-sm font-semibold text-white">{cred.title}</div>
                <div className="mt-1 text-xs text-zinc-400">{cred.issuer}</div>
              </div>
            ))}
          </div>
        </section>
      </main>

      <footer className="border-t border-white/10 bg-[#050507] px-5 py-6 text-center text-xs text-zinc-400">
        DEEPAK: UNBOUND • Gajula Deepak • Telangana, India • deepakreddy162@gmail.com
      </footer>

      {/* Play Intro Modal */}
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
              className="w-full max-w-2xl rounded-2xl border border-white/15 bg-gradient-to-b from-[#24080d] to-[#111117] p-6"
            >
              <div className="flex items-center justify-between border-b border-white/10 pb-3">
                <span className="text-xs font-bold tracking-[0.2em] text-[#ff576a]">
                  {slide.label}
                </span>
                <button
                  onClick={() => setIntroOpen(false)}
                  className="rounded px-2 py-1 text-sm text-zinc-400 hover:bg-white/10 hover:text-white"
                >
                  ✕
                </button>
              </div>
              <div className="py-6">
                <div className="inline-block rounded bg-white/10 px-2.5 py-1 text-xs font-semibold text-emerald-400">
                  {slide.metric}
                </div>
                <h3 className="mt-3 font-display text-3xl text-white sm:text-4xl">
                  {slide.headline}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-zinc-300">{slide.caption}</p>
              </div>
              <div className="flex items-center justify-between border-t border-white/10 pt-4">
                <div className="flex gap-2">
                  <button
                    onClick={() =>
                      setIntroIndex((p) => (p - 1 + INTRO_SLIDES.length) % INTRO_SLIDES.length)
                    }
                    className="rounded border border-white/15 px-3 py-1.5 text-xs text-white hover:bg-white/10"
                  >
                    ← Prev
                  </button>
                  <button
                    onClick={() => setIntroPaused((p) => !p)}
                    className="rounded border border-white/15 px-3 py-1.5 text-xs text-white hover:bg-white/10"
                  >
                    {introPaused ? "▶ Play" : "❚❚ Pause"}
                  </button>
                  <button
                    onClick={() => setIntroIndex((p) => (p + 1) % INTRO_SLIDES.length)}
                    className="rounded border border-white/15 px-3 py-1.5 text-xs text-white hover:bg-white/10"
                  >
                    Next →
                  </button>
                </div>
                <div className="flex gap-1.5">
                  {INTRO_SLIDES.map((s, idx) => (
                    <button
                      key={s.label}
                      onClick={() => setIntroIndex(idx)}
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

      {/* Complete Resume Modal */}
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
              className="max-h-[88vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-white/15 bg-[#111117] p-6 text-zinc-200 shadow-2xl"
            >
              <div className="flex items-start justify-between gap-4 border-b border-white/10 pb-4">
                <div>
                  <h3 className="font-display text-3xl tracking-wide text-white sm:text-4xl">
                    GAJULA DEEPAK
                  </h3>
                  <p className="text-xs font-semibold text-[#ff576a] sm:text-sm">
                    AI/ML Researcher | Python Developer | Backend Engineering
                  </p>
                  <p className="mt-1 text-xs text-zinc-400">
                    Narayanpet, Telangana, India • +91 9347494081 • deepakreddy162@gmail.com
                  </p>
                  <div className="mt-1.5 flex flex-wrap gap-3 text-xs text-zinc-300">
                    <a
                      href="https://www.linkedin.com/in/deepak-reddy-463753269"
                      target="_blank"
                      rel="noreferrer"
                      className="underline hover:text-white"
                    >
                      LinkedIn: linkedin.com/in/deepak-reddy-463753269 ↗
                    </a>
                    <a
                      href="https://github.com/DeepakGIT-CYBER"
                      target="_blank"
                      rel="noreferrer"
                      className="underline hover:text-white"
                    >
                      GitHub: github.com/DeepakGIT-CYBER ↗
                    </a>
                  </div>
                </div>
                <button
                  onClick={() => setResumeOpen(false)}
                  className="rounded px-2.5 py-1 text-sm text-zinc-400 hover:bg-white/10 hover:text-white"
                >
                  ✕
                </button>
              </div>

              <div className="mt-5 space-y-5 text-xs leading-relaxed text-zinc-300">
                <div>
                  <div className="font-bold uppercase tracking-wider text-[#ff576a]">Summary</div>
                  <p className="mt-1">
                    Computer Science postgraduate specialising in Artificial Intelligence and Machine
                    Learning, with internship and project experience in Python development, natural
                    language processing, sentiment analysis, and backend APIs. Co-authored published
                    research based on a FastAPI and TextBlob sentiment-analysis application.
                    Independent work explores retrieval-augmented generation, AI-agent governance, and
                    human-centred evaluation of AI-companion interactions.
                  </p>
                </div>

                <div>
                  <div className="font-bold uppercase tracking-wider text-[#ff576a]">
                    Research Interests
                  </div>
                  <p className="mt-1">
                    Responsible and human-centred artificial intelligence; AI-companion interaction
                    and user agency; AI governance, oversight, and accountability; reliable AI
                    systems; retrieval-augmented generation; and safe agentic workflows.
                  </p>
                </div>

                <div>
                  <div className="font-bold uppercase tracking-wider text-[#ff576a]">Education</div>
                  <ul className="mt-1.5 space-y-2">
                    <li>
                      <strong className="text-white">
                        M.Tech Computer Science and Engineering (AI &amp; ML)
                      </strong>{" "}
                      — Aurora Higher Education &amp; Research Academy, Hyderabad, India (2024–2026)
                      • Aggregate: 85% (latest reported academic aggregate). Academic requirements
                      completed; formal degree certificate pending.
                    </li>
                    <li>
                      <strong className="text-white">
                        B.Tech Electrical and Electronics Engineering
                      </strong>{" "}
                      — Vardhaman College of Engineering (Autonomous), affiliated to JNTUH,
                      Telangana, India • CGPA: 5.98/10 | Classification: Second Class.
                    </li>
                  </ul>
                </div>

                <div>
                  <div className="font-bold uppercase tracking-wider text-[#ff576a]">
                    Publications
                  </div>
                  <p className="mt-1">
                    Gajula Deepak and Dr. B. Pannalal (2026).{" "}
                    <strong className="text-white">
                      &ldquo;Sentimental Analysis App with MLOps.&rdquo;
                    </strong>{" "}
                    International Journal of Engineering Research and Science &amp; Technology, Vol.
                    22, Issue 4(1), pp. 86–92. ISSN: 2319-5991. Published: 14 October 2026. Text
                    sentiment classification using TextBlob polarity estimation, FastAPI request
                    handling, and a web interface built with HTML, CSS, and JavaScript returning
                    positive, negative, or neutral classifications and a polarity score.
                  </p>
                </div>

                <div>
                  <div className="font-bold uppercase tracking-wider text-[#ff576a]">Experience</div>
                  <ul className="mt-1.5 space-y-2.5">
                    <li>
                      <div className="font-semibold text-white">
                        Data Science and AI Intern — ConglomerateIT Services Pvt. Ltd., Hyderabad,
                        India (8 March 2026 – 8 September 2026)
                      </div>
                      <p className="mt-0.5">
                        Processed data using Python as part of assigned data science and
                        machine-learning activities; applied machine-learning fundamentals and
                        reviewed model outputs for relevance to project requirements; practised
                        data-preparation methods and explored NLP, sentiment analysis, and
                        AI-enabled application workflows.
                      </p>
                    </li>
                    <li>
                      <div className="font-semibold text-white">
                        Cloud Engineer Intern — Rejolt EdTech Private Limited, Hyderabad, India
                        (September 2025 – November 2025)
                      </div>
                      <p className="mt-0.5">
                        Contributed Python backend components and request-processing functionality to a
                        sentiment-analysis application; integrated TextBlob with FastAPI endpoints to
                        estimate sentiment polarity from user-submitted text; created browser-facing
                        components with HTML, CSS, and JavaScript and explored Docker packaging and
                        cloud-oriented development practices.
                      </p>
                    </li>
                  </ul>
                </div>

                <div>
                  <div className="font-bold uppercase tracking-wider text-[#ff576a]">
                    Selected Research, Technical &amp; Additional Projects
                  </div>
                  <ul className="mt-1.5 space-y-2">
                    <li>
                      <strong className="text-white">
                        AEGIS 3.0 Citizen-Centred AI Research and Evaluation Platform (GitHub:
                        AEGIS):
                      </strong>{" "}
                      Four documented workbench areas—SHIELD Lab, Companion Lab, Memory &amp; Control,
                      and Governance Hub—covering study framing, behavioural observation, interaction
                      state, consent, policy boundaries, and auditability; Northumbria-focused study
                      protocol and readiness checklist; Python/FastAPI and SQLite backend,
                      Next.js/TypeScript frontend, and automated verification workflow (independent
                      research preparation, not a claim of university approval or affiliation).
                    </li>
                    <li>
                      <strong className="text-white">
                        AQLYNTOR AI Agent Governance and Security Framework (GitHub: AQLYNTOR):
                      </strong>{" "}
                      Examining policy enforcement, permission controls, and security boundaries for
                      autonomous AI-agent workflows; modules involving RBAC, RAG guardrails, audit
                      logging, monitoring, security inspection, and deployment concepts (evolving
                      independent engineering project; advanced capabilities described in the
                      repository are project claims rather than independently validated production
                      outcomes).
                    </li>
                    <li>
                      <strong className="text-white">
                        Sentiment Analysis App with MLOps (M.Tech Major Project):
                      </strong>{" "}
                      Python application using TextBlob polarity and subjectivity estimates for
                      positive, negative, and neutral classification; FastAPI REST functionality,
                      HTML/CSS/JS browser interface, JSON I/O, Swagger documentation, and Docker
                      packaging; deployed on Render with a GitHub Actions workflow configured for
                      Google Cloud Run (Cloud Run automation not yet verified).
                    </li>
                    <li>
                      <strong className="text-white">
                        Zepto Support Assistant (Retrieval-Augmented Generation, GitHub: Zepto):
                      </strong>{" "}
                      Policy-focused support-assistant workflow retrieving information about delivery,
                      cancellation, and refund procedures using Python, FastAPI, LangGraph, and
                      ChromaDB.
                    </li>
                    <li>
                      <strong className="text-white">
                        REVORA Fitness and Nutrition Dashboard (Private GitHub repository):
                      </strong>{" "}
                      Web-based fitness and nutrition dashboard for client profiles, body
                      measurements, fitness goals, and nutrition planning with Firebase-related
                      application configuration.
                    </li>
                    <li>
                      <strong className="text-white">
                        Hospital AR Navigation System (GitHub: Hospital AR):
                      </strong>{" "}
                      Academic web prototype exploring augmented-reality concepts for indoor
                      hospital navigation and location guidance.
                    </li>
                  </ul>
                </div>

                <div>
                  <div className="font-bold uppercase tracking-wider text-[#ff576a]">
                    Technical Skills, Coursework &amp; Additional Work
                  </div>
                  <p className="mt-1">
                    <strong className="text-white">Programming:</strong> Python, SQL, JavaScript,
                    HTML, CSS.
                  </p>
                  <p className="mt-0.5">
                    <strong className="text-white">AI &amp; Machine Learning:</strong> Machine-learning
                    fundamentals, deep-learning fundamentals, natural language processing, sentiment
                    analysis, TextBlob.
                  </p>
                  <p className="mt-0.5">
                    <strong className="text-white">AI Application Development:</strong> FastAPI, REST
                    APIs, retrieval-augmented generation (RAG), LangGraph, ChromaDB.
                  </p>
                  <p className="mt-0.5">
                    <strong className="text-white">Cloud &amp; Dev Tools:</strong> Oracle Cloud
                    Infrastructure (OCI), Docker, Git, GitHub, Firebase.{" "}
                    <strong className="text-white">Research:</strong> Technical documentation,
                    literature review, research writing, experimental analysis.
                  </p>
                  <p className="mt-0.5">
                    <strong className="text-white">Relevant Coursework:</strong> Applied Machine
                    Learning; Deep Learning Techniques; Deep Neural Network Architecture; Text Mining
                    and Natural Language Processing; Statistical Methods; Research Methodology;
                    Numerical and Optimization Techniques; Advanced Data Structures and Algorithms;
                    Artificial and Computational Intelligence; Cloud Computing; DevOps; Network
                    Security; Cyber Security.
                  </p>
                  <p className="mt-0.5">
                    <strong className="text-white">Additional Technical Work:</strong> Academic and
                    independent practice involving object recognition, image-processing techniques,
                    morphological image processing, and CT/MRI-related simulation concepts.
                  </p>
                </div>

                <div>
                  <div className="font-bold uppercase tracking-wider text-[#ff576a]">
                    Certifications, Development &amp; Languages
                  </div>
                  <ul className="mt-1 list-disc space-y-1 pl-4">
                    <li>
                      Oracle Cloud Infrastructure 2025 Generative AI Professional 72% (1Z0-1127-25);
                      Oracle AI Vector Search Professional 74% (1Z0-184-25); Oracle Cloud
                      Infrastructure 2025 AI Foundations Associate 83% (1Z0-1122-25; Credential:
                      OC7442188).
                    </li>
                    <li>
                      Deloitte Australia Data Analytics Job Simulation — Forage, October 2025;
                      Microsoft Office Specialist Associate — Word, Excel, and PowerPoint (Office
                      2019).
                    </li>
                    <li>
                      University of Washington / Coursera: Introduction to Public Speaking (96%);
                      Speaking to Persuade (92%); Speaking to Inspire (85.22%); Speaking to Inform
                      (79.89%).
                    </li>
                    <li>
                      <strong className="text-white">Languages:</strong> Telugu (Mother tongue) |
                      Hindi (Good working proficiency) | English (Proficient; medium of instruction
                      throughout education).
                    </li>
                  </ul>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap gap-3 border-t border-white/10 pt-4">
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
              initial={{ scale: 0.96, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.96, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-xl overflow-hidden rounded-2xl border border-white/15 bg-[#111117]"
            >
              <img
                src={selectedEpisode.thumbnail}
                alt={selectedEpisode.title}
                className="h-48 w-full object-cover"
              />
              <div className="p-6">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <div className="text-xs font-bold text-[#ff576a]">
                      {selectedEpisode.code} • {selectedEpisode.match}
                    </div>
                    <h3 className="font-display text-3xl text-white">{selectedEpisode.title}</h3>
                    <p className="text-xs text-zinc-400">{selectedEpisode.subtitle}</p>
                  </div>
                  <button
                    onClick={() => setSelectedEpisode(null)}
                    className="rounded px-2 py-1 text-sm text-zinc-400 hover:bg-white/10 hover:text-white"
                  >
                    ✕
                  </button>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-zinc-300">
                  {selectedEpisode.summary}
                </p>
                <ul className="mt-3 list-disc space-y-1 pl-5 text-xs text-zinc-300">
                  {selectedEpisode.highlights.map((h) => (
                    <li key={h}>{h}</li>
                  ))}
                </ul>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {selectedEpisode.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded bg-white/5 px-2.5 py-1 text-xs text-zinc-200 ring-1 ring-white/10"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                <div className="mt-5 flex justify-end">
                  <a
                    href={selectedEpisode.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="rounded bg-[#e5132b] px-4 py-2 text-xs font-bold text-white hover:bg-[#c81025]"
                  >
                    Open on GitHub ↗
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
