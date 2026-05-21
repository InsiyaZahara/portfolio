"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import ThemeToggle from "./ThemeToggle";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/projects", label: "Projects" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 border-b border-white/5 bg-[#050810]/80 backdrop-blur-xl">
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        <Link href="/" className="mono text-sm font-bold tracking-wider">
          <span className="text-[#00ffe0]">IZ</span>
          <span className="text-white/60">.dev</span>
        </Link>

        <div className="hidden md:flex items-center gap-1">
          {navLinks.map((link) => {
            const active = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`mono px-4 py-2 rounded-lg text-xs tracking-widest uppercase transition-all duration-200 ${
                  active
                    ? "text-[#00ffe0] bg-[#00ffe0]/10 border border-[#00ffe0]/30"
                    : "text-white/50 hover:text-white hover:bg-white/5"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
          <ThemeToggle />
          <a
            href="/resume.pdf"
            download
            className="ml-2 px-4 py-2 rounded-lg text-xs mono tracking-widest uppercase font-bold transition-all duration-200 flex items-center gap-1"
            style={{ background: "linear-gradient(135deg, #00ffe0, #00b4d8)", color: "#050810" }}
          >
            ↓ Resume
          </a>
        </div>

        <button
          className="md:hidden flex flex-col gap-1.5 p-2"
          onClick={() => setOpen(!open)}
          aria-label="Menu"
        >
          <span className={`block w-5 h-0.5 bg-[#00ffe0] transition-all duration-300 ${open ? "rotate-45 translate-y-2" : ""}`} />
          <span className={`block w-5 h-0.5 bg-[#00ffe0] transition-all duration-300 ${open ? "opacity-0" : ""}`} />
          <span className={`block w-5 h-0.5 bg-[#00ffe0] transition-all duration-300 ${open ? "-rotate-45 -translate-y-2" : ""}`} />
        </button>
      </div>

      {open && (
        <div className="md:hidden border-t border-white/5 bg-[#050810]/95 px-6 py-4 flex flex-col gap-2">
          {navLinks.map((link) => {
            const active = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className={`mono px-4 py-3 rounded-lg text-sm tracking-wider uppercase transition-all ${
                  active ? "text-[#00ffe0] bg-[#00ffe0]/10" : "text-white/60 hover:text-white"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
          <div className="flex gap-3 mt-2">
            <ThemeToggle />
            <a
              href="/resume.pdf"
              download
              className="flex-1 px-4 py-3 rounded-lg text-sm mono tracking-wider uppercase font-bold text-center"
              style={{ background: "linear-gradient(135deg, #00ffe0, #00b4d8)", color: "#050810" }}
            >
              ↓ Download Resume
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}
