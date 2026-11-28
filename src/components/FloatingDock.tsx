interface FloatingDockProps {
  currentTab: "dashboard" | "projects";
  onTabChange: (tab: "dashboard" | "projects") => void;
  isDark: boolean;
  onToggleTheme: () => void;
  onCopyEmail: () => void;
  onOpenAbout: () => void;
}

export function FloatingDock({
  currentTab,
  onTabChange,
  isDark,
  onToggleTheme,
  onCopyEmail,
  onOpenAbout
}: FloatingDockProps) {
  return (
    <nav className="yx-dock-wrapper" aria-label="Quick Navigation Dock">
      <div className="yx-dock-switch" role="tablist">
        <button
          type="button"
          role="tab"
          aria-selected={currentTab === "dashboard"}
          className={`yx-dock-btn ${currentTab === "dashboard" ? "active" : ""}`}
          onClick={() => onTabChange("dashboard")}
        >
          Dashboard
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={currentTab === "projects"}
          className={`yx-dock-btn ${currentTab === "projects" ? "active" : ""}`}
          onClick={() => onTabChange("projects")}
        >
          Projects
        </button>
      </div>

      <div className="yx-dock-sep" />

      {/* Theme Toggle Icon */}
      <button
        type="button"
        className="yx-dock-icon-btn"
        onClick={onToggleTheme}
        aria-label="Toggle theme"
      >
        <span className="yx-dock-tooltip">{isDark ? "Light Mode" : "Dark Mode"}</span>
        {isDark ? (
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="12" cy="12" r="5" />
            <line x1="12" y1="1" x2="12" y2="3" />
            <line x1="12" y1="21" x2="12" y2="23" />
            <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" />
            <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
            <line x1="1" y1="12" x2="3" y2="12" />
            <line x1="21" y1="12" x2="23" y2="12" />
            <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" />
            <line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
          </svg>
        ) : (
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
          </svg>
        )}
      </button>

      {/* Email Copy Icon */}
      <button
        type="button"
        className="yx-dock-icon-btn"
        onClick={onCopyEmail}
        aria-label="Copy Email Address"
      >
        <span className="yx-dock-tooltip">Copy Email</span>
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
          <polyline points="22,6 12,13 2,6" />
        </svg>
      </button>

      {/* LinkedIn Link */}
      <a
        className="yx-dock-icon-btn"
        href="https://www.linkedin.com/in/shivam-singh-uxdesigner"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="LinkedIn Profile (opens in new tab)"
      >
        <span className="yx-dock-tooltip">LinkedIn ↗</span>
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
          <rect x="2" y="9" width="4" height="12" />
          <circle cx="4" cy="4" r="2" />
        </svg>
      </a>

      {/* GitHub Link */}
      <a
        className="yx-dock-icon-btn"
        href="https://github.com/gamingwithvayu57-crypto"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="GitHub Profile (opens in new tab)"
      >
        <span className="yx-dock-tooltip">GitHub ↗</span>
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
        </svg>
      </a>

      {/* About Modal Toggle */}
      <button
        type="button"
        className="yx-dock-icon-btn"
        onClick={onOpenAbout}
        aria-label="View About Me"
      >
        <span className="yx-dock-tooltip">About Me</span>
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
          <circle cx="12" cy="7" r="4" />
        </svg>
      </button>
    </nav>
  );
}
