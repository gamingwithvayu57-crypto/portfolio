import { useState } from "react";
import { ORDER, PROJECTS } from "../data/projectsData";

interface ProjectsViewProps {
  onSelectProject: (key: string) => void;
}

export function ProjectsView({ onSelectProject }: ProjectsViewProps) {
  const [viewMode, setViewMode] = useState<"bento" | "wheel">("bento");
  const [wheelIndex, setWheelIndex] = useState(0);

  // Floating hover pill state (Image 2)
  const [hoveredProject, setHoveredProject] = useState<{ key: string; label: string } | null>(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent) => {
    setMousePos({ x: e.clientX, y: e.clientY });
  };

  const projectKeys = ORDER.map(o => o.k);

  const prevWheel = () => {
    setWheelIndex(prev => (prev === 0 ? projectKeys.length - 1 : prev - 1));
  };

  const nextWheel = () => {
    setWheelIndex(prev => (prev === projectKeys.length - 1 ? 0 : prev + 1));
  };

  return (
    <div className="yx-container" onMouseMove={handleMouseMove}>
      {/* Floating Hover Pills (Image 2) */}
      {hoveredProject && (
        <div
          className="yx-floating-pills"
          style={{
            left: `${mousePos.x}px`,
            top: `${mousePos.y}px`
          }}
        >
          <div className="yx-pill-badge">View Project</div>
          <div className="yx-pill-badge">{hoveredProject.label}</div>
        </div>
      )}

      {/* Header: Selected work(s) and View Switcher */}
      <div className="yx-works-header">
        <h2 className="yx-works-title">Selected work(s)</h2>

        <div className="yx-works-view-switch" role="tablist" aria-label="View switch">
          <button
            type="button"
            className={`yx-view-btn ${viewMode === "bento" ? "active" : ""}`}
            onClick={() => setViewMode("bento")}
            aria-selected={viewMode === "bento"}
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <rect x="3" y="3" width="7" height="7" />
              <rect x="14" y="3" width="7" height="7" />
              <rect x="14" y="14" width="7" height="7" />
              <rect x="3" y="14" width="7" height="7" />
            </svg>
            Bento
          </button>
          <button
            type="button"
            className={`yx-view-btn ${viewMode === "wheel" ? "active" : ""}`}
            onClick={() => setViewMode("wheel")}
            aria-selected={viewMode === "wheel"}
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="12" cy="12" r="9" />
              <circle cx="12" cy="12" r="3" />
              <line x1="12" y1="3" x2="12" y2="9" />
              <line x1="12" y1="15" x2="12" y2="21" />
              <line x1="3" y1="12" x2="9" y2="12" />
              <line x1="15" y1="12" x2="21" y2="12" />
            </svg>
            Wheel
          </button>
        </div>
      </div>

      {viewMode === "bento" ? (
        /* Bento Grid Layout (Image 1 & 2) */
        <div className="yx-projects-bento">
          {/* Card 1: Wide Laptop Mockup (span 6) */}
          <div
            className="yx-pcard yx-pb-main bg-dark-laptop"
            onClick={() => onSelectProject("student-learning")}
            onMouseEnter={() =>
              setHoveredProject({ key: "student-learning", label: "Student Learning" })
            }
            onMouseLeave={() => setHoveredProject(null)}
          >
            <div className="yx-pcard-media" style={{ background: "linear-gradient(180deg, #18191E 0%, #0D0E12 100%)" }}>
              {/* Laptop Mockup Frame sitting on desk */}
              <div className="laptop-mockup-frame">
                <div className="laptop-screen">
                  {/* macOS Top Bar & Story bubbles */}
                  <div
                    style={{
                      width: "100%",
                      height: "100%",
                      position: "relative",
                      background: "#0a0a0e",
                      display: "flex",
                      flexDirection: "column"
                    }}
                  >
                    {/* Top stories */}
                    <div
                      style={{
                        padding: "10px 16px",
                        display: "flex",
                        alignItems: "center",
                        gap: "10px",
                        borderBottom: "1px solid rgba(255,255,255,0.08)"
                      }}
                    >
                      <div style={{ width: "24px", height: "24px", borderRadius: "50%", background: "#FF5500" }} />
                      <div style={{ width: "24px", height: "24px", borderRadius: "50%", background: "#00F2FE" }} />
                      <div style={{ width: "24px", height: "24px", borderRadius: "50%", background: "#A855F7" }} />
                      <div style={{ width: "24px", height: "24px", borderRadius: "50%", background: "#E2E8F0" }} />
                      <span style={{ fontSize: "11px", color: "#8E8E93", marginLeft: "auto" }}>UX Research Lab</span>
                    </div>

                    {/* Video / Interactive feed screenshot */}
                    <div style={{ flex: 1, position: "relative", overflow: "hidden" }}>
                      <img
                        src={PROJECTS["student-learning"]?.cover || "/src/assets/hero.png"}
                        alt="Student Learning Project"
                        style={{ width: "100%", height: "100%", objectFit: "cover" }}
                      />
                      {/* Play overlay badge */}
                      <div
                        style={{
                          position: "absolute",
                          bottom: "16px",
                          left: "16px",
                          background: "rgba(0,0,0,0.65)",
                          backdropFilter: "blur(10px)",
                          padding: "6px 14px",
                          borderRadius: "9999px",
                          fontSize: "11px",
                          color: "#FFF",
                          display: "flex",
                          alignItems: "center",
                          gap: "6px"
                        }}
                      >
                        <span style={{ width: "6px", height: "6px", borderRadius: "50%", background: "#22c55e" }} />
                        Interactive Research Simulation
                      </div>
                    </div>

                    {/* macOS Dock at bottom */}
                    <div
                      style={{
                        padding: "4px",
                        display: "flex",
                        justifyContent: "center",
                        gap: "6px",
                        background: "rgba(255,255,255,0.06)",
                        backdropFilter: "blur(8px)"
                      }}
                    >
                      <div style={{ width: "16px", height: "16px", borderRadius: "4px", background: "#3b82f6" }} />
                      <div style={{ width: "16px", height: "16px", borderRadius: "4px", background: "#ec4899" }} />
                      <div style={{ width: "16px", height: "16px", borderRadius: "4px", background: "#10b981" }} />
                      <div style={{ width: "16px", height: "16px", borderRadius: "4px", background: "#f59e0b" }} />
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="yx-pcard-caption">
              <div className="yx-pcard-name">Student Learning Beyond Lectures</div>
              <div className="yx-pcard-tags">Academic UX Research · Information Architecture · Cognitive Study</div>
            </div>
          </div>

          {/* Card 2 & 3: Split Stacked Cards (span 3) */}
          <div className="yx-pb-split">
            {/* Top Card: Pastel Mint & Peach Gradient */}
            <div
              className="yx-pcard bg-pastel-mint"
              style={{ minHeight: "210px" }}
              onClick={() => onSelectProject("nep-2020")}
              onMouseEnter={() => setHoveredProject({ key: "nep-2020", label: "Design System" })}
              onMouseLeave={() => setHoveredProject(null)}
            >
              <div className="yx-pcard-media">
                {/* Tablet Frame with COM -> GRID design system preview */}
                <div className="tablet-mockup-frame">
                  <div
                    style={{
                      background: "#FFFFFF",
                      borderRadius: "8px",
                      padding: "8px",
                      color: "#111827",
                      fontSize: "10px",
                      fontFamily: "var(--font-mono)"
                    }}
                  >
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "6px" }}>
                      <span style={{ fontWeight: 700 }}>●COM → GRID</span>
                      <span style={{ fontSize: "8px", color: "#6B7280" }}>v2.4</span>
                    </div>
                    <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "4px" }}>
                      <div style={{ height: "28px", background: "#E0F2FE", borderRadius: "4px" }} />
                      <div style={{ height: "28px", background: "#FCE7F3", borderRadius: "4px" }} />
                      <div style={{ height: "28px", background: "#FEF3C7", borderRadius: "4px" }} />
                    </div>
                  </div>
                </div>
              </div>
              <div className="yx-pcard-caption" style={{ padding: "10px 16px" }}>
                <div className="yx-pcard-name" style={{ fontSize: "13px" }}>Design System</div>
                <div className="yx-pcard-tags" style={{ fontSize: "11px" }}>Component Tokens · Grid Matrix</div>
              </div>
            </div>

            {/* Bottom Card: Pastel Violet & Peach Gradient */}
            <div
              className="yx-pcard bg-pastel-purple"
              style={{ minHeight: "210px" }}
              onClick={() => onSelectProject("nep-2020")}
              onMouseEnter={() => setHoveredProject({ key: "nep-2020", label: "NEP 2020 Portal" })}
              onMouseLeave={() => setHoveredProject(null)}
            >
              <div className="yx-pcard-media">
                <div
                  style={{
                    width: "100%",
                    maxWidth: "260px",
                    background: "#09090b",
                    borderRadius: "12px",
                    padding: "8px",
                    boxShadow: "0 10px 25px rgba(0,0,0,0.2)"
                  }}
                >
                  <img
                    src={PROJECTS["nep-2020"]?.cover || "/src/assets/hero.png"}
                    alt="NEP 2020 Portal"
                    style={{ width: "100%", height: "90px", objectFit: "cover", borderRadius: "6px" }}
                  />
                </div>
              </div>
              <div className="yx-pcard-caption" style={{ padding: "10px 16px" }}>
                <div className="yx-pcard-name" style={{ fontSize: "13px" }}>NEP 2020 Portal</div>
                <div className="yx-pcard-tags" style={{ fontSize: "11px" }}>Education Framework · Live Architecture</div>
              </div>
            </div>
          </div>

          {/* Card 4: Tall iPhone Mockup with Orange Titanium Bezel (span 3) */}
          <div
            className="yx-pcard yx-pb-tall"
            onClick={() => onSelectProject("behaviour-decode")}
            onMouseEnter={() =>
              setHoveredProject({ key: "behaviour-decode", label: "Behaviour Decode" })
            }
            onMouseLeave={() => setHoveredProject(null)}
          >
            <div className="yx-pcard-media" style={{ background: "linear-gradient(180deg, #18181b 0%, #09090b 100%)" }}>
              {/* Phone Mockup Frame with Orange Titanium Bezel */}
              <div className="phone-mockup-frame">
                {/* Dynamic Island */}
                <div
                  style={{
                    position: "absolute",
                    top: "8px",
                    left: "50%",
                    transform: "translateX(-50%)",
                    width: "74px",
                    height: "18px",
                    background: "#000000",
                    borderRadius: "12px",
                    zIndex: 10
                  }}
                />

                {/* Status Bar */}
                <div
                  style={{
                    padding: "8px 16px 4px",
                    display: "flex",
                    justifyContent: "space-between",
                    fontSize: "10px",
                    fontWeight: 600,
                    color: "#FFFFFF",
                    zIndex: 5
                  }}
                >
                  <span>13:13</span>
                  <div style={{ display: "flex", gap: "4px" }}>
                    <span>5G</span>
                    <span>100%</span>
                  </div>
                </div>

                {/* App Content */}
                <div
                  style={{
                    flex: 1,
                    background: "#0F0F12",
                    display: "flex",
                    flexDirection: "column",
                    padding: "8px",
                    overflow: "hidden"
                  }}
                >
                  {/* Search Bar */}
                  <div
                    style={{
                      background: "rgba(255,255,255,0.1)",
                      borderRadius: "8px",
                      padding: "4px 8px",
                      fontSize: "10px",
                      color: "#A1A1AA",
                      display: "flex",
                      alignItems: "center",
                      gap: "6px",
                      marginBottom: "8px"
                    }}
                  >
                    <span>🔍</span> Search Topics
                  </div>

                  {/* Video Genres */}
                  <div style={{ fontSize: "10px", fontWeight: 700, color: "#FFFFFF", marginBottom: "4px" }}>
                    Behavior Genres
                  </div>
                  <div style={{ display: "flex", gap: "4px", marginBottom: "8px" }}>
                    <span style={{ fontSize: "9px", background: "rgba(255,255,255,0.15)", padding: "2px 6px", borderRadius: "4px" }}>
                      Snooze Bias
                    </span>
                    <span style={{ fontSize: "9px", background: "rgba(255,255,255,0.15)", padding: "2px 6px", borderRadius: "4px" }}>
                      Friction
                    </span>
                  </div>

                  {/* Featured Mobile Card */}
                  <div style={{ flex: 1, position: "relative", borderRadius: "8px", overflow: "hidden" }}>
                    <img
                      src={PROJECTS["behaviour-decode"]?.cover || "/src/assets/hero.png"}
                      alt="Behaviour Decode"
                      style={{ width: "100%", height: "100%", objectFit: "cover" }}
                    />
                    <div
                      style={{
                        position: "absolute",
                        bottom: "6px",
                        left: "6px",
                        right: "6px",
                        background: "rgba(0,0,0,0.7)",
                        backdropFilter: "blur(6px)",
                        padding: "4px 6px",
                        borderRadius: "6px",
                        fontSize: "9px",
                        color: "#FFF"
                      }}
                    >
                      Why Do We Snooze?
                    </div>
                  </div>
                </div>

                {/* Mobile Bottom Navigation */}
                <div
                  style={{
                    height: "36px",
                    background: "#000000",
                    borderTop: "1px solid rgba(255,255,255,0.1)",
                    display: "flex",
                    justifyContent: "space-around",
                    alignItems: "center",
                    fontSize: "8px",
                    color: "#A1A1AA"
                  }}
                >
                  <span>Home</span>
                  <span style={{ color: "#FF5500", fontWeight: 700 }}>Discover</span>
                  <span style={{ fontSize: "14px", color: "#FFF" }}>+</span>
                  <span>Inbox</span>
                  <span>Profile</span>
                </div>
              </div>
            </div>

            <div className="yx-pcard-caption">
              <div className="yx-pcard-name">Behaviour Decode: Snooze Study</div>
              <div className="yx-pcard-tags">Cognitive Inquiries · Friction Points · Mobile UX</div>
            </div>
          </div>
        </div>
      ) : (
        /* Interactive Wheel Mode */
        <div style={{ padding: "40px 0", textAlign: "center" }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: "24px",
              minHeight: "420px"
            }}
          >
            <button
              type="button"
              onClick={prevWheel}
              style={{
                width: "48px",
                height: "48px",
                borderRadius: "50%",
                background: "var(--color-bg-card)",
                border: "1px solid var(--color-border-default)",
                color: "var(--color-text-primary)",
                fontSize: "18px"
              }}
              aria-label="Previous Project"
            >
              ←
            </button>

            {/* Focused Project Wheel Card */}
            <div
              className="yx-pcard"
              style={{
                width: "min(600px, 80vw)",
                minHeight: "380px",
                transform: "scale(1.04)",
                transition: "all 0.3s ease"
              }}
              onClick={() => onSelectProject(projectKeys[wheelIndex])}
            >
              <div className="yx-pcard-media" style={{ height: "260px" }}>
                <img
                  src={PROJECTS[projectKeys[wheelIndex]]?.cover}
                  alt={PROJECTS[projectKeys[wheelIndex]]?.title}
                  style={{ width: "100%", height: "100%", objectFit: "cover", borderRadius: "12px" }}
                />
              </div>
              <div className="yx-pcard-caption" style={{ textAlign: "left" }}>
                <div className="yx-pcard-name" style={{ fontSize: "18px" }}>
                  {PROJECTS[projectKeys[wheelIndex]]?.title}
                </div>
                <div className="yx-pcard-tags" style={{ fontSize: "13px", marginTop: "4px" }}>
                  {PROJECTS[projectKeys[wheelIndex]]?.sub}
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={nextWheel}
              style={{
                width: "48px",
                height: "48px",
                borderRadius: "50%",
                background: "var(--color-bg-card)",
                border: "1px solid var(--color-border-default)",
                color: "var(--color-text-primary)",
                fontSize: "18px"
              }}
              aria-label="Next Project"
            >
              →
            </button>
          </div>

          <div style={{ marginTop: "16px", color: "var(--color-text-muted)", fontSize: "13px" }}>
            Project {wheelIndex + 1} of {projectKeys.length} · Click card to view full interactive case study
          </div>
        </div>
      )}
    </div>
  );
}
