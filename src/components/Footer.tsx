import React, { useState } from 'react';
import { portfolioData } from '../data/portfolio';
import { Check, Copy } from 'lucide-react';

interface FooterProps {
  onNavigate: (path: string) => void;
}

const CURRENT_YEAR = new Date().getFullYear();

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const [copied, setCopied] = useState(false);
  const [copyFailed, setCopyFailed] = useState(false);
  const currentYear = CURRENT_YEAR;

  const handleCopyEmail = async (e: React.MouseEvent) => {
    e.preventDefault();
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(portfolioData.identity.email);
        setCopied(true);
        setCopyFailed(false);
        setTimeout(() => setCopied(false), 2500);
      } else {
        throw new Error('Clipboard API unavailable');
      }
    } catch {
      setCopyFailed(true);
      setCopied(false);
      setTimeout(() => setCopyFailed(false), 4000);
    }
  };

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    if (href === '#top') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else if (href.startsWith('/#')) {
      const anchor = href.replace('/#', '');
      onNavigate('/');
      setTimeout(() => {
        const el = document.getElementById(anchor);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    } else {
      onNavigate(href);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <footer id="contact" className="footer-container" role="contentinfo">
      <div className="footer-inner">
        {/* Top bar with back to top */}
        <div className="footer-top">
          <a 
            href="#top" 
            className="back-to-top"
            onClick={(e) => handleNavClick(e, '#top')}
            aria-label="Scroll back to top of the page"
          >
            [ BACK TO TOP ]
          </a>

          <div className="footer-menus">
            <div className="footer-col">
              <span className="footer-col-title">NAVIGATION</span>
              <a href="/" className="footer-link" onClick={(e) => handleNavClick(e, '/')}>Home</a>
              <a href="/#work" className="footer-link" onClick={(e) => handleNavClick(e, '/#work')}>Work</a>
              <a href="/#about" className="footer-link" onClick={(e) => handleNavClick(e, '/#about')}>About</a>
              <a href="/#contact" className="footer-link" onClick={(e) => handleNavClick(e, '/#contact')}>Contact</a>
            </div>

            <div className="footer-col">
              <span className="footer-col-title">CONNECT & COLLABORATE</span>
              <a 
                href={`mailto:${portfolioData.identity.email}`}
                className="footer-link"
                aria-label={`Send email to ${portfolioData.identity.email}`}
              >
                Email: {portfolioData.identity.email}
              </a>
              <a 
                href={portfolioData.identity.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="footer-link"
                aria-label="Visit Shivam Singh LinkedIn Profile (opens in new tab)"
              >
                LinkedIn ↗
              </a>
              {portfolioData.identity.github && (
                <a 
                  href={portfolioData.identity.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="footer-link"
                  aria-label="Visit Shivam Singh GitHub Profile (opens in new tab)"
                >
                  GitHub ↗
                </a>
              )}
              <button 
                type="button" 
                className="footer-copy-btn"
                onClick={handleCopyEmail}
                aria-label="Copy email address to clipboard"
              >
                {copied ? (
                  <span className="feedback-status success">
                    <Check size={14} /> Email Copied!
                  </span>
                ) : copyFailed ? (
                  <span className="feedback-status error">
                    Select email above to copy
                  </span>
                ) : (
                  <span className="copy-label">
                    <Copy size={13} /> [ Copy Email Address ]
                  </span>
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Big CTA */}
        <div className="footer-bottom">
          <div className="footer-big-cta">
            <span className="cta-sub">INTERESTED IN COLLABORATING?</span>
            <a 
              href={`mailto:${portfolioData.identity.email}`} 
              className="cta-main"
            >
              LET'S TALK DESIGN.
            </a>
          </div>

          <div className="footer-copyright">
            {currentYear} \\ {portfolioData.identity.name.toUpperCase()}<br />
            {portfolioData.identity.location.toUpperCase()}
          </div>
        </div>
      </div>

      {/* Screen reader live region for copy feedback */}
      <div className="sr-only" role="status" aria-live="polite">
        {copied ? "Email copied to clipboard." : copyFailed ? "Could not copy automatically. Please select the email address." : ""}
      </div>

      <style>{`
        .footer-container {
          background-color: var(--color-dark-bg);
          color: #ffffff;
          padding: 80px 40px 48px;
          border-top: 1px solid #222222;
        }
        .footer-inner {
          max-width: 1440px;
          margin: 0 auto;
          display: flex;
          flex-direction: column;
          gap: 90px;
        }
        .footer-top {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
        }
        .back-to-top {
          font-size: 13px;
          letter-spacing: 0.1em;
          color: #ffffff;
          text-transform: uppercase;
          opacity: 0.7;
          transition: opacity 0.2s ease;
        }
        .back-to-top:hover {
          opacity: 1;
        }
        .footer-menus {
          display: flex;
          gap: 100px;
        }
        .footer-col {
          display: flex;
          flex-direction: column;
          gap: 16px;
        }
        .footer-col-title {
          font-size: 11px;
          letter-spacing: 0.1em;
          color: #777777;
          text-transform: uppercase;
          border-bottom: 1px solid #282828;
          padding-bottom: 8px;
          margin-bottom: 4px;
        }
        .footer-link {
          font-size: 14px;
          color: #eaeaea;
          transition: color 0.2s ease;
        }
        .footer-link:hover {
          color: #ffffff;
          text-decoration: underline;
        }
        .footer-copy-btn {
          margin-top: 4px;
          color: #aaaaaa;
          font-size: 13px;
          display: inline-flex;
          align-items: center;
          gap: 6px;
          text-align: left;
          padding: 4px 0;
          transition: color 0.2s ease;
        }
        .footer-copy-btn:hover {
          color: #ffffff;
        }
        .feedback-status {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          font-weight: 600;
        }
        .feedback-status.success {
          color: #4ade80;
        }
        .feedback-status.error {
          color: #f87171;
        }
        .copy-label {
          display: inline-flex;
          align-items: center;
          gap: 6px;
        }
        .footer-bottom {
          display: flex;
          justify-content: space-between;
          align-items: flex-end;
          padding-top: 40px;
          border-top: 1px solid #222222;
        }
        .footer-big-cta {
          display: flex;
          flex-direction: column;
          gap: 12px;
        }
        .cta-sub {
          font-size: 12px;
          letter-spacing: 0.1em;
          color: #888888;
          text-transform: uppercase;
        }
        .cta-main {
          font-size: clamp(38px, 6vw, 76px);
          font-weight: 900;
          letter-spacing: -2px;
          line-height: 1;
          color: #ffffff;
          text-transform: uppercase;
          transition: color 0.2s ease;
        }
        .cta-main:hover {
          color: #2B00FF;
        }
        .footer-copyright {
          font-size: 11px;
          color: #666666;
          line-height: 1.6;
          text-align: right;
          letter-spacing: 0.05em;
        }

        @media (max-width: 900px) {
          .footer-container {
            padding: 60px 20px 40px;
          }
          .footer-top {
            flex-direction: column-reverse;
            gap: 48px;
          }
          .footer-menus {
            flex-direction: column;
            gap: 36px;
          }
          .footer-bottom {
            flex-direction: column;
            align-items: flex-start;
            gap: 32px;
          }
          .footer-copyright {
            text-align: left;
          }
        }
      `}</style>
    </footer>
  );
};
