import { useEffect, useRef, useState } from "react";

interface DragonRiderProps {
  onOpenAbout: () => void;
  onLandedChange: (landed: boolean) => void;
}

export function DragonRider({ onOpenAbout, onLandedChange }: DragonRiderProps) {
  const riderRef = useRef<HTMLButtonElement | null>(null);
  const rwRef = useRef<HTMLCanvasElement | null>(null);
  const rbRef = useRef<HTMLCanvasElement | null>(null);
  const rfRef = useRef<HTMLCanvasElement | null>(null);
  const [isLanded, setIsLanded] = useState(false);

  useEffect(() => {
    const GW = 72;
    const GH = 44;
    const C: Record<string, string> = {
      o: "#14182A",
      g: "#4FB868",
      d: "#2E8A49",
      y: "#F6D46A",
      p: "#F07EB4",
      q: "#C24E8C",
      c: "#FFF2C4",
      w: "#FFFFFF",
      r: "#E4263B",
      s: "#F6D02C"
    };

    function grid(): (string | null)[][] {
      return Array.from({ length: GH }, () => Array(GW).fill(null));
    }
    const put = (G: (string | null)[][], x: number, y: number, c: string) => {
      x = Math.round(x);
      y = Math.round(y);
      if (x >= 0 && y >= 0 && x < GW && y < GH) G[y][x] = c;
    };
    const ell = (
      G: (string | null)[][],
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
          if (v <= 1 && (!f || f(x, y))) put(G, x, y, c);
        }
    };
    const line = (
      G: (string | null)[][],
      x0: number,
      y0: number,
      x1: number,
      y1: number,
      w0: number,
      w1: number,
      c: string
    ) => {
      const n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0)) * 2;
      for (let i = 0; i <= n; i++) {
        const t = i / n,
          x = x0 + (x1 - x0) * t,
          y = y0 + (y1 - y0) * t,
          w = (w0 + (w1 - w0) * t) / 2;
        ell(G, x, y, Math.max(0.5, w), Math.max(0.5, w), c);
      }
    };
    const poly = (G: (string | null)[][], pts: [number, number][], c: string) => {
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
          if (ins) put(G, x, y, c);
        }
    };
    const outline = (G: (string | null)[][]) => {
      const O = G.map(r => r.slice());
      for (let y = 0; y < GH; y++)
        for (let x = 0; x < GW; x++)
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
      return O;
    };

    function back() {
      const G = grid();
      // tail
      line(G, 54, 27, 64, 24, 6, 4, C.g);
      line(G, 64, 24, 69, 17, 4, 2, C.g);
      poly(G, [[69, 12], [72, 16], [69, 19], [66, 16]], C.p);
      // far wing
      poly(G, [[44, 21], [50, 10], [56, 14], [52, 22]], C.d);
      // legs
      line(G, 33, 31, 31, 37, 3, 2, C.d);
      line(G, 49, 31, 51, 37, 3, 2, C.d);
      put(G, 30, 38, C.c);
      put(G, 31, 38, C.c);
      put(G, 51, 38, C.c);
      put(G, 52, 38, C.c);
      // body
      ell(G, 41, 26, 16, 8, C.g);
      ell(G, 41, 30, 13, 4.2, C.y, (_x, y) => y >= 29);
      for (let x = 29; x <= 53; x += 2) put(G, x, 31, C.s);
      // spikes
      for (const sx of [30, 35, 47, 52]) {
        poly(G, [[sx, 19], [sx + 2, 15], [sx + 4, 19]], C.p);
      }
      // neck + head
      line(G, 30, 24, 17, 14, 7, 5, C.g);
      line(G, 28, 28, 18, 18, 3, 2, C.y);
      ell(G, 11, 13, 6.5, 4.5, C.g);
      ell(G, 4.5, 15, 4.5, 2.6, C.g);
      ell(G, 6, 17, 4, 1.4, C.y);
      line(G, 13, 9, 19, 3, 2, 1, C.c);
      line(G, 9, 9, 11, 4, 2, 1, C.c);
      poly(G, [[15, 9], [21, 7], [17, 12]], C.p);
      G[11][10] = C.w;
      G[11][11] = C.w;
      G[12][10] = C.w;
      G[12][11] = C.o;
      G[14][2] = C.o;
      return outline(G);
    }

    function wing(up: boolean) {
      const G = grid();
      if (up) {
        poly(G, [[46, 22], [50, 2], [56, 8], [62, 1], [64, 10], [70, 6], [60, 23]], C.p);
        line(G, 49, 21, 51, 4, 1, 1, C.q);
        line(G, 54, 21, 61, 3, 1, 1, C.q);
        line(G, 58, 22, 68, 8, 1, 1, C.q);
      } else {
        poly(G, [[46, 24], [58, 38], [62, 32], [69, 36], [67, 28], [71, 24], [58, 21]], C.p);
        line(G, 50, 24, 59, 36, 1, 1, C.q);
        line(G, 54, 23, 67, 33, 1, 1, C.q);
        line(G, 58, 22, 69, 25, 1, 1, C.q);
      }
      return outline(G);
    }

    function front() {
      const G = grid();
      ell(G, 40, 22.5, 12, 3.2, C.r);
      for (let x = 29; x <= 51; x += 3) put(G, x, 24, C.s);
      return outline(G);
    }

    const paint = (cv: HTMLCanvasElement, G: (string | null)[][]) => {
      const x = cv.getContext("2d");
      if (!x) return;
      x.clearRect(0, 0, GW, GH);
      G.forEach((row, y) =>
        row.forEach((c, i) => {
          if (c) {
            x.fillStyle = c;
            x.fillRect(i, y, 1, 1);
          }
        })
      );
    };

    if (rbRef.current) paint(rbRef.current, back());
    if (rfRef.current) paint(rfRef.current, front());

    const wu = wing(true);
    const wd = wing(false);
    let wingUp = true;
    if (rwRef.current) paint(rwRef.current, wu);

    const wingTimer = setInterval(() => {
      wingUp = !wingUp;
      if (rwRef.current) paint(rwRef.current, wingUp ? wu : wd);
    }, 360);

    // Scroll flight tracking
    const docPos = (el: HTMLElement) => {
      const r = el.getBoundingClientRect();
      return { x: r.left + window.scrollX, y: r.top + window.scrollY };
    };

    let K: [number, number, number][] = [];
    let last = window.scrollY;
    let tilt = 0;
    let currentLanded = false;

    function plan() {
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const small = vw < 960;
      const rig = riderRef.current;
      if (!rig) return;
      const rw = rig.offsetWidth;
      const intro = document.getElementById("intro");
      const ih = intro ? intro.offsetHeight : vh;
      const max = Math.max(1, document.documentElement.scrollHeight - vh);
      const hello = document.getElementById("hello");
      const reach = document.getElementById("reach");
      const spotA = document.getElementById("spotA");
      const spotB = document.getElementById("spotB");

      if (!hello || !reach || !spotA || !spotB) return;

      const hT = docPos(hello).y;
      const hB = hT + hello.offsetHeight;
      const rT = docPos(reach).y;
      const A = docPos(spotA);
      const B = docPos(spotB);
      A.y -= rig.offsetHeight * 0.84;
      A.x -= rw * 0.08;

      K = [
        [0, vw * (small ? 0.52 : 0.68), vh * 0.1],
        [ih * 0.85, small ? (vw - rw) * 0.5 : 8, small ? ih * 0.72 : ih * 0.85 + vh * 0.2],
        [hT - vh * 0.5, A.x, A.y],
        [hB - vh * 0.55, A.x, A.y],
        [rT - vh * 0.45, B.x, B.y],
        [max + 1, B.x, B.y]
      ];
      for (let i = 1; i < K.length; i++) {
        K[i][0] = Math.min(Math.max(K[i][0], K[i - 1][0] + 1), max + i);
      }
    }

    function fly() {
      plan();
      if (K.length < 2) return;
      const s = window.scrollY;
      let i = 0;
      while (i < K.length - 2 && s > K[i + 1][0]) i++;

      const [s0, x0, y0] = K[i];
      const [s1, x1, y1] = K[i + 1];
      const span = s1 - s0 || 1;
      const t = Math.max(0, Math.min(1, (s - s0) / span));
      const e = t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;

      const x = x0 + (x1 - x0) * e;
      const y = y0 + (y1 - y0) * e + (i === 0 || i === 1 || i === 3 ? Math.sin(t * Math.PI) * -24 : 0);
      const dv = s - last;
      last = s;
      tilt += (Math.max(-12, Math.min(12, dv * 0.4)) - tilt) * 0.25;

      const rig = riderRef.current;
      if (rig) {
        rig.style.transform = `translate(${Math.round(x)}px,${Math.round(y)}px) rotate(${i === 2 ? 0 : tilt.toFixed(1)}deg)`;
        const landedState = s >= K[2][0] - 40 && s <= K[3][0];
        if (landedState !== currentLanded) {
          currentLanded = landedState;
          setIsLanded(landedState);
          onLandedChange(landedState);
        }
      }
    }

    plan();
    fly();

    const onScroll = () => fly();
    const onResize = () => {
      plan();
      fly();
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);
    const tiltTimer = setInterval(() => {
      if (Math.abs(tilt) > 0.2) {
        tilt *= 0.6;
        fly();
      }
    }, 120);

    return () => {
      clearInterval(wingTimer);
      clearInterval(tiltTimer);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
    };
  }, [onLandedChange]);

  return (
    <button
      ref={riderRef}
      className={`rider ${isLanded ? "empty" : ""}`}
      onClick={onOpenAbout}
      aria-label="Shivam on a dragon. Open About me"
    >
      <span className="rtip">HI, IT'S ME!</span>
      <div className="rbox">
        <canvas ref={rwRef} className="px-img rw" width="72" height="44" />
        <canvas ref={rbRef} className="px-img rb" width="72" height="44" />
        <img className="px-img guy" src="/img/guy.png" alt="Shivam" />
        <canvas ref={rfRef} className="px-img rf" width="72" height="44" />
      </div>
    </button>
  );
}
