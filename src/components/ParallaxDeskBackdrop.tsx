import { motion, useReducedMotion, useScroll, useSpring, useTransform } from 'motion/react';

/**
 * Layer 0 — Fixed Deep Parallax Desk Environment
 * Moves slower than page scroll (`0.2x`–`0.35x`) so the cotton-paper dossier
 * visibly glides across a physical drafting table with millimeter ruler ticks,
 * faint drafting compass rings, and warm studio desk-lamp lighting.
 */
export function ParallaxDeskBackdrop() {
  const prefersReduced = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const smooth = useSpring(scrollYProgress, {
    stiffness: 90,
    damping: 28,
    restDelta: 0.0008,
  });

  const gridY = useTransform(smooth, [0, 1], [0, -180]);
  const rulerY = useTransform(smooth, [0, 1], [0, -320]);
  const compassY = useTransform(smooth, [0, 1], [0, -240]);
  const compassRotate = useTransform(smooth, [0, 1], [0, 28]);
  const lampY = useTransform(smooth, [0, 1], [0, 120]);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden select-none"
    >
      {/* Slow-Drifting Studio Desk Lamp Glow Pool */}
      <motion.div
        style={{
          y: prefersReduced ? 0 : lampY,
          background: 'var(--desk-lamp-glow)',
        }}
        className="absolute -inset-x-10 -top-24 h-[78vh]"
      />

      {/* Slow-Drifting Architectural Cutting Mat / Drafting Grid (0.2x speed) */}
      <motion.div
        style={{
          y: prefersReduced ? 0 : gridY,
          backgroundImage:
            'linear-gradient(to right, var(--desk-grid-major) 1px, transparent 1px), linear-gradient(to bottom, var(--desk-grid-major) 1px, transparent 1px), linear-gradient(to right, var(--desk-grid) 1px, transparent 1px), linear-gradient(to bottom, var(--desk-grid) 1px, transparent 1px)',
          backgroundSize: '120px 120px, 120px 120px, 24px 24px, 24px 24px',
        }}
        className="absolute inset-x-0 -top-10 h-[calc(100vh+260px)]"
      />

      {/* Left-Edge Architectural Scale Ruler (Desktop xl+, drifts at 0.35x) */}
      <motion.div
        style={{
          y: prefersReduced ? 0 : rulerY,
          borderColor: 'var(--desk-grid-major)',
          color: 'var(--color-subtle)',
        }}
        className="hidden xl:flex fixed left-0 top-0 h-[calc(100vh+420px)] w-9 border-r flex-col justify-between py-6 opacity-75"
      >
        {Array.from({ length: 28 }, (_, i) => (
          <div key={i} className="flex items-center gap-1">
            <span
              className="block h-px"
              style={{
                width: i % 5 === 0 ? '14px' : '7px',
                backgroundColor:
                  i % 5 === 0
                    ? 'var(--color-rule-strong)'
                    : 'var(--desk-grid-major)',
              }}
            />
            {i % 5 === 0 && (
              <span className="font-mono text-[0.55rem] tabular-nums opacity-75">
                {String(i * 10).padStart(3, '0')}
              </span>
            )}
          </div>
        ))}
      </motion.div>

      {/* Subtle Faint Drafting Compass Arcs on Outer Right Desk Margin */}
      <motion.svg
        style={{
          y: prefersReduced ? 0 : compassY,
          rotate: prefersReduced ? 0 : compassRotate,
          color: 'var(--desk-grid-major)',
        }}
        viewBox="0 0 320 320"
        fill="none"
        className="hidden lg:block fixed -right-24 top-[18vh] w-[320px] h-[320px] opacity-80"
      >
        <circle
          cx="160"
          cy="160"
          r="145"
          stroke="currentColor"
          strokeWidth="1"
          strokeDasharray="4 6"
        />
        <circle cx="160" cy="160" r="98" stroke="currentColor" strokeWidth="1" />
        <line x1="160" y1="0" x2="160" y2="320" stroke="currentColor" strokeWidth="0.75" />
        <line x1="0" y1="160" x2="320" y2="160" stroke="currentColor" strokeWidth="0.75" />
      </motion.svg>
    </div>
  );
}
