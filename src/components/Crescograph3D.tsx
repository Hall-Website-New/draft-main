"use client";

import { useEffect, useRef, useState } from "react";
import { Pause, Play, Sparkles } from "lucide-react";

interface Point3D {
  x: number;
  y: number;
  z: number;
  color: string;
  size: number;
  ring: boolean;
}

export function Crescograph3D() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [paused, setPaused] = useState(false);
  const pointerRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mediaQuery.matches) {
      setPaused(true);
    }
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animId = 0;
    let angleY = 0.4;
    let angleX = 0.25;

    const points: Point3D[] = [];
    const totalSphere = 72;
    const goldenAngle = Math.PI * (3 - Math.sqrt(5));

    // Fibonacci 3D sphere nodes (Bose wireless / botanical core)
    for (let i = 0; i < totalSphere; i++) {
      const y = 1 - (i / (totalSphere - 1)) * 2;
      const radiusAtY = Math.sqrt(1 - y * y);
      const theta = goldenAngle * i;
      const r = 105;
      points.push({
        x: Math.cos(theta) * radiusAtY * r,
        y: y * r,
        z: Math.sin(theta) * radiusAtY * r,
        color: i % 3 === 0 ? "#2E5240" : i % 2 === 0 ? "#C48A1A" : "#F3D27A",
        size: i % 4 === 0 ? 4.2 : 2.6,
        ring: false,
      });
    }

    // Outer 3D orbital wave rings
    const ringCount = 36;
    for (let i = 0; i < ringCount; i++) {
      const a = (i / ringCount) * Math.PI * 2;
      const r = 148;
      points.push({
        x: Math.cos(a) * r,
        y: Math.sin(a * 3) * 14,
        z: Math.sin(a) * r,
        color: "#F3D27A",
        size: 2.5,
        ring: true,
      });
    }

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = canvas.getBoundingClientRect();
      canvas.width = rect.width * dpr;
      canvas.height = rect.height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener("resize", resize);

    const render = () => {
      const rect = canvas.getBoundingClientRect();
      const w = rect.width;
      const h = rect.height;
      const cx = w / 2;
      const cy = h / 2;

      ctx.clearRect(0, 0, w, h);

      if (!paused) {
        angleY += 0.0055 + pointerRef.current.x * 0.012;
        angleX += (pointerRef.current.y * 0.008);
        angleX = Math.max(-0.6, Math.min(0.6, angleX));
      }

      const cosY = Math.cos(angleY);
      const sinY = Math.sin(angleY);
      const cosX = Math.cos(angleX);
      const sinX = Math.sin(angleX);
      const fov = 380;

      const projected = points.map((p) => {
        // Rotate Y
        const x1 = p.x * cosY - p.z * sinY;
        const z1 = p.z * cosY + p.x * sinY;
        // Rotate X
        const y2 = p.y * cosX - z1 * sinX;
        const z2 = z1 * cosX + p.y * sinX;

        const scale = fov / (fov + z2 + 120);
        return {
          sx: cx + x1 * scale,
          sy: cy + y2 * scale,
          z: z2,
          scale,
          color: p.color,
          size: p.size * scale,
          ring: p.ring,
        };
      });

      // Sort back-to-front for true 3D occlusion
      projected.sort((a, b) => b.z - a.z);

      // Subtle 3D wireframe connections among nearby core nodes
      ctx.lineWidth = 0.7;
      for (let i = 0; i < projected.length; i++) {
        const a = projected[i];
        if (a.ring) continue;
        for (let j = i + 1; j < projected.length; j++) {
          const b = projected[j];
          if (b.ring) continue;
          const dx = a.sx - b.sx;
          const dy = a.sy - b.sy;
          const dist = Math.hypot(dx, dy);
          if (dist < 48) {
            const alpha = Math.max(0.06, (1 - dist / 48) * 0.35);
            ctx.strokeStyle = `rgba(196, 138, 26, ${alpha})`;
            ctx.beginPath();
            ctx.moveTo(a.sx, a.sy);
            ctx.lineTo(b.sx, b.sy);
            ctx.stroke();
          }
        }
      }

      // Draw depth-sorted 3D nodes
      for (const pt of projected) {
        const alpha = Math.max(0.25, Math.min(1, pt.scale * 1.1));
        ctx.globalAlpha = alpha;
        ctx.fillStyle = pt.color;
        ctx.beginPath();
        ctx.arc(pt.sx, pt.sy, Math.max(1.2, pt.size), 0, Math.PI * 2);
        ctx.fill();

        if (pt.size > 3) {
          ctx.fillStyle = "rgba(243, 210, 122, 0.28)";
          ctx.beginPath();
          ctx.arc(pt.sx, pt.sy, pt.size * 2.1, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      ctx.globalAlpha = 1;

      if (!paused) {
        animId = requestAnimationFrame(render);
      }
    };

    render();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", resize);
    };
  }, [paused]);

  return (
    <div
      onMouseMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        pointerRef.current = {
          x: ((e.clientX - rect.left) / rect.width - 0.5) * 2,
          y: ((e.clientY - rect.top) / rect.height - 0.5) * 2,
        };
      }}
      onMouseLeave={() => {
        pointerRef.current = { x: 0, y: 0 };
      }}
      className="relative h-[340px] w-full overflow-hidden rounded-3xl border border-ochre/30 bg-gradient-to-br from-surface via-ceramic-soft/45 to-sage-soft/35 shadow-xl sm:h-[420px]"
    >
      {/* Subtle 3D radial floor glow */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(243,210,122,0.28),transparent_65%)]" />

      <canvas
        ref={canvasRef}
        className="h-full w-full cursor-grab active:cursor-grabbing"
        aria-label="Interactive 3D Bose Wave and Illumination Constellation"
      />

      <div className="pointer-events-none absolute top-4 left-4 flex items-center gap-2 rounded-full border border-border-warm bg-surface/85 px-3 py-1.5 text-[11px] font-semibold text-ink backdrop-blur-sm">
        <Sparkles className="h-3.5 w-3.5 text-ochre-dark" />
        Interactive 3D Bose Wave Sphere
      </div>

      <button
        type="button"
        onClick={() => setPaused((p) => !p)}
        className="absolute right-4 bottom-4 inline-flex items-center gap-1.5 rounded-full border border-border-warm bg-surface/90 px-3 py-1.5 text-xs font-semibold text-ink shadow-xs backdrop-blur-sm transition-colors hover:bg-ceramic"
        aria-label={paused ? "Play 3D animation" : "Pause 3D animation"}
      >
        {paused ? (
          <>
            <Play className="h-3.5 w-3.5" /> Play 3D
          </>
        ) : (
          <>
            <Pause className="h-3.5 w-3.5" /> Pause 3D
          </>
        )}
      </button>
    </div>
  );
}
