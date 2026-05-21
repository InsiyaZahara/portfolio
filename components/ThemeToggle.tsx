"use client";
import { useEffect, useState } from "react";

export default function ThemeToggle() {
  const [dark, setDark] = useState(true);

  useEffect(() => {
    const saved = localStorage.getItem("theme");
    if (saved === "light") {
      setDark(false);
      document.body.classList.add("light");
    }
  }, []);

  const toggle = () => {
    setDark((prev) => {
      const next = !prev;
      if (next) {
        document.body.classList.remove("light");
        localStorage.setItem("theme", "dark");
      } else {
        document.body.classList.add("light");
        localStorage.setItem("theme", "light");
      }
      return next;
    });
  };

  return (
    <button
      onClick={toggle}
      aria-label="Toggle theme"
      title={dark ? "Switch to light mode" : "Switch to dark mode"}
      style={{
        background: dark ? "rgba(0,255,224,0.08)" : "rgba(0,119,182,0.1)",
        border: dark ? "1px solid rgba(0,255,224,0.25)" : "1px solid rgba(0,119,182,0.3)",
        borderRadius: "8px",
        padding: "6px 10px",
        cursor: "pointer",
        fontSize: "16px",
        transition: "all 0.2s",
        lineHeight: 1,
      }}
    >
      {dark ? "☀️" : "🌙"}
    </button>
  );
}
