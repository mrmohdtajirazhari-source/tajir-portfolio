import React, { useEffect, useRef } from 'react';

export function WaveParticlesCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let animationId = 0;
    let width = 0;
    let height = 0;

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = parent.clientWidth;
      height = parent.clientHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize);

    const drawFrame = (timeMs: number) => {
      const t = prefersReducedMotion ? 0 : timeMs * 0.00085;
      ctx.clearRect(0, 0, width, height);

      // Subtle glowing wave mesh across bottom half of hero
      const cols = Math.max(42, Math.floor(width / 26));
      const rows = 14;
      const baseY = height * 0.84;

      for (let r = 0; r < rows; r++) {
        const depthFactor = r / (rows - 1);
        const ySpread = (depthFactor - 0.5) * 145;

        for (let c = 0; c < cols; c++) {
          const xNorm = c / (cols - 1);
          const x = xNorm * (width + 40) - 20;

          const wave1 = Math.sin(xNorm * 6.2 + t * 1.4 + r * 0.38) * (24 + depthFactor * 26);
          const wave2 = Math.cos(xNorm * 3.4 - t * 0.9 + r * 0.5) * 14;
          const arch = Math.sin(xNorm * Math.PI) * -28;
          const y = baseY + ySpread + wave1 + wave2 + arch;

          const alpha = (0.12 + (1 - Math.abs(depthFactor - 0.45) * 1.5) * 0.42) * (0.55 + 0.45 * Math.sin(xNorm * 9 + t));
          if (alpha <= 0.04) continue;

          const radius = 1.05 + depthFactor * 1.15;
          const isCyan = (c + r) % 3 !== 0;

          ctx.beginPath();
          ctx.arc(x, y, radius, 0, Math.PI * 2);
          ctx.fillStyle = isCyan
            ? `rgba(0, 229, 255, ${Math.min(0.68, alpha)})`
            : `rgba(96, 165, 250, ${Math.min(0.55, alpha)})`;
          ctx.fill();
        }
      }

      if (!prefersReducedMotion) {
        animationId = window.requestAnimationFrame(drawFrame);
      }
    };

    animationId = window.requestAnimationFrame(drawFrame);

    return () => {
      window.removeEventListener('resize', resize);
      window.cancelAnimationFrame(animationId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      data-testid="wave-particles-canvas"
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full opacity-80"
    />
  );
}
