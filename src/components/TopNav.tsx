import { useState } from "react";

interface TopNavProps {
  onOpenAbout: () => void;
  onCopyEmail?: () => void;
}

export function TopNav({ onOpenAbout, onCopyEmail }: TopNavProps) {
  const [searchTerm, setSearchTerm] = useState("");

  return (
    <header className="yx-topnav">
      {/* Search Pill from Image 1 */}
      <div className="yx-search-pill">
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <circle cx="11" cy="11" r="8" />
          <line x1="21" y1="21" x2="16.65" y2="16.65" />
        </svg>
        <input
          type="text"
          placeholder="Search Skills (UX, Research, Systems...)"
          value={searchTerm}
          onChange={e => setSearchTerm(e.target.value)}
          style={{
            background: "transparent",
            border: "none",
            outline: "none",
            color: "var(--color-text-primary)",
            fontSize: "13px",
            width: "100%",
            fontFamily: "inherit"
          }}
        />
      </div>

      {/* Brand Center */}
      <div
        className="yx-brand"
        onClick={onOpenAbout}
        style={{ cursor: "pointer", textAlign: "center" }}
      >
        <h1 className="yx-brand-name" style={{ fontSize: "16px", fontWeight: 700, letterSpacing: "-0.02em" }}>
          Shivam Singh
        </h1>
        <span
          className="yx-brand-sub"
          style={{
            fontFamily: "var(--font-serif)",
            fontStyle: "italic",
            fontSize: "13px",
            color: "var(--color-text-muted)"
          }}
        >
          Product &amp; UX Researcher
        </span>
      </div>

      {/* Action Buttons from Image 1 ("Submit Portfolio", "Log in/Signup") */}
      <div className="yx-top-actions">
        <button
          type="button"
          className="yx-top-btn-dark"
          onClick={onCopyEmail || onOpenAbout}
        >
          Get in Touch
        </button>
        <button
          type="button"
          className="yx-top-btn-outline"
          onClick={onOpenAbout}
        >
          Resume / Bio
        </button>
      </div>
    </header>
  );
}
