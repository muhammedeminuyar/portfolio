"use client";

import { useEffect, useRef, useCallback } from "react";
import { RotateCcw } from "lucide-react";

interface Body {
  x: number;
  y: number;
  vx: number;
  vy: number;
  mass: number;
}

const G_CONST   = 80;
const EPS       = 22;
const DRAG      = 0.9998;
const MOUSE_M   = 250;
const MAX_SPEED = 16;
const N_BODIES  = 38;

function clamp(v: number, lo: number, hi: number) {
  return v < lo ? lo : v > hi ? hi : v;
}

function speedColor(speed: number): string {
  const t = clamp(speed / MAX_SPEED, 0, 1);
  const hue = 225 + t * 95;
  const lit  = 55 + t * 12;
  return `hsl(${hue.toFixed(0)},82%,${lit.toFixed(0)}%)`;
}

function initBodies(W: number, H: number): Body[] {
  const cx = W / 2, cy = H / 2;
  return Array.from({ length: N_BODIES }, (_, i) => {
    const angle = (i / N_BODIES) * Math.PI * 2 + Math.random() * 0.4;
    const r     = 55 + Math.random() * 130;
    const dx    = Math.cos(angle) * r;
    const dy    = Math.sin(angle) * r;
    const v     = Math.sqrt(G_CONST * N_BODIES / r) * (0.82 + Math.random() * 0.36);
    return {
      x:  cx + dx,
      y:  cy + dy,
      vx: -Math.sin(angle) * v + (Math.random() - 0.5) * 12,
      vy:  Math.cos(angle) * v + (Math.random() - 0.5) * 12,
      mass: 0.6 + Math.random() * 1.4,
    };
  });
}

export function NBodySim() {
  const canvasRef  = useRef<HTMLCanvasElement>(null);
  const bodiesRef  = useRef<Body[]>([]);
  const mouseRef   = useRef({ x: 0, y: 0, active: false, repel: false });
  const animRef    = useRef(0);

  const reset = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    bodiesRef.current = initBodies(canvas.width, canvas.height);
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const setSize = () => {
      const r = canvas.getBoundingClientRect();
      canvas.width  = Math.round(r.width);
      canvas.height = Math.round(r.height);
      bodiesRef.current = initBodies(canvas.width, canvas.height);
      ctx.fillStyle = "#050505";
      ctx.fillRect(0, 0, canvas.width, canvas.height);
    };
    setSize();
    const ro = new ResizeObserver(setSize);
    ro.observe(canvas);

    const onMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouseRef.current.x = e.clientX - rect.left;
      mouseRef.current.y = e.clientY - rect.top;
      mouseRef.current.active = true;
    };
    const onLeave = () => { mouseRef.current.active = false; };
    const onClick = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      bodiesRef.current.push({
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
        vx: 0, vy: 0,
        mass: 12 + Math.random() * 8,
      });
    };

    canvas.addEventListener("mousemove", onMove);
    canvas.addEventListener("mouseleave", onLeave);
    canvas.addEventListener("click", onClick);

    const draw = () => {
      const W = canvas.width;
      const H = canvas.height;
      const bodies = bodiesRef.current;
      const mouse  = mouseRef.current;

      ctx.fillStyle = "rgba(5,5,5,0.22)";
      ctx.fillRect(0, 0, W, H);

      // Force computation + integration
      const ax = new Float64Array(bodies.length);
      const ay = new Float64Array(bodies.length);

      for (let i = 0; i < bodies.length; i++) {
        for (let j = i + 1; j < bodies.length; j++) {
          const dx  = bodies[j].x - bodies[i].x;
          const dy  = bodies[j].y - bodies[i].y;
          const r2  = dx*dx + dy*dy + EPS*EPS;
          const r   = Math.sqrt(r2);
          const f   = G_CONST / r2;
          const fx  = f * dx / r;
          const fy  = f * dy / r;
          ax[i] += fx * bodies[j].mass;
          ay[i] += fy * bodies[j].mass;
          ax[j] -= fx * bodies[i].mass;
          ay[j] -= fy * bodies[i].mass;
        }
        // Mouse gravity
        if (mouse.active) {
          const dx  = mouse.x - bodies[i].x;
          const dy  = mouse.y - bodies[i].y;
          const r2  = dx*dx + dy*dy + EPS*EPS;
          const r   = Math.sqrt(r2);
          const sign = mouse.repel ? -1 : 1;
          const f   = sign * G_CONST * MOUSE_M / r2;
          ax[i] += f * dx / r;
          ay[i] += f * dy / r;
        }
      }

      for (let i = 0; i < bodies.length; i++) {
        bodies[i].vx = (bodies[i].vx + ax[i]) * DRAG;
        bodies[i].vy = (bodies[i].vy + ay[i]) * DRAG;
        bodies[i].x  += bodies[i].vx;
        bodies[i].y  += bodies[i].vy;

        // Soft boundary: push back if far outside
        if (bodies[i].x < -W * 0.6 || bodies[i].x > W * 1.6
         || bodies[i].y < -H * 0.6 || bodies[i].y > H * 1.6) {
          bodies[i].vx *= -0.3;
          bodies[i].vy *= -0.3;
          bodies[i].x = clamp(bodies[i].x, -W * 0.4, W * 1.4);
          bodies[i].y = clamp(bodies[i].y, -H * 0.4, H * 1.4);
        }
      }

      // Draw bodies
      for (const b of bodies) {
        const speed = Math.sqrt(b.vx * b.vx + b.vy * b.vy);
        const r     = 2 + b.mass * 0.7;
        const color = speedColor(speed);

        // Glow
        const grd = ctx.createRadialGradient(b.x, b.y, 0, b.x, b.y, r * 5);
        grd.addColorStop(0, color.replace("hsl", "hsla").replace(")", ",0.2)"));
        grd.addColorStop(1, color.replace("hsl", "hsla").replace(")", ",0)"));
        ctx.beginPath();
        ctx.arc(b.x, b.y, r * 5, 0, Math.PI * 2);
        ctx.fillStyle = grd;
        ctx.fill();

        ctx.beginPath();
        ctx.arc(b.x, b.y, r, 0, Math.PI * 2);
        ctx.fillStyle = color;
        ctx.fill();
      }

      // Mouse cursor indicator
      if (mouse.active) {
        ctx.beginPath();
        ctx.arc(mouse.x, mouse.y, 18, 0, Math.PI * 2);
        ctx.strokeStyle = "rgba(99,102,241,0.25)";
        ctx.lineWidth = 1;
        ctx.stroke();
      }

      animRef.current = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      cancelAnimationFrame(animRef.current);
      ro.disconnect();
      canvas.removeEventListener("mousemove", onMove);
      canvas.removeEventListener("mouseleave", onLeave);
      canvas.removeEventListener("click", onClick);
    };
  }, []);

  return (
    <div className="relative w-full h-full">
      <canvas
        ref={canvasRef}
        className="w-full h-full block cursor-crosshair"
        aria-label="N-cisim gravitasyon simulasyonu"
      />
      <div className="absolute top-3 right-3 flex gap-2">
        <button
          onClick={() => { mouseRef.current.repel = !mouseRef.current.repel; }}
          className="text-[11px] font-mono text-white/25 hover:text-white/65 transition-colors
                     px-2.5 py-1.5 rounded-lg border border-white/[0.06] hover:border-white/[0.18]
                     bg-[#050505]/60 backdrop-blur-sm"
        >
          Cek / It
        </button>
        <button
          onClick={reset}
          className="flex items-center gap-1.5 text-[11px] font-mono text-white/25 hover:text-white/65
                     transition-colors px-2.5 py-1.5 rounded-lg border border-white/[0.06]
                     hover:border-white/[0.18] bg-[#050505]/60 backdrop-blur-sm"
        >
          <RotateCcw size={10} />
          Sifirla
        </button>
      </div>
      <p className="absolute bottom-3 left-1/2 -translate-x-1/2 text-[11px] font-mono text-white/18 text-center whitespace-nowrap">
        Tiklayin: agir cisim ekle &nbsp;·&nbsp; Fare: cekme uygula
      </p>
    </div>
  );
}
