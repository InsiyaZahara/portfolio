"use client";

interface TimelineItem {
  title: string;
  subtitle: string;
  duration: string;
  location?: string;
  gpa?: string;
  points?: string[];
  color?: string;
}

export default function Timeline({ items }: { items: TimelineItem[] }) {
  return (
    <div style={{ position: "relative", paddingLeft: "48px" }}>
      {/* Vertical line */}
      <div style={{
        position: "absolute",
        left: "20px",
        top: "8px",
        bottom: "8px",
        width: "2px",
        background: "linear-gradient(to bottom, #00ffe0, rgba(0,255,224,0.1))",
      }} />

      {items.map((item, idx) => (
        <div key={idx} style={{ position: "relative", marginBottom: idx < items.length - 1 ? "32px" : 0 }}>
          {/* Dot */}
          <div style={{
            position: "absolute",
            left: "-34px",
            top: "6px",
            width: "14px",
            height: "14px",
            borderRadius: "50%",
            background: item.color || "#00ffe0",
            boxShadow: `0 0 12px ${item.color || "#00ffe0"}80`,
            border: "2px solid var(--bg)",
            zIndex: 1,
          }} />

          {/* Card */}
          <div style={{
            background: "var(--surface, #0f1629)",
            border: "1px solid rgba(255,255,255,0.06)",
            borderRadius: "12px",
            padding: "20px 24px",
            transition: "all 0.3s ease",
          }}
            onMouseEnter={e => {
              (e.currentTarget as HTMLDivElement).style.borderColor = `${item.color || "#00ffe0"}40`;
              (e.currentTarget as HTMLDivElement).style.transform = "translateX(4px)";
            }}
            onMouseLeave={e => {
              (e.currentTarget as HTMLDivElement).style.borderColor = "rgba(255,255,255,0.06)";
              (e.currentTarget as HTMLDivElement).style.transform = "translateX(0)";
            }}
          >
            <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", gap: "8px", marginBottom: "4px" }}>
              <h3 style={{ fontWeight: 700, fontSize: "16px", color: "var(--text)" }}>{item.title}</h3>
              <span style={{ fontFamily: "Space Mono, monospace", fontSize: "11px", color: "rgba(255,255,255,0.35)" }}>
                {item.duration}
              </span>
            </div>
            <p style={{ color: item.color || "#00ffe0", fontFamily: "Space Mono, monospace", fontSize: "13px", marginBottom: "4px" }}>
              {item.subtitle}
            </p>
            {item.location && (
              <p style={{ fontSize: "12px", color: "rgba(255,255,255,0.3)", marginBottom: "8px" }}>{item.location}</p>
            )}
            {item.gpa && (
              <span style={{
                display: "inline-block",
                fontSize: "12px",
                fontFamily: "Space Mono, monospace",
                padding: "2px 10px",
                borderRadius: "999px",
                background: "rgba(0,255,224,0.08)",
                border: "1px solid rgba(0,255,224,0.2)",
                color: "#00ffe0",
                marginBottom: "8px",
              }}>
                GPA: {item.gpa}
              </span>
            )}
            {item.points && (
              <ul style={{ marginTop: "12px", display: "flex", flexDirection: "column", gap: "6px" }}>
                {item.points.map((pt, i) => (
                  <li key={i} style={{ display: "flex", gap: "10px", fontSize: "13px", color: "rgba(255,255,255,0.55)" }}>
                    <span style={{ color: item.color || "#00ffe0", flexShrink: 0, marginTop: "2px" }}>▹</span>
                    {pt}
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}
