import { useEffect, useRef } from 'react';
import { useReducedMotion } from 'motion/react';

interface DroneEmber {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  alpha: number;
  phase: number;
  depth: number;
  tone: 'gold' | 'ice' | 'violet';
}

export function BackgroundCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;
    let width = window.innerWidth;
    let height = window.innerHeight;
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();

    const count = width < 768 ? 42 : 85;
    const embers: DroneEmber[] = Array.from({ length: count }, (_, idx) => {
      const tone: DroneEmber['tone'] =
        idx % 3 === 0 ? 'gold' : idx % 5 === 0 ? 'violet' : 'ice';
      return {
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.22,
        vy: -0.14 - Math.random() * 0.22,
        radius: Math.random() * 1.5 + 0.65,
        alpha: Math.random() * 0.42 + 0.16,
        phase: Math.random() * Math.PI * 2,
        depth: 0.4 + Math.random() * 0.8,
        tone,
      };
    });

    const colorFor = (tone: DroneEmber['tone'], a: number) => {
      if (tone === 'gold') return `rgba(242, 183, 5, ${a})`;
      if (tone === 'violet') return `rgba(167, 139, 250, ${a * 0.85})`;
      return `rgba(204, 230, 255, ${a * 0.8})`;
    };

    const drawStatic = () => {
      ctx.clearRect(0, 0, width, height);
      for (const s of embers) {
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.radius, 0, Math.PI * 2);
        ctx.fillStyle = colorFor(s.tone, s.alpha);
        ctx.fill();
      }
    };

    if (prefersReducedMotion) {
      drawStatic();
      window.addEventListener('resize', resize);
      return () => window.removeEventListener('resize', resize);
    }

    let time = 0;
    let lastScroll = window.scrollY;

    const tick = () => {
      time += 0.016;
      const scrollY = window.scrollY;
      const scrollDelta = scrollY - lastScroll;
      lastScroll = scrollY;

      ctx.clearRect(0, 0, width, height);

      for (const s of embers) {
        s.x += s.vx + Math.sin(time * 0.6 + s.phase) * 0.12;
        s.y += s.vy - scrollDelta * 0.18 * s.depth;

        if (s.x < -12) s.x = width + 12;
        if (s.x > width + 12) s.x = -12;
        if (s.y < -12) s.y = height + 12;
        if (s.y > height + 12) s.y = -12;

        const twinkle = 0.58 + 0.42 * Math.sin(time * 1.9 + s.phase);
        const a = s.alpha * twinkle;

        ctx.beginPath();
        ctx.arc(s.x, s.y, s.radius, 0, Math.PI * 2);
        ctx.fillStyle = colorFor(s.tone, a);
        ctx.fill();
      }

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    window.addEventListener('resize', resize);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
    };
  }, [prefersReducedMotion]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 opacity-85"
    />
  );
}
