import { ORDER, PROJECTS } from "../data/projectsData";

interface ProjectsViewProps {
  onSelectProject: (key: string) => void;
}

export function ProjectsView({ onSelectProject }: ProjectsViewProps) {
  // Watermark text for the iconic Doto display overlay
  const watermarkMap: Record<string, string> = {
    "student-learning": "STUDENT LEARNING",
    "behaviour-decode": "BEHAVIOUR DECODE",
    "nep-2020": "NEP 2020"
  };

  return (
    <div className="yx-main">
      <header className="yx-section-header">
        <div>
          <h2 className="yx-section-title">Selected Works</h2>
          <p style={{ color: "var(--color-text-secondary)", fontSize: "15px", marginTop: "6px" }}>
            Academic UX Research, Behavioral Inquiries, and Interactive Information Design.
          </p>
        </div>
        <span className="yx-section-badge">({ORDER.length} PROJECTS)</span>
      </header>

      <div className="yx-project-list">
        {ORDER.map((item, idx) => {
          const p = PROJECTS[item.k];
          if (!p) return null;
          const watermark = watermarkMap[item.k] || item.n.toUpperCase();

          return (
            <article
              key={item.k}
              className="yx-project-card"
              onClick={() => onSelectProject(item.k)}
              role="button"
              tabIndex={0}
              onKeyDown={e => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  onSelectProject(item.k);
                }
              }}
              aria-label={`Open case study: ${p.title}`}
            >
              {/* Media Container with Doto Watermark */}
              <div className="yx-project-media">
                <img
                  src={p.cover}
                  alt={p.title}
                  className="yx-project-img"
                  loading="lazy"
                />
                <div className="yx-project-watermark">
                  <span className="yx-watermark-doto">{watermark}</span>
                </div>
              </div>

              {/* Content Panel */}
              <div className="yx-project-content">
                <div className="yx-project-top">
                  <div className="yx-project-meta-row">
                    <span className="yx-badge-level">LEVEL 0{idx + 1}</span>
                    <span className="yx-badge-cat">{item.d}</span>
                  </div>

                  <h3 className="yx-project-title">{p.title}</h3>
                  <p className="yx-project-sub">{p.sub}</p>
                </div>

                <div className="yx-project-bottom">
                  <div style={{ display: "flex", gap: "6px", flexWrap: "wrap" }}>
                    {p.tools.slice(0, 3).map(tool => (
                      <span
                        key={tool}
                        style={{
                          fontFamily: "var(--font-mono)",
                          fontSize: "10.5px",
                          textTransform: "uppercase",
                          color: "var(--color-text-muted)"
                        }}
                      >
                        #{tool}
                      </span>
                    ))}
                  </div>

                  <span className="yx-btn-view">
                    EXPLORE CASE STUDY <span>↗</span>
                  </span>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
