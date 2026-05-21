import { personalInfo } from "@/lib/data";
import ContactForm from "@/components/ContactForm";

export const metadata = {
  title: "Contact · Insiya Zahara",
  description: "Get in touch with Insiya Zahara for internship, freelance, or collaboration opportunities.",
};

const contactLinks = [
  { label: "Email", value: personalInfo.email, href: `mailto:${personalInfo.email}`, icon: "✉️", desc: "Best way to reach me" },
  { label: "LinkedIn", value: "insiyazahara", href: personalInfo.linkedin, icon: "💼", desc: "Let's connect professionally" },
  { label: "GitHub", value: "InsiyaZahara", href: personalInfo.github, icon: "🐙", desc: "Check out my code" },
  { label: "HackerRank", value: "@insiyazahra07", href: personalInfo.hackerrank, icon: "🏆", desc: "My coding profile" },
  { label: "Phone", value: personalInfo.phone, href: `tel:${personalInfo.phone}`, icon: "📱", desc: "Available on WhatsApp" },
  { label: "Location", value: personalInfo.location, href: null, icon: "📍", desc: "Open to remote opportunities" },
];

export default function ContactPage() {
  return (
    <div className="max-w-6xl mx-auto px-6 py-16">
      <div className="mb-16">
        <p className="mono text-xs tracking-[0.3em] uppercase text-[#00ffe0]/70 afu-1">// Let's Connect</p>
        <h1 className="text-5xl md:text-7xl font-extrabold mt-4 afu-2">
          Contact<span className="neon-text">.</span>
        </h1>
        <p className="text-white/50 mt-4 max-w-xl afu-3">
          I'm actively looking for internship and fresher opportunities. Whether you have a role, a project, or just want to say hi — my inbox is open.
        </p>
      </div>

      <div className="grid lg:grid-cols-2 gap-12">
        {/* LEFT: Contact links + availability */}
        <div className="flex flex-col gap-6">
          {/* Availability */}
          <div className="border border-[#00ffe0]/20 rounded-2xl p-6 bg-[#00ffe0]/3">
            <div className="flex items-center gap-3 mb-3">
              <span className="relative flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#00ffe0] opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-[#00ffe0]"></span>
              </span>
              <span className="mono text-xs text-[#00ffe0] tracking-widest uppercase font-bold">Available Now</span>
            </div>
            <h3 className="text-xl font-bold text-white mb-2">Open to Opportunities</h3>
            <p className="text-white/50 text-sm leading-relaxed mb-4">
              Seeking internship roles in <span className="text-[#00ffe0]">full-stack development</span> or <span className="text-[#00ffe0]">data analytics</span>. Open to remote, hybrid, or on-site.
            </p>
            <div className="flex flex-wrap gap-2">
              {["Full-Stack Dev", "React Developer", "Data Analyst", "MERN Stack", "Frontend Dev"].map((role) => (
                <span key={role} className="text-xs mono px-3 py-1 rounded-full border border-[#00ffe0]/20 bg-[#00ffe0]/5 text-[#00ffe0]/80">{role}</span>
              ))}
            </div>
          </div>

          {/* Contact links */}
          <div className="space-y-3">
            {contactLinks.map((link) => (
              <div key={link.label}>
                {link.href ? (
                  <a href={link.href}
                    target={link.href.startsWith("http") ? "_blank" : undefined}
                    rel={link.href.startsWith("http") ? "noopener noreferrer" : undefined}
                    className="group flex items-center gap-4 border border-white/5 rounded-xl p-4 bg-white/2 hover:border-[#00ffe0]/30 hover:bg-[#00ffe0]/5 transition-all duration-300 hover:-translate-y-0.5">
                    <span className="text-2xl w-10 text-center">{link.icon}</span>
                    <div className="flex-1 min-w-0">
                      <p className="mono text-xs text-white/40 uppercase tracking-wider">{link.label}</p>
                      <p className="text-sm font-semibold text-white group-hover:text-[#00ffe0] transition-colors truncate mt-0.5">{link.value}</p>
                      <p className="text-xs text-white/30 mt-0.5">{link.desc}</p>
                    </div>
                    <span className="text-white/20 group-hover:text-[#00ffe0] transition-colors text-sm">↗</span>
                  </a>
                ) : (
                  <div className="flex items-center gap-4 border border-white/5 rounded-xl p-4 bg-white/2">
                    <span className="text-2xl w-10 text-center">{link.icon}</span>
                    <div className="flex-1 min-w-0">
                      <p className="mono text-xs text-white/40 uppercase tracking-wider">{link.label}</p>
                      <p className="text-sm font-semibold text-white truncate mt-0.5">{link.value}</p>
                      <p className="text-xs text-white/30 mt-0.5">{link.desc}</p>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* RIGHT: Contact Form */}
        <div className="border border-white/5 rounded-2xl p-8 bg-white/2">
          <h3 className="text-xl font-bold text-white mb-2">Send a Message</h3>
          <p className="text-white/40 text-sm mb-6">
            Fill the form below — I'll reply within 24 hours.
          </p>
          <ContactForm />
        </div>
      </div>

      {/* Bottom CTA */}
      <div className="mt-24 relative overflow-hidden border border-[#00ffe0]/10 rounded-2xl p-12 text-center">
        <div className="absolute inset-0 opacity-10"
          style={{ background: "radial-gradient(ellipse at center, rgba(0,255,224,0.3) 0%, transparent 70%)" }} />
        <div className="relative z-10">
          <p className="mono text-xs text-[#00ffe0]/60 tracking-[0.3em] uppercase mb-4">Let's build something</p>
          <h3 className="text-4xl font-extrabold text-white mb-4">Have a project in mind?</h3>
          <p className="text-white/50 max-w-lg mx-auto mb-8">
            I'm always excited to work on interesting problems. Reach out and let's talk about how we can work together.
          </p>
          <a href={`mailto:${personalInfo.email}`}
            className="inline-flex items-center gap-2 px-8 py-4 rounded-xl font-bold text-base transition-all duration-300 hover:-translate-y-1"
            style={{ background: "linear-gradient(135deg, #00ffe0, #00b4d8)", color: "#050810" }}>
            Start a Conversation ✉️
          </a>
        </div>
      </div>
    </div>
  );
}
