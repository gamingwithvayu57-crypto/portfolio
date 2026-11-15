import { renderSprite, BUBBLE, P0 } from "../utils/sprites";

interface ContactModalProps {
  onClose: () => void;
  onToast: (msg: string) => void;
}

export function ContactModal({ onClose, onToast }: ContactModalProps) {
  const email = "officialshivamsingh.in@gmail.com";

  const handleCopy = () => {
    try {
      navigator.clipboard.writeText(email).then(
        () => onToast("EMAIL COPIED"),
        () => fallbackCopy()
      );
    } catch {
      fallbackCopy();
    }
  };

  const fallbackCopy = () => {
    const el = document.getElementById("em-code");
    if (el) {
      const range = document.createRange();
      range.selectNodeContents(el);
      const sel = window.getSelection();
      sel?.removeAllRanges();
      sel?.addRange(range);
      onToast("SELECTED · CTRL/CMD+C");
    }
  };

  return (
    <div
      className="modal"
      role="dialog"
      aria-label="Contact Shivam Singh"
      onClick={e => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="mwin">
        <div className="tb">
          <span className="t">SAY_HI.EXE</span>
          <button className="x" onClick={onClose} aria-label="Close">
            X
          </button>
        </div>
        <div className="mbody">
          <div className="lvbar">
            <span>NEW MESSAGE</span>
            <span>♥ ♥ ♥</span>
          </div>
          <div className="mail">
            <div
              style={{ width: "84px", margin: "0 auto 14px" }}
              dangerouslySetInnerHTML={{ __html: renderSprite(BUBBLE, P0) }}
            />
            <p style={{ fontFamily: "var(--px)", color: "var(--blue)", fontSize: "18px", margin: "0 0 10px" }}>
              PLAYER 2, PRESS START
            </p>
            <p style={{ maxWidth: "48ch", margin: "0 auto 18px" }}>
              I’m currently looking for opportunities to learn through real projects, internships, collaborations and
              conversations with designers. If you’re working in UX, Product Design or UX Research, I’d be happy to connect!
            </p>
            <code id="em-code">{email}</code>
            <div style={{ marginTop: "16px" }}>
              <button className="pbtn" onClick={handleCopy}>
                COPY EMAIL
              </button>
            </div>
            <p style={{ fontFamily: "var(--vt)", fontSize: "19px", color: "var(--ink-2)", margin: "18px 0 0" }}>
              DEHRADUN, INDIA · IST (UTC+5:30)
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
