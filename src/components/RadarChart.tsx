export function MileageWidget() {
  return (
    <div style={{ width: "100%", display: "flex", flexDirection: "column", gap: "8px" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
        <span style={{ fontSize: "12px", color: "var(--color-text-muted)" }}>Mileage</span>
        <span style={{ fontFamily: "var(--font-mono)", fontSize: "14px", fontWeight: 700, color: "var(--color-text-primary)" }}>
          1000k
        </span>
      </div>

      {/* Snake / Loop Track with Grey & Vibrant Orange Segments */}
      <svg
        width="100%"
        height="32"
        viewBox="0 0 220 32"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        style={{ overflow: "visible" }}
      >
        {/* Grey inactive loops */}
        <path
          d="M6 22C6 14 12 8 20 8C28 8 34 14 34 22C34 30 40 36 48 36C56 36 62 30 62 22C62 14 68 8 76 8C84 8 90 14 90 22C90 30 96 36 104 36C112 36 118 30 118 22C118 14 124 8 132 8C140 8 146 14 146 22"
          stroke="var(--color-border-strong)"
          strokeWidth="6"
          strokeLinecap="round"
        />
        {/* Vibrant Orange Active Loops */}
        <path
          d="M146 22C146 30 152 36 160 36C168 36 174 30 174 22C174 14 180 8 188 8C196 8 202 14 202 22C202 30 208 36 216 36"
          stroke="#FF5500"
          strokeWidth="6"
          strokeLinecap="round"
          style={{ filter: "drop-shadow(0 2px 8px rgba(255, 85, 0, 0.5))" }}
        />
      </svg>
    </div>
  );
}

export function RadarChart() {
  const categories = [
    { name: "Research", val: 0.95, color: "#FF3B30", x: 100, y: 16 },
    { name: "Execution", val: 0.88, color: "#AF52DE", x: 180, y: 72 },
    { name: "Interaction", val: 0.92, color: "#007AFF", x: 152, y: 160 },
    { name: "Product Thinking", val: 0.86, color: "#34C759", x: 48, y: 160 },
    { name: "Creative", val: 0.9, color: "#FF9500", x: 20, y: 72 }
  ];

  // Pentagon points (Center at 100, 95, radius 68)
  const cx = 100;
  const cy = 95;
  const r = 68;

  // Calculate polygon points based on values
  const polygonPoints = categories
    .map((cat, i) => {
      const angle = (i * 72 - 90) * (Math.PI / 180);
      const pr = r * cat.val;
      const px = cx + pr * Math.cos(angle);
      const py = cy + pr * Math.sin(angle);
      return `${px},${py}`;
    })
    .join(" ");

  return (
    <div style={{ width: "100%", display: "flex", flexDirection: "column", alignItems: "center" }}>
      <svg
        width="100%"
        height="180"
        viewBox="0 0 200 190"
        style={{ overflow: "visible" }}
      >
        <defs>
          {/* Iridescent Rainbow Gradient for Radar Shape */}
          <linearGradient id="rainbowGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FF3B30" stopOpacity="0.75" />
            <stop offset="25%" stopColor="#AF52DE" stopOpacity="0.7" />
            <stop offset="50%" stopColor="#007AFF" stopOpacity="0.7" />
            <stop offset="75%" stopColor="#34C759" stopOpacity="0.7" />
            <stop offset="100%" stopColor="#FF9500" stopOpacity="0.75" />
          </linearGradient>

          <filter id="glowFilter" x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur stdDeviation="3" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>
        </defs>

        {/* Concentric Dashed Radar Guides */}
        {[0.3, 0.6, 1].map((scale, sIdx) => {
          const guidePoints = Array.from({ length: 5 })
            .map((_, i) => {
              const angle = (i * 72 - 90) * (Math.PI / 180);
              const px = cx + r * scale * Math.cos(angle);
              const py = cy + r * scale * Math.sin(angle);
              return `${px},${py}`;
            })
            .join(" ");
          return (
            <polygon
              key={sIdx}
              points={guidePoints}
              fill="none"
              stroke="var(--color-border-default)"
              strokeWidth="1"
              strokeDasharray={scale === 1 ? "none" : "2,3"}
            />
          );
        })}

        {/* Axis Lines */}
        {Array.from({ length: 5 }).map((_, i) => {
          const angle = (i * 72 - 90) * (Math.PI / 180);
          const px = cx + r * Math.cos(angle);
          const py = cy + r * Math.sin(angle);
          return (
            <line
              key={i}
              x1={cx}
              y1={cy}
              x2={px}
              y2={py}
              stroke="var(--color-border-default)"
              strokeWidth="1"
              strokeDasharray="2,2"
            />
          );
        })}

        {/* Iridescent Filled Data Polygon */}
        <polygon
          points={polygonPoints}
          fill="url(#rainbowGrad)"
          stroke="url(#rainbowGrad)"
          strokeWidth="2"
          fillOpacity="0.25"
          filter="url(#glowFilter)"
        />

        {/* Vertex Glow Dots */}
        {categories.map((cat, i) => {
          const angle = (i * 72 - 90) * (Math.PI / 180);
          const pr = r * cat.val;
          const px = cx + pr * Math.cos(angle);
          const py = cy + pr * Math.sin(angle);
          return (
            <circle
              key={cat.name}
              cx={px}
              cy={py}
              r="3.5"
              fill={cat.color}
              stroke="#FFFFFF"
              strokeWidth="1"
              style={{ filter: `drop-shadow(0 0 6px ${cat.color})` }}
            />
          );
        })}

        {/* Category Labels */}
        {categories.map(cat => (
          <text
            key={cat.name}
            x={cat.x}
            y={cat.y}
            textAnchor="middle"
            fill="var(--color-text-muted)"
            fontSize="8.5"
            fontFamily="var(--font-sans)"
            fontWeight="500"
          >
            {cat.name}
          </text>
        ))}
      </svg>
    </div>
  );
}
