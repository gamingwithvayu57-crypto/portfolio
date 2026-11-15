import { ORDER, PROJECTS } from "../data/projectsData";

interface LevelsModalProps {
  onClose: () => void;
  onSelectProject: (key: string) => void;
}

export function LevelsModal({ onClose, onSelectProject }: LevelsModalProps) {
  return (
    <div
      className="modal"
      role="dialog"
      aria-label="Select a level"
      onClick={e => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="mwin">
        <div className="tb">
          <span className="t">LEVEL_SELECT.EXE</span>
          <button className="x" onClick={onClose} aria-label="Close">
            X
          </button>
        </div>
        <div className="mbody">
          <div className="lvbar">
            <span>SELECT A LEVEL</span>
            <span>{ORDER.length} LEVELS · ALL UNLOCKED</span>
          </div>
          <div className="lvpage">
            {ORDER.map((o, i) => {
              const P = PROJECTS[o.k];
              return (
                <button
                  key={o.k}
                  className="lvp"
                  onClick={() => onSelectProject(o.k)}
                  aria-label={`Play Level ${i + 1}: ${P.title}`}
                >
                  <span className="pic">
                    <img src={P.cover} alt={P.title} />
                  </span>
                  <span className="txt">
                    <span className="n">
                      LEVEL {i + 1} · {o.d.toUpperCase()}
                    </span>
                    <b>{P.title}</b>
                    <span className="s">
                      {P.sub ||
                        "A display typeface I drew from the legs of insects, with a poster that shows off the letterforms and how they were made."}
                    </span>
                    <span className="go">PLAY LEVEL ►</span>
                  </span>
                </button>
              );
            })}
          </div>

          <div className="mnext" style={{ justifyContent: "center" }}>
            <button className="pbtn pbtn-close" onClick={onClose} aria-label="Close window">
              ✕ CLOSE LEVEL SELECT
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
