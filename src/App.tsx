import React, { useEffect, useRef, useState } from "react";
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
  artType: "aqlyntor" | "aegis" | "zepto" | "ecotwin" | "mlops";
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
    subtitle: "AI Security Gateway & PII Governance • RAG, FastAPI, Docker • 98% Match",
    match: "98% Match",
    badge: "98% Match",
    stack: ["FastAPI", "RAG", "Docker", "RBAC & Guardrails"],
    summary:
      "Evolving independent engineering project examining policy enforcement, permission controls, PII governance, and security boundaries for autonomous AI-agent workflows.",
    highlights: [
      "Documented modules covering RBAC, RAG guardrails, audit logging, monitoring & security inspection",
      "Explores policy boundaries & permission controls for autonomous AI-agent workflows",
      "Independent engineering project; advanced repository claims are not presented as validated production outcomes",
    ],
    githubUrl: "https://github.com/DeepakGIT-CYBER",
    artType: "aqlyntor",
  },
  {
    code: "S01:E02",
    title: "AEGIS 3.0",
    subtitle: "AI Research & Evaluation Workbench • LangGraph, Ollama • Watch Now",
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
    artType: "aegis",
  },
  {
    code: "S01:E03",
    title: "Zepto Support Assistant",
    subtitle: "Context-Grounded RAG Agent • LangGraph, ChromaDB • Top Pick",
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
    artType: "zepto",
  },
  {
    code: "S01:E04",
    title: "EcoTwin AI & REVORA",
    subtitle: "Multi-Agent Urban Digital Twin & Web Systems • Python, Smart-City Risk",
    match: "95% Match",
    badge: "Portfolio",
    stack: ["Python", "Multi-Agent", "Firebase", "Web & AR"],
    summary:
      "Multi-agent digital twin & smart-city risk concepts alongside REVORA Fitness & Nutrition Dashboard (private repo) and Hospital AR Navigation prototype.",
    highlights: [
      "Multi-agent simulation & urban risk concepts paired with REVORA fitness/nutrition dashboard",
      "Hospital AR Navigation System: Academic web prototype for indoor hospital wayfinding",
      "Additional work in object recognition, image processing & CT/MRI-related simulation concepts",
    ],
    githubUrl: "https://github.com/DeepakGIT-CYBER",
    artType: "ecotwin",
  },
  {
    code: "S01:E05",
    title: "Sentiment Analysis MLOps",
    subtitle: "Production Sentiment App • Peer-Reviewed IJERST 2026",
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
    artType: "mlops",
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

function EpisodeArtwork({ type }: { type: Episode["artType"] }) {
  if (type === "aqlyntor") {
    return (
      <svg viewBox="0 0 320 180" className="h-full w-full" aria-hidden="true">
        <defs>
          <linearGradient id="aqBg" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#1e0b19" />
            <stop offset="100%" stopColor="#090c1a" />
          </linearGradient>
        </defs>
        <rect width="320" height="180" fill="url(#aqBg)" />
        <circle cx="160" cy="86" r="54" fill="#e5132b" opacity="0.18" />
        <circle cx="160" cy="86" r="36" stroke="#ff576a" strokeWidth="1.5" strokeDasharray="4 3" fill="none" />
        <rect x="139" y="80" width="42" height="30" rx="6" fill="#171929" stroke="#ff576a" strokeWidth="2" />
        <path d="M148 80V70a12 12 0 0 1 24 0v10" stroke="#f4f1ec" strokeWidth="2.2" fill="none" />
        <circle cx="160" cy="95" r="4" fill="#ff576a" />
      </svg>
    );
  }

  if (type === "aegis") {
    return (
      <svg viewBox="0 0 320 180" className="h-full w-full" aria-hidden="true">
        <defs>
          <linearGradient id="aeBg" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#0c1726" />
            <stop offset="100%" stopColor="#160c1b" />
          </linearGradient>
        </defs>
        <rect width="320" height="180" fill="url(#aeBg)" />
        <rect x="26" y="24" width="268" height="132" rx="10" fill="#101522" stroke="#38bdf8" strokeOpacity="0.45" />
        <rect x="42" y="42" width="106" height="14" rx="4" fill="#1e293b" />
        <rect x="42" y="66" width="144" height="8" rx="3" fill="#334155" />
        <polyline
          points="42,134 86,104 128,116 172,76 216,90 276,56"
          fill="none"
          stroke="#38bdf8"
          strokeWidth="2.5"
        />
        <circle cx="276" cy="56" r="4.5" fill="#34d399" />
      </svg>
    );
  }

  if (type === "zepto") {
    return (
      <svg viewBox="0 0 320 180" className="h-full w-full" aria-hidden="true">
        <defs>
          <linearGradient id="zpBg" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#1a0d2e" />
            <stop offset="100%" stopColor="#0b1220" />
          </linearGradient>
        </defs>
        <rect width="320" height="180" fill="url(#zpBg)" />
        <line x1="74" y1="90" x2="160" y2="52" stroke="#c084fc" strokeWidth="2" />
        <line x1="74" y1="90" x2="160" y2="128" stroke="#c084fc" strokeWidth="2" />
        <line x1="160" y1="52" x2="248" y2="90" stroke="#38bdf8" strokeWidth="2" />
        <line x1="160" y1="128" x2="248" y2="90" stroke="#38bdf8" strokeWidth="2" />
        <circle cx="74" cy="90" r="18" fill="#2e1065" stroke="#c084fc" strokeWidth="2" />
        <circle cx="160" cy="52" r="13" fill="#1e1b4b" stroke="#818cf8" strokeWidth="2" />
        <circle cx="160" cy="128" r="13" fill="#1e1b4b" stroke="#818cf8" strokeWidth="2" />
        <circle cx="248" cy="90" r="18" fill="#082f49" stroke="#38bdf8" strokeWidth="2" />
      </svg>
    );
  }

  if (type === "ecotwin") {
    return (
      <svg viewBox="0 0 320 180" className="h-full w-full" aria-hidden="true">
        <defs>
          <linearGradient id="ecBg" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#072428" />
            <stop offset="100%" stopColor="#0d1324" />
          </linearGradient>
        </defs>
        <rect width="320" height="180" fill="url(#ecBg)" />
        <rect x="44" y="88" width="24" height="58" rx="3" fill="#0ea5e9" fillOpacity="0.45" />
        <rect x="78" y="64" width="28" height="82" rx="3" fill="#14b8a6" fillOpacity="0.65" />
        <rect x="116" y="48" width="24" height="98" rx="3" fill="#34d399" fillOpacity="0.8" />
        <circle cx="224" cy="88" r="42" stroke="#2dd4bf" strokeWidth="2" strokeDasharray="6 4" fill="none" />
        <circle cx="224" cy="88" r="14" fill="#14b8a6" fillOpacity="0.35" stroke="#5eead4" strokeWidth="1.5" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 320 180" className="h-full w-full" aria-hidden="true">
      <defs>
        <linearGradient id="mlBg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#260b14" />
          <stop offset="100%" stopColor="#0c1322" />
        </linearGradient>
      </defs>
      <rect width="320" height="180" fill="url(#mlBg)" />
      <rect x="28" y="34" width="128" height="112" rx="8" fill="#111827" stroke="#f43f5e" strokeOpacity="0.5" />
      <rect x="42" y="54" width="78" height="8" rx="4" fill="#fb7185" />
      <rect x="42" y="72" width="98" height="8" rx="4" fill="#34d399" />
      <rect x="42" y="90" width="62" height="8" rx="4" fill="#94a3b8" />
      <rect x="172" y="34" width="120" height="112" rx="8" fill="#111827" stroke="#34d399" strokeOpacity="0.45" />
      <text x="186" y="78" fill="#34d399" fontSize="16" fontFamily="monospace" fontWeight="bold">
        IJERST
      </text>
      <text x="186" y="102" fill="#e4e4e7" fontSize="12" fontFamily="monospace">
        OCT 2026
      </text>
    </svg>
  );
}

export default function App() {
  const [selectedEpisode, setSelectedEpisode] = useState<Episode | null>(null);
  const [introOpen, setIntroOpen] = useState(false);
  const [introIndex, setIntroIndex] = useState(0);
  const [introPaused, setIntroPaused] = useState(false);
  const [introProgress, setIntroProgress] = useState(0);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [resumeOpen, setResumeOpen] = useState(false);
  const [portraitIdx, setPortraitIdx] = useState(0);

  const audioCtxRef = useRef<AudioContext | null>(null);

  const playCue = (freq: number) => {
    if (!soundEnabled) return;
    try {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return;
      if (!audioCtxRef.current) {
        audioCtxRef.current = new AudioCtx();
      }
      const ctx = audioCtxRef.current;
      if (ctx.state === "suspended") {
        void ctx.resume();
      }
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "triangle";
      osc.frequency.setValueAtTime(freq, ctx.currentTime);
      gain.gain.setValueAtTime(0.001, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.035, ctx.currentTime + 0.04);
      gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.45);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.46);
    } catch {
      // Ignore audio errors if blocked by browser policy
    }
  };

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setIntroOpen(false);
        setResumeOpen(false);
        setSelectedEpisode(null);
      }
      if (introOpen && e.key === " ") {
        e.preventDefault();
        setIntroPaused((p) => !p);
      }
      if (introOpen && e.key === "ArrowRight") {
        setIntroProgress(0);
        setIntroIndex((prev) => (prev + 1) % INTRO_SLIDES.length);
      }
      if (introOpen && e.key === "ArrowLeft") {
        setIntroProgress(0);
        setIntroIndex((prev) => (prev - 1 + INTRO_SLIDES.length) % INTRO_SLIDES.length);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [introOpen]);

  useEffect(() => {
    if (!introOpen || introPaused) return;
    const stepMs = 50;
    const durationMs = 4500;
    const increment = (stepMs / durationMs) * 100;

    const timer = window.setInterval(() => {
      setIntroProgress((prev) => {
        if (prev + increment >= 100) {
          setIntroIndex((idx) => (idx + 1) % INTRO_SLIDES.length);
          return 0;
        }
        return prev + increment;
      });
    }, stepMs);

    return () => window.clearInterval(timer);
  }, [introOpen, introPaused]);

  useEffect(() => {
    if (!introOpen) return;
    const notes = [220, 277.18, 329.63];
    playCue(notes[introIndex % notes.length]);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [introIndex, introOpen]);

  const openIntro = () => {
    setIntroIndex(0);
    setIntroProgress(0);
    setIntroPaused(false);
    setIntroOpen(true);
    playCue(220);
  };

  const slide = INTRO_SLIDES[introIndex];
  const currentPortraitSrc = PORTRAIT_SOURCES[portraitIdx] ?? null;

  return (
    <div
      id="top"
      className="min-h-screen bg-[#07070a] text-[#f4f1ec] selection:bg-[#e5132b] selection:text-white"
    >
      {/* Top Bar */}
      <header className="sticky top-0 z-40 border-b border-white/10 bg-[#08080c]/95 backdrop-blur-md">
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

      {/* Seamless Crimson-to-Dark Hero Billboard (Image 2 Style) */}
      <section className="relative overflow-hidden border-b border-white/10 bg-[radial-gradient(circle_at_72%_35%,rgba(128,18,32,0.52),rgba(22,8,12,0.92)_52%,#07070a_85%)]">
        {/* Subtle Node & Code Grid Texture */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-20"
          style={{
            backgroundImage:
              "radial-gradient(rgba(255,255,255,0.22) 1px, transparent 1px), linear-gradient(to right, rgba(255,255,255,0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.04) 1px, transparent 1px)",
            backgroundSize: "28px 28px, 84px 84px, 84px 84px",
          }}
        />

        <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-end gap-8 px-5 pt-8 pb-0 lg:grid-cols-12 lg:pt-10">
          <div className="space-y-3.5 pb-8 lg:col-span-7 lg:pb-12">
            <div className="inline-flex items-center gap-2 rounded bg-[#e5132b]/25 px-2.5 py-1 text-[11px] font-bold tracking-wider text-[#ff6b7b] ring-1 ring-[#e5132b]/40">
              <span className="inline-block h-4 w-4 rounded-sm bg-[#e5132b] text-center font-display text-sm leading-4 text-white">
                N
              </span>
              TOP 1 DEVELOPER SERIES
            </div>

            <div>
              <h1 className="font-display text-5xl leading-[0.98] tracking-wide text-white sm:text-7xl">
                GAJULA DEEPAK
              </h1>
              <p className="font-display text-xl tracking-[0.22em] text-[#e5132b] sm:text-2xl">
                THE SERIES • DEEPAK: UNBOUND
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-zinc-300">
              <span className="text-zinc-200">2026</span>
              <span>•</span>
              <span>5 Seasons</span>
              <span>•</span>
              <span className="rounded border border-white/25 px-1.5 py-0.5 text-[10px] text-zinc-200">
                Ultra 4K
              </span>
              <span>•</span>
              <span className="font-semibold text-emerald-400">99% Match</span>
              <span>•</span>
              <span>AI &amp; ML Engineer • RAG &amp; Agentic Systems • Cloud (OCI)</span>
            </div>

            <p className="max-w-xl text-xs leading-relaxed text-zinc-200 sm:text-sm">
              Computer Science postgraduate specialising in Artificial Intelligence and Machine
              Learning, with internship and project experience in Python, NLP, sentiment analysis,
              FastAPI, RAG, and AI-agent governance. Narayanpet &amp; Hyderabad, Telangana, India.
            </p>

            <div className="flex flex-wrap items-center gap-2.5 pt-1">
              <button
                onClick={openIntro}
                className="inline-flex items-center gap-2 rounded bg-white px-4 py-2 text-xs font-bold text-[#07070a] transition hover:bg-zinc-200 sm:text-sm"
              >
                <span>▶</span>
                <span>Play Intro</span>
              </button>

              <button
                onClick={() => setResumeOpen(true)}
                className="inline-flex items-center gap-2 rounded bg-zinc-900/90 px-4 py-2 text-xs font-semibold text-white ring-1 ring-white/25 transition hover:bg-zinc-800 sm:text-sm"
              >
                <span>ⓘ</span>
                <span>View Resume</span>
              </button>

              <a
                href="#credentials"
                className="rounded border border-white/15 bg-black/45 px-3 py-1.5 text-[11px] font-medium text-zinc-200 hover:border-white/35"
              >
                <span className="font-semibold text-white">Oracle Certified</span> • GenAI &amp; Vector Search
              </a>

              <a
                href="#experience"
                className="rounded border border-white/15 bg-black/45 px-3 py-1.5 text-[11px] font-medium text-zinc-200 hover:border-white/35"
              >
                <span className="font-semibold text-white">M.Tech CSE</span> • AI &amp; ML (85%)
              </a>
            </div>
          </div>

          {/* Blended Portrait on Right */}
          <div className="relative flex justify-center lg:col-span-5 lg:justify-end">
            <div className="relative w-full max-w-[390px] overflow-hidden">
              {currentPortraitSrc ? (
                <img
                  src={currentPortraitSrc}
                  alt="Gajula Deepak"
                  onError={() => setPortraitIdx((i) => i + 1)}
                  className="block max-h-[370px] w-full object-cover object-top"
                />
              ) : (
                <div className="flex h-[340px] w-full flex-col items-center justify-center bg-gradient-to-b from-[#2f080f] to-[#111117] p-6 text-center">
                  <div className="font-display text-4xl text-white">GAJULA DEEPAK</div>
                  <p className="mt-2 text-xs text-zinc-300">
                    AI/ML Researcher • Python Developer • Backend Engineering
                  </p>
                </div>
              )}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#07070a] via-[#07070a]/55 to-transparent"
              />
            </div>
          </div>
        </div>
      </section>

      <main className="mx-auto max-w-7xl space-y-12 px-5 py-8">
        {/* Continue Exploring — Episode Cards */}
        <section id="episodes" className="space-y-3.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="flex items-center gap-2 font-display text-2xl tracking-wide text-white sm:text-3xl">
              <span className="text-[#e5132b]">▶</span>
              <span>Continue Exploring (Flagship Projects — Season 1)</span>
            </h2>
            <span className="text-xs text-zinc-400">Click any card to inspect details</span>
          </div>

          <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-5">
            {EPISODES.map((ep) => (
              <motion.button
                key={ep.code}
                whileHover={{ y: -3 }}
                onClick={() => setSelectedEpisode(ep)}
                className="group flex flex-col overflow-hidden rounded-lg border border-white/10 bg-[#111117] text-left transition hover:border-[#e5132b]/70"
              >
                <div className="relative aspect-video w-full overflow-hidden bg-zinc-900">
                  <div className="h-full w-full transition duration-300 group-hover:scale-105">
                    <EpisodeArtwork type={ep.artType} />
                  </div>
                  <span className="absolute left-2 top-2 rounded bg-black/80 px-1.5 py-0.5 text-[10px] font-semibold text-zinc-200">
                    {ep.code}
                  </span>
                </div>

                <div className="flex flex-1 flex-col justify-between p-3">
                  <div>
                    <h3 className="font-display text-base tracking-wide text-white">{ep.title}</h3>
                    <p className="mt-0.5 text-[11px] leading-snug text-zinc-300">
                      {ep.subtitle}
                    </p>
                  </div>
                </div>
              </motion.button>
            ))}
          </div>

          <div className="rounded-md border border-white/10 bg-[#111117]/80 px-4 py-2 text-xs text-zinc-300">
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
              key={slide.label}
              initial={{ scale: 0.96, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.96, opacity: 0 }}
              transition={{ duration: 0.35 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-2xl overflow-hidden rounded-2xl border border-white/15 bg-gradient-to-b from-[#2c070f] to-[#111117] shadow-2xl"
            >
              <div className="h-1.5 w-full bg-white/10">
                <div
                  className="h-full bg-[#e5132b] transition-[width] duration-75 ease-linear"
                  style={{ width: `${introProgress}%` }}
                />
              </div>

              <div className="p-6">
                <div className="flex items-center justify-between border-b border-white/10 pb-3">
                  <span className="text-xs font-bold tracking-[0.2em] text-[#ff576a]">
                    {introPaused ? `PAUSED • ${slide.label}` : `PLAYING • ${slide.label}`}
                  </span>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => setSoundEnabled((s) => !s)}
                      className="rounded border border-white/15 px-2.5 py-1 text-xs text-zinc-300 hover:bg-white/10 hover:text-white"
                    >
                      {soundEnabled ? "🔊 Sound On" : "🔇 Muted"}
                    </button>
                    <button
                      onClick={() => setIntroOpen(false)}
                      className="rounded px-2 py-1 text-sm text-zinc-400 hover:bg-white/10 hover:text-white"
                    >
                      ✕
                    </button>
                  </div>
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
                      onClick={() => {
                        setIntroProgress(0);
                        setIntroIndex((p) => (p - 1 + INTRO_SLIDES.length) % INTRO_SLIDES.length);
                      }}
                      className="rounded border border-white/15 px-3 py-1.5 text-xs text-white hover:bg-white/10"
                    >
                      ← Prev
                    </button>
                    <button
                      onClick={() => setIntroPaused((p) => !p)}
                      className="rounded bg-[#e5132b] px-3.5 py-1.5 text-xs font-bold text-white hover:bg-[#c81025]"
                    >
                      {introPaused ? "▶ Resume" : "❚❚ Pause"}
                    </button>
                    <button
                      onClick={() => {
                        setIntroProgress(0);
                        setIntroIndex((p) => (p + 1) % INTRO_SLIDES.length);
                      }}
                      className="rounded border border-white/15 px-3 py-1.5 text-xs text-white hover:bg-white/10"
                    >
                      Next →
                    </button>
                  </div>
                  <div className="flex gap-1.5">
                    {INTRO_SLIDES.map((s, idx) => (
                      <button
                        key={s.label}
                        onClick={() => {
                          setIntroProgress(0);
                          setIntroIndex(idx);
                        }}
                        className={`h-2 rounded-full transition-all ${
                          idx === introIndex ? "w-6 bg-[#e5132b]" : "w-2 bg-white/25"
                        }`}
                      />
                    ))}
                  </div>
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
              <div className="h-48 w-full overflow-hidden bg-zinc-900">
                <EpisodeArtwork type={selectedEpisode.artType} />
              </div>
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
