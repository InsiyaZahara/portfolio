import { personalInfo } from "@/lib/data";

export default function Footer() {
  return (
    <footer className="border-t border-white/5 mt-20 py-8 px-6">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="mono text-xs text-white/30">
          © {new Date().getFullYear()} Insiya Zahara · Built with Next.js + TypeScript + Tailwind
        </p>
        <div className="flex items-center gap-6">
          <a href={personalInfo.github} target="_blank" rel="noopener noreferrer"
            className="mono text-xs text-white/40 hover:text-[#00ffe0] transition-colors">
            GitHub
          </a>
          <a href={personalInfo.linkedin} target="_blank" rel="noopener noreferrer"
            className="mono text-xs text-white/40 hover:text-[#00ffe0] transition-colors">
            LinkedIn
          </a>
          <a href={personalInfo.hackerrank} target="_blank" rel="noopener noreferrer"
            className="mono text-xs text-white/40 hover:text-[#00ffe0] transition-colors">
            HackerRank
          </a>
        </div>
      </div>
    </footer>
  );
}
