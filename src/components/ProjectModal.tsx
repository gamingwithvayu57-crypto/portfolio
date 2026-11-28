import { useState } from "react";
import { PROJECTS, ORDER, FILE_MAP } from "../data/projectsData";

interface ProjectModalProps {
  projectKey: string;
  onClose: () => void;
  onNavigate: (key: string) => void;
  onOpenLightbox: (images: [string, string][], index: number) => void;
}

export function ProjectModal({ projectKey, onClose, onNavigate, onOpenLightbox }: ProjectModalProps) {
  const P = PROJECTS[projectKey];
  const idx = ORDER.findIndex(o => o.k === projectKey);
  const total = ORDER.length;
  const prevOrder = ORDER[(idx + total - 1) % total];
  const nextOrder = ORDER[(idx + 1) % total];

  const [snoozeCount, setSnoozeCount] = useState<number>(0);
  const [alarmMinOffset, setAlarmMinOffset] = useState<number>(0);

  if (!P) return null;

  const fileName = FILE_MAP[projectKey] || "CASE_STUDY.PDF";

  // Snooze simulation helper
  const baseHour = 6;
  const totalMinutes = alarmMinOffset;
  const displayHour = baseHour + Math.floor(totalMinutes / 60);
  const displayMins = (totalMinutes % 60).toString().padStart(2, "0");
  const formattedTime = `0${displayHour}:${displayMins} AM`;

  const getSnoozeState = (count: number) => {
    if (count === 0) {
      return {
        pill: "01 / INITIAL ALARM",
        text: "The alarm rings at 06:00 AM. Intended goal: Rise for morning commitments. Action available: Snooze vs. Get up."
      };
    }
    if (count === 1) {
      return {
        pill: "02 / SNOOZE 1 · WORKAROUND BEGUN",
        text: "First snooze tapped (+5 min). User returns to rest. Immediate physical discomfort of rising is temporarily mitigated."
      };
    }
    if (count === 2) {
      return {
        pill: "03 / SNOOZE 2 · COGNITIVE CONFLICT",
        text: "Alarm triggers again. Visible gap between intended schedule (06:00) and actual physical action. Coping safety net maintained."
      };
    }
    return {
      pill: `0${Math.min(count + 1, 9)} / SNOOZE ${count} · HABITUAL LOOP`,
      text: "The cycle has repeated multiple times. Final wake-up occurs significantly later than intended, confirming the snooze loop."
    };
  };

  // Check if live link exists in meta
  const liveUrlItem = P.meta.find(([k]) => /live|experience|website/i.test(k));
  const liveUrl = liveUrlItem ? liveUrlItem[1] : null;

  return (
    <div
      className="yx-modal-overlay"
      role="dialog"
      aria-modal="true"
      aria-label={P.title}
      onClick={e => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="yx-modal-window">
        {/* Topbar Navigation */}
        <div className="yx-modal-topbar">
          <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
            <span className="yx-modal-top-title">
              LEVEL 0{idx + 1} OF 0{total} · {fileName}
            </span>
          </div>

          <div className="yx-modal-nav-group">
            <button
              type="button"
              className="yx-btn-view"
              onClick={() => onNavigate(prevOrder.k)}
              aria-label="Previous Project"
              style={{ fontSize: "12px", fontFamily: "var(--font-mono)" }}
            >
              ◄ PREV
            </button>
            <button
              type="button"
              className="yx-btn-view"
              onClick={() => onNavigate(nextOrder.k)}
              aria-label="Next Project"
              style={{ fontSize: "12px", fontFamily: "var(--font-mono)" }}
            >
              NEXT ►
            </button>
            <button
              type="button"
              className="yx-modal-close-btn"
              onClick={onClose}
              aria-label="Close Case Study"
            >
              ✕
            </button>
          </div>
        </div>

        {/* Modal Scroll Body */}
        <div className="yx-modal-body">
          {/* Header */}
          <div className="yx-modal-hero">
            <span className="yx-modal-kicker">{P.kicker}</span>
            <h1 className="yx-modal-h1">{P.title}</h1>
            {P.sub && <p className="yx-modal-lead">{P.sub}</p>}

            {/* Live Experience Banner */}
            {liveUrl && (
              <div
                style={{
                  marginTop: "8px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  padding: "14px 20px",
                  backgroundColor: "var(--color-bg-secondary)",
                  borderRadius: "var(--radius-md)",
                  border: "1px solid var(--color-border-default)",
                  flexWrap: "wrap",
                  gap: "12px"
                }}
              >
                <div>
                  <span style={{ fontFamily: "var(--font-mono)", fontSize: "10px", color: "var(--color-text-muted)", textTransform: "uppercase" }}>
                    LIVE INTERACTIVE EXPERIENCE
                  </span>
                  <p style={{ fontSize: "14px", fontWeight: 600, color: "var(--color-text-primary)" }}>
                    Try the deployed research tool live
                  </p>
                </div>
                <a
                  href={liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="yx-btn-view"
                  style={{
                    backgroundColor: "var(--color-bg-inverse)",
                    color: "var(--color-text-inverse)",
                    padding: "8px 18px",
                    borderRadius: "var(--radius-full)"
                  }}
                >
                  OPEN LIVE EXPERIENCE ↗
                </a>
              </div>
            )}
          </div>

          {/* Metadata Grid */}
          <dl className="yx-meta-grid">
            {P.meta.map(([dt, dd]) => (
              <div key={dt} className="yx-meta-cell">
                <dt>{dt}</dt>
                <dd>
                  {dd.startsWith("http") ? (
                    <a href={dd} target="_blank" rel="noopener noreferrer">
                      {dd.replace(/^https?:\/\//, "")} ↗
                    </a>
                  ) : (
                    dd
                  )}
                </dd>
              </div>
            ))}
          </dl>

          {/* Case Study Sections */}
          {P.sections &&
            P.sections.map((s, sIdx) => (
              <section key={sIdx} className="yx-case-section">
                <h3>{s.h}</h3>
                <div
                  className="yx-case-html"
                  dangerouslySetInnerHTML={{ __html: s.html }}
                />

                {/* Interactive Snooze simulation widget for Behaviour Decode */}
                {projectKey === "behaviour-decode" && sIdx === 1 && (
                  <div
                    style={{
                      margin: "20px 0",
                      padding: "24px",
                      backgroundColor: "var(--color-bg-secondary)",
                      borderRadius: "var(--radius-lg)",
                      border: "1px solid var(--color-border-strong)",
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "center",
                      gap: "16px",
                      textAlign: "center"
                    }}
                  >
                    <span style={{ fontFamily: "var(--font-mono)", fontSize: "11px", letterSpacing: "0.08em", color: "var(--color-text-muted)" }}>
                      INTERACTIVE BEHAVIORAL SIMULATOR
                    </span>
                    <div
                      style={{
                        fontFamily: "var(--font-display)",
                        fontSize: "clamp(36px, 6vw, 56px)",
                        fontWeight: 900,
                        lineHeight: 1,
                        color: "var(--color-text-primary)"
                      }}
                    >
                      {formattedTime}
                    </div>
                    <div style={{ fontSize: "13px", color: "var(--color-text-secondary)" }}>
                      {snoozeCount === 0
                        ? "● ALARM RINGING (SCHEDULED 06:00 AM)"
                        : `● SNOOZED × ${snoozeCount} (+${totalMinutes} MIN DELAY)`}
                    </div>

                    <button
                      type="button"
                      style={{
                        backgroundColor: "var(--color-bg-inverse)",
                        color: "var(--color-text-inverse)",
                        padding: "12px 28px",
                        borderRadius: "var(--radius-full)",
                        fontWeight: 600,
                        fontSize: "14px",
                        boxShadow: "0 4px 14px rgba(0,0,0,0.15)",
                        transition: "transform 0.1s"
                      }}
                      onClick={() => {
                        setSnoozeCount(c => c + 1);
                        setAlarmMinOffset(m => m + 5);
                      }}
                    >
                      TAP SNOOZE (+5 MIN)
                    </button>

                    <div
                      style={{
                        padding: "14px 18px",
                        backgroundColor: "var(--color-bg-card)",
                        borderRadius: "var(--radius-md)",
                        border: "1px solid var(--color-border-default)",
                        maxWidth: "600px",
                        textAlign: "left"
                      }}
                    >
                      <span
                        style={{
                          fontFamily: "var(--font-mono)",
                          fontSize: "10.5px",
                          fontWeight: 600,
                          color: "var(--color-accent-blue)"
                        }}
                      >
                        {getSnoozeState(snoozeCount).pill}
                      </span>
                      <p style={{ fontSize: "13.5px", color: "var(--color-text-secondary)", marginTop: "4px" }}>
                        {getSnoozeState(snoozeCount).text}
                      </p>
                    </div>

                    {snoozeCount > 0 && (
                      <button
                        type="button"
                        onClick={() => {
                          setSnoozeCount(0);
                          setAlarmMinOffset(0);
                        }}
                        style={{ fontSize: "12px", color: "var(--color-text-muted)", textDecoration: "underline" }}
                      >
                        Reset Alarm to 06:00 AM
                      </button>
                    )}
                  </div>
                )}

                {/* Section Images with Lightbox Zoom */}
                {s.imgs && (
                  <div style={{ display: "flex", flexDirection: "column", gap: "12px", marginTop: "12px" }}>
                    {s.imgs.map(([src, caption], iIdx) => (
                      <figure
                        key={iIdx}
                        style={{ cursor: "zoom-in" }}
                        onClick={() => onOpenLightbox([[src, caption]], 0)}
                      >
                        <img
                          src={src}
                          alt={caption}
                          style={{
                            width: "100%",
                            maxHeight: "560px",
                            objectFit: "contain",
                            backgroundColor: "var(--color-bg-secondary)",
                            borderRadius: "var(--radius-md)",
                            border: "1px solid var(--color-border-default)"
                          }}
                        />
                        <figcaption
                          style={{
                            fontFamily: "var(--font-mono)",
                            fontSize: "11.5px",
                            color: "var(--color-text-muted)",
                            marginTop: "8px",
                            textAlign: "center"
                          }}
                        >
                          {caption}
                        </figcaption>
                      </figure>
                    ))}
                  </div>
                )}

                {/* Section Color Swatches */}
                {s.swatches && (
                  <div>
                    <span
                      style={{
                        fontFamily: "var(--font-mono)",
                        fontSize: "11px",
                        letterSpacing: "0.08em",
                        color: "var(--color-text-muted)",
                        textTransform: "uppercase"
                      }}
                    >
                      SYSTEM PALETTE SPECIFICATION
                    </span>
                    <div className="yx-swatches-grid">
                      {s.swatches.map(([hex, name, desc]) => (
                        <div key={hex} className="yx-swatch-card">
                          <div className="yx-swatch-color" style={{ backgroundColor: hex }} />
                          <div className="yx-swatch-meta">
                            <b>{name}</b>
                            <span>{hex}</span>
                          </div>
                          <p style={{ fontSize: "11.5px", color: "var(--color-text-muted)", lineHeight: 1.4 }}>
                            {desc}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </section>
            ))}

          {/* Footer Navigation */}
          <div
            style={{
              paddingTop: "24px",
              borderTop: "1px solid var(--color-border-default)",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              flexWrap: "wrap",
              gap: "12px"
            }}
          >
            <button
              type="button"
              className="yx-btn-view"
              onClick={() => onNavigate(prevOrder.k)}
            >
              ◄ Previous: {prevOrder.n}
            </button>
            <button
              type="button"
              className="yx-btn-view"
              onClick={() => onNavigate(nextOrder.k)}
            >
              Next: {nextOrder.n} ►
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
