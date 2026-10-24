import React, { useState } from 'react';
import { portfolioData } from '../data/portfolio';

interface HeaderProps {
  currentPath: string;
  onNavigate: (path: string) => void;
}

export const Header: React.FC<HeaderProps> = ({ currentPath, onNavigate }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMobileMenuOpen(false);

    if (href.startsWith('/#')) {
      const anchor = href.replace('/#', '');
      if (currentPath !== '/') {
        onNavigate('/');
        setTimeout(() => {
          const el = document.getElementById(anchor);
          if (el) el.scrollIntoView({ behavior: 'smooth' });
        }, 100);
      } else {
        const el = document.getElementById(anchor);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }
    } else {
      onNavigate(href);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <header className="navbar-container" role="banner">
      <div className="navbar-inner">
        <a 
          href="/" 
          className="brand-logo"
          onClick={(e) => handleLinkClick(e, '/')}
          aria-label="Shivam Singh Home"
        >
          {portfolioData.identity.name.toUpperCase()}.
        </a>

        {/* Desktop Navigation Links */}
        <nav className="desktop-nav" aria-label="Primary Navigation">
          {portfolioData.navigation.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className={`nav-item ${currentPath === item.href ? 'active' : ''}`}
              onClick={(e) => handleLinkClick(e, item.href)}
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Mobile Hamburger Button */}
        <button
          className={`hamburger-btn ${mobileMenuOpen ? 'open' : ''}`}
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-expanded={mobileMenuOpen}
          aria-controls="mobile-nav-drawer"
          aria-label={mobileMenuOpen ? 'Close Navigation Menu' : 'Open Navigation Menu'}
        >
          <span className="hamburger-line"></span>
          <span className="hamburger-line"></span>
          <span className="hamburger-line"></span>
        </button>
      </div>

      {/* Mobile Drawer */}
      <div 
        id="mobile-nav-drawer" 
        className={`mobile-drawer ${mobileMenuOpen ? 'drawer-open' : ''}`}
        aria-hidden={!mobileMenuOpen}
      >
        <nav className="mobile-nav-links">
          {portfolioData.navigation.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="mobile-nav-item"
              tabIndex={mobileMenuOpen ? 0 : -1}
              onClick={(e) => handleLinkClick(e, item.href)}
            >
              {item.label}
            </a>
          ))}
        </nav>
      </div>

      <style>{`
        .navbar-container {
          position: fixed;
          top: 0;
          left: 0;
          width: 100%;
          height: var(--nav-height);
          background-color: var(--color-bg);
          z-index: 1000;
          border-bottom: 1px solid var(--color-border);
        }
        .navbar-inner {
          max-width: 1440px;
          margin: 0 auto;
          height: 100%;
          padding: 0 40px;
          display: flex;
          align-items: center;
          justify-content: space-between;
        }
        .brand-logo {
          font-size: 15px;
          font-weight: 900;
          letter-spacing: -0.5px;
          color: var(--color-text-main);
          text-transform: uppercase;
        }
        .desktop-nav {
          display: flex;
          align-items: center;
          gap: 40px;
        }
        .nav-item {
          font-size: 13px;
          font-weight: 500;
          color: var(--color-text-main);
          text-transform: uppercase;
          letter-spacing: 0.05em;
          position: relative;
          padding: 4px 0;
          transition: color 0.2s ease;
        }
        .nav-item:hover {
          color: var(--color-accent);
        }
        .nav-item.active {
          font-weight: 800;
        }
        .hamburger-btn {
          display: none;
          flex-direction: column;
          justify-content: space-between;
          width: 24px;
          height: 18px;
          padding: 0;
        }
        .hamburger-line {
          display: block;
          width: 100%;
          height: 2px;
          background-color: var(--color-text-main);
          transition: transform 0.3s ease, opacity 0.3s ease;
        }
        .hamburger-btn.open .hamburger-line:nth-child(1) {
          transform: translateY(8px) rotate(45deg);
        }
        .hamburger-btn.open .hamburger-line:nth-child(2) {
          opacity: 0;
        }
        .hamburger-btn.open .hamburger-line:nth-child(3) {
          transform: translateY(-8px) rotate(-45deg);
        }
        .mobile-drawer {
          display: none;
        }

        @media (max-width: 900px) {
          .navbar-inner {
            padding: 0 20px;
          }
          .desktop-nav {
            display: none;
          }
          .hamburger-btn {
            display: flex;
          }
          .mobile-drawer {
            display: block;
            position: fixed;
            top: var(--nav-height);
            left: 0;
            width: 100vw;
            height: calc(100vh - var(--nav-height));
            background-color: var(--color-bg);
            border-bottom: 1px solid var(--color-border);
            transform: translateY(-100%);
            opacity: 0;
            pointer-events: none;
            transition: transform 0.35s cubic-bezier(0.16, 1, 0.3, 1), opacity 0.3s ease;
            z-index: 999;
          }
          .mobile-drawer.drawer-open {
            transform: translateY(0);
            opacity: 1;
            pointer-events: auto;
          }
          .mobile-nav-links {
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            height: 100%;
            gap: 36px;
          }
          .mobile-nav-item {
            font-size: 22px;
            font-weight: 800;
            letter-spacing: -0.5px;
            color: var(--color-text-main);
          }
        }
      `}</style>
    </header>
  );
};
