import { useEffect, useState } from "react";

interface TopNavProps {
  onOpenAbout: () => void;
}

export function TopNav({ onOpenAbout }: TopNavProps) {
  const [timeStr, setTimeStr] = useState("");

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setTimeStr(
        now.toLocaleTimeString("en-US", {
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
          hour12: true
        })
      );
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <header className="yx-topnav">
      <div className="yx-brand" onClick={onOpenAbout} style={{ cursor: "pointer" }}>
        <h1 className="yx-brand-name">Shivam Singh</h1>
        <span className="yx-brand-sub">UI/UX Designer &amp; Researcher</span>
      </div>

      <div className="yx-nav-meta">
        <div className="yx-meta-item">
          <span className="yx-meta-label">Currently</span>
          <span className="yx-meta-val">
            <span className="yx-live-pulse" />
            Graphic Era University
          </span>
        </div>

        <div className="yx-meta-item">
          <span className="yx-meta-label">Program</span>
          <span className="yx-meta-val">B.Des (UI/UX)</span>
        </div>

        <div className="yx-meta-item">
          <span className="yx-meta-label">Location</span>
          <span className="yx-meta-val">Dehradun, IN</span>
        </div>

        <div className="yx-meta-item">
          <span className="yx-meta-label">Local Time</span>
          <span className="yx-meta-val" style={{ fontFamily: "var(--font-mono)", fontSize: "12px" }}>
            {timeStr || "05:30:00 PM"} IST
          </span>
        </div>
      </div>
    </header>
  );
}
