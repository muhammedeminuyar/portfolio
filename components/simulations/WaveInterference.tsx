"use client";

import { useEffect, useRef, useCallback } from "react";

const SCALE  = 3;
const WAVE_K = 0.08;
const OMEGA  = 0.06;

interface Source { x: number; y: number }

export function WaveInterference() {
  const canvasRef  = useRef<HTMLCanvasElement>(null);
  const offRef     = useRef<HTMLCanvasElement | null>(null);
  const animRef    = useRef(0);
  const tRef       = useRef(0);
  const srcRef     = useRef<[Source, Source]>([
    { x: 0, y: 0 },
    { x: 0, y: 0 },
  ]);
  const dragRef    = useRef<number | null>(null);
  const lambdaRef  = useRef(1.0);

  const initSources = useCallback((W: number, H: number) => {
    srcRef.current = [
      { x: W * 0.35, y: H * 0.5 },
      { x: W * 0.65, y: H * 0.5 },
    ];
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    offRef.current = document.createElement("canvas");

    const setSize = () => {
      const r = canvas.getBoundingClientRect();
      canvas.width  = Math.round(r.width);
      canvas.height = Math.round(r.height);
      const off = offRef.current!;
      off.width  = Math.ceil(canvas.width  / SCALE);
      off.height = Math.ceil(canvas.height / SCALE);
      initSources(canvas.width, canvas.height);
    };
    setSize();
    const ro = new ResizeObserver(setSize);
    ro.observe(canvas);

    // Mouse drag for sources
    let hitIdx: number | null = null;
    const HIT_R = 22;

    const onDown = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      const mx = e.clientX - rect.left;
      const my = e.clientY - rect.top;
      for (let i = 0; i < 2; i++) {
        const s = srcRef.current[i];
        const d = Math.hypot(mx - s.x, my - s.y);
        if (d < HIT_R) { hitIdx = i; dragRef.current = i; break; }
      }
    };
    const onMove = (e: MouseEvent) => {
      if (hitIdx === null) return;
      const rect = canvas.getBoundingClientRect();
      srcRef.current[hitIdx].x = e.clientX - rect.left;
      srcRef.current[hitIdx].y = e.clientY - rect.top;
    };
    const onUp = () => { hitIdx = null; dragRef.current = null; };

    canvas.addEventListener("mousedown", onDown);
    window.addEventListener("mousemove", onMove);
    window.addEventListener("mouseup",   onUp);

    const draw = () => {
      const W = canvas.width;
      const H = canvas.height;
      const off = offRef.current!;
      const offCtx = off.getContext("2d")!;
      const OW = off.width, OH = off.height;

      const imgData = offCtx.createImageData(OW, OH);
      const data    = imgData.data;
      const k = WAVE_K * lambdaRef.current;
      const t = tRef.current;
      const [s1, s2] = srcRef.current;

      for (let j = 0; j < OH; j++) {
        for (let i = 0; i < OW; i++) {
          const px = i * SCALE + SCALE * 0.5;
          const py = j * SCALE + SCALE * 0.5;
          const r1 = Math.sqrt((px - s1.x) ** 2 + (py - s1.y) ** 2);
          const r2 = Math.sqrt((px - s2.x) ** 2 + (py - s2.y) ** 2);
          const amp = Math.sin(k * r1 - OMEGA * t) + Math.sin(k * r2 - OMEGA * t);
          const v   = (amp + 2) / 4; // 0..1

          const idx = (j * OW + i) * 4;
          // Indigo-to-dark color map
          data[idx]     = Math.floor(v * 110 + (1-v) * 5);
          data[idx + 1] = Math.floor(v * 98  + (1-v) * 5);
          data[idx + 2] = Math.floor(v * 245 + (1-v) * 10);
          data[idx + 3] = Math.floor(v * 220 + 35);
        }
      }

      offCtx.putImageData(imgData, 0, 0);

      // Background
      ctx.fillStyle = "#050505";
      ctx.fillRect(0, 0, W, H);

      // Wave pattern (smoothed upscale)
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = "medium";
      ctx.drawImage(off, 0, 0, W, H);

      // Source markers
      for (let i = 0; i < 2; i++) {
        const s = srcRef.current[i];
        ctx.beginPath();
        ctx.arc(s.x, s.y, 8, 0, Math.PI * 2);
        ctx.fillStyle = i === 0 ? "rgba(165,180,252,0.9)" : "rgba(99,102,241,0.9)";
        ctx.fill();
        ctx.beginPath();
        ctx.arc(s.x, s.y, 14, 0, Math.PI * 2);
        ctx.strokeStyle = "rgba(255,255,255,0.25)";
        ctx.lineWidth = 1.5;
        ctx.stroke();
        // Label
        ctx.font = "10px monospace";
        ctx.fillStyle = "rgba(255,255,255,0.5)";
        ctx.textAlign = "center";
        ctx.fillText(`S${i + 1}`, s.x, s.y - 18);
      }

      tRef.current += 1;
      animRef.current = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      cancelAnimationFrame(animRef.current);
      ro.disconnect();
      canvas.removeEventListener("mousedown", onDown);
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseup",   onUp);
    };
  }, [initSources]);

  return (
    <div className="relative w-full h-full">
      <canvas
        ref={canvasRef}
        className="w-full h-full block cursor-grab active:cursor-grabbing"
        aria-label="Dalga girisimi simulasyonu"
      />
      <div className="absolute top-3 left-3 flex items-center gap-3
                      px-3 py-2 rounded-xl border border-white/[0.07]
                      bg-[#050505]/70 backdrop-blur-sm">
        <span className="text-[11px] font-mono text-white/28">Dalga boyu</span>
        <input
          type="range" min="50" max="200" defaultValue="100"
          className="w-24 h-0.5 accent-[#6366f1] cursor-pointer"
          onChange={(e) => { lambdaRef.current = Number(e.target.value) / 100; }}
        />
      </div>
      <p className="absolute bottom-3 left-1/2 -translate-x-1/2 text-[11px] font-mono text-white/18 whitespace-nowrap">
        S1 ve S2 nokta kaynaklarini surukleyebilirsiniz
      </p>
    </div>
  );
}
