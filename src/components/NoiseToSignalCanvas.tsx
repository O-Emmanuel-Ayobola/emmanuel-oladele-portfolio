import { useEffect, useRef } from 'react';
import type { Theme } from '../hooks/useTheme';

interface NoiseToSignalCanvasProps {
  theme: Theme;
}

interface DataPoint {
  // Normalized coordinates (0..1)
  nx: number;
  nyNoise: number;
  nySignal: number;
  phase: number;
  radius: number;
  vx: number;
  vy: number;
  isHighlight: boolean;
}

/**
 * Editorial "Noise → Signal" Canvas
 * Scattered data points (messy business data) drift gently across a hairline
 * coordinate lattice. As the cursor moves across—or during a gentle periodic
 * analytical sweep—points smoothly align onto a clean mathematical signal curve.
 * Automatically pauses when scrolled out of view and respects reduced motion.
 */
export function NoiseToSignalCanvas({ theme }: NoiseToSignalCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const themeRef = useRef<Theme>(theme);
  themeRef.current = theme;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    const POINT_COUNT = 64;
    const points: DataPoint[] = Array.from({ length: POINT_COUNT }, (_, i) => {
      const nx = (i + 0.5) / POINT_COUNT;
      // Clean composite signal curve (editorial regression / harmonic)
      const nySignal =
        0.52 -
        Math.sin(nx * Math.PI * 1.85 - 0.35) * 0.22 -
        (nx - 0.5) * 0.14;
      const noiseSpread = (Math.sin(i * 12.9898) * 43758.5453) % 1;
      const nyNoise = Math.max(
        0.1,
        Math.min(0.9, nySignal + (noiseSpread - 0.5) * 0.56)
      );
      return {
        nx,
        nyNoise,
        nySignal,
        phase: i * 0.42,
        radius: i % 5 === 0 ? 2.6 : 1.7,
        vx: ((i % 3) - 1) * 0.00015,
        vy: (((i + 1) % 3) - 1) * 0.00018,
        isHighlight: i % 6 === 0,
      };
    });

    let width = 0;
    let height = 0;
    let dpr = 1;
    let animId = 0;
    let isVisible = true;
    let pointer = { x: -1000, y: -1000, active: false };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(canvas);

    const io = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
      },
      { threshold: 0.01 }
    );
    io.observe(canvas);

    const onPointerMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      if (x >= 0 && x <= rect.width && y >= 0 && y <= rect.height) {
        pointer = { x, y, active: true };
      } else {
        pointer.active = false;
      }
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });

    const drawFrame = (timeMs: number) => {
      if (!width || !height) return;
      ctx.clearRect(0, 0, width, height);

      const isDark = themeRef.current === 'dark';
      const gridColor = isDark
        ? 'rgba(125, 162, 255, 0.065)'
        : 'rgba(11, 27, 43, 0.055)';
      const noiseDot = isDark
        ? 'rgba(152, 171, 192, 0.35)'
        : 'rgba(74, 91, 107, 0.32)';
      const signalGreen = isDark
        ? 'rgba(74, 222, 128, 0.78)'
        : 'rgba(21, 128, 61, 0.72)';
      const signalBlue = isDark
        ? 'rgba(125, 162, 255, 0.65)'
        : 'rgba(29, 78, 216, 0.58)';
      const lineStroke = isDark
        ? 'rgba(74, 222, 128, 0.24)'
        : 'rgba(21, 128, 61, 0.22)';

      // Subtle architectural coordinate grid
      const cols = 8;
      const rows = 5;
      ctx.strokeStyle = gridColor;
      ctx.lineWidth = 1;
      ctx.beginPath();
      for (let c = 1; c < cols; c++) {
        const gx = Math.round((width / cols) * c) + 0.5;
        ctx.moveTo(gx, 0);
        ctx.lineTo(gx, height);
      }
      for (let r = 1; r < rows; r++) {
        const gy = Math.round((height / rows) * r) + 0.5;
        ctx.moveTo(0, gy);
        ctx.lineTo(width, gy);
      }
      ctx.stroke();

      // Slow ambient signal sweep (0..1 across x)
      const t = timeMs * 0.00038;
      const sweepX = ((t % 1.5) - 0.25) * width;

      const resolved: { x: number; y: number; align: number; p: DataPoint }[] =
        [];

      for (const p of points) {
        const baseX = p.nx * width;
        const driftY = reducedMotion
          ? 0
          : Math.sin(timeMs * 0.001 + p.phase) * 0.025;
        const noiseY = (p.nyNoise + driftY) * height;
        const targetY = p.nySignal * height;

        // Alignment strength driven by pointer proximity OR gentle sweep wave
        let align = reducedMotion ? 0.85 : 0.22;

        if (!reducedMotion) {
          const distSweep = Math.abs(baseX - sweepX);
          const sweepInfluence = Math.max(0, 1 - distSweep / (width * 0.34));
          align = Math.max(align, sweepInfluence * 0.92);

          if (pointer.active) {
            const dx = baseX - pointer.x;
            const dy = targetY - pointer.y;
            const dist = Math.hypot(dx, dy);
            const pointerInfluence = Math.max(0, 1 - dist / 240);
            align = Math.max(align, pointerInfluence);
          }
        }

        // Smoothstep easing
        const eased = align * align * (3 - 2 * align);
        const y = noiseY + (targetY - noiseY) * eased;
        resolved.push({ x: baseX, y, align: eased, p });
      }

      // Draw faint residual bars showing distance from noise to signal
      ctx.lineWidth = 0.75;
      for (const r of resolved) {
        if (r.align > 0.35) {
          const targetY = r.p.nySignal * height;
          ctx.strokeStyle = isDark
            ? `rgba(125, 162, 255, ${(r.align * 0.16).toFixed(3)})`
            : `rgba(29, 78, 216, ${(r.align * 0.14).toFixed(3)})`;
          ctx.beginPath();
          ctx.moveTo(r.x, r.y);
          ctx.lineTo(r.x, targetY);
          ctx.stroke();
        }
      }

      // Connect adjacent points into the continuous signal path
      ctx.strokeStyle = lineStroke;
      ctx.lineWidth = 1.25;
      ctx.beginPath();
      resolved.forEach((r, idx) => {
        if (idx === 0) ctx.moveTo(r.x, r.y);
        else ctx.lineTo(r.x, r.y);
      });
      ctx.stroke();

      // Draw nodes
      for (const r of resolved) {
        ctx.beginPath();
        const radius = r.p.radius + r.align * 0.9;
        ctx.arc(r.x, r.y, radius, 0, Math.PI * 2);
        if (r.align > 0.58) {
          ctx.fillStyle = r.p.isHighlight ? signalBlue : signalGreen;
        } else {
          ctx.fillStyle = noiseDot;
        }
        ctx.fill();
      }
    };

    if (reducedMotion) {
      drawFrame(0);
    } else {
      const loop = (time: number) => {
        if (isVisible) {
          drawFrame(time);
        }
        animId = requestAnimationFrame(loop);
      };
      animId = requestAnimationFrame(loop);
    }

    return () => {
      cancelAnimationFrame(animId);
      resizeObserver.disconnect();
      io.disconnect();
      window.removeEventListener('pointermove', onPointerMove);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="w-full h-full block"
    />
  );
}
