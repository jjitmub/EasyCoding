// 🐹 EasyCoding — src/AgeMenu.jsx
import { useState } from "react";

export default function AgeMenu({ onChoose }) {
  const [hovered, setHovered] = useState(null);

  const options = [
    {
      id: "junior",
      emoji: "👨‍🌾",
      title: "Junior Blocks",
      subtitle: "For Kids",
      description: "Drag colorful blocks, snap them together, and watch your hamster go! 🐹",
      color: "#ffab19",
      bg: "#fff8e6",
    },
    {
      id: "monaco",
      emoji: "🇲🇨",
      title: "Monaco Big Kid Editor",
      subtitle: "For Older Coders",
      description: "Write real JavaScript with syntax highlighting and auto-complete. 💻",
      color: "#4c97ff",
      bg: "#eaf2ff",
    },
  ];

  return (
    <div style={styles.page}>
      {/* 🐹 HEADER */}
      <div style={styles.header}>
        <h1 style={styles.logo}>🐹 EasyCoding</h1>
        <p style={styles.tagline}>How old are you? Pick your coding adventure! 🚀</p>
      </div>

      {/* 🎯 CHOICE CARDS */}
      <div style={styles.cards}>
        {options.map((opt) => {
          const active = hovered === opt.id;
          return (
            <button
              key={opt.id}
              onClick={() => onChoose(opt.id)}
              onMouseEnter={() => setHovered(opt.id)}
              onMouseLeave={() => setHovered(null)}
              style={{
                ...styles.card,
                background: active ? opt.bg : "#fff",
                borderColor: active ? opt.color : "#ddd",
                transform: active ? "translateY(-6px) scale(1.02)" : "none",
                boxShadow: active
                  ? `0 12px 32px ${opt.color}44`
                  : "0 4px 12px rgba(0,0,0,0.06)",
              }}
            >
              {/* 🎭 BIG EMOJI */}
              <div style={styles.emoji}>{opt.emoji}</div>

              {/* 📝 TITLE */}
              <h2 style={{ ...styles.cardTitle, color: opt.color }}>
                {opt.title}
              </h2>
              <p style={styles.cardSub}>{opt.subtitle}</p>
              <p style={styles.cardDesc}>{opt.description}</p>

              {/* 🚀 CTA */}
              <span style={{ ...styles.cta, background: opt.color }}>
                Choose {opt.emoji} →
              </span>
            </button>
          );
        })}
      </div>

      {/* 🦶 FOOTER */}
      <p style={styles.footer}>
        Don't worry — you can switch anytime! 🔄
      </p>
    </div>
  );
}

/* 🎨 STYLES ------------------------------------------------------------ */
const styles = {
  page: {
    minHeight: "100vh",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    padding: 24,
    fontFamily: "system-ui, -apple-system, 'Segoe UI', sans-serif",
    background: "linear-gradient(135deg, #f0f4ff 0%, #fff8e6 100%)",
    boxSizing: "border-box",
  },
  header: {
    textAlign: "center",
    marginBottom: 32,
  },
  logo: {
    fontSize: "2.2rem",
    margin: 0,
    color: "#333",
  },
  tagline: {
    margin: "8px 0 0",
    color: "#666",
    fontSize: "1rem",
  },
  cards: {
    display: "flex",
    gap: 24,
    flexWrap: "wrap",
    justifyContent: "center",
    maxWidth: 800,
    width: "100%",
  },
  card: {
    flex: "1 1 300px",
    maxWidth: 360,
    padding: "28px 24px",
    borderRadius: 20,
    border: "3px solid #ddd",
    cursor: "pointer",
    textAlign: "center",
    font: "inherit",
    transition: "all 0.2s ease",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
  },
  emoji: {
    fontSize: "3.5rem",
    lineHeight: 1,
    marginBottom: 12,
  },
  cardTitle: {
    margin: 0,
    fontSize: "1.3rem",
  },
  cardSub: {
    margin: "4px 0 10px",
    color: "#888",
    fontSize: "0.85rem",
    fontWeight: 600,
    textTransform: "uppercase",
    letterSpacing: "0.05em",
  },
  cardDesc: {
    margin: "0 0 18px",
    color: "#555",
    fontSize: "0.9rem",
    lineHeight: 1.5,
  },
  cta: {
    display: "inline-block",
    padding: "10px 22px",
    borderRadius: 999,
    color: "#fff",
    fontWeight: 700,
    fontSize: "0.95rem",
  },
  footer: {
    marginTop: 32,
    color: "#999",
    fontSize: "0.85rem",
  },
};