import { useState, useEffect } from "react";
import { WorldspanGlobe } from "./WorldspanGlobe";
import { AnalogClock } from "./AnalogClock";
import { RadarChart, MileageWidget } from "./RadarChart";
import { MoodboardAsset } from "./MoodboardAsset";

interface DashboardViewProps {
  onSelectProject?: (key: string) => void;
  onOpenProjectsTab?: () => void;
  onOpenAbout: () => void;
  onCopyEmail: () => void;
  onCopyPhone?: () => void;
  isDark: boolean;
  onToggleTheme: () => void;
}

const TYPEWRITER_PHRASES = [
  "I am a creator",
  "I am a UX researcher",
  "I am a design engineer",
  "I am a systems thinker",
  "I am a visual storyteller"
];

export function DashboardView({
  onSelectProject: _onSelectProject,
  onOpenProjectsTab: _onOpenProjectsTab,
  onOpenAbout,
  onCopyEmail,
  onCopyPhone,
  isDark,
  onToggleTheme
}: DashboardViewProps) {
  // Live Date & Time for Bio Card
  const [dateStr, setDateStr] = useState("");
  const [timeStr, setTimeStr] = useState("");

  useEffect(() => {
    const updateDateTime = () => {
      const now = new Date();
      setDateStr(
        now.toLocaleDateString("en-US", {
          weekday: "long",
          month: "long",
          day: "numeric",
          year: "numeric"
        })
      );
      setTimeStr(
        now.toLocaleTimeString("en-US", {
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
          hour12: false
        })
      );
    };

    updateDateTime();
    const timer = setInterval(updateDateTime, 1000);
    return () => clearInterval(timer);
  }, []);

  // Typewriter text effect for Bio card
  const [phraseIdx, setPhraseIdx] = useState(0);
  const [charIdx, setCharIdx] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentPhrase = TYPEWRITER_PHRASES[phraseIdx];
    const typingSpeed = isDeleting ? 40 : 80;

    const timeout = setTimeout(() => {
      if (!isDeleting && charIdx < currentPhrase.length) {
        setCharIdx(prev => prev + 1);
      } else if (!isDeleting && charIdx === currentPhrase.length) {
        setTimeout(() => setIsDeleting(true), 1800);
      } else if (isDeleting && charIdx > 0) {
        setCharIdx(prev => prev - 1);
      } else if (isDeleting && charIdx === 0) {
        setIsDeleting(false);
        setPhraseIdx(prev => (prev + 1) % TYPEWRITER_PHRASES.length);
      }
    }, typingSpeed);

    return () => clearTimeout(timeout);
  }, [charIdx, isDeleting, phraseIdx]);

  const moodboardPills = [
    "UI/UX",
    "Design Engineer",
    "Speculative Design",
    "Branding",
    "Product Manage",
    "Web design"
  ];

  return (
    <div className="yx-container">
      {/* 9-Card Bento Grid from Image 3 */}
      <div className="yx-glass-bento">
        {/* Card 1: Bio Card (span 4) */}
        <div className="yx-glass-card yx-g-bio">
          <div className="yx-bio-pill-header">
            <span className="yx-cyan-dot" />
            <span style={{ fontWeight: 600, color: "var(--color-text-primary)" }}>Shivam Singh</span>
            <span style={{ opacity: 0.6 }}>/ Product Designer</span>
          </div>

          <div className="yx-typewriter-text">
            <span>{TYPEWRITER_PHRASES[phraseIdx].slice(0, charIdx)}</span>
            <span className="yx-cursor-blink" />
          </div>

          <p className="yx-bio-desc">
            Specialize in visual communication as a UX designer, with strong creative problem-solving and execution
            skills. I bring my work to life by coding websites, apps, and interactive prototypes. I thrive on pushing
            boundaries, taking risks, and infusing narrative into my work.
          </p>

          <div className="yx-bio-footer">
            <span>{dateStr || "Saturday, November 28, 2026"}</span>
            <span>{timeStr || "17:42:14"}</span>
          </div>
        </div>

        {/* Card 2: Worldspan Card (span 2) */}
        <div className="yx-glass-card yx-g-globe">
          <span className="yx-card-label">Worldspan</span>
          <div style={{ flex: 1, minHeight: "180px", position: "relative" }}>
            <WorldspanGlobe />
          </div>
          <div style={{ textAlign: "center", fontSize: "12px", color: "var(--color-text-muted)", marginTop: "auto" }}>
            Dehradun, India
          </div>
        </div>

        {/* Card 3: Contact Card (span 2) */}
        <div className="yx-glass-card yx-g-contact">
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
            <span className="yx-card-label">Contact</span>
            <button
              type="button"
              onClick={onOpenAbout}
              aria-label="Open contact details"
              style={{
                fontSize: "24px",
                lineHeight: 1,
                color: "var(--color-text-secondary)",
                transition: "transform 0.2s"
              }}
              onMouseEnter={e => (e.currentTarget.style.transform = "translate(2px, -2px)")}
              onMouseLeave={e => (e.currentTarget.style.transform = "none")}
            >
              ↗
            </button>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: "12px", marginTop: "24px" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: "12px" }}>
              <span style={{ color: "var(--color-text-muted)" }}>Phone:</span>
              <button
                type="button"
                onClick={onCopyPhone || onCopyEmail}
                style={{
                  color: "var(--color-text-primary)",
                  fontWeight: 500,
                  textDecoration: "underline",
                  textUnderlineOffset: "3px"
                }}
              >
                Copy number
              </button>
            </div>

            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: "12px" }}>
              <span style={{ color: "var(--color-text-muted)" }}>E-mail:</span>
              <button
                type="button"
                onClick={onCopyEmail}
                style={{
                  color: "var(--color-text-primary)",
                  fontWeight: 500,
                  textDecoration: "underline",
                  textUnderlineOffset: "3px"
                }}
              >
                Email Me
              </button>
            </div>

            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: "12px" }}>
              <span style={{ color: "var(--color-text-muted)" }}>Other:</span>
              <button
                type="button"
                onClick={onOpenAbout}
                style={{
                  color: "var(--color-text-primary)",
                  fontWeight: 500,
                  textDecoration: "underline",
                  textUnderlineOffset: "3px"
                }}
              >
                My Resume
              </button>
            </div>
          </div>

          <div
            style={{
              marginTop: "auto",
              paddingTop: "16px",
              display: "flex",
              gap: "12px",
              alignItems: "center"
            }}
          >
            <a
              href="https://www.linkedin.com/in/ux-by-shivam/"
              target="_blank"
              rel="noreferrer"
              style={{
                fontSize: "12px",
                fontWeight: 700,
                color: "var(--color-text-muted)",
                transition: "color 0.2s"
              }}
              aria-label="LinkedIn"
            >
              in
            </a>
            <a
              href="https://www.instagram.com/ux.by.shivam"
              target="_blank"
              rel="noreferrer"
              style={{
                fontSize: "12px",
                fontWeight: 700,
                color: "var(--color-text-muted)",
                transition: "color 0.2s"
              }}
              aria-label="Instagram"
            >
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
              </svg>
            </a>
            <a
              href="https://x.com/ux_by_shivam"
              target="_blank"
              rel="noreferrer"
              style={{
                fontSize: "12px",
                fontWeight: 700,
                color: "var(--color-text-muted)",
                transition: "color 0.2s"
              }}
              aria-label="X (Twitter)"
            >
              𝕏
            </a>
            <a
              href="https://github.com/gamingwithvayu57-crypto"
              target="_blank"
              rel="noreferrer"
              style={{
                fontSize: "12px",
                fontWeight: 700,
                color: "var(--color-text-muted)",
                transition: "color 0.2s"
              }}
              aria-label="GitHub"
            >
              GH
            </a>
          </div>
        </div>

        {/* Card 4: Some Statistic Card (span 2) */}
        <div className="yx-glass-card yx-g-stat">
          <span className="yx-card-label">Some Statistic</span>
          <div style={{ marginTop: "12px" }}>
            <MileageWidget />
          </div>
          <div style={{ flex: 1, minHeight: "150px", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <RadarChart />
          </div>
        </div>

        {/* Card 5: Currently at Card (span 2) */}
        <div
          className="yx-glass-card yx-g-currently"
          style={{
            background: isDark
              ? "linear-gradient(135deg, rgba(22, 22, 28, 0.85) 0%, rgba(38, 28, 48, 0.6) 100%)"
              : "linear-gradient(135deg, rgba(255, 255, 255, 0.9) 0%, rgba(240, 235, 255, 0.8) 100%)"
          }}
        >
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <span className="yx-card-label">Currently at</span>
            {/* Google / University Crest G Icon */}
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" style={{ opacity: 0.75 }}>
              <path d="M12 24c6.627 0 12-5.373 12-12S18.627 0 12 0 0 5.373 0 12s5.373 12 12 12zm.2-18.4c3.5 0 5.2 2.3 5.2 2.3l-2 1.9s-1.1-1.3-3.2-1.3c-2.7 0-4.9 2.2-4.9 5.5s2.2 5.5 4.9 5.5c2.4 0 3.7-1.4 4-2.8h-4v-2.7h6.9c.1.5.1 1.1.1 1.7 0 4.2-2.8 7-7 7-4.4 0-8-3.6-8-8s3.6-8 8-8z" />
            </svg>
          </div>

          <div style={{ marginTop: "auto", textAlign: "right" }}>
            <div style={{ fontSize: "14px", fontWeight: 600, color: "var(--color-text-primary)" }}>
              Sr. UX Designer
            </div>
            <div style={{ fontSize: "12px", color: "var(--color-text-muted)", marginTop: "2px" }}>
              Graphic Era University
            </div>
          </div>
        </div>

        {/* Row 2: Card 6: Moodboard Card (span 6) */}
        <div className="yx-glass-card yx-g-moodboard">
          <span className="yx-card-label">Moodboard</span>

          {/* Liquid fluid typography & mascot */}
          <MoodboardAsset />

          <div
            style={{
              marginTop: "auto",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "flex-end",
              flexWrap: "wrap",
              gap: "12px"
            }}
          >
            <div style={{ maxWidth: "240px" }}>
              <p
                style={{
                  fontSize: "14px",
                  fontWeight: 500,
                  lineHeight: 1.4,
                  color: "var(--color-text-secondary)"
                }}
              >
                Love crafting,
                <br />
                but crave creating even more.
              </p>
            </div>

            <div style={{ display: "flex", gap: "6px", flexWrap: "wrap", maxWidth: "420px" }}>
              {moodboardPills.map(pill => (
                <span
                  key={pill}
                  style={{
                    fontSize: "11px",
                    padding: "4px 10px",
                    borderRadius: "9999px",
                    background: "rgba(255, 255, 255, 0.08)",
                    border: "1px solid var(--color-border-default)",
                    color: "var(--color-text-secondary)"
                  }}
                >
                  {pill}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Card 7: Analog Clock Card (span 2) */}
        <div
          className="yx-glass-card yx-g-clock"
          style={{ alignItems: "center", justifyContent: "center", padding: "16px" }}
        >
          <AnalogClock />
        </div>

        {/* Card 8: Mode switch Card (span 2) */}
        <div className="yx-glass-card yx-g-modeswitch">
          <span className="yx-card-label">Mode switch</span>
          <button
            type="button"
            className="yx-modeswitch-btn"
            onClick={onToggleTheme}
            aria-label="Switch between light and dark mode"
          >
            <div className="yx-modeswitch-thumb">
              {isDark ? (
                /* Moon Icon with crescent cutout */
                <svg width="34" height="34" viewBox="0 0 24 24" fill="#000000">
                  <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
                </svg>
              ) : (
                /* Sun Icon */
                <svg width="34" height="34" viewBox="0 0 24 24" fill="#000000">
                  <circle cx="12" cy="12" r="5" />
                  <line x1="12" y1="1" x2="12" y2="3" stroke="#000" strokeWidth="2" />
                  <line x1="12" y1="21" x2="12" y2="23" stroke="#000" strokeWidth="2" />
                  <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" stroke="#000" strokeWidth="2" />
                  <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" stroke="#000" strokeWidth="2" />
                  <line x1="1" y1="12" x2="3" y2="12" stroke="#000" strokeWidth="2" />
                  <line x1="21" y1="12" x2="23" y2="12" stroke="#000" strokeWidth="2" />
                  <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" stroke="#000" strokeWidth="2" />
                  <line x1="18.36" y1="5.64" x2="19.78" y2="4.22" stroke="#000" strokeWidth="2" />
                </svg>
              )}
            </div>
          </button>
        </div>

        {/* Card 9: Clients Card (span 2 with folder-tab cut top!) */}
        <div
          className="yx-glass-card yx-g-clients"
          style={{
            position: "relative",
            clipPath: "polygon(0 0, 80px 0, 92px 14px, 100% 14px, 100% 100%, 0 100%)"
          }}
        >
          <span className="yx-card-label" style={{ position: "relative", zIndex: 2 }}>
            Clients
          </span>

          <div
            style={{
              flex: 1,
              display: "flex",
              alignItems: "center",
              justifyContent: "space-around",
              gap: "12px",
              marginTop: "20px"
            }}
          >
            {/* SHISEIDO */}
            <span
              style={{
                fontFamily: "var(--font-serif)",
                fontSize: "18px",
                color: "#E60012",
                fontWeight: 700,
                letterSpacing: "0.08em"
              }}
            >
              SHISEIDO
            </span>

            {/* AXA */}
            <div
              style={{
                background: "#00008F",
                color: "#FFFFFF",
                fontWeight: 900,
                fontSize: "15px",
                padding: "4px 8px",
                letterSpacing: "0.05em",
                position: "relative",
                display: "inline-block"
              }}
            >
              AXA
              <div
                style={{
                  position: "absolute",
                  bottom: "2px",
                  left: "0",
                  width: "100%",
                  height: "2px",
                  background: "#E60012"
                }}
              />
            </div>

            {/* TikTok */}
            <div style={{ display: "flex", alignItems: "center", gap: "4px" }}>
              <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
                <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64c.298-.002.595.042.88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1.04-.1z" />
              </svg>
              <span style={{ fontWeight: 800, fontSize: "14px" }}>Tik</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
