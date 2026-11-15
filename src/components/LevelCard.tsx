import { useEffect, useRef } from "react";
import { type OrderItem, PROJECTS } from "../data/projectsData";

interface LevelCardProps {
  orderItem: OrderItem;
  index: number;
  onOpen: (key: string) => void;
}

export function LevelCard({ orderItem, index, onOpen }: LevelCardProps) {
  const P = PROJECTS[orderItem.k];
  const imgRef = useRef<HTMLImageElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const img = imgRef.current;
    const cv = canvasRef.current;
    if (!img || !cv) return;

    const paint = () => {
      try {
        const x = cv.getContext("2d");
        if (!x) return;
        const s = Math.min(img.naturalWidth, img.naturalHeight);
        x.imageSmoothingEnabled = true;
        x.drawImage(img, (img.naturalWidth - s) / 2, (img.naturalHeight - s) / 2, s, s, 0, 0, 20, 20);
      } catch {
        cv.style.display = "none";
      }
    };

    if (img.complete && img.naturalWidth) {
      paint();
    } else {
      img.addEventListener("load", paint);
      return () => img.removeEventListener("load", paint);
    }
  }, [P?.cover]);

  if (!P) return null;

  return (
    <button
      className="lv"
      onClick={() => onOpen(orderItem.k)}
      aria-label={`Open Level ${index + 1}: ${P.title}`}
    >
      <span className="pic">
        <img ref={imgRef} src={P.cover} alt={P.title} />
        <canvas ref={canvasRef} width="20" height="20" className="px-img" />
      </span>
      <span className="lv-info">
        <span className="n">LEVEL {index + 1}</span>
        <b>{orderItem.n}</b>
        <span className="d">{orderItem.d}</span>
      </span>
    </button>
  );
}
