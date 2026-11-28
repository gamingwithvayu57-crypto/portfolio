interface FloatingDockProps {
  currentTab: "dashboard" | "projects";
  onTabChange: (tab: "dashboard" | "projects") => void;
  isDark?: boolean;
  onToggleTheme?: () => void;
  onCopyEmail?: () => void;
  onOpenAbout: () => void;
}

export function FloatingDock({
  currentTab,
  onTabChange,
  isDark: _isDark,
  onToggleTheme: _onToggleTheme,
  onCopyEmail: _onCopyEmail,
  onOpenAbout
}: FloatingDockProps) {
  return (
    <nav className="yx-dock-container" aria-label="Bottom Navigation Dock">
      {/* Segmented Switch: Dashboard / Project */}
      <div className="yx-dock-segment" role="tablist">
        <button
          type="button"
          role="tab"
          aria-selected={currentTab === "dashboard"}
          className={`yx-dock-tab ${currentTab === "dashboard" ? "active" : ""}`}
          onClick={() => onTabChange("dashboard")}
        >
          Dashboard
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={currentTab === "projects"}
          className={`yx-dock-tab ${currentTab === "projects" ? "active" : ""}`}
          onClick={() => onTabChange("projects")}
        >
          Project
        </button>
      </div>

      <div style={{ width: "1px", height: "20px", background: "var(--color-border-default)", margin: "0 2px" }} />

      {/* Bento Grid Icon Button */}
      <button
        type="button"
        className="yx-dock-icon"
        onClick={() => onTabChange("projects")}
        aria-label="View Projects Grid"
      >
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <rect x="3" y="3" width="7" height="7" rx="1.5" />
          <rect x="14" y="3" width="7" height="7" rx="1.5" />
          <rect x="14" y="14" width="7" height="7" rx="1.5" />
          <rect x="3" y="14" width="7" height="7" rx="1.5" />
        </svg>
      </button>

      {/* Instagram / Dossier Icon Button */}
      <button
        type="button"
        className="yx-dock-icon"
        onClick={onOpenAbout}
        aria-label="Open About Dossier"
      >
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
          <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
          <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
        </svg>
      </button>
    </nav>
  );
}
