"use client";

import { useEffect, useRef, useCallback } from "react";
import { RotateCcw } from "lucide-react";

interface State {
  theta1: number;
  theta2: number;
  omega1: number;
  omega2: number;
}

const G   = 9.81;
const M1  = 10;
const M2  = 8;
const MAX_TRAIL = 450;
const DT  = 0.016;
const SUB = 4;

function derivatives(s: State, L1: number, L2: number): State {
  const { theta1, theta2, omega1, omega2 } = s;
  const delta = theta1 - theta2;
  const sinD  = Math.sin(delta);
  const cosD  = Math.cos(delta);
  const factor = 2 * M1 + M2 - M2 * Math.cos(2 * delta);

  const alpha1 =
    (-G * (2 * M1 + M2) * Math.sin(theta1)
      - M2 * G * Math.sin(theta1 - 2 * theta2)
      - 2 * sinD * M2 * (omega2 * omega2 * L2 + omega1 * omega1 * L1 * cosD))
    / (L1 * factor);

  const alpha2 =
    (2 * sinD * (
      omega1 * omega1 * L1 * (M1 + M2)
      + G * (M1 + M2) * Math.cos(theta1)
      + omega2 * omega2 * L2 * M2 * cosD
    ))
    / (L2 * factor);

  return { theta1: omega1, theta2: omega2, omega1: alpha1, omega2: alpha2 };
}

function rk4(s: State, dt: number, L1: number, L2: number): State {
  const k1 = derivatives(s, L1, L2);
  const s2 = { theta1: s.theta1 + .5*dt*k1.theta1, theta2: s.theta2 + .5*dt*k1.theta2, omega1: s.omega1 + .5*dt*k1.omega1, omega2: s.omega2 + .5*dt*k1.omega2 };
  const k2 = derivatives(s2, L1, L2);
  const s3 = { theta1: s.theta1 + .5*dt*k2.theta1, theta2: s.theta2 + .5*dt*k2.theta2, omega1: s.omega1 + .5*dt*k2.omega1, omega2: s.omega2 + .5*dt*k2.omega2 };
  const k3 = derivatives(s3, L1, L2);
  const s4 = { theta1: s.theta1 + dt*k3.theta1, theta2: s.theta2 + dt*k3.theta2, omega1: s.omega1 + dt*k3.omega1, omega2: s.omega2 + dt*k3.omega2 };
  const k4 = derivatives(s4, L1, L2);
  return {
    theta1: s.theta1 + (dt/6)*(k1.theta1 + 2*k2.theta1 + 2*k3.theta1 + k4.theta1),
    theta2: s.theta2 + (dt/6)*(k1.theta2 + 2*k2.theta2 + 2*k3.theta2 + k4.theta2),
    omega1: s.omega1 + (dt/6)*(k1.omega1 + 2*k2.omega1 + 2*k3.omega1 + k4.omega1),
    omega2: s.omega2 + (dt/6)*(k1.omega2 + 2*k2.omega2 + 2*k3.omega2 + k4.omega2),
  };
}

function makeState(seed = 0): State {
  return { theta1: Math.PI * 0.65 + seed * 0.04, theta2: Math.PI * 0.35 + seed * 0.03, omega1: 0, omega2: 0 };
}

export function DoublePendulum() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const stateRef  = useRef<State>(makeState());
  const trailRef  = useRef<[number, number][]>([]);
  const animRef   = useRef<number>(0);
  const seedRef   = useRef(0);

  const reset = useCallback(() => {
    seedRef.current = (seedRef.current + 1) % 8;
    stateRef.current = makeState(seedRef.current);
    trailRef.current = [];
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
      ctx.fillStyle = "#050505";
      ctx.fillRect(0, 0, canvas.width, canvas.height);
    };
    setSize();
    const ro = new ResizeObserver(setSize);
    ro.observe(canvas);

    const draw = () => {
      const W = canvas.width;
      const H = canvas.height;
      const scale = Math.min(W, H) / 520;
      const L1 = 130 * scale;
      const L2 = 105 * scale;
      const cx = W / 2;
      const cy = H * 0.38;

      for (let i = 0; i < SUB; i++) {
        stateRef.current = rk4(stateRef.current, DT / SUB, L1, L2);
      }

      const { theta1, theta2 } = stateRef.current;
      const x1 = cx + L1 * Math.sin(theta1);
      const y1 = cy + L1 * Math.cos(theta1);
      const x2 = x1 + L2 * Math.sin(theta2);
      const y2 = y1 + L2 * Math.cos(theta2);

      trailRef.current.push([x2, y2]);
      if (trailRef.current.length > MAX_TRAIL) trailRef.current.shift();

      ctx.fillStyle = "rgba(5,5,5,0.18)";
      ctx.fillRect(0, 0, W, H);

      // Trail
      const trail = trailRef.current;
      if (trail.length > 1) {
        for (let i = 1; i < trail.length; i++) {
          const t = i / trail.length;
          const [px, py] = trail[i - 1];
          const [nx, ny] = trail[i];
          ctx.beginPath();
          ctx.moveTo(px, py);
          ctx.lineTo(nx, ny);
          ctx.strokeStyle = `rgba(99,102,241,${t * 0.7})`;
          ctx.lineWidth = 0.5 + t * 2;
          ctx.stroke();
        }
      }

      // Rods
      ctx.strokeStyle = "rgba(255,255,255,0.18)";
      ctx.lineWidth = 1.5 * scale;
      ctx.lineCap = "round";
      ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(x1, y1); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();

      // Pivot
      ctx.beginPath();
      ctx.arc(cx, cy, 3 * scale, 0, Math.PI * 2);
      ctx.fillStyle = "rgba(255,255,255,0.35)";
      ctx.fill();

      // Bob 1
      const r1 = 6 * scale;
      ctx.beginPath();
      ctx.arc(x1, y1, r1, 0, Math.PI * 2);
      ctx.fillStyle = "rgba(165,180,252,0.88)";
      ctx.fill();

      // Bob 2 + glow
      const r2 = 8 * scale;
      const grd = ctx.createRadialGradient(x2, y2, 0, x2, y2, r2 * 4.5);
      grd.addColorStop(0, "rgba(99,102,241,0.35)");
      grd.addColorStop(1, "rgba(99,102,241,0)");
      ctx.beginPath();
      ctx.arc(x2, y2, r2 * 4.5, 0, Math.PI * 2);
      ctx.fillStyle = grd;
      ctx.fill();

      ctx.beginPath();
      ctx.arc(x2, y2, r2, 0, Math.PI * 2);
      ctx.fillStyle = "rgba(99,102,241,0.95)";
      ctx.fill();

      animRef.current = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      cancelAnimationFrame(animRef.current);
      ro.disconnect();
    };
  }, []);

  return (
    <div className="relative w-full h-full">
      <canvas
        ref={canvasRef}
        className="w-full h-full block"
        aria-label="Çift sarkaç kaos simülasyonu"
      />
      <button
        onClick={reset}
        className="absolute top-3 right-3 flex items-center gap-1.5 text-[11px] font-mono
                   text-white/25 hover:text-white/65 transition-colors
                   px-2.5 py-1.5 rounded-lg border border-white/[0.06] hover:border-white/[0.18]
                   bg-[#050505]/60 backdrop-blur-sm"
      >
        <RotateCcw size={10} />
        Yeniden
      </button>
    </div>
  );
}
