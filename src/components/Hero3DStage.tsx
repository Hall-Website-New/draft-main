"use client";

import { useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";

export function Hero3DStage() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [paused, setPaused] = useState(false);
  const mouseRef = useRef({ x: 0, y: 0, tx: 0, ty: 0 });

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setPaused(true);
    }
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animId = 0;
    let time = 0;

    // 3D Torus Knot / Orbital Sculpture points
    const torusPoints: { u: number; v: number }[] = [];
    for (let i = 0; i < 160; i++) {
      torusPoints.push({
        u: (i / 160) * Math.PI * 2,
        v: (i / 160) * Math.PI * 6,
      });
    }

    // Floating 3D Diya Particles
    const particles = Array.from({ length: 48 }, (_, i) => ({
      x: (Math.random() - 0.5) * 900,
      y: (Math.random() - 0.5) * 500,
      z: Math.random() * 500 - 150,
      speed: 0.35 + Math.random() * 0.65,
      size: 1.5 + Math.random() * 3,
      hue: i % 3 === 0 ? "#2E5240" : i % 2 === 0 ? "#C48A1A" : "#F3D27A",
    }));

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = canvas.getBoundingClientRect();
      canvas.width = rect.width * dpr;
      canvas.height = rect.height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener("resize", resize);

    const onPointerMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouseRef.current.tx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      mouseRef.current.ty = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    };
    window.addEventListener("mousemove", onPointerMove);

    const render = () => {
      const rect = canvas.getBoundingClientRect();
      const w = rect.width;
      const h = rect.height;

      ctx.clearRect(0, 0, w, h);

      // Smooth camera interpolation
      mouseRef.current.x += (mouseRef.current.tx - mouseRef.current.x) * 0.06;
      mouseRef.current.y += (mouseRef.current.ty - mouseRef.current.y) * 0.06;

      const camYaw = mouseRef.current.x * 0.38;
      const camPitch = mouseRef.current.y * 0.22;
      const fov = 520;

      // 1. 3D Undulating Wave Terrain (lower half)
      const cols = 30;
      const rows = 14;
      const spacingX = Math.max(44, w / 20);
      const spacingZ = 48;

      const grid: { sx: number; sy: number; z: number; hVal: number }[][] = [];

      for (let r = 0; r < rows; r++) {
        const rowArr: { sx: number; sy: number; z: number; hVal: number }[] = [];
        for (let c = 0; c < cols; c++) {
          const wx = (c - cols / 2) * spacingX;
          const wz = r * spacingZ + 80;
          const wave =
            Math.sin(c * 0.32 + time * 1.4) * 26 +
            Math.cos(r * 0.45 + time * 1.1) * 22;
          const wy = 165 + wave;

          // Camera rotation
          const rx = wx * Math.cos(camYaw) - wz * Math.sin(camYaw);
          const rz = wz * Math.cos(camYaw) + wx * Math.sin(camYaw);
          const ry = wy * Math.cos(camPitch) - rz * Math.sin(camPitch);

          const scale = fov / (fov + rz + 120);
          rowArr.push({
            sx: w * 0.5 + rx * scale,
            sy: h * 0.54 + ry * scale,
            z: rz,
            hVal: wave,
          });
        }
        grid.push(rowArr);
      }

      // Draw 3D Terrain Ribbon Lines
      for (let r = 0; r < rows; r++) {
        ctx.beginPath();
        for (let c = 0; c < cols; c++) {
          const p = grid[r][c];
          if (c === 0) ctx.moveTo(p.sx, p.sy);
          else ctx.lineTo(p.sx, p.sy);
        }
        const alpha = Math.max(0.04, 0.28 - r * 0.018);
        ctx.strokeStyle = `rgba(196, 138, 26, ${alpha})`;
        ctx.lineWidth = 1.1;
        ctx.stroke();
      }

      // 2. 3D Sculptural Torus-Wave Ribbon (floating right/center)
      const sculptureCenterX = w > 900 ? w * 0.72 : w * 0.5;
      const sculptureCenterY = w > 900 ? h * 0.44 : h * 0.34;
      const R = w > 900 ? 118 : 82;
      const rTube = w > 900 ? 38 : 26;

      const projectedTorus = torusPoints.map((pt, idx) => {
        const u = pt.u + time * 0.45;
        const v = pt.v + time * 0.9;
        const x0 = (R + rTube * Math.cos(v)) * Math.cos(u);
        const y0 = (R + rTube * Math.cos(v)) * Math.sin(u);
        const z0 = rTube * Math.sin(v);

        // Rotate in 3D
        const rotY = time * 0.35 + camYaw * 1.4;
        const rotX = 0.55 + camPitch * 1.4;

        const x1 = x0 * Math.cos(rotY) - z0 * Math.sin(rotY);
        const z1 = z0 * Math.cos(rotY) + x0 * Math.sin(rotY);
        const y2 = y0 * Math.cos(rotX) - z1 * Math.sin(rotX);
        const z2 = z1 * Math.cos(rotX) + y0 * Math.sin(rotX);

        const scale = fov / (fov + z2 + 160);
        return {
          sx: sculptureCenterX + x1 * scale,
          sy: sculptureCenterY + y2 * scale,
          z: z2,
          scale,
          idx,
        };
      });

      // Draw continuous 3D ribbon stroke
      ctx.beginPath();
      projectedTorus.forEach((pt, i) => {
        if (i === 0) ctx.moveTo(pt.sx, pt.sy);
        else ctx.lineTo(pt.sx, pt.sy);
      });
      ctx.closePath();
      ctx.strokeStyle = "rgba(196, 138, 26, 0.35)";
      ctx.lineWidth = 1.5;
      ctx.stroke();

      // Draw glowing depth-sorted nodes along the 3D torus
      const sortedNodes = [...projectedTorus].sort((a, b) => b.z - a.z);
      for (const node of sortedNodes) {
        if (node.idx % 2 !== 0) continue;
        const alpha = Math.max(0.25, Math.min(0.95, node.scale));
        ctx.globalAlpha = alpha;
        ctx.fillStyle = node.idx % 6 === 0 ? "#2E5240" : "#F3D27A";
        ctx.beginPath();
        ctx.arc(node.sx, node.sy, Math.max(1.5, 3.6 * node.scale), 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;

      // 3. Floating 3D Diya Light Particles
      for (const p of particles) {
        if (!paused) {
          p.y -= p.speed;
          if (p.y < -260) p.y = 260;
        }
        const rx = p.x * Math.cos(camYaw * 0.6) - p.z * Math.sin(camYaw * 0.6);
        const rz = p.z * Math.cos(camYaw * 0.6) + p.x * Math.sin(camYaw * 0.6);
        const scale = fov / (fov + rz + 260);
        if (scale <= 0) continue;

        const sx = w * 0.5 + rx * scale;
        const sy = h * 0.5 + p.y * scale;
        ctx.globalAlpha = Math.min(0.85, scale * 0.8);
        ctx.fillStyle = p.hue;
        ctx.beginPath();
        ctx.arc(sx, sy, p.size * scale, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;

      if (!paused) {
        time += 0.016;
        animId = requestAnimationFrame(render);
      }
    };

    render();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", onPointerMove);
    };
  }, [paused]);

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      <canvas
        ref={canvasRef}
        className="h-full w-full"
        aria-hidden="true"
      />
      <button
        type="button"
        onClick={() => setPaused((p) => !p)}
        className="pointer-events-auto absolute right-6 bottom-6 z-20 inline-flex items-center gap-1.5 rounded-full border border-border-warm bg-surface/85 px-3.5 py-1.5 text-xs font-semibold text-ink shadow-sm backdrop-blur-md transition-colors hover:bg-ceramic cursor-pointer"
        aria-label={paused ? "Play 3D stage" : "Pause 3D stage"}
      >
        {paused ? (
          <>
            <Play className="h-3.5 w-3.5" /> Play 3D Scene
          </>
        ) : (
          <>
            <Pause className="h-3.5 w-3.5" /> Pause 3D Scene
          </>
        )}
      </button>
    </div>
  );
}
