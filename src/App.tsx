import { useState, useEffect } from "react";
import { PixelLandscape } from "./components/PixelLandscape";
import { DragonRider } from "./components/DragonRider";
import { StandingAvatar } from "./components/StandingAvatar";
import { ProjectModal } from "./components/ProjectModal";
import { AboutModal } from "./components/AboutModal";
import { ContactModal } from "./components/ContactModal";
import { LevelsModal } from "./components/LevelsModal";
import { ConfirmDialog } from "./components/ConfirmDialog";
import { Lightbox } from "./components/Lightbox";
import { LevelCard } from "./components/LevelCard";
import { ORDER, PROJECTS } from "./data/projectsData";
import {
  renderSprite,
  ARROW,
  ARROWB,
  HAND,
  PAD,
  FOLDER,
  BUBBLE,
  SPARK,
  MAXI,
  CLOUD,
  B1,
  B2,
  P0,
  PC
} from "./utils/sprites";
import "./styles/vanshika.css";

export function App() {
  // Modal states
  const [activeProject, setActiveProject] = useState<string | null>(null);
  const [showLevelsModal, setShowLevelsModal] = useState(false);
  const [showAboutModal, setShowAboutModal] = useState(false);
  const [showContactModal, setShowContactModal] = useState(false);
  const [showConfirmClose, setShowConfirmClose] = useState(false);
  const [pendingCloseAction, setPendingCloseAction] = useState<(() => void) | null>(null);

  // Lightbox state
  const [lightboxImages, setLightboxImages] = useState<[string, string][] | null>(null);
  const [lightboxIndex, setLightboxIndex] = useState(0);

  // Toast state
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Home vs Levels in main window
  const [sceneView, setSceneView] = useState<"home" | "levels">("home");

  // Dragon landed state
  const [isLanded, setIsLanded] = useState(false);

  // Warning dialog state
  const [warnHidden, setWarnHidden] = useState(false);
  const [warnShaking, setWarnShaking] = useState(false);
  const [warnMsg, setWarnMsg] = useState("DO YOU WANT TO<br>SEE MY WORK?");

  // Typing animation states
  const [t1Text, setT1Text] = useState("");
  const [t2Text, setT2Text] = useState("");
  const [t3Text, setT3Text] = useState("");
  const [typingStep, setTypingStep] = useState<"t1" | "t2" | "t3" | "done">("t1");
  const [cueVisible, setCueVisible] = useState(false);
  const [cursorVisible, setCursorVisible] = useState(false);
  const [cursorTarget, setCursorTarget] = useState(false);

  // Loading bar state
  const [fillPercent, setFillPercent] = useState(0);
  const [isReady, setIsReady] = useState(false);
  const [winBooted, setWinBooted] = useState(false);
  const [winBooting, setWinBooting] = useState(false);

  // Lock body scroll when modal is open
  const isAnyModalOpen =
    activeProject !== null || showLevelsModal || showAboutModal || showContactModal || lightboxImages !== null;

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
      }, 1800);
      return () => clearTimeout(timer);
    }
  }, [toastMessage]);

  const showToast = (msg: string) => {
    setToastMessage(msg);
  };

  // Close confirmation handlers
  const requestModalClose = (closeAction: () => void) => {
    setPendingCloseAction(() => closeAction);
    setShowConfirmClose(true);
  };

  const handleConfirmClose = () => {
    setShowConfirmClose(false);
    if (pendingCloseAction) {
      pendingCloseAction();
      setPendingCloseAction(null);
    }
    try {
      window.history.replaceState(null, "", window.location.pathname);
    } catch { }
  };

  const handleCancelClose = () => {
    setShowConfirmClose(false);
    setPendingCloseAction(null);
  };

  // Intro Typing effect
  useEffect(() => {
    const full1 = "WELCOME";
    const full2 = "TO SHIVAM'S DESIGN PORTFOLIO";

    let i = 0;
    const type1 = () => {
      i++;
      setT1Text(full1.slice(0, i));
      if (i < full1.length) {
        setTimeout(type1, 110 + ((Math.random() * 40) | 0));
      } else {
        setTimeout(() => {
          setTypingStep("t2");
          let j = 0;
          const type2 = () => {
            j++;
            setT2Text(full2.slice(0, j));
            if (j < full2.length) {
              setTimeout(type2, 48 + ((Math.random() * 40) | 0));
            } else {
              setTimeout(() => {
                setTypingStep("t3");
                let n = 0;
                const dots = () => {
                  n++;
                  setT3Text(".".repeat(n));
                  if (n < 3) {
                    setTimeout(dots, 320);
                  } else {
                    setTimeout(() => {
                      setTypingStep("done");
                      setCueVisible(true);
                      setCursorVisible(true);
                      setTimeout(() => {
                        setCursorTarget(true);
                      }, 300);
                    }, 320);
                  }
                };
                dots();
              }, 380);
            }
          };
          type2();
        }, 350);
      }
    };
    const startTimer = setTimeout(type1, 300);
    return () => clearTimeout(startTimer);
  }, []);

  // Scroll handler for loading bar & parallax
  useEffect(() => {
    const handleScroll = () => {
      const intro = document.getElementById("intro");
      const ih = intro ? intro.offsetHeight : window.innerHeight;
      const y = window.scrollY;
      const p = Math.max(0, Math.min(1, y / (ih * 0.75)));
      setFillPercent(p);

      if (p >= 1) {
        setIsReady(true);
      } else {
        setIsReady(false);
      }

      if (!winBooted && p > 0.55) {
        setWinBooting(true);
        setTimeout(() => {
          setWinBooted(true);
          setWinBooting(false);
        }, 350);
      }

      const itext = document.getElementById("itext");
      if (itext) {
        itext.style.transform = `translateY(${y * 0.35}px)`;
        itext.style.opacity = String(Math.max(0, 1 - y / (ih * 0.7)));
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll);
    handleScroll();
    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, [winBooted]);

  // Deep linking hash routing
  useEffect(() => {
    const handleHash = () => {
      const h = window.location.hash.slice(1);
      if (PROJECTS[h]) {
        setActiveProject(h);
        setShowLevelsModal(false);
        setShowAboutModal(false);
        setShowContactModal(false);
      } else if (h === "levels") {
        setShowLevelsModal(true);
        setActiveProject(null);
        setShowAboutModal(false);
        setShowContactModal(false);
      } else if (h === "about") {
        setShowAboutModal(true);
        setActiveProject(null);
        setShowLevelsModal(false);
        setShowContactModal(false);
      } else if (h === "contact") {
        setShowContactModal(true);
        setActiveProject(null);
        setShowLevelsModal(false);
        setShowAboutModal(false);
      }
    };

    handleHash();
    window.addEventListener("hashchange", handleHash);
    return () => window.removeEventListener("hashchange", handleHash);
  }, []);

  // Close with ESC key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        if (lightboxImages) {
          setLightboxImages(null);
        } else if (showConfirmClose) {
          setShowConfirmClose(false);
        } else if (activeProject !== null) {
          requestModalClose(() => setActiveProject(null));
        } else if (showLevelsModal) {
          requestModalClose(() => setShowLevelsModal(false));
        } else if (showAboutModal) {
          requestModalClose(() => setShowAboutModal(false));
        } else if (showContactModal) {
          requestModalClose(() => setShowContactModal(false));
        }
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [lightboxImages, showConfirmClose, activeProject, showLevelsModal, showAboutModal, showContactModal]);

  const openProject = (key: string) => {
    setActiveProject(key);
    setShowLevelsModal(false);
    try {
      window.history.replaceState(null, "", `#${key}`);
    } catch { }
  };

  const openLevels = () => {
    setShowLevelsModal(true);
    setActiveProject(null);
    try {
      window.history.replaceState(null, "", "#levels");
    } catch { }
  };

  const openAbout = () => {
    setShowAboutModal(true);
    setActiveProject(null);
    try {
      window.history.replaceState(null, "", "#about");
    } catch { }
  };

  const openContact = () => {
    setShowContactModal(true);
    setShowAboutModal(false);
    setActiveProject(null);
    try {
      window.history.replaceState(null, "", "#contact");
    } catch { }
  };

  const handleCopyEmail = (emailStr: string) => {
    try {
      navigator.clipboard.writeText(emailStr).then(
        () => showToast("EMAIL COPIED"),
        () => fallbackCopy()
      );
    } catch {
      fallbackCopy();
    }
    function fallbackCopy() {
      const el = document.getElementById("hEm");
      if (el) {
        const range = document.createRange();
        range.selectNodeContents(el);
        const sel = window.getSelection();
        sel?.removeAllRanges();
        sel?.addRange(range);
        showToast("SELECTED · CTRL/CMD+C");
      }
    }
  };

  // Warning Popup "No" click handling
  const handleWarnNo = () => {
    setWarnShaking(true);
    setWarnMsg("ARE YOU SURE?<br>IT'S PRETTY GOOD.");
    setTimeout(() => setWarnShaking(false), 400);
  };

  const handleWarnYes = () => {
    setWarnHidden(true);
    setSceneView("levels");
    document.querySelector(".win")?.scrollIntoView({ behavior: "smooth", block: "center" });
  };

  return (
    <div className="stage">
      {/* Intro Section */}
      <section className="intro" id="intro" aria-label="Welcome to Shivam's design portfolio">
        <div className="isky" id="isky" aria-hidden="true">
          {/* Drifting Clouds (safely positioned away from center title) */}
          {[
            [6, 14, 140, 48],
            [18, 40, 110, 62],
            [68, 26, 170, 55],
            [78, 70, 100, 70],
            [88, 58, 130, 80]
          ].map(([y, d, w, dur], i) => (
            <span
              key={i}
              className="cl"
              style={{
                top: `${y}%`,
                width: `${w}px`,
                animationDuration: `${dur}s`,
                animationDelay: `-${d}s`
              }}
              dangerouslySetInnerHTML={{ __html: renderSprite(CLOUD, PC) }}
            />
          ))}

          {/* Twinkling Sparkles */}
          {[
            [12, 18],
            [84, 22],
            [20, 72],
            [88, 66],
            [50, 12],
            [70, 84]
          ].map(([l, t], i) => (
            <span
              key={i}
              className="sp"
              style={{
                left: `${l}%`,
                top: `${t}%`,
                animationDelay: `${i * 0.23}s`
              }}
              dangerouslySetInnerHTML={{ __html: renderSprite(SPARK, P0) }}
            />
          ))}

          {/* Flapping Birds in Sky */}
          {[
            [18, 24, 0],
            [22, 30, -3],
            [16, 36, -6],
            [48, 40, -10],
            [52, 46, -13],
            [34, 28, -20]
          ].map(([t, d, dl], i) => (
            <span
              key={i}
              className="bird"
              style={{
                top: `${t}%`,
                width: `${i % 3 ? 20 : 26}px`,
                animationDuration: `${d}s`,
                animationDelay: `${dl}s`
              }}
            >
              <span className="f1" dangerouslySetInnerHTML={{ __html: renderSprite(B1, { X: "#14182A" }) }} />
              <span className="f2" dangerouslySetInnerHTML={{ __html: renderSprite(B2, { X: "#14182A" }) }} />
            </span>
          ))}
        </div>

        <div className="itext" id="itext">
          <h2 className="w1">
            <span id="t1">{t1Text}</span>
            {typingStep === "t1" && <span className="caret" />}
          </h2>
          <p className="w2">
            <span id="t2">{t2Text}</span>
            {typingStep === "t2" && <span className="caret" />}
          </p>
          <p className="w3" id="t3">
            {typingStep === "t3" ? (
              t3Text
            ) : typingStep === "done" ? (
              <>
                <b>.</b>
                <b>.</b>
                <b>.</b>
              </>
            ) : (
              ""
            )}
          </p>
        </div>

        <button
          className={`cue ${cueVisible ? "on" : ""}`}
          id="cue"
          onClick={() => {
            document.getElementById("loading")?.scrollIntoView({ behavior: "smooth", block: "start" });
          }}
        >
          <span>SCROLL TO START</span>
          <i aria-hidden="true">▼</i>
        </button>

        <span
          className={`icursor ${cursorVisible ? "on" : ""}`}
          id="icursor"
          style={
            cursorTarget
              ? { left: "calc(50% + 70px)", top: "calc(100% - 52px)" }
              : undefined
          }
          aria-hidden="true"
          dangerouslySetInnerHTML={{ __html: renderSprite(ARROW, P0) }}
        />
      </section>

      {/* Scroll-Linked Loading Bar */}
      <div className="loading" id="loading" aria-live="polite">
        <div className="bar" id="bar" aria-hidden="true">
          {Array.from({ length: 14 }).map((_, i) => (
            <i key={i} className={i < Math.round(fillPercent * 14) ? "on" : ""} />
          ))}
        </div>
        <p className={`ltext ${isReady ? "ready" : ""}`} id="ltext">
          {isReady ? "READY. PRESS START" : "LOADING..."}
        </p>
      </div>

      {/* Main Arcade Scene */}
      <div className={`scene ${sceneView === "levels" ? "lvl" : ""}`}>
        {/* Floating Cursors Sprite Group */}
        <div className="spr cursors" aria-hidden="true">
          <span className="c1" dangerouslySetInnerHTML={{ __html: renderSprite(ARROW, P0) }} />
          <span className="c2" dangerouslySetInnerHTML={{ __html: renderSprite(ARROW, P0) }} />
          <span className="c3" dangerouslySetInnerHTML={{ __html: renderSprite(ARROWB, P0) }} />
          <span className="c4" dangerouslySetInnerHTML={{ __html: renderSprite(ARROW, P0) }} />
        </div>

        {/* Twinkling Sparks Group */}
        <div className="spr sparks" aria-hidden="true">
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "4px" }}>
            <span style={{ width: "28px" }} dangerouslySetInnerHTML={{ __html: renderSprite(SPARK, P0) }} />
            <span style={{ width: "20px", marginLeft: "16px" }} dangerouslySetInnerHTML={{ __html: renderSprite(SPARK, P0) }} />
            <span style={{ width: "36px", marginLeft: "20px" }} dangerouslySetInnerHTML={{ __html: renderSprite(SPARK, P0) }} />
          </div>
        </div>

        {/* SHIVAM.EXE Window */}
        <section
          className={`win ${!winBooted && !winBooting ? "pre" : ""} ${winBooting ? "booting" : ""} ${winBooted ? "booted" : ""
            }`}
          aria-label="Shivam Singh portfolio"
        >
          <div className="tb">
            <h1>SHIVAM.EXE</h1>
            <button
              className="max"
              id="max"
              onClick={() => setSceneView(prev => (prev === "home" ? "levels" : "home"))}
              aria-label="Toggle all levels view"
              dangerouslySetInnerHTML={{ __html: `<span style="width:24px;display:block">${renderSprite(MAXI, P0)}</span>` }}
            />
          </div>

          <div className="view" id="view">
            <PixelLandscape />

            {/* Flying Birds inview */}
            {[
              [14, 28, -2],
              [20, 34, -9],
              [11, 40, -16]
            ].map(([t, d, dl], i) => (
              <span
                key={i}
                className="bird inview"
                style={{
                  top: `${t}%`,
                  width: "22px",
                  animationDuration: `${d}s`,
                  animationDelay: `${dl}s`
                }}
              >
                <span className="f1" dangerouslySetInnerHTML={{ __html: renderSprite(B1, { X: "#14182A" }) }} />
                <span className="f2" dangerouslySetInnerHTML={{ __html: renderSprite(B2, { X: "#14182A" }) }} />
              </span>
            ))}

            <div className="crt" aria-hidden="true" />

            {/* Home View Screen */}
            <div className="home" id="home" hidden={sceneView !== "home"}>
              <span className="chip">B.DES UI/UX DESIGN STUDENT · DEHRADUN</span>
              <h2 id="hname" aria-label="Shivam Singh">
                {Array.from("SHIVAM").map((ch, idx) => (
                  <span
                    key={`s-${idx}`}
                    className="ch"
                    aria-hidden="true"
                    style={{ animationDelay: `${idx * 0.05 + 0.35}s` }}
                  >
                    {ch}
                  </span>
                ))}
                <br />
                {Array.from("SINGH").map((ch, idx) => (
                  <span
                    key={`si-${idx}`}
                    className="ch"
                    aria-hidden="true"
                    style={{ animationDelay: `${(idx + 6) * 0.05 + 0.35}s` }}
                  >
                    {ch}
                  </span>
                ))}
              </h2>
              <button
                className="start"
                id="start"
                onClick={() => setSceneView("levels")}
              >
                START
                <span
                  className="hand"
                  dangerouslySetInnerHTML={{ __html: renderSprite(HAND, P0) }}
                />
              </button>
            </div>

            {/* Levels View Screen */}
            <div className="levels" id="levels" hidden={sceneView !== "levels"}>
              <h2>SELECT A LEVEL</h2>
              <div className="lvgrid" id="lvgrid">
                {ORDER.map((o, i) => (
                  <LevelCard key={o.k} orderItem={o} index={i} onOpen={openProject} />
                ))}
              </div>
              <button className="back" id="back" onClick={() => setSceneView("home")}>
                ◄ BACK TO TITLE
              </button>
            </div>
          </div>
        </section>

        {/* Warning Dialog Card */}
        {!warnHidden && (
          <div
            className={`warn ${warnShaking ? "shake" : ""}`}
            id="warn"
            role="group"
            aria-label="Warning"
          >
            <div className="in">
              <div className="wt">
                <span>WARNING</span>
                <button className="wx" id="wx" onClick={() => setWarnHidden(true)} aria-label="Close warning">
                  x
                </button>
              </div>
              <p id="wmsg" dangerouslySetInnerHTML={{ __html: warnMsg }} />
              <div className="yn">
                <button id="wy" onClick={handleWarnYes}>
                  Yes
                </button>
                <button id="wn" onClick={handleWarnNo}>
                  No
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Floating Side Toys */}
        <div className="toys">
          <button
            className="spr pad"
            id="pad"
            onClick={openLevels}
            aria-label="Select a level"
          >
            <span className="toy-ico" dangerouslySetInnerHTML={{ __html: renderSprite(PAD, P0) }} />
            <span className="lab">PLAY</span>
          </button>
          <button
            className="spr bub"
            id="bub"
            onClick={openContact}
            aria-label="Contact"
          >
            <span className="toy-ico" dangerouslySetInnerHTML={{ __html: renderSprite(BUBBLE, P0) }} />
            <span className="lab">SAY HI</span>
          </button>
          <button
            className="spr fold"
            id="fold"
            onClick={openAbout}
            aria-label="About me"
          >
            <span className="toy-ico" dangerouslySetInnerHTML={{ __html: renderSprite(FOLDER, P0) }} />
            <span className="lab">ABOUT</span>
          </button>
        </div>
      </div>

      <p className="sign">@SHIVAMSINGH</p>

      {/* Dragon Rider with Scroll Choreography */}
      <DragonRider
        onOpenAbout={openAbout}
        onLandedChange={landed => setIsLanded(landed)}
      />

      {/* Hello World (Short About) Section */}
      <section className="hello" id="hello" aria-label="About Shivam Singh">
        <div className="hwin">
          <div className="tb">
            <span className="t">HELLO_WORLD.TXT</span>
            <span className="dots" aria-hidden="true">
              <i />
              <i />
              <i />
            </span>
          </div>
          <div className="hbody">
            <div className="ground" aria-hidden="true">
              <span className="spot" id="spotA" />
              <StandingAvatar isLanded={isLanded} />
              <div className="grass" />
            </div>
            <div className="htext">
              <p className="kick">PLAYER 1 · B.DES UI/UX DESIGN STUDENT</p>
              <h2>Hi, I’m Shivam!</h2>
              <p>
                I’m a B.Des UI/UX Design student from Graphic Era Deemed to be University, Dehradun. I explore how we make
                digital products easier to understand and easier to use, connecting UX research, user flows, and thoughtful
                interface design.
              </p>
              <div className="mini-stats">
                <div>
                  <b>2ND</b>
                  <span>YEAR B.DES</span>
                </div>
                <div>
                  <b>{ORDER.length}</b>
                  <span>LEVELS</span>
                </div>
                <div>
                  <b>4</b>
                  <span>CERTIFICATES</span>
                </div>
              </div>
              <div className="hbtns">
                <button className="pbtn" id="hAbout" onClick={openAbout}>
                  FULL ABOUT ME ►
                </button>
                <button className="pbtn" id="hPlay" onClick={openLevels}>
                  SEE MY WORK ►
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Final Level / Reach Contact Section */}
      <section className="reach" id="reach" aria-label="Contact">
        <p className="kick">FINAL LEVEL</p>
        <h2>Let’s make something.</h2>
        <p className="rsub">
          Open to internships, collaborations, and discussions in UX Research, Product Design, and UI Design.
        </p>
        <div className="rgrid">
          <a
            className="rcard li"
            href="https://www.linkedin.com/in/shivam-singh-uxdesigner"
            target="_blank"
            rel="noopener noreferrer"
          >
            <span className="ico">in</span>
            <span>
              <small>LINKEDIN</small>
              <b>shivam-singh-uxdesigner</b>
            </span>
            <span className="arr">↗</span>
          </a>
          <div className="rcard em">
            <span className="ico">@</span>
            <span>
              <small>EMAIL</small>
              <b id="hEm">officialshivamsingh.in@gmail.com</b>
            </span>
            <button className="pbtn" id="hCp" onClick={() => handleCopyEmail("officialshivamsingh.in@gmail.com")}>
              COPY
            </button>
          </div>
          <span className="spot" id="spotB" />
        </div>
        <p className="fin">THANKS FOR PLAYING · @SHIVAMSINGH · 2026</p>
      </section>

      {/* Modals */}
      {activeProject && (
        <ProjectModal
          projectKey={activeProject}
          onClose={() => requestModalClose(() => setActiveProject(null))}
          onNavigate={key => openProject(key)}
          onOpenLightbox={(imgs, idx) => {
            setLightboxImages(imgs);
            setLightboxIndex(idx);
          }}
        />
      )}

      {showLevelsModal && (
        <LevelsModal
          onClose={() => requestModalClose(() => setShowLevelsModal(false))}
          onSelectProject={key => openProject(key)}
        />
      )}

      {showAboutModal && (
        <AboutModal
          onClose={() => requestModalClose(() => setShowAboutModal(false))}
          onOpenContact={openContact}
          onOpenLightbox={(imgs, idx) => {
            setLightboxImages(imgs);
            setLightboxIndex(idx);
          }}
        />
      )}

      {showContactModal && (
        <ContactModal
          onClose={() => requestModalClose(() => setShowContactModal(false))}
          onToast={showToast}
        />
      )}

      {/* Close confirmation prompt */}
      {showConfirmClose && (
        <ConfirmDialog
          onConfirm={handleConfirmClose}
          onCancel={handleCancelClose}
        />
      )}

      {/* Lightbox */}
      {lightboxImages && (
        <Lightbox
          key={lightboxIndex}
          images={lightboxImages}
          initialIndex={lightboxIndex}
          onClose={() => setLightboxImages(null)}
        />
      )}

      {/* Toast Notification */}
      {toastMessage && <div className="toast">{toastMessage}</div>}
    </div>
  );
}

export default App;
