import { useState, useEffect } from "react";

interface LightboxProps {
  images: [string, string][];
  initialIndex: number;
  onClose: () => void;
}

export function Lightbox({ images, initialIndex, onClose }: LightboxProps) {
  const [currentIndex, setCurrentIndex] = useState(initialIndex);
  const total = images.length;

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      } else if (e.key === "ArrowRight") {
        setCurrentIndex(prev => (prev + 1) % total);
      } else if (e.key === "ArrowLeft") {
        setCurrentIndex(prev => (prev - 1 + total) % total);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onClose, total]);

  if (!images || images.length === 0) return null;
  const [src, cap] = images[currentIndex] || images[0];

  return (
    <div
      className="lb"
      role="dialog"
      aria-modal="true"
      onClick={e => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <button className="pbtn x" onClick={onClose}>
        CLOSE
      </button>
      {total > 1 && (
        <>
          <button
            className="nav pv"
            aria-label="Previous"
            onClick={e => {
              e.stopPropagation();
              setCurrentIndex((currentIndex - 1 + total) % total);
            }}
          >
            ◄
          </button>
          <button
            className="nav nx"
            aria-label="Next"
            onClick={e => {
              e.stopPropagation();
              setCurrentIndex((currentIndex + 1) % total);
            }}
          >
            ►
          </button>
        </>
      )}
      <figure style={{ margin: 0 }} onClick={e => e.stopPropagation()}>
        <img src={src} alt={cap} />
        <p>
          {cap} {total > 1 ? `· ${currentIndex + 1}/${total}` : ""}
        </p>
      </figure>
    </div>
  );
}
