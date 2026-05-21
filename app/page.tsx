import Link from "next/link";
import { personalInfo, skills, experience, education, certifications, projects } from "@/lib/data";
import TypingAnimation from "@/components/TypingAnimation";
import Timeline from "@/components/Timeline";
import SkillBar from "@/components/SkillBar";

const skillLevels: Record<string, number> = {
  "HTML": 92, "CSS": 88, "JavaScript": 82, "Python": 75, "C": 65, "SQL": 78,
  "React.js": 80, "Node.js": 72, "Express.js": 70, "Bootstrap": 85,
  "Pandas": 74, "NumPy": 70, "Matplotlib": 68,
  "Git & GitHub": 85, "VS Code": 90, "MySQL": 76, "Power BI": 65, "Tableau": 68,
  "Chrome DevTools": 80,
};

const skillColors: Record<string, string> = {
  "Languages": "#00ffe0",
  "Frameworks": "#bf5af2",
  "Tools": "#ff9f0a",
  "Platforms": "#ff2d7e",
};

export default function Home() {
  const experienceItems = experience.map(e => ({
    title: e.role,
    subtitle: e.company,
    duration: e.duration,
    location: e.location,
    points: e.points,
    color: "#00ffe0",
  }));

  const educationItems = education.map(e => ({
    title: e.degree,
    subtitle: e.school,
    duration: e.duration,
    location: e.location,
    gpa: e.gpa,
    color: "#bf5af2",
  }));

  return (
    <div className="max-w-6xl mx-auto px-6 py-16">

      {/* HERO */}
      <section className="min-h-[90vh] flex flex-col justify-center">
        <div className="afu-1">
          <span className="mono text-xs tracking-[0.3em] uppercase text-[#00ffe0]/70 border border-[#00ffe0]/20 px-3 py-1 rounded-full">
            Available for Internship / Fresher Roles
          </span>
        </div>

        <h1 className="afu-2 mt-8 text-6xl md:text-8xl font-extrabold leading-none tracking-tight">
          Insiya<br />
          <span className="neon-text">Zahara</span>
        </h1>

        {/* Typing animation */}
        <div className="afu-3 mt-6 text-xl md:text-2xl font-semibold min-h-[2rem]">
          <TypingAnimation />
        </div>

        <div className="afu-3 mt-3 flex items-center gap-3 flex-wrap">
          <span className="mono text-sm text-white/40">MCA Graduate</span>
          <span className="w-1 h-1 rounded-full bg-white/20" />
          <span className="mono text-sm text-white/40">MERN Stack</span>
          <span className="w-1 h-1 rounded-full bg-white/20" />
          <span className="mono text-sm text-white/40">Data Analytics</span>
          <span className="w-1 h-1 rounded-full bg-white/20" />
          <span className="mono text-sm text-white/40">📍 {personalInfo.location}</span>
        </div>

        <p className="afu-4 mt-8 text-white/60 max-w-xl text-lg leading-relaxed">
          {personalInfo.bio}
        </p>

        <div className="afu-5 mt-10 flex flex-wrap gap-4">
          <Link href="/projects"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-lg font-bold text-sm transition-all duration-300 hover:-translate-y-1"
            style={{ background: "linear-gradient(135deg, #00ffe0, #00b4d8)", color: "#050810" }}>
            View Projects →
          </Link>
          <Link href="/contact"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-lg font-bold text-sm border border-[#00ffe0]/30 text-[#00ffe0] hover:bg-[#00ffe0]/10 hover:border-[#00ffe0] transition-all duration-300 hover:-translate-y-1">
            Get In Touch
          </Link>
          <a href="/resume.pdf" download
            className="inline-flex items-center gap-2 px-6 py-3 rounded-lg font-bold text-sm border border-white/10 text-white/60 hover:text-white hover:border-white/30 transition-all duration-300">
            ↓ Resume
          </a>
        </div>

        {/* Stats */}
        <div className="afu-6 mt-16 grid grid-cols-2 md:grid-cols-4 gap-6">
          {[
            { label: "Projects Built", value: "3+" },
            { label: "Tech Skills", value: "15+" },
            { label: "GPA (MCA)", value: "7.96" },
            { label: "Certifications", value: "4" },
          ].map((stat) => (
            <div key={stat.label} className="border border-white/5 rounded-xl p-4 bg-white/2 hover:border-[#00ffe0]/20 transition-all duration-300 hover:-translate-y-1">
              <p className="mono text-3xl font-bold text-[#00ffe0]">{stat.value}</p>
              <p className="text-xs text-white/40 mt-1 mono">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* SKILLS WITH PROGRESS BARS */}
      <section className="mt-32">
        <div className="flex items-center gap-4 mb-12">
          <span className="mono text-xs text-[#00ffe0]/60 tracking-widest uppercase">02.</span>
          <h2 className="text-3xl font-bold">Skills & Tech</h2>
          <div className="flex-1 h-px bg-white/5" />
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {Object.entries(skills).map(([category, items]) => (
            <div key={category}
              className="border border-white/5 rounded-xl p-6 bg-white/2 hover:border-white/10 transition-all duration-300">
              <p className="mono text-xs tracking-widest uppercase mb-5"
                style={{ color: skillColors[category] || "#00ffe0" }}>
                {category}
              </p>
              {items.map((item) => (
                <SkillBar
                  key={item}
                  name={item}
                  percent={skillLevels[item] || 70}
                  color={skillColors[category] || "#00ffe0"}
                />
              ))}
            </div>
          ))}
        </div>
      </section>

      {/* EXPERIENCE TIMELINE */}
      <section className="mt-32">
        <div className="flex items-center gap-4 mb-12">
          <span className="mono text-xs text-[#00ffe0]/60 tracking-widest uppercase">03.</span>
          <h2 className="text-3xl font-bold">Experience</h2>
          <div className="flex-1 h-px bg-white/5" />
        </div>
        <Timeline items={experienceItems} />
      </section>

      {/* EDUCATION TIMELINE */}
      <section className="mt-32">
        <div className="flex items-center gap-4 mb-12">
          <span className="mono text-xs text-[#00ffe0]/60 tracking-widest uppercase">04.</span>
          <h2 className="text-3xl font-bold">Education</h2>
          <div className="flex-1 h-px bg-white/5" />
        </div>
        <Timeline items={educationItems} />
      </section>

      {/* CERTIFICATIONS */}
      <section className="mt-32">
        <div className="flex items-center gap-4 mb-12">
          <span className="mono text-xs text-[#00ffe0]/60 tracking-widest uppercase">05.</span>
          <h2 className="text-3xl font-bold">Certifications</h2>
          <div className="flex-1 h-px bg-white/5" />
        </div>
        <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-4">
          {certifications.map((cert) => (
            <div key={cert.name}
              className="border border-white/5 rounded-xl p-5 bg-white/2 hover:border-[#00ffe0]/20 transition-all duration-300 hover:-translate-y-1">
              <div className="text-2xl mb-3">🏆</div>
              <p className="font-semibold text-sm text-white">{cert.name}</p>
              <p className="mono text-xs text-[#00ffe0]/70 mt-1">{cert.issuer}</p>
              <p className="mono text-xs text-white/30 mt-1">{cert.date}</p>
            </div>
          ))}
        </div>
      </section>

      {/* FEATURED PROJECTS */}
      <section className="mt-32">
        <div className="flex items-center gap-4 mb-12">
          <span className="mono text-xs text-[#00ffe0]/60 tracking-widest uppercase">06.</span>
          <h2 className="text-3xl font-bold">Featured Projects</h2>
          <div className="flex-1 h-px bg-white/5" />
        </div>
        <div className="grid md:grid-cols-2 gap-6">
          {projects.filter(p => p.highlight).map((project) => (
            <div key={project.id}
              className={`border border-white/5 rounded-xl p-6 bg-gradient-to-br ${project.color} ${project.borderColor} hover:-translate-y-1 transition-all duration-300`}>
              <div className="text-3xl mb-4">{project.emoji}</div>
              <h3 className="text-lg font-bold text-white">{project.title}</h3>
              <p className="text-sm text-white/50 mt-2 leading-relaxed">{project.description}</p>
              <div className="flex flex-wrap gap-2 mt-4">
                {project.tech.slice(0, 3).map(t => (
                  <span key={t} className="text-xs mono px-2 py-1 rounded border border-white/10 bg-white/5 text-white/50">{t}</span>
                ))}
              </div>
              <div className="flex gap-3 mt-5">
                {project.live && (
                  <a href={project.live} target="_blank" rel="noopener noreferrer"
                    className="text-xs mono text-[#00ffe0] hover:underline">Live ↗</a>
                )}
                <a href={project.github} target="_blank" rel="noopener noreferrer"
                  className="text-xs mono text-white/40 hover:text-white">GitHub ↗</a>
              </div>
            </div>
          ))}
        </div>
        <div className="mt-8 text-center">
          <Link href="/projects"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-lg font-bold text-sm border border-[#00ffe0]/30 text-[#00ffe0] hover:bg-[#00ffe0]/10 transition-all">
            View All Projects →
          </Link>
        </div>
      </section>
    </div>
  );
}
