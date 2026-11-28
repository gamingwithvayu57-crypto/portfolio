import { useEffect, useRef } from "react";

export function WorldspanGlobe() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animId: number;
    let rotation = 0;

    // Generate points on a sphere
    const numPoints = 280;
    const points: { x: number; y: number; z: number; isHotspot?: boolean }[] = [];

    for (let i = 0; i < numPoints; i++) {
      const phi = Math.acos(-1 + (2 * i) / numPoints);
      const theta = Math.sqrt(numPoints * Math.PI) * phi;
      points.push({
        x: Math.cos(theta) * Math.sin(phi),
        y: Math.sin(theta) * Math.sin(phi),
        z: Math.cos(phi),
        isHotspot: i === 42 || i === 118
      });
    }

    const render = () => {
      rotation += 0.008;
      const width = canvas.width;
      const height = canvas.height;
      const radius = Math.min(width, height) * 0.42;
      const cx = width / 2;
      const cy = height / 2;

      ctx.clearRect(0, 0, width, height);

      // Draw subtle glowing outer ring
      const grad = ctx.createRadialGradient(cx, cy, radius * 0.6, cx, cy, radius * 1.15);
      grad.addColorStop(0, "rgba(255, 255, 255, 0.04)");
      grad.addColorStop(0.8, "rgba(255, 255, 255, 0.12)");
      grad.addColorStop(1, "rgba(255, 255, 255, 0)");
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(cx, cy, radius * 1.15, 0, Math.PI * 2);
      ctx.fill();

      // Draw faint latitude rings
      const rings = [-0.6, -0.3, 0, 0.3, 0.6];
      ctx.strokeStyle = "rgba(255, 255, 255, 0.08)";
      ctx.lineWidth = 1;
      rings.forEach(r => {
        const ringRadius = radius * Math.sqrt(1 - r * r);
        ctx.beginPath();
        ctx.ellipse(cx, cy + r * radius * 0.4, ringRadius, ringRadius * 0.28, 0, 0, Math.PI * 2);
        ctx.stroke();
      });

      // Sort and project 3D points
      const cosR = Math.cos(rotation);
      const sinR = Math.sin(rotation);

      const projected = points.map(p => {
        // Rotate around Y axis
        const rx = p.x * cosR - p.z * sinR;
        const rz = p.x * sinR + p.z * cosR;
        // Project with slight perspective
        const scale = 1 / (1.6 - rz * 0.5);
        return {
          px: cx + rx * radius * scale,
          py: cy + p.y * radius * scale,
          z: rz,
          scale,
          isHotspot: p.isHotspot
        };
      });

      projected.sort((a, b) => a.z - b.z);

      projected.forEach(p => {
        const alpha = Math.max(0.1, (p.z + 1) / 2);
        if (p.isHotspot) {
          // Glowing hotspot (Dehradun)
          ctx.fillStyle = `rgba(255, 140, 0, ${alpha * 0.9})`;
          ctx.beginPath();
          ctx.arc(p.px, p.py, 3.5 * p.scale, 0, Math.PI * 2);
          ctx.fill();

          ctx.strokeStyle = `rgba(255, 140, 0, ${alpha * 0.5})`;
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.arc(p.px, p.py, 7 * p.scale, 0, Math.PI * 2);
          ctx.stroke();
        } else {
          ctx.fillStyle = `rgba(255, 255, 255, ${alpha * 0.75})`;
          ctx.beginPath();
          ctx.arc(p.px, p.py, 1.4 * p.scale, 0, Math.PI * 2);
          ctx.fill();
        }
      });

      animId = requestAnimationFrame(render);
    };

    render();
    return () => cancelAnimationFrame(animId);
  }, []);

  return (
    <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "space-between" }}>
      <div style={{ width: "100%", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <span className="yx-card-label">WORLDSPAN</span>
        <span style={{ fontFamily: "var(--font-mono)", fontSize: "10px", color: "var(--color-text-muted)" }}>
          30.31° N, 78.03° E
        </span>
      </div>

      <div style={{ position: "relative", width: "160px", height: "160px", margin: "auto" }}>
        <canvas ref={canvasRef} width={180} height={180} style={{ width: "100%", height: "100%" }} />
      </div>

      <div style={{ width: "100%", display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: "8px" }}>
        <span style={{ fontSize: "13px", fontWeight: 600, color: "var(--color-text-primary)" }}>
          Dehradun, India
        </span>
        <span style={{ fontFamily: "var(--font-mono)", fontSize: "11px", color: "var(--color-accent-orange)" }}>
          Active Zone
        </span>
      </div>
    </div>
  );
}
