"use client";
import { useState } from "react";

type Status = "idle" | "loading" | "success" | "error";

export default function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");

    try {
      // Using Formspree - replace YOUR_FORM_ID with actual ID from formspree.io
      const res = await fetch("https://formspree.io/f/xnjrjeyo", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(form),
      });

      if (res.ok) {
        setStatus("success");
        setForm({ name: "", email: "", subject: "", message: "" });
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }

    setTimeout(() => setStatus("idle"), 4000);
  };

  const inputStyle: React.CSSProperties = {
    width: "100%",
    padding: "12px 16px",
    background: "rgba(255,255,255,0.03)",
    border: "1px solid rgba(255,255,255,0.08)",
    borderRadius: "10px",
    color: "var(--text)",
    fontFamily: "Syne, sans-serif",
    fontSize: "14px",
    outline: "none",
    transition: "border-color 0.2s",
  };

  return (
    <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }}>
        <div>
          <label style={{ display: "block", fontSize: "11px", fontFamily: "Space Mono, monospace", color: "rgba(255,255,255,0.4)", marginBottom: "6px", textTransform: "uppercase", letterSpacing: "0.1em" }}>
            Your Name
          </label>
          <input
            type="text"
            name="name"
            value={form.name}
            onChange={handleChange}
            required
            placeholder="Insiya Zahara"
            style={inputStyle}
            onFocus={e => (e.target.style.borderColor = "rgba(0,255,224,0.4)")}
            onBlur={e => (e.target.style.borderColor = "rgba(255,255,255,0.08)")}
          />
        </div>
        <div>
          <label style={{ display: "block", fontSize: "11px", fontFamily: "Space Mono, monospace", color: "rgba(255,255,255,0.4)", marginBottom: "6px", textTransform: "uppercase", letterSpacing: "0.1em" }}>
            Email
          </label>
          <input
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            required
            placeholder="you@email.com"
            style={inputStyle}
            onFocus={e => (e.target.style.borderColor = "rgba(0,255,224,0.4)")}
            onBlur={e => (e.target.style.borderColor = "rgba(255,255,255,0.08)")}
          />
        </div>
      </div>

      <div>
        <label style={{ display: "block", fontSize: "11px", fontFamily: "Space Mono, monospace", color: "rgba(255,255,255,0.4)", marginBottom: "6px", textTransform: "uppercase", letterSpacing: "0.1em" }}>
          Subject
        </label>
        <input
          type="text"
          name="subject"
          value={form.subject}
          onChange={handleChange}
          required
          placeholder="Internship Opportunity / Project Collaboration"
          style={inputStyle}
          onFocus={e => (e.target.style.borderColor = "rgba(0,255,224,0.4)")}
          onBlur={e => (e.target.style.borderColor = "rgba(255,255,255,0.08)")}
        />
      </div>

      <div>
        <label style={{ display: "block", fontSize: "11px", fontFamily: "Space Mono, monospace", color: "rgba(255,255,255,0.4)", marginBottom: "6px", textTransform: "uppercase", letterSpacing: "0.1em" }}>
          Message
        </label>
        <textarea
          name="message"
          value={form.message}
          onChange={handleChange}
          required
          rows={5}
          placeholder="Hi Insiya, I came across your portfolio and would love to connect..."
          style={{ ...inputStyle, resize: "vertical", minHeight: "120px" }}
          onFocus={e => (e.target.style.borderColor = "rgba(0,255,224,0.4)")}
          onBlur={e => (e.target.style.borderColor = "rgba(255,255,255,0.08)")}
        />
      </div>

      {/* Status messages */}
      {status === "success" && (
        <div style={{
          padding: "12px 16px",
          borderRadius: "10px",
          background: "rgba(0,255,224,0.08)",
          border: "1px solid rgba(0,255,224,0.25)",
          color: "#00ffe0",
          fontSize: "14px",
          fontFamily: "Space Mono, monospace",
        }}>
          ✓ Message sent! I&apos;ll get back to you soon.
        </div>
      )}
      {status === "error" && (
        <div style={{
          padding: "12px 16px",
          borderRadius: "10px",
          background: "rgba(255,45,126,0.08)",
          border: "1px solid rgba(255,45,126,0.25)",
          color: "#ff2d7e",
          fontSize: "14px",
          fontFamily: "Space Mono, monospace",
        }}>
          ✗ Something went wrong. Please try emailing directly.
        </div>
      )}

      <button
        type="submit"
        disabled={status === "loading"}
        style={{
          padding: "14px 32px",
          borderRadius: "10px",
          fontWeight: 700,
          fontSize: "14px",
          fontFamily: "Syne, sans-serif",
          cursor: status === "loading" ? "not-allowed" : "pointer",
          border: "none",
          background: status === "loading"
            ? "rgba(0,255,224,0.3)"
            : "linear-gradient(135deg, #00ffe0, #00b4d8)",
          color: "#050810",
          transition: "all 0.3s ease",
          transform: "translateY(0)",
          boxShadow: status === "loading" ? "none" : "0 0 20px rgba(0,255,224,0.3)",
        }}
        onMouseEnter={e => {
          if (status !== "loading") {
            (e.currentTarget as HTMLButtonElement).style.transform = "translateY(-2px)";
            (e.currentTarget as HTMLButtonElement).style.boxShadow = "0 0 30px rgba(0,255,224,0.5)";
          }
        }}
        onMouseLeave={e => {
          (e.currentTarget as HTMLButtonElement).style.transform = "translateY(0)";
          (e.currentTarget as HTMLButtonElement).style.boxShadow = "0 0 20px rgba(0,255,224,0.3)";
        }}
      >
        {status === "loading" ? "Sending..." : "Send Message ✉️"}
      </button>

      <p style={{ fontSize: "11px", fontFamily: "Space Mono, monospace", color: "rgba(255,255,255,0.25)", textAlign: "center" }}>
        Powered by Formspree · Your data is safe
      </p>
    </form>
  );
}
