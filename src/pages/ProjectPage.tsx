import React, { useEffect } from 'react';
import { portfolioData } from '../data/portfolio';
import { ArrowLeft, ArrowUpRight, BookOpen, HelpCircle, Lightbulb } from 'lucide-react';

interface ProjectPageProps {
  onNavigate: (path: string) => void;
}

export const ProjectPage: React.FC<ProjectPageProps> = ({ onNavigate }) => {
  const project = portfolioData.project;

  useEffect(() => {
    document.title = "Student Learning Research | Shivam Singh";
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleBack = (e: React.MouseEvent) => {
    e.preventDefault();
    onNavigate('/#work');
    setTimeout(() => {
      const el = document.getElementById('work');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }, 100);
  };

  const handleContact = (e: React.MouseEvent) => {
    e.preventDefault();
    const el = document.getElementById('contact');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <article className="project-page-container">
      {/* Top back navigation */}
      <div className="project-nav-bar">
        <a 
          href="/#work" 
          onClick={handleBack}
          className="back-link"
          aria-label="Return to selected work section"
        >
          <ArrowLeft size={16} />
          <span>[ BACK TO WORK ]</span>
        </a>
        <span className="project-category-tag">
          {project.category}
        </span>
      </div>

      {/* Main Project Header */}
      <header className="project-hero">
        <div className="hero-eyebrow">
          <span className="case-num">CASE STUDY {project.number}</span>
          <span className="divider-slash">/</span>
          <span className="academic-label">ACADEMIC RESEARCH INQUIRY</span>
        </div>
        <h1 className="project-main-heading">
          {project.title}
        </h1>
        <p className="project-summary-lead">
          {project.summary}
        </p>
      </header>

      {/* Hero Visual Cover */}
      <div className="project-cover-container">
        <img 
          src={project.coverImage} 
          alt="Visual conceptual cover for research on student learning beyond lectures"
          className="project-cover-img"
        />
      </div>

      {/* Structured Content Sections (Strictly verified facts from CONTENT.md) */}
      <div className="project-body-grid">
        {/* Left Column: Research Question & Context */}
        <div className="project-col-main">
          {/* Research Question */}
          <section className="case-section" aria-labelledby="question-heading">
            <div className="section-badge">
              <HelpCircle size={18} className="badge-icon" />
              <h2 id="question-heading" className="section-title">THE RESEARCH QUESTION</h2>
            </div>
            <div className="callout-box">
              <p className="callout-quote">
                "{project.researchQuestion}"
              </p>
            </div>
          </section>

          {/* Context */}
          <section className="case-section" aria-labelledby="context-heading">
            <div className="section-badge">
              <BookOpen size={18} className="badge-icon" />
              <h2 id="context-heading" className="section-title">PROJECT CONTEXT</h2>
            </div>
            <p className="body-copy">
              {project.context}
            </p>
          </section>

          {/* Why This Topic */}
          <section className="case-section" aria-labelledby="why-heading">
            <div className="section-badge">
              <Lightbulb size={18} className="badge-icon" />
              <h2 id="why-heading" className="section-title">WHY THIS TOPIC MATTERS</h2>
            </div>
            <p className="body-copy">
              {project.whyThisTopic}
            </p>
          </section>
        </div>

        {/* Right Column: Metadata Sidebar */}
        <aside className="project-col-aside" aria-label="Project Metadata">
          <div className="metadata-card">
            <h3 className="meta-card-title">PROJECT DETAILS</h3>
            
            <div className="meta-row">
              <span className="meta-label">RESEARCHER</span>
              <span className="meta-val">{portfolioData.identity.name}</span>
            </div>

            <div className="meta-row">
              <span className="meta-label">ROLE</span>
              <span className="meta-val">{portfolioData.identity.role}</span>
            </div>

            <div className="meta-row">
              <span className="meta-label">INSTITUTION</span>
              <span className="meta-val">{portfolioData.education[0].institution}</span>
            </div>

            <div className="meta-row">
              <span className="meta-label">CATEGORY</span>
              <span className="meta-val">{project.category}</span>
            </div>

            <div className="meta-row">
              <span className="meta-label">CORE TOOLS</span>
              <span className="meta-val">Figma, Journey Mapping</span>
            </div>

            <div className="meta-action-wrap">
              <a 
                href="#contact" 
                onClick={handleContact}
                className="discuss-btn"
              >
                <span>DISCUSS THIS PROJECT</span>
                <ArrowUpRight size={16} />
              </a>
            </div>
          </div>
        </aside>
      </div>

      <style>{`
        .project-page-container {
          padding-top: calc(var(--nav-height) + 24px);
          max-width: 1200px;
          margin: 0 auto;
          padding-left: 40px;
          padding-right: 40px;
          padding-bottom: 96px;
        }

        .project-nav-bar {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding-bottom: 24px;
          border-bottom: 1px solid var(--color-border);
          margin-bottom: 40px;
        }

        .back-link {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          font-size: 13px;
          font-weight: 700;
          letter-spacing: 0.05em;
          color: var(--color-text-main);
          transition: color 0.2s ease;
        }
        .back-link:hover {
          color: var(--color-accent);
        }

        .project-category-tag {
          font-size: 11px;
          font-weight: 700;
          letter-spacing: 0.1em;
          color: var(--color-accent);
        }

        .project-hero {
          display: flex;
          flex-direction: column;
          gap: 16px;
          margin-bottom: 48px;
        }

        .hero-eyebrow {
          font-size: 12px;
          font-weight: 700;
          letter-spacing: 0.1em;
          color: #777777;
          display: flex;
          align-items: center;
          gap: 8px;
        }

        .case-num {
          color: var(--color-accent);
        }

        .project-main-heading {
          font-size: clamp(34px, 4.5vw, 64px);
          font-weight: 900;
          letter-spacing: -2px;
          line-height: 1.05;
          color: #000000;
          text-transform: uppercase;
        }

        .project-summary-lead {
          font-size: clamp(18px, 1.8vw, 22px);
          font-weight: 300;
          line-height: 1.5;
          letter-spacing: -0.4px;
          color: #444444;
          max-width: 860px;
        }

        .project-cover-container {
          width: 100%;
          border-radius: 14px;
          overflow: hidden;
          box-shadow: 0 16px 40px rgba(0, 0, 0, 0.08);
          border: 1px solid var(--color-border);
          margin-bottom: 64px;
          aspect-ratio: 16 / 10;
        }

        .project-cover-img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
        }

        .project-body-grid {
          display: grid;
          grid-template-columns: 1.8fr 1fr;
          gap: 60px;
          align-items: flex-start;
        }

        .project-col-main {
          display: flex;
          flex-direction: column;
          gap: 48px;
        }

        .case-section {
          display: flex;
          flex-direction: column;
          gap: 16px;
        }

        .section-badge {
          display: flex;
          align-items: center;
          gap: 10px;
        }

        .badge-icon {
          color: var(--color-accent);
        }

        .section-title {
          font-size: 13px;
          font-weight: 800;
          letter-spacing: 0.1em;
          color: #555555;
          text-transform: uppercase;
        }

        .callout-box {
          background-color: #FFFFFF;
          border-left: 4px solid var(--color-accent);
          border: 1px solid var(--color-border);
          border-left-width: 4px;
          border-left-color: var(--color-accent);
          padding: 24px;
          border-radius: 8px;
          box-shadow: 0 4px 16px rgba(0, 0, 0, 0.02);
        }

        .callout-quote {
          font-size: 20px;
          font-weight: 600;
          line-height: 1.4;
          letter-spacing: -0.3px;
          color: #111111;
          font-style: italic;
        }

        .body-copy {
          font-size: 16px;
          line-height: 1.7;
          color: #333333;
        }

        .project-col-aside {
          position: sticky;
          top: calc(var(--nav-height) + 24px);
        }

        .metadata-card {
          background-color: #FFFFFF;
          border: 1px solid var(--color-border);
          border-radius: 12px;
          padding: 28px;
          display: flex;
          flex-direction: column;
          gap: 18px;
          box-shadow: 0 8px 24px rgba(0,0,0,0.04);
        }

        .meta-card-title {
          font-size: 12px;
          font-weight: 800;
          letter-spacing: 0.1em;
          color: #888888;
          text-transform: uppercase;
          border-bottom: 1px solid var(--color-border);
          padding-bottom: 12px;
        }

        .meta-row {
          display: flex;
          flex-direction: column;
          gap: 4px;
        }

        .meta-label {
          font-size: 11px;
          font-weight: 700;
          letter-spacing: 0.05em;
          color: #888888;
        }

        .meta-val {
          font-size: 14px;
          font-weight: 600;
          color: #111111;
        }

        .meta-action-wrap {
          border-top: 1px solid var(--color-border);
          padding-top: 16px;
          margin-top: 8px;
        }

        .discuss-btn {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          width: 100%;
          background-color: #000000;
          color: #ffffff;
          padding: 12px 18px;
          font-size: 12px;
          font-weight: 700;
          letter-spacing: 0.05em;
          border-radius: 6px;
          transition: background-color 0.2s ease;
        }

        .discuss-btn:hover {
          background-color: var(--color-accent);
        }

        @media (max-width: 900px) {
          .project-page-container {
            padding-left: 20px;
            padding-right: 20px;
          }
          .project-body-grid {
            grid-template-columns: 1fr;
            gap: 48px;
          }
          .project-col-aside {
            position: static;
          }
        }
      `}</style>
    </article>
  );
};
