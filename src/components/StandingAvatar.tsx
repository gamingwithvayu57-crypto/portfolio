import { useEffect, useRef } from "react";

interface StandingAvatarProps {
  isLanded: boolean;
}

export function StandingAvatar({ isLanded }: StandingAvatarProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const W = 30;
    const H = 56;
    const C: Record<string, string> = {
      o: "#14182A", // Dark ink outlines
      h: "#161822", // Hair dark
      H: "#3A2A20", // Hair highlights
      s: "#FDB070", // Skin tone
      S: "#E58A57", // Skin shadow
      b: "#1747B5", // Cobalt designer jacket
      B: "#0D2F80", // Jacket shadow
      w: "#FFFFFF", // White shirt & sneakers
      j: "#232A3B", // Dark denim jeans
      k: "#14182A", // Dark shoes base
      l: "#C8102E", // Lip accent
      p: "#F4EEE6"  // Sneaker accent
    };

    function draw(cv: HTMLCanvasElement, wink: boolean) {
      const G: (string | null)[][] = Array.from({ length: H }, () => Array(W).fill(null));
      const put = (x: number, y: number, c: string) => {
        x = Math.round(x);
        y = Math.round(y);
        if (x >= 0 && y >= 0 && x < W && y < H) G[y][x] = c;
      };
      const ell = (
        cx: number,
        cy: number,
        rx: number,
        ry: number,
        c: string,
        f?: (x: number, y: number) => boolean
      ) => {
        for (let y = Math.floor(cy - ry); y <= cy + ry; y++)
          for (let x = Math.floor(cx - rx); x <= cx + rx; x++) {
            const v = Math.pow(x - cx, 2) / (rx * rx) + Math.pow(y - cy, 2) / (ry * ry);
            if (v <= 1 && (!f || f(x, y))) put(x, y, c);
          }
      };
      const line = (x0: number, y0: number, x1: number, y1: number, w: number, c: string) => {
        const n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0)) * 2;
        for (let i = 0; i <= n; i++) {
          const t = i / n;
          ell(x0 + (x1 - x0) * t, y0 + (y1 - y0) * t, w / 2, w / 2, c);
        }
      };
      const poly = (pts: [number, number][], c: string) => {
        const xs = pts.map(p => p[0]),
          ys = pts.map(p => p[1]);
        for (let y = Math.min(...ys); y <= Math.max(...ys); y++)
          for (let x = Math.min(...xs); x <= Math.max(...xs); x++) {
            let ins = false;
            for (let i = 0, j = pts.length - 1; i < pts.length; j = i++) {
              const [xi, yi] = pts[i],
                [xj, yj] = pts[j];
              if (yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) ins = !ins;
            }
            if (ins) put(x, y, c);
          }
      };

      // Hair volume (clean modern crop with textured side fade)
      ell(15, 9, 7.5, 7, C.h);
      [
        [9, 10], [21, 10], [10, 6], [20, 6], [12, 4], [18, 4], [15, 3]
      ].forEach(([x, y]) => ell(x, y, 2.2, 2.2, C.h));
      [[11, 5], [17, 5], [14, 4]].forEach(([x, y]) => put(x, y, C.H));

      // Neck & collar
      poly([[13, 16], [17, 16], [16, 20], [14, 20]], C.s);
      put(15, 21, C.s);

      // Face
      ell(15, 12, 4.6, 5, C.s);
      ell(15, 14.6, 3.2, 1.6, C.s);

      // Hair bangs / quiff
      ell(15, 7.2, 5.2, 2.4, C.h, (_x, y) => y <= 8.2);
      put(12, 8, C.h);
      put(18, 8, C.h);
      put(14, 6, C.H);
      put(16, 6, C.H);

      // Eyes & features
      put(13, 12, C.o);
      if (wink) {
        put(16.5, 12, C.o);
        put(17.5, 12, C.o);
      } else {
        put(17, 12, C.o);
        put(17, 11, C.o);
      }
      put(13, 11, C.o);
      put(12, 14, C.S);
      put(18, 14, C.S);
      put(14.5, 15.5, C.l);
      put(15.5, 15.5, C.l);

      // Designer Jacket / Hoodie (Cobalt with white tee center)
      poly([[10, 20], [20, 20], [22, 36], [8, 36]], C.b);
      poly([[13, 20], [17, 20], [16, 36], [14, 36]], C.w); // Inner white tee
      line(8, 35.5, 22, 35.5, 1, C.B);

      // Left arm on hip
      line(20, 21, 24.5, 26, 2.6, C.b);
      line(24.5, 26, 21.5, 30, 2.6, C.s);
      ell(21, 30, 1.6, 1.6, C.s);

      // Raised arm making V sign (peace sign)
      line(10, 21, 6.5, 15, 2.6, C.b);
      line(6.5, 15, 6.5, 9, 2.4, C.s);
      ell(6.5, 8.5, 1.8, 1.8, C.s);
      line(5.8, 7.5, 4.2, 3, 1.2, C.s); // V finger 1
      line(7.2, 7.5, 8.8, 3, 1.2, C.s); // V finger 2

      // Jeans / Trousers (Dark denim)
      line(11.5, 36, 11.5, 48, 3.2, C.j);
      line(18.5, 36, 18.5, 48, 3.2, C.j);

      // White sneakers
      ell(11.5, 51.5, 2.8, 1.8, C.w);
      ell(18.5, 51.5, 2.8, 1.8, C.w);
      put(10, 52, C.k);
      put(19, 52, C.k);

      // Outline
      const O = G.map(r => r.slice());
      for (let y = 0; y < H; y++)
        for (let x = 0; x < W; x++)
          if (!G[y][x]) {
            for (const [a, b] of [
              [1, 0],
              [-1, 0],
              [0, 1],
              [0, -1]
            ]) {
              const v = G[y + b]?.[x + a];
              if (v && v !== C.o) {
                O[y][x] = C.o;
                break;
              }
            }
          }

      cv.width = W;
      cv.height = H;
      const x = cv.getContext("2d");
      if (!x) return;
      x.clearRect(0, 0, W, H);
      O.forEach((row, y) =>
        row.forEach((c, i) => {
          if (c) {
            x.fillStyle = c;
            x.fillRect(i, y, 1, 1);
          }
        })
      );
    }

    const cv = canvasRef.current;
    if (!cv) return;
    let winkState = false;
    draw(cv, false);

    const timer = setInterval(() => {
      winkState = !winkState;
      draw(cv, winkState);
    }, 900);

    return () => clearInterval(timer);
  }, []);

  return (
    <div id="stand" className={`stand ${isLanded ? "on" : ""}`}>
      <span className="vb">✌ HI!</span>
      <canvas ref={canvasRef} className="px-img" width="30" height="56" />
    </div>
  );
}
