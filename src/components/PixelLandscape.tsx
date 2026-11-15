import { useEffect, useRef } from "react";

export function PixelLandscape() {
  const landRef = useRef<HTMLCanvasElement | null>(null);
  const cloudsRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const c = landRef.current;
    if (!c) return;
    const x = c.getContext("2d");
    if (!x) return;
    const W = c.width;
    const H = c.height;
    let seed = 7;
    const rnd = () => {
      seed = (seed * 16807) % 2147483647;
      return seed / 2147483647;
    };
    const px = (a: number, b: number, col: string) => {
      x.fillStyle = col;
      x.fillRect(a | 0, b | 0, 1, 1);
    };

    // sky bands with dither
    const sky = ["#2F6FD6", "#3A7EE0", "#4A8EE8", "#5B9EEE", "#70B0F2", "#88C2F5", "#A3D2F7"];
    const bh = Math.ceil((H * 0.62) / sky.length);
    for (let y = 0; y < H; y++) {
      const bi = Math.min(sky.length - 1, Math.floor(y / bh));
      for (let i = 0; i < W; i++) {
        let col = sky[bi];
        if (y % bh === bh - 1 && bi < sky.length - 1 && (i + y) % 2) col = sky[bi + 1];
        px(i, y, col);
      }
    }

    // mountain ridge helper
    const ridge = (
      base: number,
      amp: number,
      freqs: [number, number, number][],
      colA: string,
      colB: string,
      snow: number,
      peach: boolean
    ) => {
      const hs: number[] = [];
      for (let i = 0; i < W; i++) {
        let h = base;
        freqs.forEach(([f, p, a]) => (h -= Math.abs(Math.sin(i * f + p)) * a * amp));
        hs.push(Math.round(h));
      }
      for (let i = 0; i < W; i++) {
        const top = hs[i];
        const slope = (hs[i + 3] ?? top) - (hs[i - 3] ?? top);
        for (let y = top; y < H; y++) {
          let col = slope > 0 ? colB : colA;
          if (snow && top < snow && y < snow + 2 + ((i * 7) % 4)) {
            col = slope > 0 ? "#C9D6EE" : peach && y - top < 4 ? "#F6CDB0" : "#F3F6FB";
          }
          px(i, y, col);
        }
      }
      return hs;
    };
    ridge(98, 1, [[0.018, 0.6, 30], [0.041, 1.9, 12], [0.09, 0.3, 4]], "#7E9AD6", "#6A88CC", 64, true);
    ridge(108, 1, [[0.026, 2.4, 20], [0.07, 1.1, 6]], "#4F6DB4", "#4462A8", 0, false);
    ridge(118, 1, [[0.035, 0.2, 10], [0.012, 1.4, 8]], "#36559A", "#2F4E91", 0, false);

    // river
    for (let y = 118; y < H; y++) {
      const cx = W * 0.52 + Math.sin(y * 0.11) * 26 + (y - 118) * 0.6;
      const w = 2 + (y - 118) * 0.5;
      for (let i = -w; i <= w; i++) {
        px(cx + i, y, (i + y) % 7 === 0 ? "#E8F6FF" : Math.abs(i) > w - 1 ? "#5FA8E0" : "#7CC4F2");
      }
    }

    // pine forests
    const pine = (tx: number, ty: number, h: number, dark: boolean) => {
      for (let k = 0; k < h; k++) {
        const w = Math.floor(k / 2.2) + 1;
        for (let i = -w; i <= w; i++) {
          px(tx + i, ty + k, i < 0 ? (dark ? "#16403A" : "#21564A") : dark ? "#1E5145" : "#2E6E5A");
        }
      }
      px(tx, ty + h, "#4A3326");
      px(tx, ty + h + 1, "#4A3326");
    };
    for (let i = 0; i < 70; i++) {
      const tx = rnd() * W;
      const ty = 112 + rnd() * 18;
      const d = Math.abs(tx - W * 0.52 - Math.sin(ty * 0.11) * 26) < 10;
      if (!d) pine(tx, ty, 8 + rnd() * 8, rnd() > 0.5);
    }
    for (let i = 0; i < 16; i++) {
      const side = rnd() > 0.5;
      const tx = side ? rnd() * 70 : W - rnd() * 60;
      pine(tx, 112 + rnd() * 20, 16 + rnd() * 10, true);
    }

    // rocks foreground
    const rock = (cx: number, cy: number, rx: number, ry: number) => {
      for (let y = -ry; y <= ry; y++) {
        for (let i = -rx; i <= rx; i++) {
          if ((i * i) / (rx * rx) + (y * y) / (ry * ry) <= 1) {
            let col = "#8E95A5";
            if (y < -ry * 0.35 && i < rx * 0.3) col = "#B7BDC9";
            if (y > ry * 0.4 || i > rx * 0.6) col = "#626877";
            if ((i * 3 + y * 5) % 11 === 0) col = "#7A8191";
            px(cx + i, cy + y, col);
          }
        }
      }
    };
    rock(18, 160, 26, 14);
    rock(58, 166, 20, 10);
    rock(112, 168, 18, 8);
    rock(214, 166, 22, 10);
    rock(270, 160, 30, 15);
    rock(310, 166, 16, 10);

    // grass + flowers
    for (let i = 0; i < W; i += 1) {
      if (rnd() > 0.6) {
        const gy = 150 + rnd() * 16;
        px(i, gy, "#3F8F4A");
        px(i, gy - 1, "#5DB25E");
      }
    }
    const flower = (fx: number, fy: number) => {
      px(fx, fy + 1, "#3F8F4A");
      px(fx, fy + 2, "#3F8F4A");
      px(fx, fy, "#FFE27A");
      [[1, 0], [-1, 0], [0, 1], [0, -1]].forEach(([a, b]) => px(fx + a, fy + b, "#F27BB0"));
    };
    for (let i = 0; i < 26; i++) flower(80 + rnd() * 170, 146 + rnd() * 16);
  }, []);

  useEffect(() => {
    const c = cloudsRef.current;
    if (!c) return;
    const x = c.getContext("2d");
    if (!x) return;
    const px = (a: number, b: number, col: string) => {
      x.fillStyle = col;
      x.fillRect(a | 0, b | 0, 1, 1);
    };
    const cloud = (cx: number, cy: number, s: number) => {
      [[0, 0, 6], [6, -2, 7], [13, 0, 6], [-5, 2, 4], [18, 2, 4]].forEach(([dx, dy, r]) => {
        r *= s;
        for (let yy = -r; yy <= r; yy++) {
          for (let xx = -r * 1.6; xx <= r * 1.6; xx++) {
            if ((xx * xx) / (2.56 * r * r) + (yy * yy) / (r * r) <= 1 && yy <= r * 0.55) {
              px(cx + dx * s + xx, cy + dy * s + yy, yy > r * 0.25 ? "#D9E8F7" : yy < -r * 0.5 ? "#FFFFFF" : "#F4F8FC");
            }
          }
        }
      });
    };
    [[30, 22, 1], [92, 12, 0.8], [150, 30, 0.7], [212, 16, 1], [276, 28, 0.9], [250, 48, 0.55], [60, 52, 0.5]].forEach(
      ([a, b, s]) => {
        cloud(a, b, s);
        cloud(a + 320, b, s);
      }
    );
  }, []);

  return (
    <>
      <canvas id="land" ref={landRef} className="px-img" width="320" height="168" aria-hidden="true" />
      <canvas id="clouds" ref={cloudsRef} className="px-img" width="640" height="168" aria-hidden="true" />
    </>
  );
}
