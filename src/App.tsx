import { useState, useEffect } from "react";
import { TopNav } from "./components/TopNav";
import { FloatingDock } from "./components/FloatingDock";
import { DashboardView } from "./components/DashboardView";
import { ProjectsView } from "./components/ProjectsView";
import { ProjectModal } from "./components/ProjectModal";
import { AboutModal } from "./components/AboutModal";
import { Lightbox } from "./components/Lightbox";
import { CursorDot } from "./components/CursorDot";
import { PROJECTS } from "./data/projectsData";
import "./styles/yixiang.css";

export function App() {
  const [currentTab, setCurrentTab] = useState<"dashboard" | "projects">("dashboard");
  const [activeProject, setActiveProject] = useState<string | null>(null);
  const [showAboutModal, setShowAboutModal] = useState(false);
  const [isDark, setIsDark] = useState<boolean>(() => {
    try {
      const saved = localStorage.getItem("theme");
      if (saved) return saved === "dark";
      return window.matchMedia("(prefers-color-scheme: dark)").matches;
    } catch {
      return false;
    }
  });

  // Lightbox state
  const [lightboxImages, setLightboxImages] = useState<[string, string][] | null>(null);
  const [lightboxIndex, setLightboxIndex] = useState(0);

  // Toast state
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Synchronize dark mode class on <html>
  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add("dark");
      try {
        localStorage.setItem("theme", "dark");
      } catch {}
    } else {
      document.documentElement.classList.remove("dark");
      try {
        localStorage.setItem("theme", "light");
      } catch {}
    }
  }, [isDark]);

  // Lock body scroll when modals or lightbox are open
  const isAnyModalOpen = activeProject !== null || showAboutModal || lightboxImages !== null;
  useEffect(() => {
    if (isAnyModalOpen) {
      document.body.classList.add("locked");
    } else {
      document.body.classList.remove("locked");
    }
  }, [isAnyModalOpen]);

  // Toast auto-dismiss
  useEffect(() => {
    if (toastMessage) {
      const timer = setTimeout(() => {
        setToastMessage(null);
      }, 2200);
      return () => clearTimeout(timer);
    }
  }, [toastMessage]);

  const showToast = (msg: string) => {
    setToastMessage(msg);
  };

  const handleCopyEmail = () => {
    const email = "officialshivamsingh.in@gmail.com";
    try {
      navigator.clipboard.writeText(email).then(
        () => showToast("COPIED EMAIL TO CLIPBOARD"),
        () => showToast(email)
      );
    } catch {
      showToast(email);
    }
  };

  // Hash deep-linking
  useEffect(() => {
    const handleHash = () => {
      const h = window.location.hash.slice(1);
      if (PROJECTS[h]) {
        setActiveProject(h);
        setShowAboutModal(false);
      } else if (h === "about") {
        setShowAboutModal(true);
        setActiveProject(null);
      } else if (h === "projects") {
        setCurrentTab("projects");
        setActiveProject(null);
        setShowAboutModal(false);
      }
    };

    handleHash();
    window.addEventListener("hashchange", handleHash);
    return () => window.removeEventListener("hashchange", handleHash);
  }, []);

  const openProject = (key: string) => {
    setActiveProject(key);
    try {
      window.history.replaceState(null, "", `#${key}`);
    } catch {}
  };

  const closeProject = () => {
    setActiveProject(null);
    try {
      window.history.replaceState(null, "", window.location.pathname);
    } catch {}
  };

  const openAbout = () => {
    setShowAboutModal(true);
    try {
      window.history.replaceState(null, "", "#about");
    } catch {}
  };

  const closeAbout = () => {
    setShowAboutModal(false);
    try {
      window.history.replaceState(null, "", window.location.pathname);
    } catch {}
  };

  return (
    <div className="yx-app-root">
      {/* Ambient Liquid Glowing Color Orbs */}
      <div className="yx-ambient-orb yx-orb-1" aria-hidden="true" />
      <div className="yx-ambient-orb yx-orb-2" aria-hidden="true" />
      <div className="yx-ambient-orb yx-orb-3" aria-hidden="true" />

      {/* Custom Fluid Cursor */}
      <CursorDot />

      {/* Sticky Top Navigation Bar */}
      <TopNav onOpenAbout={openAbout} onCopyEmail={handleCopyEmail} />

      {/* Main View Router: Dashboard / Projects */}
      <main>
        {currentTab === "dashboard" ? (
          <DashboardView
            onSelectProject={openProject}
            onOpenProjectsTab={() => {
              setCurrentTab("projects");
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
            onOpenAbout={openAbout}
            onCopyEmail={handleCopyEmail}
            onCopyPhone={() => {
              const phone = "+91 95484 38240";
              try {
                navigator.clipboard.writeText(phone).then(
                  () => showToast("COPIED PHONE NUMBER: +91 95484 38240"),
                  () => showToast(phone)
                );
              } catch {
                showToast(phone);
              }
            }}
            isDark={isDark}
            onToggleTheme={() => setIsDark(prev => !prev)}
          />
        ) : (
          <ProjectsView onSelectProject={openProject} />
        )}
      </main>

      {/* Signature Yi Xiang Floating Bottom Dock */}
      <FloatingDock
        currentTab={currentTab}
        onTabChange={tab => {
          setCurrentTab(tab);
          window.scrollTo({ top: 0, behavior: "smooth" });
        }}
        isDark={isDark}
        onToggleTheme={() => setIsDark(prev => !prev)}
        onCopyEmail={handleCopyEmail}
        onOpenAbout={openAbout}
      />

      {/* Project Case Study Modal */}
      {activeProject && (
        <ProjectModal
          projectKey={activeProject}
          onClose={closeProject}
          onNavigate={key => openProject(key)}
          onOpenLightbox={(imgs, idx) => {
            setLightboxImages(imgs);
            setLightboxIndex(idx);
          }}
        />
      )}

      {/* About Dossier Modal */}
      {showAboutModal && (
        <AboutModal
          onClose={closeAbout}
          onCopyEmail={handleCopyEmail}
          onOpenLightbox={(imgs, idx) => {
            setLightboxImages(imgs);
            setLightboxIndex(idx);
          }}
        />
      )}

      {/* Fullscreen Lightbox Zoom */}
      {lightboxImages && (
        <Lightbox
          key={lightboxIndex}
          images={lightboxImages}
          initialIndex={lightboxIndex}
          onClose={() => setLightboxImages(null)}
        />
      )}

      {/* Minimalist Toast Feedback */}
      {toastMessage && <div className="yx-toast">{toastMessage}</div>}
    </div>
  );
}

export default App;
