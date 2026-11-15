interface AboutModalProps {
  onClose: () => void;
  onOpenContact: () => void;
  onOpenLightbox: (images: [string, string][], index: number) => void;
}

export function AboutModal({ onClose, onOpenContact, onOpenLightbox }: AboutModalProps) {
  const exp = [
    [
      "Aug 2025 – Present",
      "B.Des UI/UX Design Student",
      "Graphic Era Deemed to be University, Dehradun",
      [
        "Foundational coursework in human-computer interaction, user-centered design, and UX research methodologies.",
        "Developing end-to-end user flows, wireframes, and high-fidelity interactive prototypes in Figma.",
        "Applying design thinking to identify cognitive friction points and simplify digital experiences."
      ]
    ],
    [
      "2025 – 2026",
      "Lead UX Researcher",
      "Student Learning Beyond Lectures (Academic Inquiry)",
      [
        "Investigated why university students attend classroom lectures yet turn to YouTube for subject clarity.",
        "Formulated qualitative user interview frameworks, empathy maps, and comprehension journey flows.",
        "Translated behavioral research into design recommendations for modular asynchronous learning tools."
      ]
    ],
    [
      "2024 – 2025",
      "Interface Design & Prototyping",
      "Self-Initiated & Collaborative UX Projects",
      [
        "Explored fintech loan flows, spatial wayfinding architecture, and design system component libraries.",
        "Built clickable prototypes testing micro-interactions, layout ergonomics, and visual hierarchy."
      ]
    ]
  ];

  const chips = (arr: string[]) =>
    arr.map(t => (
      <span key={t}>{t}</span>
    ));

  return (
    <div
      className="modal"
      role="dialog"
      aria-label="About Shivam Singh"
      onClick={e => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="mwin">
        <div className="tb">
          <span className="t">ABOUT_ME.TXT</span>
          <button className="x" onClick={onClose} aria-label="Close">
            X
          </button>
        </div>
        <div className="mbody">
          <div className="lvbar">
            <span>PLAYER 1</span>
            <span>B.DES UI/UX DESIGN STUDENT · DEHRADUN</span>
          </div>
          <div className="ab-hero">
            <figure
              className="ab-photo"
              onClick={() => onOpenLightbox([["/images/avatar.jpg", "Shivam Singh · UI/UX Design Student"]], 0)}
              style={{ cursor: "zoom-in" }}
            >
              <img
                src="/images/avatar.jpg"
                alt="Shivam Singh"
              />
            </figure>
            <div className="ab-intro">
              <p className="kick">B.DES UI/UX DESIGN STUDENT · UX RESEARCHER</p>
              <h1>Shivam Singh</h1>
              <p className="sub">
                I’m a 2nd year B.Des UI/UX Design student at Graphic Era Deemed to be University interested in one simple question:
                <b> How do we make digital products easier to understand and easier to use?</b> My interest in UX started with
                interface design, but it quickly grew into understanding why users struggle, how they behave, and how research
                can influence better design decisions.
              </p>
              <p className="sub" style={{ marginTop: "10px" }}>
                I’m currently building my skills across UX Research, User Flows, Wireframing, Prototyping, UI Design, Figma,
                Design Thinking, and Interaction Design. I enjoy solving real problems through research—connecting user problems,
                research insights, and clear product decisions.
              </p>
              <div className="stats">
                <div>
                  <b>4 YR</b>
                  <span>B.DES DEGREE</span>
                </div>
                <div>
                  <b>4</b>
                  <span>CERTIFICATIONS</span>
                </div>
                <div>
                  <b>100%</b>
                  <span>DEDICATED TO UX</span>
                </div>
              </div>
              <div className="ab-links">
                <a
                  className="pbtn"
                  href="https://www.linkedin.com/in/shivam-singh-uxdesigner"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  LINKEDIN ↗
                </a>
                <a
                  className="pbtn"
                  href="https://github.com/gamingwithvayu57-crypto"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  GITHUB ↗
                </a>
                <button className="pbtn" onClick={onOpenContact}>
                  SAY HI ►
                </button>
              </div>
            </div>
          </div>

          <div className="ab-grid">
            <section className="ab-main">
              <div className="cs-text" style={{ padding: 0 }}>
                <h3>Quest log · experience & research</h3>
              </div>
              <ol className="quest">
                {exp.map(([d, r, c, b], i) => (
                  <li key={i}>
                    <span className="qd">{d as string}</span>
                    <b>{r as string}</b>
                    <em>{c as string}</em>
                    <ul>
                      {(b as string[]).map((x, j) => (
                        <li key={j}>{x}</li>
                      ))}
                    </ul>
                  </li>
                ))}
              </ol>
            </section>
            <aside className="ab-side">
              <div className="cs-text" style={{ padding: 0 }}>
                <h3>Trophies & Certifications</h3>
              </div>
              <ul className="troph">
                <li>
                  <b>Enterprise Design Thinking Practitioner</b>
                  Certified by IBM Enterprise Design Thinking. Practical mastery of user-centered problem frames, empathy maps, and agile loops.
                </li>
                <li>
                  <b>What Is Generative AI?</b>
                  Understanding generative models, prompt engineering, and their application in accelerating design ideation.
                </li>
                <li>
                  <b>Leadership Communication in the Flow of Work</b>
                  Professional communication strategies for cross-functional design, product, and research collaboration.
                </li>
                <li>
                  <b>Graphic Design Essentials</b>
                  Core principles of visual hierarchy, composition, color theory, typography, and contrast.
                </li>
              </ul>
              <div className="cs-text" style={{ padding: "18px 0 0" }}>
                <h3>Save points · education</h3>
              </div>
              <ul className="exp">
                <li>
                  <span>Aug 2025 – May 2029</span>
                  <b>Bachelor of Design (UI/UX)</b>
                  Graphic Era Deemed to be University, Dehradun
                </li>
                <li>
                  <span>Apr 2013 – Mar 2025</span>
                  <b>10+2 Certificate · Senior School</b>
                  T.C.G. PUBLIC SCHOOL (Physics, Chemistry, Mathematics, English, Physical Education, Fine Arts)
                </li>
              </ul>
              <div className="cs-text" style={{ padding: "18px 0 0" }}>
                <h3>Contact</h3>
              </div>
              <ul className="contact">
                <li>
                  <span>EMAIL</span>
                  <code>officialshivamsingh.in@gmail.com</code>
                </li>
                <li>
                  <span>BASE</span>
                  <code>Dehradun, Uttarakhand, India</code>
                </li>
              </ul>
            </aside>
          </div>

          <div className="ab-grid ab-three">
            <section>
              <div className="cs-text" style={{ padding: 0 }}>
                <h3>Skills unlocked</h3>
              </div>
              <div className="tagz">
                {chips([
                  "UX Research",
                  "Journey Mapping",
                  "Empathy Mapping",
                  "User-Centered Design",
                  "User Flows",
                  "Wireframing",
                  "Prototyping",
                  "UI Design",
                  "Design Thinking",
                  "Interaction Design"
                ])}
              </div>
            </section>
            <section>
              <div className="cs-text" style={{ padding: 0 }}>
                <h3>Inventory · software</h3>
              </div>
              <div className="tagz">
                {chips([
                  "Figma",
                  "FigJam",
                  "Illustrator",
                  "Photoshop",
                  "Protopie",
                  "Miro",
                  "Notion",
                  "InDesign"
                ])}
              </div>
            </section>
            <section>
              <div className="cs-text" style={{ padding: 0 }}>
                <h3>Power-ups · AI tools</h3>
              </div>
              <div className="tagz">
                {chips(["Generative AI", "Midjourney", "ChatGPT", "Claude", "Gemini"])}
              </div>
            </section>
          </div>

          <div className="ab-grid ab-two">
            <section>
              <div className="cs-text" style={{ padding: 0 }}>
                <h3>Languages</h3>
              </div>
              <div className="tagz">{chips(["English", "Hindi"])}</div>
            </section>
            <section>
              <div className="cs-text" style={{ padding: 0 }}>
                <h3>Side quests</h3>
              </div>
              <div className="tagz">
                {chips([
                  "Fine Arts",
                  "Tech Exploration",
                  "Gaming",
                  "Digital Illustration",
                  "Product Dissections"
                ])}
              </div>
            </section>
          </div>

          <div className="mnext" style={{ justifyContent: "center" }}>
            <button className="pbtn pbtn-close" onClick={onClose} aria-label="Close window">
              ✕ CLOSE ABOUT ME
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
