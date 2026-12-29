import React, { useEffect, useRef } from 'react';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  alpha: number;
  color: string;
  radius: number;
  decay: number;
}

interface Rocket {
  x: number;
  y: number;
  targetY: number;
  vy: number;
  color: string;
  exploded: boolean;
}

const COLORS = ['#ffd166', '#ff8fab', '#72efdd', '#ffe599', '#a5d8ff', '#ffb703'];

export const FireworksCanvas: React.FC<{ active: boolean }> = ({ active }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    if (!active) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId = 0;
    const particles: Particle[] = [];
    const rockets: Rocket[] = [];

    const resize = () => {
      canvas.width = canvas.offsetWidth * (window.devicePixelRatio || 1);
      canvas.height = canvas.offsetHeight * (window.devicePixelRatio || 1);
      ctx.setTransform(window.devicePixelRatio || 1, 0, 0, window.devicePixelRatio || 1, 0, 0);
    };
    resize();

    const spawnBurst = (cx: number, cy: number, color: string) => {
      const count = 42 + Math.floor(Math.random() * 20);
      for (let i = 0; i < count; i++) {
        const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.14;
        const speed = 1.2 + Math.random() * 3.1;
        particles.push({
          x: cx,
          y: cy,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          alpha: 1,
          color: Math.random() > 0.2 ? color : '#fff8d6',
          radius: 1.5 + Math.random() * 1.9,
          decay: 0.011 + Math.random() * 0.011,
        });
      }
    };

    const launchRocket = () => {
      const w = canvas.offsetWidth || 360;
      const h = canvas.offsetHeight || 640;
      rockets.push({
        x: w * (0.16 + Math.random() * 0.68),
        y: h * 0.52,
        targetY: h * (0.12 + Math.random() * 0.26),
        vy: -(5.4 + Math.random() * 2.2),
        color: COLORS[Math.floor(Math.random() * COLORS.length)],
        exploded: false,
      });
    };

    // Initial celebratory bursts
    const w0 = canvas.offsetWidth || 360;
    const h0 = canvas.offsetHeight || 640;
    spawnBurst(w0 * 0.3, h0 * 0.22, '#ffd166');
    spawnBurst(w0 * 0.72, h0 * 0.19, '#ff8fab');
    setTimeout(() => spawnBurst(w0 * 0.5, h0 * 0.16, '#a5d8ff'), 350);

    let lastLaunch = 0;
    const render = (time: number) => {
      const w = canvas.offsetWidth || 360;
      const h = canvas.offsetHeight || 640;
      ctx.clearRect(0, 0, w, h);

      if (time - lastLaunch > 880) {
        launchRocket();
        if (Math.random() > 0.5) launchRocket();
        lastLaunch = time;
      }

      for (let i = rockets.length - 1; i >= 0; i--) {
        const r = rockets[i];
        r.y += r.vy;
        r.vy *= 0.985;
        ctx.beginPath();
        ctx.arc(r.x, r.y, 2.2, 0, Math.PI * 2);
        ctx.fillStyle = r.color;
        ctx.fill();

        if (r.y <= r.targetY) {
          spawnBurst(r.x, r.y, r.color);
          rockets.splice(i, 1);
        }
      }

      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.032; // gentle gravity
        p.vx *= 0.982;
        p.alpha -= p.decay;

        if (p.alpha <= 0) {
          particles.splice(i, 1);
          continue;
        }
        ctx.save();
        ctx.globalAlpha = Math.max(0, p.alpha);
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.shadowBlur = 10;
        ctx.shadowColor = p.color;
        ctx.fill();
        ctx.restore();
      }

      animId = requestAnimationFrame(render);
    };

    animId = requestAnimationFrame(render);
    window.addEventListener('resize', resize);
    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
    };
  }, [active]);

  if (!active) return null;
  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none absolute inset-0 w-full h-full z-20"
    />
  );
};
