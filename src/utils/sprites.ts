export function renderSprite(rows: string[], pal: Record<string, string>): string {
  const h = rows.length;
  const w = rows[0].length;
  let r = "";
  rows.forEach((row, y) => {
    [...row].forEach((ch, x) => {
      if (ch !== "." && pal[ch]) {
        r += `<rect x="${x}" y="${y}" width="1.02" height="1.02" fill="${pal[ch]}"/>`;
      }
    });
  });
  return `<svg viewBox="0 0 ${w} ${h}" aria-hidden="true">${r}</svg>`;
}

export const P0: Record<string, string> = {
  X: "#14182A",
  W: "#FFFFFF",
  B: "#1747B5",
  L: "#DCE6FA",
  P: "#F07EB4",
  Q: "#FFD3E6",
  Y: "#F6D02C",
  O: "#D9A514",
  G: "#2FB24C",
  R: "#E4263B",
  S: "#2E78E0",
  K: "#9FA6B8",
  D: "#3A3F52"
};

export const PC: Record<string, string> = {
  X: "#1747B5",
  W: "#FFFFFF",
  L: "#DCE6FA",
  Y: "#F6D02C"
};

export const ARROW = [
  "X...........",
  "XX..........",
  "XWX.........",
  "XWWX........",
  "XWWWX.......",
  "XWWWWX......",
  "XWWWWWX.....",
  "XWWWWWWX....",
  "XWWWWWWWX...",
  "XWWWWWWWWX..",
  "XWWWWWWWWWX.",
  "XWWWWWWXXXXX",
  "XWWWXWWX....",
  "XWWX.XWWX...",
  "XWX..XWWX...",
  "XX....XWWX..",
  "X.....XWWX..",
  ".......XWWX.",
  ".......XXX.."
];

export const ARROWB = ARROW.map(r => r.replace(/W/g, "L"));

export const HAND = [
  "....XX.........",
  "...XWWX........",
  "...XWWX........",
  "...XWWX........",
  "...XWWXXX......",
  "...XWWXWWXXX...",
  "...XWWXWWXWWXX.",
  ".XXXWWXWWXWWXWX",
  "XWWXWWWWWWWWXWX",
  "XWWWWWWWWWWWWWX",
  ".XWWWWWWWWWWWWX",
  "..XWWWWWWWWWWWX",
  "..XWWWWWWWWWWX.",
  "...XWWWWWWWWWX.",
  "....XWWWWWWWX..",
  "....XXXXXXXXX.."
];

export const HEART = [
  ".XX...XX.",
  "XPPX.XPPX",
  "XPQPXPPPX",
  "XPPPPPPPX",
  ".XPPPPPX.",
  "..XPPPX..",
  "...XPX...",
  "....X...."
];

export const HEARTB = HEART.map(r => r.replace(/P/g, "S").replace(/Q/g, "L"));

export const PAD = [
  "...XXXXX......XXXXX...",
  "..XWWWWWXXXXXXWWWWWX..",
  ".XWWWWWWWWWWWWWWWWWWX.",
  "XWWWDDWWWWWWWWWWWRWWWX",
  "XWWDDDDWWWWWWWWWSWGWWX",
  "XWWWDDWWWKKWWKKWWYWWWX",
  "XWWWWWWWWWWWWWWWWWWWWX",
  "XWWWWWWWXXXXXXWWWWWWWX",
  "XWWWWWWX......XWWWWWWX",
  ".XWWWWX........XWWWWX.",
  "..XXXX..........XXXX.."
];

export const FOLDER = [
  "..XXXXXX..............",
  ".XYYYYYYX.............",
  "XYYYYYYYYXXXXXXXXXXX..",
  "XYYYYYYYYYYYYYYYYYYYX.",
  "XYYXXXXXXXXXXXXXXXXXXX",
  "XYXYYYYYYYYYYYYYYYYYYX",
  "XYXYYYYYYYYYYYYYYYYYX.",
  "XXYYYYYYYYYYYYYYYYYYX.",
  "XXYYYYYYYYYYYYYYYYYYX.",
  "XYYYYYYYYYYYYYYYYYYX..",
  "XYYYYYYYYYYYYYYYYYYX..",
  "XOOOOOOOOOOOOOOOOOOX..",
  "XXXXXXXXXXXXXXXXXXX..."
];

export const BUBBLE = [
  "..XXXXXXXXXXXX..",
  ".XWWWWWWWWWWWWX.",
  "XWWWWWWWWWWWWWWX",
  "XWWWPPWWWPPWWWWX",
  "XWWPPPPWPPPPWWWX",
  "XWWPQPPPPPPPWWWX",
  "XWWPPPPPPPPPWWWX",
  "XWWWPPPPPPPWWWWX",
  "XWWWWPPPPPWWWWWX",
  "XWWWWWPPPWWWWWWX",
  "XWWWWWWPWWWWWWWX",
  ".XWWWWWWWWWWWWX.",
  "..XXXXWWXXXXXX..",
  "......XWX.......",
  ".......XX......."
];

export const SPARK = [
  "...Y...",
  "...Y...",
  "..YYY..",
  "YYYYYYY",
  "..YYY..",
  "...Y...",
  "...Y..."
];

export const MAXI = [
  "....WWWWW",
  "......WWW",
  ".....W.WW",
  "....W...W",
  "...W.....",
  "..W......",
  "W...W....",
  "WW.W.....",
  "WWW......",
  "WWWWW...."
];

export const CLOUD = [
  "....XXXX........",
  "..XXWWWWXX.XXX..",
  ".XWWWWWWWWXWWWX.",
  "XWWWWWWWWWWWWWWX",
  "XLLLLLLLLLLLLLLX",
  ".XXXXXXXXXXXXXX."
];

export const B1 = [
  "X.....X",
  ".X...X.",
  "..X.X..",
  "...X..."
];

export const B2 = [
  ".......",
  "XXX.XXX",
  "...X...",
  "......."
];
