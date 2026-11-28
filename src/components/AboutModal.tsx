interface AboutModalProps {
  onClose: () => void;
  onOpenLightbox: (images: [string, string][], index: number) => void;
  onCopyEmail: () => void;
}

export function AboutModal({ onClose, onOpenLightbox, onCopyEmail }: AboutModalProps) {
  const experiences = [
    {
      period: "Aug 2025 – Present",
      title: "B.Des UI/UX Design Student",
      org: "Graphic Era Deemed to be University, Dehradun",
      points: [
        "Specializing in human-computer interaction, user-centered inquiries, and UX research methodologies.",
        "Developing end-to-end user flows, wireframes, and high-fidelity interactive prototypes in Figma.",
        "Connecting user cognitive friction points with empirical design decisions."
      ]
    },
    {
      period: "2025 – 2026",
      title: "Lead UX Researcher & Author",
      org: "Student Learning Beyond Lectures (Academic Inquiry)",
      points: [
        "Investigated why university students attend classroom lectures yet turn to YouTube for subject clarity.",
        "Formulated qualitative user interview frameworks, empathy maps, and comprehension journey flows.",
        "Translated behavioral research into design recommendations for modular asynchronous learning tools."
      ]
    },
    {
      period: "2025 – 2026",
      title: "Information Designer & Author",
      org: "India National Education Policy 2020 (NEP 2020)",
      points: [
        "Synthesized 66 pages and 27 chapters of national policy into accessible digital stakeholder pathways.",
        "Created the 5+3+3+4 pedagogical structure simulator and 6-stop student progression journey.",
        "Designed and deployed the live interactive portal at new-education-policy-2020.vercel.app."
      ]
    }
  ];

  const certs = [
    "Enterprise Design Thinking Practitioner — IBM",
    "What Is Generative AI? (Foundational Knowledge)",
    "Leadership Communication in the Flow of Work",
    "Graphic Design Essentials"
  ];

  return (
    <div
      className="yx-modal-overlay"
      role="dialog"
      aria-modal="true"
      aria-label="About Shivam Singh"
      onClick={e => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="yx-modal-window">
        {/* Topbar */}
        <div className="yx-modal-topbar">
          <span className="yx-modal-top-title">DOSSIER // SHIVAM_SINGH.BIO</span>
          <button
            type="button"
            className="yx-modal-close-btn"
            onClick={onClose}
            aria-label="Close About"
          >
            ✕
          </button>
        </div>

        {/* Body */}
        <div className="yx-modal-body">
          <div style={{ display: "grid", gridTemplateColumns: "140px minmax(0, 1fr)", gap: "28px", alignItems: "center" }}>
            <figure
              style={{
                width: "140px",
                height: "140px",
                borderRadius: "var(--radius-xl)",
                overflow: "hidden",
                border: "2px solid var(--color-border-strong)",
                cursor: "zoom-in"
              }}
              onClick={() => onOpenLightbox([["/images/avatar.jpg", "Shivam Singh · UI/UX Design Student"]], 0)}
            >
              <img
                src="/images/avatar.jpg"
                alt="Shivam Singh"
                style={{ width: "100%", height: "100%", objectFit: "cover" }}
              />
            </figure>

            <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
              <span className="yx-modal-kicker">UI/UX DESIGN STUDENT · UX RESEARCHER</span>
              <h2 style={{ fontSize: "32px", fontWeight: 800, letterSpacing: "-0.03em", lineHeight: 1.1 }}>
                Shivam Singh
              </h2>
              <p style={{ fontSize: "15px", color: "var(--color-text-secondary)" }}>
                Graphic Era Deemed to be University · Dehradun, Uttarakhand, India
              </p>
              <div style={{ display: "flex", gap: "10px", marginTop: "6px", flexWrap: "wrap" }}>
                <button
                  type="button"
                  onClick={onCopyEmail}
                  className="yx-btn-view"
                  style={{
                    fontSize: "12px",
                    fontFamily: "var(--font-mono)",
                    backgroundColor: "var(--color-bg-secondary)",
                    padding: "6px 14px",
                    borderRadius: "var(--radius-full)"
                  }}
                >
                  COPY EMAIL ↗
                </button>
                <a
                  href="https://www.linkedin.com/in/shivam-singh-uxdesigner"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="yx-btn-view"
                  style={{
                    fontSize: "12px",
                    fontFamily: "var(--font-mono)",
                    backgroundColor: "var(--color-bg-secondary)",
                    padding: "6px 14px",
                    borderRadius: "var(--radius-full)"
                  }}
                >
                  LINKEDIN ↗
                </a>
                <a
                  href="https://github.com/gamingwithvayu57-crypto"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="yx-btn-view"
                  style={{
                    fontSize: "12px",
                    fontFamily: "var(--font-mono)",
                    backgroundColor: "var(--color-bg-secondary)",
                    padding: "6px 14px",
                    borderRadius: "var(--radius-full)"
                  }}
                >
                  GITHUB ↗
                </a>
              </div>
            </div>
          </div>

          {/* Bio text */}
          <div className="yx-case-section">
            <h3>Philosophy &amp; Inquiry</h3>
            <p className="yx-quote-text" style={{ fontSize: "22px" }}>
              “How do we make digital products easier to understand and easier to use?”
            </p>
            <p style={{ fontSize: "15px", lineHeight: 1.7, color: "var(--color-text-secondary)" }}>
              My interest in UX started with interface design, but it quickly grew into something bigger: understanding
              why users struggle, how they behave under confusion, and how structured research directly informs cleaner
              product decisions.
            </p>
          </div>

          {/* Experience timeline */}
          <div className="yx-case-section">
            <h3>Education &amp; Academic Inquiries</h3>
            <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
              {experiences.map((exp, i) => (
                <div
                  key={i}
                  style={{
                    padding: "18px 22px",
                    backgroundColor: "var(--color-bg-secondary)",
                    borderRadius: "var(--radius-lg)",
                    border: "1px solid var(--color-border-default)",
                    display: "flex",
                    flexDirection: "column",
                    gap: "6px"
                  }}
                >
                  <div style={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: "4px" }}>
                    <span style={{ fontSize: "16px", fontWeight: 700, color: "var(--color-text-primary)" }}>
                      {exp.title}
                    </span>
                    <span style={{ fontFamily: "var(--font-mono)", fontSize: "11px", color: "var(--color-text-muted)" }}>
                      {exp.period}
                    </span>
                  </div>
                  <span style={{ fontSize: "13.5px", color: "var(--color-accent-blue)", fontWeight: 500 }}>
                    {exp.org}
                  </span>
                  <ul style={{ paddingLeft: "18px", marginTop: "8px", fontSize: "13.5px", color: "var(--color-text-secondary)", lineHeight: 1.6 }}>
                    {exp.points.map((pt, pIdx) => (
                      <li key={pIdx}>{pt}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* Certifications */}
          <div className="yx-case-section">
            <h3>Certifications &amp; Credentials</h3>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: "10px" }}>
              {certs.map((c, i) => (
                <div
                  key={i}
                  style={{
                    padding: "12px 16px",
                    backgroundColor: "var(--color-bg-secondary)",
                    borderRadius: "var(--radius-md)",
                    border: "1px solid var(--color-border-default)",
                    fontSize: "13px",
                    fontWeight: 500
                  }}
                >
                  <span style={{ fontFamily: "var(--font-mono)", fontSize: "10.5px", color: "var(--color-text-muted)", display: "block", marginBottom: "4px" }}>
                    CREDENTIAL 0{i + 1}
                  </span>
                  {c}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
