import React, { useState } from 'react';
import { portfolioData } from '../data/portfolio';
import { ArrowUpRight, ArrowDownRight, Compass, MapPin, GraduationCap, Award, Sparkles } from 'lucide-react';

interface HomePageProps {
  onNavigate: (path: string) => void;
}

export const HomePage: React.FC<HomePageProps> = ({ onNavigate }) => {
  const [activeFaqIndex, setActiveFaqIndex] = useState<number | null>(null);

  const toggleFaq = (index: number) => {
    setActiveFaqIndex(activeFaqIndex === index ? null : index);
  };

  const handleWorkClick = (e: React.MouseEvent) => {
    e.preventDefault();
    onNavigate(`/work/${portfolioData.project.slug}`);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleAnchorClick = (e: React.MouseEvent, id: string) => {
    e.preventDefault();
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const faqItems = [
    {
      q: "WHAT AREA OF DESIGN DO YOU FOCUS ON?",
      a: "I focus on UX Research, interaction design, and clear interface structure. I enjoy discovering why people face friction in digital products and translating behavioral insights into intuitive solutions."
    },
    {
      q: "WHAT IS YOUR CURRENT ACADEMIC STATUS?",
      a: "I am currently pursuing a Bachelor of Design in UI/UX at Graphic Era Deemed to be University (2025 – 2029)."
    },
    {
      q: "HOW DO YOU APPROACH A UX RESEARCH TOPIC?",
      a: "By asking questions first: exploring the context, observing natural user behaviors, mapping user journeys, and identifying the discrepancy between what systems expect and what users actually do."
    },
    {
      q: "WHAT TOOLS DO YOU USE IN YOUR WORKFLOW?",
      a: "Primarily Figma for wireframing, user flows, and interactive prototyping, complemented by empathy mapping, journey mapping, and qualitative research methods."
    }
  ];

  return (
    <main id="top" className="home-content">
      {/* =========================================================================
          1. HERO SECTION (Recreating Aaron's Split Hero Layout)
          ========================================================================= */}
      <section className="hero-section" aria-label="Introduction">
        <div className="hero-grid">
          {/* Left Column: Editorial bio and big typography */}
          <div className="hero-left">
            <div className="hero-bio-top">
              <div className="eyebrow-tag">
                <span className="dot-indicator"></span>
                <span>[ {portfolioData.identity.name.toUpperCase()} / {portfolioData.identity.role.toUpperCase()} ]</span>
              </div>
              <div className="intro-lines">
                <p className="intro-line-bold">{portfolioData.identity.bioIntro[0]}</p>
                <p className="intro-line-dim">{portfolioData.identity.bioIntro[1]}</p>
              </div>
            </div>

            <div className="hero-bio-middle">
              <p className="statement-text">
                {portfolioData.identity.statement}
              </p>
              <div className="hero-actions">
                <a 
                  href="#work" 
                  className="btn-primary"
                  onClick={(e) => handleAnchorClick(e, 'work')}
                >
                  <span>VIEW MY WORK</span>
                  <ArrowDownRight size={18} />
                </a>
                <a 
                  href="#contact" 
                  className="btn-secondary"
                  onClick={(e) => handleAnchorClick(e, 'contact')}
                >
                  <span>GET IN TOUCH</span>
                  <ArrowUpRight size={18} />
                </a>
              </div>
            </div>

            <div className="hero-bio-bottom">
              <div className="location-tag">
                <span>[ BASED IN {portfolioData.identity.location.toUpperCase()} ]</span>
              </div>
              <h1 className="hero-huge-name">
                {portfolioData.identity.name.toUpperCase()}.
              </h1>
            </div>
          </div>

          {/* Right Column: Profile Portrait & Design Architecture Frame */}
          <div className="hero-right">
            <div className="hero-artwork-frame hero-bento-hero-card">
              {/* Profile Photo Header with Status indicator */}
              <div className="hero-profile-container">
                <div className="hero-avatar-wrapper">
                  <img 
                    src={portfolioData.identity.avatar} 
                    alt={portfolioData.identity.name}
                    className="hero-avatar-img"
                  />
                  <div className="avatar-status-pill">
                    <span className="live-status-dot"></span>
                    <span className="live-status-text">AVAILABLE FOR UX COLLABORATION</span>
                  </div>
                </div>

                <div className="hero-avatar-meta">
                  <div className="meta-badge-row">
                    <span className="hero-pill-tag">B.DES UI/UX</span>
                    <span className="hero-pill-tag dim">2025 – 2029</span>
                  </div>
                  <h3 className="hero-avatar-title">{portfolioData.identity.name}</h3>
                  <p className="hero-avatar-subtitle">
                    Student Researcher & Product Designer at Graphic Era Deemed to be University
                  </p>
                </div>
              </div>

              {/* Graphic Composition representing clarity & UX Architecture */}
              <div className="architectural-graphic">
                <div className="graphic-header">
                  <span className="graphic-badge">RESEARCH & INTERFACE</span>
                  <Compass size={18} className="graphic-icon" />
                </div>
                
                <div className="wireframe-representation">
                  <div className="wire-node top-node">
                    <span className="node-lbl">OBSERVATION</span>
                    <div className="node-indicator"></div>
                  </div>
                  <div className="wire-connector v-connector"></div>
                  <div className="wire-node middle-node">
                    <span className="node-lbl">UX RESEARCH</span>
                    <div className="node-indicator highlight"></div>
                  </div>
                  <div className="wire-connector v-connector"></div>
                  <div className="wire-node bottom-node">
                    <span className="node-lbl">CLEAR INTERFACE</span>
                    <div className="node-indicator"></div>
                  </div>
                </div>

                <div className="graphic-quote-box">
                  <span className="quote-tag">[ PHILOSOPHY ]</span>
                  <p className="quote-text">
                    "Good design is not just aesthetics, but solving real problems through purposeful inquiry."
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          2. SELECTED WORK (Split Screen Showcase from Aaron's reference)
          ========================================================================= */}
      <section id="work" className="works-section" aria-label="Selected Works">
        <div className="works-header-bar">
          <h2 className="section-title">SELECTED WORK</h2>
          <span className="works-count">[ 01 PROJECT DOCUMENTED ]</span>
        </div>

        <div className="works-split-grid">
          {/* Left Column: Interactive Project Index & Metadata */}
          <div className="works-col-left">
            <div className="project-index-list">
              <div 
                className="project-row active"
                onClick={handleWorkClick}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => { if (e.key === 'Enter') handleWorkClick(e as any); }}
                aria-label={`View ${portfolioData.project.title}`}
              >
                <span className="row-num">{portfolioData.project.number}</span>
                <div className="row-title-wrap">
                  <span className="row-title">STUDENT LEARNING</span>
                  <ArrowUpRight size={26} className="row-arrow" />
                </div>
              </div>
            </div>

            <div className="project-meta-container">
              <div className="meta-category-badge">
                <span className="pill-dot"></span>
                <span>{portfolioData.project.category}</span>
              </div>
              <h3 className="meta-project-title">
                {portfolioData.project.title}
              </h3>
              <p className="meta-project-desc">
                {portfolioData.project.summary}
              </p>
              <div className="meta-action-row">
                <button 
                  type="button" 
                  className="view-project-btn"
                  onClick={handleWorkClick}
                >
                  VIEW PROJECT OVERVIEW ↗
                </button>
              </div>
            </div>
          </div>

          {/* Right Column: Project Preview Card Frame */}
          <div className="works-col-right">
            <div 
              className="project-preview-card"
              onClick={handleWorkClick}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => { if (e.key === 'Enter') handleWorkClick(e as any); }}
              aria-label={`Open overview for ${portfolioData.project.title}`}
            >
              <img 
                src={portfolioData.project.coverImage} 
                alt="Student learning beyond lectures research cover" 
                className="preview-image"
                loading="lazy"
              />
              <div className="card-hover-overlay">
                <span className="hover-text">[ CLICK TO EXPLORE OVERVIEW ]</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          3. ABOUT & BENTO GRID (Aaron Carvalho Editorial Structure + Modern Bento Format)
          ========================================================================= */}
      <section id="about" className="about-section" aria-label="About Shivam Singh">
        <div className="about-header-bar">
          <h2 className="about-main-title">A LITTLE ABOUT ME.</h2>
          <span className="bento-badge">[ PROFILE & INQUIRY BENTO ]</span>
        </div>

        <div className="bento-grid-container">
          {/* Bento Cell 1: Background Story & Philosophy (Large Span) */}
          <div className="bento-card bento-card-story">
            <div className="bento-card-header">
              <span className="bento-label">[ 01 / BACKGROUND ]</span>
              <Sparkles size={16} className="bento-icon-accent" />
            </div>
            <h3 className="bento-card-title">RESEARCH-DRIVEN DESIGN</h3>
            <p className="bento-text">
              {portfolioData.identity.aboutParagraphs[0]}
            </p>
            <p className="bento-text dim">
              {portfolioData.identity.aboutParagraphs[1]}
            </p>
            <div className="bento-quote-pill">
              <span className="dot-indicator"></span>
              <span>Translating user behavior into clear interface architecture</span>
            </div>
          </div>

          {/* Bento Cell 2: Quick Profile & Location Card */}
          <div className="bento-card bento-card-profile">
            <div className="bento-card-header">
              <span className="bento-label">[ 02 / LOCATION & STATUS ]</span>
              <MapPin size={16} className="bento-icon-accent" />
            </div>
            <div className="bento-profile-inner">
              <div className="bento-avatar-thumb">
                <img 
                  src={portfolioData.identity.avatar} 
                  alt={portfolioData.identity.name}
                  className="thumb-img" 
                />
              </div>
              <div className="bento-profile-details">
                <span className="profile-name">{portfolioData.identity.name}</span>
                <span className="profile-role">{portfolioData.identity.role}</span>
                <span className="profile-loc">{portfolioData.identity.location}</span>
              </div>
            </div>
            <div className="bento-status-badge">
              <span className="pulse-dot"></span>
              <span>Currently enrolled in 4-year B.Des program</span>
            </div>
          </div>

          {/* Bento Cell 3: Education */}
          <div className="bento-card bento-card-education">
            <div className="bento-card-header">
              <span className="bento-label">[ 03 / ACADEMIC FOUNDATION ]</span>
              <GraduationCap size={16} className="bento-icon-accent" />
            </div>
            {portfolioData.education.map((edu, idx) => (
              <div key={idx} className="bento-edu-item">
                <div className="edu-head">
                  <span className="edu-inst">{edu.institution}</span>
                  <span className="edu-date">{edu.dates}</span>
                </div>
                <div className="edu-qual">{edu.qualification}</div>
                {edu.details && (
                  <div className="edu-subjects">
                    {edu.details.join(' • ')}
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Bento Cell 4: Verified Certifications */}
          <div className="bento-card bento-card-certs">
            <div className="bento-card-header">
              <span className="bento-label">[ 04 / VERIFIED CREDENTIALS ]</span>
              <Award size={16} className="bento-icon-accent" />
            </div>
            <ul className="bento-cert-list">
              {portfolioData.certifications.map((cert, idx) => (
                <li key={idx} className="bento-cert-item">
                  <span className="cert-check">✓</span>
                  <span>{cert}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Bento Cell 5: Skills & Taxonomy */}
          <div className="bento-card bento-card-skills">
            <div className="bento-card-header">
              <span className="bento-label">[ 05 / AREAS OF PRACTICE ]</span>
              <span className="skill-count">{portfolioData.skills.length} DOMAINS</span>
            </div>
            <div className="bento-skills-grid">
              {portfolioData.skills.map((grp, idx) => (
                <div key={idx} className="bento-skill-pill-group">
                  <span className="bento-skill-name">{grp.group}</span>
                  <div className="bento-tags-wrap">
                    {grp.items.map((item, i) => (
                      <span key={i} className="bento-tag">{item}</span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Bento Cell 6: FAQ & Inquiry Accordion */}
          <div className="bento-card bento-card-faq">
            <div className="bento-card-header">
              <span className="bento-label">[ 06 / INQUIRY & PHILOSOPHY (FAQ) ]</span>
              <span className="faq-count">4 QUESTIONS</span>
            </div>
            <div className="faq-accordion">
              {faqItems.map((item, index) => {
                const isOpen = activeFaqIndex === index;
                return (
                  <div 
                    key={index} 
                    className={`faq-item ${isOpen ? 'active' : ''}`}
                  >
                    <button
                      type="button"
                      className="faq-question-btn"
                      onClick={() => toggleFaq(index)}
                      aria-expanded={isOpen}
                    >
                      <span className="question-text">{item.q}</span>
                      <span className="faq-toggle-icon">{isOpen ? '−' : '+'}</span>
                    </button>
                    {isOpen && (
                      <div className="faq-answer-panel">
                        <p>{item.a}</p>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <style>{`
        .home-content {
          padding-top: var(--nav-height);
          width: 100%;
        }

        /* ---------------- HERO ---------------- */
        .hero-section {
          min-height: calc(100vh - var(--nav-height));
          border-bottom: 1px solid var(--color-border);
          display: flex;
          align-items: stretch;
        }
        .hero-grid {
          width: 100%;
          max-width: 1440px;
          margin: 0 auto;
          display: grid;
          grid-template-columns: 55% 45%;
        }
        .hero-left {
          border-right: 1px solid var(--color-border);
          padding: 44px 48px;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
        }
        .hero-bio-top {
          display: flex;
          flex-direction: column;
          gap: 16px;
        }
        .eyebrow-tag {
          font-size: 11px;
          font-weight: 700;
          letter-spacing: 0.1em;
          color: var(--color-text-muted);
          display: flex;
          align-items: center;
          gap: 8px;
        }
        .dot-indicator {
          width: 8px;
          height: 8px;
          border-radius: 50%;
          background-color: var(--color-accent);
          display: inline-block;
        }
        .intro-lines {
          display: flex;
          flex-direction: column;
          gap: 4px;
        }
        .intro-line-bold {
          font-size: 20px;
          font-weight: 700;
          letter-spacing: -0.5px;
          color: #000000;
        }
        .intro-line-dim {
          font-size: 16px;
          font-weight: 400;
          color: var(--color-text-dim);
          letter-spacing: -0.2px;
        }
        .hero-bio-middle {
          margin: 48px 0;
          max-width: 620px;
        }
        .statement-text {
          font-size: clamp(24px, 2.5vw, 32px);
          font-weight: 300;
          line-height: 1.25;
          letter-spacing: -0.8px;
          color: #111111;
          margin-bottom: 32px;
        }
        .hero-actions {
          display: flex;
          gap: 16px;
          flex-wrap: wrap;
        }
        .btn-primary {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          background-color: #000000;
          color: #ffffff;
          padding: 12px 24px;
          font-size: 12px;
          font-weight: 700;
          letter-spacing: 0.05em;
          border-radius: 4px;
          transition: background-color 0.2s ease;
        }
        .btn-primary:hover {
          background-color: var(--color-accent);
        }
        .btn-secondary {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          border: 1px solid rgba(0, 0, 0, 0.3);
          color: #000000;
          padding: 12px 24px;
          font-size: 12px;
          font-weight: 700;
          letter-spacing: 0.05em;
          border-radius: 4px;
          transition: border-color 0.2s ease, color 0.2s ease;
        }
        .btn-secondary:hover {
          border-color: #000000;
          color: var(--color-accent);
        }
        .hero-bio-bottom {
          display: flex;
          flex-direction: column;
          gap: 8px;
          margin-top: 24px;
        }
        .location-tag {
          font-size: 11px;
          font-weight: 600;
          letter-spacing: 0.08em;
          color: #666666;
        }
        .hero-huge-name {
          font-size: clamp(52px, 6vw, 84px);
          font-weight: 900;
          letter-spacing: -4px;
          line-height: 0.9;
          color: #000000;
          text-transform: uppercase;
        }

        .hero-right {
          background-color: #E2E2E0;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 44px;
        }
        .hero-artwork-frame {
          width: 100%;
          max-width: 480px;
          background-color: #ffffff;
          border: 1px solid var(--color-border);
          border-radius: 12px;
          padding: 32px;
          box-shadow: 0 12px 36px rgba(0,0,0,0.04);
        }
        .hero-profile-container {
          display: flex;
          align-items: center;
          gap: 20px;
          padding-bottom: 24px;
          margin-bottom: 24px;
          border-bottom: 1px solid var(--color-border);
        }
        .hero-avatar-wrapper {
          position: relative;
          flex-shrink: 0;
        }
        .hero-avatar-img {
          width: 96px;
          height: 96px;
          border-radius: 16px;
          object-fit: cover;
          display: block;
          border: 2px solid var(--color-border);
          box-shadow: 0 8px 20px rgba(0,0,0,0.06);
          background-color: #f0f0f0;
        }
        .avatar-status-pill {
          position: absolute;
          bottom: -8px;
          left: 50%;
          transform: translateX(-50%);
          white-space: nowrap;
          background-color: #000000;
          color: #ffffff;
          padding: 3px 8px;
          border-radius: 999px;
          display: flex;
          align-items: center;
          gap: 5px;
          font-size: 8px;
          font-weight: 700;
          letter-spacing: 0.05em;
          box-shadow: 0 2px 6px rgba(0,0,0,0.2);
        }
        .live-status-dot {
          width: 5px;
          height: 5px;
          border-radius: 50%;
          background-color: #10B981;
          animation: statusPulse 2s infinite ease-in-out;
        }
        @keyframes statusPulse {
          0%, 100% { opacity: 1; transform: scale(1); }
          50% { opacity: 0.4; transform: scale(0.85); }
        }
        .hero-avatar-meta {
          display: flex;
          flex-direction: column;
          gap: 6px;
        }
        .meta-badge-row {
          display: flex;
          align-items: center;
          gap: 6px;
        }
        .hero-pill-tag {
          font-size: 9px;
          font-weight: 700;
          letter-spacing: 0.05em;
          background-color: rgba(43, 0, 255, 0.08);
          color: var(--color-accent);
          padding: 2px 6px;
          border-radius: 4px;
        }
        .hero-pill-tag.dim {
          background-color: var(--color-bg);
          color: var(--color-text-muted);
        }
        .hero-avatar-title {
          font-size: 17px;
          font-weight: 800;
          letter-spacing: -0.4px;
          color: #000000;
        }
        .hero-avatar-subtitle {
          font-size: 12px;
          line-height: 1.45;
          color: var(--color-text-dim);
        }
        .architectural-graphic {
          display: flex;
          flex-direction: column;
          gap: 24px;
        }
        .graphic-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          border-bottom: 1px solid var(--color-border);
          padding-bottom: 12px;
        }
        .graphic-badge {
          font-size: 11px;
          font-weight: 700;
          letter-spacing: 0.1em;
          color: var(--color-accent);
        }
        .graphic-icon {
          color: #888888;
        }
        .wireframe-representation {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 4px;
          padding: 20px 0;
        }
        .wire-node {
          width: 100%;
          border: 1px solid var(--color-border);
          border-radius: 6px;
          padding: 12px 18px;
          display: flex;
          justify-content: space-between;
          align-items: center;
          background-color: #FBFBFA;
        }
        .node-lbl {
          font-size: 12px;
          font-weight: 700;
          letter-spacing: 0.05em;
          color: #222222;
        }
        .node-indicator {
          width: 8px;
          height: 8px;
          border-radius: 50%;
          background-color: #cccccc;
        }
        .node-indicator.highlight {
          background-color: var(--color-accent);
          box-shadow: 0 0 10px rgba(43,0,255,0.5);
        }
        .wire-connector.v-connector {
          width: 2px;
          height: 24px;
          background-color: var(--color-border);
        }
        .graphic-quote-box {
          border-top: 1px solid var(--color-border);
          padding-top: 18px;
        }
        .quote-tag {
          font-size: 10px;
          font-weight: 700;
          letter-spacing: 0.1em;
          color: #888888;
        }
        .quote-text {
          font-size: 13px;
          font-style: italic;
          color: #444444;
          line-height: 1.5;
          margin-top: 6px;
        }

        /* ---------------- WORKS ---------------- */
        .works-section {
          padding: 60px 40px;
          border-bottom: 1px solid var(--color-border);
          max-width: 1440px;
          margin: 0 auto;
        }
        .works-header-bar {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 40px;
          border-bottom: 1px solid var(--color-border);
          padding-bottom: 16px;
        }
        .section-title {
          font-size: 18px;
          font-weight: 600;
          letter-spacing: 0.05em;
          color: #777777;
          text-transform: uppercase;
        }
        .works-count {
          font-size: 12px;
          font-weight: 600;
          color: #999999;
          letter-spacing: 0.1em;
        }
        .works-split-grid {
          display: grid;
          grid-template-columns: 1.1fr 0.9fr;
          gap: 60px;
          align-items: center;
        }
        .works-col-left {
          display: flex;
          flex-direction: column;
          gap: 36px;
        }
        .project-row {
          display: flex;
          align-items: baseline;
          gap: 24px;
          cursor: pointer;
          user-select: none;
          padding: 8px 0;
          border-bottom: 1px solid var(--color-border);
          transition: transform 0.2s ease;
        }
        .project-row:hover {
          transform: translateX(6px);
        }
        .row-num {
          font-size: 18px;
          font-weight: 700;
          color: var(--color-accent);
          letter-spacing: -0.5px;
        }
        .row-title-wrap {
          display: flex;
          align-items: center;
          gap: 12px;
        }
        .row-title {
          font-size: clamp(32px, 3.8vw, 54px);
          font-weight: 900;
          letter-spacing: -2px;
          text-transform: uppercase;
          color: #000000;
        }
        .row-arrow {
          color: var(--color-accent);
        }
        .project-meta-container {
          display: flex;
          flex-direction: column;
          gap: 16px;
        }
        .meta-category-badge {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          font-size: 11px;
          font-weight: 700;
          letter-spacing: 0.1em;
          color: var(--color-accent);
        }
        .pill-dot {
          width: 6px;
          height: 6px;
          border-radius: 50%;
          background-color: var(--color-accent);
        }
        .meta-project-title {
          font-size: 24px;
          font-weight: 700;
          letter-spacing: -0.6px;
          color: #111111;
        }
        .meta-project-desc {
          font-size: 16px;
          line-height: 1.6;
          color: #444444;
          max-width: 580px;
        }
        .view-project-btn {
          font-size: 13px;
          font-weight: 700;
          letter-spacing: 0.05em;
          color: #000000;
          border-bottom: 1px solid #000000;
          padding-bottom: 4px;
          align-self: flex-start;
          transition: color 0.2s ease, border-color 0.2s ease;
        }
        .view-project-btn:hover {
          color: var(--color-accent);
          border-color: var(--color-accent);
        }
        .project-preview-card {
          position: relative;
          width: 100%;
          aspect-ratio: 16 / 10;
          border-radius: 12px;
          overflow: hidden;
          box-shadow: 0 16px 40px rgba(0,0,0,0.08);
          cursor: pointer;
          border: 1px solid var(--color-border);
          transition: transform 0.3s ease;
        }
        .project-preview-card:hover {
          transform: translateY(-4px);
        }
        .preview-image {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
        }
        .card-hover-overlay {
          position: absolute;
          inset: 0;
          background: rgba(0, 0, 0, 0.4);
          display: flex;
          align-items: center;
          justify-content: center;
          opacity: 0;
          transition: opacity 0.25s ease;
        }
        .project-preview-card:hover .card-hover-overlay {
          opacity: 1;
        }
        .hover-text {
          font-size: 13px;
          font-weight: 700;
          letter-spacing: 0.1em;
          color: #ffffff;
        }

        /* ---------------- ABOUT & BENTO GRID ---------------- */
        .about-section {
          padding: 80px 40px;
          max-width: 1440px;
          margin: 0 auto;
        }
        .about-header-bar {
          display: flex;
          justify-content: space-between;
          align-items: baseline;
          margin-bottom: 36px;
          border-bottom: 1px solid var(--color-border);
          padding-bottom: 16px;
        }
        .about-main-title {
          font-size: clamp(32px, 3.8vw, 52px);
          font-weight: 900;
          letter-spacing: -2px;
          text-transform: uppercase;
          color: #000000;
        }
        .bento-badge {
          font-size: 11px;
          font-weight: 700;
          color: var(--color-accent);
          letter-spacing: 0.1em;
        }

        /* Bento Grid 3-column layout */
        .bento-grid-container {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 20px;
        }

        .bento-card {
          background-color: #ffffff;
          border: 1px solid var(--color-border);
          border-radius: 12px;
          padding: 28px;
          display: flex;
          flex-direction: column;
          gap: 16px;
          box-shadow: 0 4px 16px rgba(0,0,0,0.02);
          transition: transform 0.25s ease, border-color 0.25s ease, box-shadow 0.25s ease;
        }
        .bento-card:hover {
          transform: translateY(-2px);
          border-color: rgba(43, 0, 255, 0.3);
          box-shadow: 0 10px 28px rgba(0,0,0,0.05);
        }

        .bento-card-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          border-bottom: 1px solid var(--color-border);
          padding-bottom: 12px;
        }
        .bento-label {
          font-size: 10px;
          font-weight: 700;
          letter-spacing: 0.1em;
          color: #888888;
        }
        .bento-icon-accent {
          color: var(--color-accent);
        }

        /* Card 1: Story spans 2 columns */
        .bento-card-story {
          grid-column: span 2;
          background: linear-gradient(135deg, #ffffff 0%, #FBFBFA 100%);
        }
        .bento-card-title {
          font-size: 22px;
          font-weight: 800;
          letter-spacing: -0.5px;
          color: #111111;
        }
        .bento-text {
          font-size: 15px;
          line-height: 1.6;
          color: #222222;
        }
        .bento-text.dim {
          color: #666666;
        }
        .bento-quote-pill {
          margin-top: auto;
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 8px 14px;
          background-color: var(--color-bg);
          border-radius: 6px;
          font-size: 12px;
          font-weight: 600;
          color: #333333;
        }

        /* Card 2: Profile */
        .bento-card-profile {
          grid-column: span 1;
          justify-content: space-between;
        }
        .bento-profile-inner {
          display: flex;
          align-items: center;
          gap: 16px;
          margin-top: 8px;
        }
        .bento-avatar-thumb {
          width: 64px;
          height: 64px;
          border-radius: 12px;
          overflow: hidden;
          flex-shrink: 0;
          border: 1px solid var(--color-border);
          box-shadow: 0 4px 10px rgba(0,0,0,0.06);
        }
        .thumb-img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
        }
        .bento-profile-details {
          display: flex;
          flex-direction: column;
          gap: 2px;
        }
        .profile-name {
          font-size: 16px;
          font-weight: 800;
          letter-spacing: -0.3px;
          color: #000000;
        }
        .profile-role {
          font-size: 12px;
          font-weight: 600;
          color: var(--color-accent);
        }
        .profile-loc {
          font-size: 11px;
          color: #777777;
        }
        .bento-status-badge {
          display: flex;
          align-items: center;
          gap: 8px;
          font-size: 11px;
          font-weight: 600;
          color: #444444;
          background-color: #FBFBFA;
          padding: 8px 12px;
          border-radius: 6px;
          border: 1px solid var(--color-border);
        }
        .pulse-dot {
          width: 6px;
          height: 6px;
          border-radius: 50%;
          background-color: #10B981;
          box-shadow: 0 0 6px rgba(16,185,129,0.6);
        }

        /* Card 3: Education */
        .bento-card-education {
          grid-column: span 1;
        }
        .bento-edu-item {
          display: flex;
          flex-direction: column;
          gap: 4px;
        }
        .edu-head {
          display: flex;
          justify-content: space-between;
          font-size: 14px;
          font-weight: 700;
          color: #111111;
        }
        .edu-date {
          font-size: 12px;
          font-weight: 600;
          color: var(--color-accent);
        }
        .edu-qual {
          font-size: 13px;
          color: #444444;
        }
        .edu-subjects {
          font-size: 11px;
          color: #777777;
          margin-top: 4px;
        }

        /* Card 4: Verified Certs */
        .bento-card-certs {
          grid-column: span 2;
        }
        .bento-cert-list {
          list-style: none;
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 12px;
        }
        .bento-cert-item {
          display: flex;
          align-items: center;
          gap: 8px;
          font-size: 13px;
          font-weight: 500;
          color: #333333;
          background-color: #FBFBFA;
          padding: 8px 12px;
          border-radius: 6px;
          border: 1px solid var(--color-border);
        }
        .cert-check {
          color: var(--color-accent);
          font-weight: 900;
        }

        /* Card 5: Skills */
        .bento-card-skills {
          grid-column: span 3;
        }
        .skill-count, .faq-count {
          font-size: 10px;
          font-weight: 700;
          color: #888888;
        }
        .bento-skills-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 16px;
        }
        .bento-skill-pill-group {
          background-color: #FBFBFA;
          border: 1px solid var(--color-border);
          border-radius: 8px;
          padding: 14px;
          display: flex;
          flex-direction: column;
          gap: 10px;
        }
        .bento-skill-name {
          font-size: 11px;
          font-weight: 800;
          letter-spacing: 0.05em;
          color: #111111;
          text-transform: uppercase;
        }
        .bento-tags-wrap {
          display: flex;
          flex-wrap: wrap;
          gap: 6px;
        }
        .bento-tag {
          font-size: 11px;
          background-color: #ffffff;
          border: 1px solid var(--color-border);
          padding: 3px 8px;
          border-radius: 4px;
          color: #444444;
        }

        /* Card 6: FAQ */
        .bento-card-faq {
          grid-column: span 3;
        }
        .faq-accordion {
          border-top: 1px solid var(--color-border);
        }
        .faq-item {
          border-bottom: 1px solid var(--color-border);
        }
        .faq-question-btn {
          width: 100%;
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 16px 0;
          text-align: left;
        }
        .question-text {
          font-size: 14px;
          font-weight: 700;
          letter-spacing: -0.2px;
          color: #111111;
        }
        .faq-toggle-icon {
          font-size: 18px;
          font-weight: 400;
          color: var(--color-accent);
        }
        .faq-answer-panel {
          padding-bottom: 16px;
          font-size: 13px;
          line-height: 1.6;
          color: #555555;
        }

        /* ---------------- RESPONSIVE ---------------- */
        @media (max-width: 1024px) {
          .hero-grid {
            grid-template-columns: 1fr;
          }
          .hero-left {
            border-right: none;
            border-bottom: 1px solid var(--color-border);
            padding: 40px 24px;
          }
          .hero-right {
            padding: 40px 24px;
          }
          .works-split-grid {
            grid-template-columns: 1fr;
            gap: 40px;
          }
          .bento-grid-container {
            grid-template-columns: 1fr;
          }
          .bento-card-story,
          .bento-card-profile,
          .bento-card-education,
          .bento-card-certs,
          .bento-card-skills,
          .bento-card-faq {
            grid-column: span 1;
          }
          .bento-skills-grid {
            grid-template-columns: 1fr 1fr;
          }
        }

        @media (max-width: 640px) {
          .works-section, .about-section {
            padding: 48px 20px;
          }
          .hero-left {
            padding: 32px 20px;
          }
          .bento-cert-list {
            grid-template-columns: 1fr;
          }
          .bento-skills-grid {
            grid-template-columns: 1fr;
          }
          .hero-actions {
            flex-direction: column;
          }
          .btn-primary, .btn-secondary {
            width: 100%;
            justify-content: center;
          }
        }
      `}</style>
    </main>
  );
};
