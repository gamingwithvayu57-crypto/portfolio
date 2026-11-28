export function MoodboardAsset() {
  return (
    <div className="yx-moodboard-center">
      {/* Custom Liquid Groovy Typography for "shivam" */}
      <svg
        className="yx-fluid-title-svg"
        viewBox="0 0 380 90"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-label="shivam logo in fluid typography"
      >
        <defs>
          <linearGradient id="shivamFluidGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="var(--color-text-primary)" />
            <stop offset="100%" stopColor="var(--color-text-secondary)" />
          </linearGradient>
          <filter id="liquidGlow" x="-20%" y="-20%" width="140%" height="140%">
            <feDropShadow dx="0" dy="4" stdDeviation="6" floodColor="rgba(0,0,0,0.25)" />
          </filter>
        </defs>

        <g filter="url(#liquidGlow)">
          {/* Letter 's' */}
          <path
            d="M 45 28 C 35 18 20 22 18 34 C 16 44 32 48 40 52 C 52 57 56 68 50 78 C 42 88 22 88 12 76 C 9 72 10 68 15 67 C 19 66 21 70 26 74 C 33 80 43 78 45 70 C 47 62 34 57 26 53 C 14 47 10 38 14 26 C 18 14 36 10 49 19 C 53 22 51 26 48 27 C 46 28 45 28 45 28 Z"
            fill="url(#shivamFluidGrad)"
          />

          {/* Letter 'h' */}
          <path
            d="M 62 12 C 65 12 68 15 68 19 L 68 44 C 74 34 84 32 94 34 C 104 36 108 44 108 55 L 108 76 C 108 80 105 83 101 83 C 97 83 94 80 94 76 L 94 57 C 94 49 90 44 82 44 C 74 44 68 50 68 60 L 68 76 C 68 80 65 83 61 83 C 57 83 54 80 54 76 L 54 19 C 54 15 57 12 62 12 Z"
            fill="url(#shivamFluidGrad)"
          />

          {/* Letter 'i' */}
          <ellipse cx="124" cy="18" rx="7" ry="7" fill="url(#shivamFluidGrad)" />
          <path
            d="M 124 34 C 128 34 131 37 131 41 L 131 76 C 131 80 128 83 124 83 C 120 83 117 80 117 76 L 117 41 C 117 37 120 34 124 34 Z"
            fill="url(#shivamFluidGrad)"
          />

          {/* Letter 'v' */}
          <path
            d="M 142 36 C 146 36 149 39 150 43 L 162 72 L 174 43 C 175 39 178 36 182 36 C 188 36 191 42 188 47 L 170 82 C 167 87 157 87 154 82 L 136 47 C 133 42 136 36 142 36 Z"
            fill="url(#shivamFluidGrad)"
          />

          {/* Letter 'a' */}
          <path
            d="M 218 34 C 230 34 238 41 238 52 L 238 76 C 238 80 235 83 231 83 C 227 83 224 80 224 76 L 224 72 C 218 80 209 84 199 84 C 187 84 178 76 178 64 C 178 52 188 45 204 44 L 224 43 L 224 41 C 224 36 219 33 213 33 C 206 33 200 36 196 40 C 193 42 189 42 187 39 C 185 36 186 32 190 28 C 198 22 208 20 218 20 L 218 34 Z M 224 53 L 206 54 C 196 55 192 59 192 65 C 192 71 198 75 205 75 C 215 75 224 68 224 58 L 224 53 Z"
            fill="url(#shivamFluidGrad)"
          />

          {/* Letter 'm' */}
          <path
            d="M 250 36 C 254 36 257 39 257 43 L 257 76 C 257 80 254 83 250 83 C 246 83 243 80 243 76 L 243 43 C 243 39 246 36 250 36 Z"
            fill="url(#shivamFluidGrad)"
          />
          <path
            d="M 255 46 C 261 38 271 34 280 34 C 290 34 297 39 301 47 C 308 38 318 34 328 34 C 339 34 346 42 346 54 L 346 76 C 346 80 343 83 339 83 C 335 83 332 80 332 76 L 332 56 C 332 48 328 44 321 44 C 314 44 308 49 308 58 L 308 76 C 308 80 305 83 301 83 C 297 83 294 80 294 76 L 294 56 C 294 48 290 44 283 44 C 276 44 270 49 270 58 L 270 76 C 270 80 267 83 263 83 C 259 83 256 80 256 76 L 256 46 Z"
            fill="url(#shivamFluidGrad)"
          />
        </g>
      </svg>

      {/* Streetwear Character Mascot in Orange Hoodie & Cap pointing right: ( 🚶 ) */}
      <div className="yx-mascot-wrapper" aria-label="Character mascot">
        <span style={{ fontSize: "40px", fontWeight: 200, opacity: 0.35 }}>(</span>
        <svg
          width="74"
          height="88"
          viewBox="0 0 74 88"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          style={{ overflow: "visible" }}
        >
          {/* Head & White Cap */}
          <ellipse cx="37" cy="19" rx="11" ry="10" fill="#FFE0BD" />
          {/* Cap */}
          <path d="M26 18 C26 12 32 8 42 8 C48 8 52 11 52 16 L26 16 Z" fill="#FFFFFF" />
          <path d="M42 16 L56 16 C58 16 59 18 57 19 L44 21 Z" fill="#F4F4F6" />
          {/* Sunglasses */}
          <rect x="35" y="18" width="13" height="5" rx="2" fill="#1C1C1E" />

          {/* Vivid Orange Hoodie Body */}
          <path
            d="M24 30 C20 34 16 46 15 56 L30 58 L32 72 L44 72 L46 58 L54 55 C58 48 57 36 50 30 Z"
            fill="#FF5500"
          />
          {/* Hoodie strings */}
          <line x1="33" y1="32" x2="33" y2="44" stroke="#FFFFFF" strokeWidth="1.5" strokeLinecap="round" />
          <line x1="39" y1="32" x2="39" y2="44" stroke="#FFFFFF" strokeWidth="1.5" strokeLinecap="round" />

          {/* Left Arm Pointing Right 👉 */}
          <path
            d="M48 36 L66 42 C69 43 72 44 72 47 C72 50 69 51 66 50 L48 46 Z"
            fill="#FF5500"
          />
          {/* Pointing Hand */}
          <path d="M66 43 L73 45 C75 45 75 48 73 49 L66 48 Z" fill="#FFE0BD" />

          {/* Crouched Legs with White Sneakers */}
          <path d="M25 56 L16 70 L24 74 L29 62 Z" fill="#2C2C2E" />
          <path d="M46 58 L52 70 L45 74 L41 62 Z" fill="#2C2C2E" />

          {/* Sneakers */}
          <path d="M11 72 L22 72 C25 72 26 75 24 77 L11 77 C9 77 9 72 11 72 Z" fill="#FFFFFF" />
          <rect x="12" y="75" width="12" height="2" fill="#FF5500" />
          <path d="M45 72 L58 72 C60 72 61 75 59 77 L45 77 C43 77 43 72 45 72 Z" fill="#FFFFFF" />
          <rect x="46" y="75" width="12" height="2" fill="#FF5500" />
        </svg>
        <span style={{ fontSize: "40px", fontWeight: 200, opacity: 0.35 }}>)</span>
      </div>
    </div>
  );
}
