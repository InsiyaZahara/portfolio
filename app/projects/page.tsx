import { projects } from "@/lib/data";
import Link from "next/link";

export const metadata = {
  title: "Projects · Insiya Zahara",
  description: "Full-stack web projects built with MERN, React, and more.",
};

export default function ProjectsPage() {
  return (
    <div className="max-w-6xl mx-auto px-6 py-16">
      {/* Header */}
      <div className="mb-20">
        <p className="mono text-xs tracking-[0.3em] uppercase text-[#00ffe0]/70 afu-1">
          // My Work
        </p>
        <h1 className="text-5xl md:text-7xl font-extrabold mt-4 afu-2">
          Projects<span className="neon-text">.</span>
        </h1>
        <p className="text-white/50 mt-4 max-w-xl afu-3">
          Things I&apos;ve designed and built — from full-stack MERN apps to responsive frontends and civic tech.
        </p>
      </div>

      {/* Projects Grid */}
      <div className="space-y-8">
        {projects.map((project, idx) => (
          <article
            key={project.id}
            className={`group border border-white/5 rounded-2xl p-8 bg-gradient-to-br ${project.color} ${project.borderColor} hover:-translate-y-1 transition-all duration-300`}
          >
            <div className="flex flex-col lg:flex-row lg:items-start gap-8">
              {/* Left: Emoji + Number */}
              <div className="shrink-0">
                <div className="w-16 h-16 rounded-xl border border-white/10 bg-white/5 flex items-center justify-center text-3xl">
                  {project.emoji}
                </div>
              </div>

              {/* Content */}
              <div className="flex-1">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3 mb-4">
                  <div>
                    <span className="mono text-xs text-[#00ffe0]/50">0{idx + 1}.</span>
                    <h2 className="text-2xl font-bold text-white mt-1 group-hover:text-[#00ffe0] transition-colors">
                      {project.title}
                    </h2>
                  </div>
                  <span className="mono text-xs text-white/30 shrink-0">{project.date}</span>
                </div>

                <p className="text-white/60 leading-relaxed mb-6">{project.description}</p>

                {/* Tech Stack */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tech.map((t) => (
                    <span
                      key={t}
                      className="text-xs mono px-3 py-1 rounded-md border border-white/10 bg-white/5 text-white/60 hover:border-[#00ffe0]/40 hover:text-[#00ffe0] transition-all"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                {/* Links */}
                <div className="flex flex-wrap gap-4">
                  {project.live && (
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-bold transition-all duration-200 hover:-translate-y-0.5"
                      style={{ background: "linear-gradient(135deg, #00ffe0, #00b4d8)", color: "#050810" }}
                    >
                      Live Demo ↗
                    </a>
                  )}
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-semibold border border-white/10 text-white/60 hover:text-white hover:border-white/30 transition-all duration-200"
                  >
                    View Code ↗
                  </a>
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>

      {/* CTA */}
      <div className="mt-20 border border-[#00ffe0]/10 rounded-2xl p-12 text-center bg-[#00ffe0]/2">
        <p className="mono text-xs text-[#00ffe0]/60 tracking-widest uppercase mb-4">More on GitHub</p>
        <h3 className="text-3xl font-bold mb-4">Want to see more?</h3>
        <p className="text-white/50 mb-8 max-w-md mx-auto">
          Check out my GitHub for more experiments, coursework, and open-source contributions.
        </p>
        <div className="flex flex-wrap gap-4 justify-center">
          <a
            href="https://github.com/InsiyaZahara"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-lg font-bold text-sm transition-all duration-300 hover:-translate-y-1"
            style={{ background: "linear-gradient(135deg, #00ffe0, #00b4d8)", color: "#050810" }}
          >
            Visit GitHub ↗
          </a>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-lg font-bold text-sm border border-[#00ffe0]/30 text-[#00ffe0] hover:bg-[#00ffe0]/10 transition-all duration-300"
          >
            Contact Me →
          </Link>
        </div>
      </div>
    </div>
  );
}
