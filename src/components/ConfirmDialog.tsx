import { useEffect, useRef } from "react";

interface ConfirmDialogProps {
  onConfirm: () => void;
  onCancel: () => void;
}

export function ConfirmDialog({ onConfirm, onCancel }: ConfirmDialogProps) {
  const yesBtnRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    yesBtnRef.current?.focus();
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onCancel();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onCancel]);

  return (
    <div className="confirm" role="dialog" aria-modal="true">
      <div className="warn" role="alertdialog" aria-label="Warning">
        <div className="in">
          <div className="wt">
            <span>WARNING</span>
            <i aria-hidden="true" onClick={onCancel} style={{ cursor: "pointer" }}>
              x
            </i>
          </div>
          <p>
            DO YOU WANT
            <br />
            TO GO BACK?
          </p>
          <div className="yn">
            <button ref={yesBtnRef} className="cy" onClick={onConfirm}>
              Yes
            </button>
            <button className="cn" onClick={onCancel}>
              No
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
