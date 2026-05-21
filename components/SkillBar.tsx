"use client";
import { useEffect, useRef, useState } from "react";

interface SkillBarProps {
  name: string;
  percent: number;
  color?: string;
}

export default function SkillBar({ name, percent, color = "#00ffe0" }: SkillBarProps) {
  const [filled, setFilled] = useState(0);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTimeout(() => setFilled(percent), 100);
          observer.disconnect();
        }
      },
      { threshold: 0.3 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [percent]);

  return (
    <div ref={ref} style={{ marginBottom: "12px" }}>
      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "6px" }}>
        <span style={{ fontSize: "13px", fontFamily: "Space Mono, monospace", color: "var(--text)", opacity: 0.8 }}>
          {name}
        </span>
        <span style={{ fontSize: "12px", fontFamily: "Space Mono, monospace", color: color }}>
          {filled > 0 ? `${percent}%` : "0%"}
        </span>
      </div>
      <div style={{
        height: "6px",
        borderRadius: "9999px",
        background: "rgba(255,255,255,0.06)",
        overflow: "hidden",
      }}>
        <div
          className="skill-bar-fill"
          style={{
            width: `${filled}%`,
            background: `linear-gradient(90deg, ${color}, ${color}99)`,
          }}
        />
      </div>
    </div>
  );
}
