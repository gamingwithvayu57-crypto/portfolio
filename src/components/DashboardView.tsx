import { ORDER, PROJECTS } from "../data/projectsData";

interface DashboardViewProps {
  onSelectProject: (key: string) => void;
  onOpenProjectsTab: () => void;
  onOpenAbout: () => void;
  onCopyEmail: () => void;
}

export function DashboardView({
  onSelectProject,
  onOpenProjectsTab,
  onOpenAbout,
  onCopyEmail
}: DashboardViewProps) {
  const skills = [
    { name: "UX Research & Behavioral Inquiries", pct: "95%" },
    { name: "Information Architecture & Flow Systems", pct: "92%" },
    { name: "Interactive Prototyping & Figma", pct: "90%" },
    { name: "Empathy & Journey Mapping", pct: "88%" },
    { name: "Design Systems & Component Design", pct: "85%" }
  ];

  const tags = [
    "UX Research",
    "Behavioral Observation",
    "Cognitive Mapping",
    "Information Design",
    "Figma Prototyping",
    "Design Systems",
    "Interactive UX"
  ];

  const certs = [
    "IBM Enterprise Design Thinking Practitioner",
    "What Is Generative AI? (Foundational)",
    "Leadership Communication in the Flow of Work",
    "Graphic Design Essentials"
  ];

  return (
    <div className="yx-main">
      {/* Hero Namebox Component (Yi Xiang Signature Doto Headline) */}
      <section className="yx-namebox" aria-label="Hero Introduction">
        <div className="yx-namebox-top">
          <span className="yx-dossier-pill">B.Des UI/UX Portfolio</span>
          <span className="yx-dossier-pill">Dehradun · India</span>
        </div>

        <div className="yx-namebox-center">
          <h2 className="yx-doto-hero-title">SHIVAM SINGH</h2>
          <p className="yx-hero-sub">
            Translating user psychology, cognitive friction &amp; behavioral inquiry into high-clarity interface systems.
          </p>
        </div>

        <div className="yx-namebox-bottom">
          <div className="yx-tags-row">
            {tags.map(tag => (
              <span key={tag} className="yx-tag">
                {tag}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Bento Dashboard Grid */}
      <section className="yx-bento-grid" aria-label="Overview Bento">
        {/* Card 1: Current Focus */}
        <div className="yx-card yx-col-7">
          <div className="yx-card-header">
            <span className="yx-card-label">CURRENT FOCUS</span>
            <span className="yx-meta-label">2025 – 2029</span>
          </div>
          <h3 className="yx-card-title">2nd Year B.Des UI/UX Student</h3>
          <p className="yx-card-desc">
            Studying at <b>Graphic Era Deemed to be University, Dehradun</b>. My interest began with interface design
            and evolved into understanding why people struggle with digital products, how they navigate cognitive
            overload, and how empirical research informs cleaner, more human design decisions.
          </p>
          <div style={{ marginTop: "20px", display: "flex", gap: "8px", flexWrap: "wrap" }}>
            <span className="yx-dossier-pill" style={{ fontSize: "10.5px" }}>Graphic Era University</span>
            <span className="yx-dossier-pill" style={{ fontSize: "10.5px" }}>B.Des (UI/UX)</span>
            <span className="yx-dossier-pill" style={{ fontSize: "10.5px" }}>Dehradun, India</span>
          </div>
        </div>

        {/* Card 2: Core Disciplines & Radar Matrix */}
        <div className="yx-card yx-col-5">
          <div className="yx-card-header">
            <span className="yx-card-label">CORE DISCIPLINES</span>
            <span className="yx-meta-label">COMPETENCIES</span>
          </div>
          <div className="yx-radar-container">
            {skills.map(s => (
              <div key={s.name} className="yx-skill-row">
                <div className="yx-skill-info">
                  <span style={{ color: "var(--color-text-secondary)" }}>{s.name}</span>
                  <span style={{ fontFamily: "var(--font-mono)", color: "var(--color-text-muted)" }}>{s.pct}</span>
                </div>
                <div className="yx-skill-bar">
                  <div className="yx-skill-fill" style={{ width: s.pct }} />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Card 3: Featured Projects Spotlight */}
        <div className="yx-card yx-col-12">
          <div className="yx-card-header">
            <span className="yx-card-label">FEATURED WORKS ({ORDER.length})</span>
            <button
              type="button"
              className="yx-btn-view"
              onClick={onOpenProjectsTab}
              style={{ fontSize: "12px", fontFamily: "var(--font-mono)" }}
            >
              VIEW ALL PROJECTS ↗
            </button>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
              gap: "18px"
            }}
          >
            {ORDER.map((item, idx) => {
              const p = PROJECTS[item.k];
              return (
                <div
                  key={item.k}
                  className="yx-card"
                  style={{
                    backgroundColor: "var(--color-bg-secondary)",
                    cursor: "pointer",
                    padding: "20px",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                    minHeight: "220px"
                  }}
                  onClick={() => onSelectProject(item.k)}
                >
                  <div>
                    <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "12px" }}>
                      <span className="yx-badge-level" style={{ fontSize: "10px" }}>
                        0{idx + 1}
                      </span>
                      <span className="yx-badge-cat" style={{ fontSize: "10px" }}>
                        {item.d}
                      </span>
                    </div>
                    <h4 style={{ fontSize: "18px", fontWeight: 700, lineHeight: 1.25, marginBottom: "8px" }}>
                      {item.n}
                    </h4>
                    <p style={{ fontSize: "13px", color: "var(--color-text-secondary)", lineHeight: 1.5 }}>
                      {p?.sub?.slice(0, 110)}...
                    </p>
                  </div>
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      marginTop: "16px",
                      paddingTop: "12px",
                      borderTop: "1px solid var(--color-border-default)"
                    }}
                  >
                    <span style={{ fontFamily: "var(--font-mono)", fontSize: "11px", color: "var(--color-text-muted)" }}>
                      EXPLORE CASE STUDY
                    </span>
                    <span style={{ fontSize: "14px" }}>↗</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Card 4: Design Philosophy */}
        <div className="yx-card yx-col-6">
          <div className="yx-card-header">
            <span className="yx-card-label">DESIGN PHILOSOPHY</span>
          </div>
          <p className="yx-quote-text">
            “Design is not just what it looks like on a canvas; it is understanding where users struggle, why they seek
            workarounds, and designing systems that feel effortless.”
          </p>
          <p
            style={{
              fontFamily: "var(--font-mono)",
              fontSize: "11px",
              color: "var(--color-text-muted)",
              marginTop: "16px",
              textTransform: "uppercase"
            }}
          >
            — Shivam Singh · User-Centered Inquiries
          </p>
        </div>

        {/* Card 5: Certifications & Recognition */}
        <div className="yx-card yx-col-6">
          <div className="yx-card-header">
            <span className="yx-card-label">CERTIFICATIONS &amp; CREDENTIALS</span>
            <span className="yx-meta-label">4 ISSUED</span>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
            {certs.map((c, i) => (
              <div
                key={c}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "12px",
                  padding: "10px 14px",
                  backgroundColor: "var(--color-bg-secondary)",
                  borderRadius: "var(--radius-sm)",
                  border: "1px solid var(--color-border-default)",
                  fontSize: "13px",
                  fontWeight: 500
                }}
              >
                <span style={{ fontFamily: "var(--font-mono)", color: "var(--color-text-muted)", fontSize: "11px" }}>
                  0{i + 1}
                </span>
                <span>{c}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Card 6: Inquiries & Collaboration */}
        <div className="yx-card yx-col-12" style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "20px" }}>
          <div>
            <span className="yx-card-label">COLLABORATION &amp; INQUIRIES</span>
            <h3 style={{ fontSize: "24px", fontWeight: 700, marginTop: "4px" }}>
              Interested in collaborating or discussing UX opportunities?
            </h3>
            <p style={{ fontSize: "14px", color: "var(--color-text-secondary)", marginTop: "4px" }}>
              Open to UX Research, Interface Design internships, and academic collaborations.
            </p>
          </div>
          <div style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}>
            <button
              type="button"
              onClick={onCopyEmail}
              className="yx-btn-view"
              style={{
                backgroundColor: "var(--color-bg-inverse)",
                color: "var(--color-text-inverse)",
                padding: "10px 22px",
                borderRadius: "var(--radius-full)"
              }}
            >
              COPY EMAIL ↗
            </button>
            <button
              type="button"
              onClick={onOpenAbout}
              className="yx-btn-view"
              style={{
                border: "1px solid var(--color-border-strong)",
                padding: "10px 22px",
                borderRadius: "var(--radius-full)"
              }}
            >
              ABOUT DOSSIER ↗
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
