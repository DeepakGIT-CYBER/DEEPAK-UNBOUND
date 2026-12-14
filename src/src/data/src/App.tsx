import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  CREDENTIALS,
  EXPERIENCE,
  PROFILE,
  PROJECTS,
  TECH_STACK,
  VIEWER_MODES,
  type ProjectItem,
  type ViewerMode,
} from "./data/portfolio";

export default function App() {
  const [mode, setMode] = useState<ViewerMode>("recruiter");
  const [selected, setSelected] = useState<ProjectItem | null>(null);
  const [showIntroModal, setShowIntroModal] = useState(false);

  return (
    <div className="min-h-screen bg-[#07070a] text-[#f4f1ec] font-sans">
      {/* Top Navbar */}
      <header className="sticky top-0 z-40 border-b border-white/10 bg-[#07070a]/85 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-5 py-4">
          <div className="flex items-center gap-6">
            <a href="#top" className="font-display text-3xl tracking-wider text-[#ff3d5a]">
              {PROFILE.seriesTitle}
            </a>
            <nav className="hidden md:flex items-center gap-5 text-sm text-[#b8b6c2]">
              <a href="#episodes" className="hover:text-white transition">Episodes</a>
              <a href="#journey" className="hover:text-white transition">Experience</a>
              <a href="#stack" className="hover:text-white transition">Tech Stack</a>
              <a href="#credentials" className="hover:text-white transition">Credentials</a>
            </nav>
          </div>
          <div className="flex items-center gap-3">
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noreferrer"
              className="rounded-md border border-white/15 px-3 py-1.5 text-xs font-semibold hover:border-white/40 transition"
            >
              LinkedIn ↗
            </a>
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noreferrer"
              className="rounded-md bg-[#e5132b] px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-[#ff3d5a] transition"
            >
              GitHub ↗
            </a>
          </div>
        </div>
      </header>

      <main id="top" className="mx-auto max-w-6xl px-5 py-10 space-y-16">
        {/* Hero */}
        <section className="relative overflow-hidden rounded-2xl border border-white/10 bg-[radial-gradient(circle_at_80%_25%,rgba(229,19,43,0.28),rgba(17,17,23,0.95)_65%,#07070a)] p-7 sm:p-12">
          <div className="max-w-3xl space-y-5">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#ff3d5a]/40 bg-[#e5132b]/15 px-3 py-1 text-xs font-semibold tracking-wider text-[#ff3d5a]">
              FEATURED ORIGINAL • {PROFILE.fullName.toUpperCase()}
            </div>
            <h1 className="font-display text-6xl sm:text-8xl leading-none tracking-wide text-white">
              {PROFILE.seriesTitle}
            </h1>
            <p className="text-base sm:text-lg font-medium text-[#f4f1ec]">{PROFILE.tagline}</p>
            <p className="text-sm sm:text-base leading-relaxed text-[#b8b6c2]">{PROFILE.bio}</p>
            <p className="text-xs text-[#7e7c8a]">
              {PROFILE.education} • {PROFILE.location}
            </p>

            <div className="flex flex-wrap gap-3 pt-2">
              <button
                onClick={() => setShowIntroModal(true)}
                className="rounded-lg bg-white px-5 py-2.5 text-sm font-bold text-[#07070a] hover:bg-[#e6e2da] transition"
              >
                ▶ Pilot Brief
              </button>
              <a
                href={`mailto:${PROFILE.email}`}
                className="rounded-lg border border-white/20 bg-white/5 px-5 py-2.5 text-sm font-semibold text-white hover:bg-white/10 transition"
              >
                ✉ {PROFILE.email}
              </a>
            </div>
          </div>

          {/* Viewer Mode Switcher */}
          <div className="mt-9 border-t border-white/10 pt-6">
            <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#7e7c8a] mb-3">
              Select Viewing Mode
            </p>
            <div className="grid gap-3 sm:grid-cols-3">
              {VIEWER_MODES.map((m) => {
                const active = mode === m.id;
                return (
                  <button
                    key={m.id}
                    onClick={() => setMode(m.id)}
                    className={`rounded-xl border p-3.5 text-left transition ${
                      active
                        ? "border-[#ff3d5a] bg-[#e5132b]/15"
                        : "border-white/10 bg-[#111117]/80 hover:border-white/25"
                    }`}
                  >
                    <div className="text-sm font-bold text-white">{m.label}</div>
                    <div className="mt-1 text-xs text-[#b8b6c2]">{m.note}</div>
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        {/* Featured Projects / Episodes */}
        <section id="episodes" className="space-y-5">
          <div className="flex items-end justify-between">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.25em] text-[#ff3d5a]">Season 01</p>
              <h2 className="font-display text-4xl sm:text-5xl tracking-wide">Featured Builds</h2>
            </div>
            <span className="text-xs text-[#7e7c8a]">Click any card for details</span>
          </div>

          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {PROJECTS.map((proj) => (
              <motion.article
                key={proj.id}
                whileHover={{ y: -4 }}
                onClick={() => setSelected(proj)}
                className="cursor-pointer rounded-2xl border border-white/10 bg-[#111117] p-5 flex flex-col justify-between hover:border-[#ff3d5a]/60 transition"
              >
                <div>
                  <div className="flex items-center justify-between text-xs font-bold tracking-wider text-[#ff3d5a]">
                    <span>{proj.code}</span>
                    <span className="text-[#7e7c8a]">DETAILS ↗</span>
                  </div>
                  <h3 className="mt-2 font-display text-3xl tracking-wide text-white">{proj.title}</h3>
                  <p className="text-xs font-medium text-[#b8b6c2]">{proj.subtitle}</p>
                  <p className="mt-3 text-sm leading-relaxed text-[#b8b6c2]">{proj.description}</p>
                </div>
                <div className="mt-5 flex flex-wrap gap-1.5 pt-3 border-t border-white/10">
                  {proj.stack.map((tech) => (
                    <span key={tech} className="rounded-md bg-white/[0.06] px-2.5 py-1 text-xs text-[#f4f1ec]">
                      {tech}
                    </span>
                  ))}
                </div>
              </motion.article>
            ))}
          </div>
        </section>

        {/* Experience Seasons */}
        <section id="journey" className="space-y-5">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.25em] text-[#ff3d5a]">Career & Academic Arc</p>
            <h2 className="font-display text-4xl sm:text-5xl tracking-wide">Experience & Education</h2>
          </div>
          <div className="grid gap-4 md:grid-cols-3">
            {EXPERIENCE.map((item) => (
              <div key={item.role} className="rounded-2xl border border-white/10 bg-[#111117] p-5 space-y-2">
                <div className="text-[11px] font-bold tracking-[0.22em] text-[#d9b46a]">{item.season}</div>
                <h3 className="text-lg font-bold text-white">{item.role}</h3>
                <p className="text-xs font-medium text-[#ff3d5a]">{item.org}</p>
                <p className="text-xs text-[#7e7c8a]">{item.period}</p>
                <p className="pt-1 text-sm text-[#b8b6c2]">{item.summary}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Tech Stack */}
        <section id="stack" className="space-y-5">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.25em] text-[#ff3d5a]">Toolset</p>
            <h2 className="font-display text-4xl sm:text-5xl tracking-wide">Technical Stack</h2>
          </div>
          <div className="grid gap-4 md:grid-cols-3">
            {Object.entries(TECH_STACK).map(([group, skills]) => (
              <div key={group} className="rounded-2xl border border-white/10 bg-[#111117] p-5">
                <h3 className="text-sm font-bold uppercase tracking-wider text-[#f4f1ec] mb-3">{group}</h3>
                <div className="flex flex-wrap gap-2">
                  {skills.map((s) => (
                    <span key={s} className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-xs text-[#b8b6c2]">
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Certifications & Publication */}
        <section id="credentials" className="space-y-5">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.25em] text-[#ff3d5a]">Verified & Published</p>
            <h2 className="font-display text-4xl sm:text-5xl tracking-wide">Certifications & Research</h2>
          </div>
          <div className="rounded-2xl border border-[#d9b46a]/30 bg-[#111117] p-5 text-sm text-[#f4f1ec]">
            {PROFILE.publication}
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {CREDENTIALS.map((c) => (
              <div key={c.title} className="rounded-xl border border-white/10 bg-[#111117] p-4">
                <div className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#d9b46a]">{c.issuer}</div>
                <div className="mt-1.5 text-sm font-bold text-white">{c.title}</div>
                <div className="mt-1 text-xs text-[#b8b6c2]">{c.detail}</div>
              </div>
            ))}
          </div>
        </section>
      </main>

      <footer className="border-t border-white/10 py-8 text-center text-xs text-[#7e7c8a]">
        {PROFILE.seriesTitle} • {PROFILE.fullName} • {PROFILE.location}
      </footer>

      {/* Project Modal */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-lg rounded-2xl border border-white/15 bg-[#111117] p-6 space-y-4"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold tracking-wider text-[#ff3d5a]">{selected.code}</span>
                <button onClick={() => setSelected(null)} className="text-sm text-[#b8b6c2] hover:text-white">✕</button>
              </div>
              <h3 className="font-display text-4xl text-white">{selected.title}</h3>
              <p className="text-sm text-[#b8b6c2]">{selected.description}</p>
              <ul className="space-y-1.5 text-xs text-[#f4f1ec] list-disc pl-5">
                {selected.highlights.map((h) => (
                  <li key={h}>{h}</li>
                ))}
              </ul>
              <div className="pt-2 flex justify-end gap-3">
                <a
                  href={selected.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-lg bg-[#e5132b] px-4 py-2 text-xs font-bold text-white hover:bg-[#ff3d5a]"
                >
                  Open on GitHub ↗
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Pilot Brief Modal */}
      <AnimatePresence>
        {showIntroModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setShowIntroModal(false)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-lg rounded-2xl border border-white/15 bg-[#111117] p-6 space-y-4"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold tracking-wider text-[#ff3d5a]">PILOT BRIEF</span>
                <button onClick={() => setShowIntroModal(false)} className="text-sm text-[#b8b6c2] hover:text-white">✕</button>
              </div>
              <h3 className="font-display text-3xl text-white">{PROFILE.fullName} — {PROFILE.seriesTitle}</h3>
              <p className="text-sm leading-relaxed text-[#b8b6c2]">
                Completed a 6-month Data Science & AI internship at ConglomerateIT Services (Apr–Sep 2026) and a Cloud Engineer internship at Rejolt EdTech (Sep–Nov 2025), backed by M.Tech CSE (AI & ML) studies and Oracle Cloud AI & Vector Search certifications.
              </p>
              <div className="flex justify-end">
                <button
                  onClick={() => setShowIntroModal(false)}
                  className="rounded-lg bg-white px-4 py-2 text-xs font-bold text-[#07070a]"
                >
                  Close
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
