import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';

interface DeskPreloaderProps {
  onComplete: () => void;
}

export function DeskPreloader({ onComplete }: DeskPreloaderProps) {
  const prefersReduced = useReducedMotion();
  const [visible, setVisible] = useState(() => {
    if (typeof window === 'undefined') return false;
    if (new URLSearchParams(window.location.search).get('skip') === '1') {
      return false;
    }
    return true;
  });
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (!visible || prefersReduced) {
      setVisible(false);
      onComplete();
      return;
    }

    const duration = 1650;
    const start = performance.now();
    let rafId = 0;

    const tick = (now: number) => {
      const elapsed = now - start;
      const t = Math.min(1, elapsed / duration);
      // Smooth ease-out-quart progression
      const eased = 1 - Math.pow(1 - t, 3.2);
      setProgress(Math.round(eased * 100));

      if (t < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        window.setTimeout(() => {
          setVisible(false);
          onComplete();
        }, 260);
      }
    };

    rafId = requestAnimationFrame(tick);

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' || e.key === 'Enter' || e.key === ' ') {
        setVisible(false);
        onComplete();
      }
    };
    window.addEventListener('keydown', onKey);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('keydown', onKey);
    };
  }, [onComplete, prefersReduced, visible]);

  const statusLine =
    progress < 36
      ? 'WARMING OVERHEAD STUDIO LAMP'
      : progress < 74
      ? 'ALIGNING NOISE → SIGNAL DEPTH PLANES'
      : 'FOCUSING 35MM CAMERA ON WALNUT DESK';

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="desk-preloader"
          initial={{ opacity: 1 }}
          exit={{
            opacity: 0,
            scale: 1.06,
            filter: 'blur(6px)',
            transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] },
          }}
          onClick={() => {
            setVisible(false);
            onComplete();
          }}
          role="status"
          aria-label="Loading Emmanuel Ayobola Oladele portfolio studio"
          className="fixed inset-0 z-[120] walnut-surface flex flex-col items-center justify-center px-6 cursor-pointer overflow-hidden select-none"
        >
          {/* Warming Overhead Desk Lamp Pool */}
          <motion.div
            aria-hidden="true"
            initial={{ opacity: 0, scale: 0.65 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'radial-gradient(circle 520px at 50% 48%, rgba(255, 224, 172, 0.16) 0%, rgba(180, 120, 62, 0.06) 42%, rgba(8, 5, 3, 0.92) 100%)',
            }}
          />

          {/* Subtle Architectural Corner Registration Marks */}
          <div className="pointer-events-none absolute inset-6 sm:inset-10 flex flex-col justify-between text-amber-200/30 font-mono text-[10px] tracking-widest">
            <div className="flex justify-between">
              <span>┌ EO.STUDIO // OAKLAND CA</span>
              <span>35MM OVERHEAD RIG ┐</span>
            </div>
            <div className="flex justify-between">
              <span>└ 37.8044° N, 122.2712° W</span>
              <span>CLICK ANYWHERE TO ENTER ┘</span>
            </div>
          </div>

          {/* Centerpiece Monogram Seal + Drawn Drafting Ring */}
          <div className="relative z-10 flex flex-col items-center text-center">
            <div className="relative w-28 h-28 flex items-center justify-center">
              <svg
                viewBox="0 0 120 120"
                className="absolute inset-0 w-full h-full"
                fill="none"
              >
                {/* Outer dashed compass ring */}
                <motion.circle
                  cx="60"
                  cy="60"
                  r="54"
                  stroke="rgba(217, 179, 124, 0.35)"
                  strokeWidth="1"
                  strokeDasharray="3 5"
                  animate={{ rotate: 360 }}
                  transition={{ duration: 18, repeat: Infinity, ease: 'linear' }}
                  style={{ originX: '60px', originY: '60px' }}
                />
                {/* Progress ring drawing itself concentrically around wax seal */}
                <g transform="rotate(-90 60 60)">
                  <motion.circle
                    cx="60"
                    cy="60"
                    r="44"
                    stroke="#e7c68c"
                    strokeWidth="1.75"
                    strokeLinecap="round"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 1.45, ease: [0.22, 1, 0.36, 1] }}
                  />
                </g>
              </svg>

              {/* Embossed Wax Seal Center */}
              <motion.div
                initial={{ scale: 0.72, opacity: 0, rotate: -14 }}
                animate={{ scale: 1, opacity: 1, rotate: 0 }}
                transition={{
                  type: 'spring',
                  stiffness: 240,
                  damping: 20,
                  delay: 0.12,
                }}
                className="wax-seal w-16 h-16 rounded-full flex items-center justify-center border border-red-300/20"
              >
                <span className="font-monument text-lg font-bold tracking-wider text-amber-100">
                  EO
                </span>
              </motion.div>
            </div>

            {/* Masked Name Reveal */}
            <div className="mt-7 overflow-hidden">
              <motion.div
                initial={{ y: '100%', opacity: 0 }}
                animate={{ y: '0%', opacity: 1 }}
                transition={{
                  duration: 0.65,
                  delay: 0.2,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="font-monument text-lg sm:text-2xl tracking-[0.2em] text-amber-50 font-semibold"
              >
                EMMANUEL AYOBOLA OLADELE
              </motion.div>
            </div>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.38, duration: 0.5 }}
              className="mt-2 font-mono text-[11px] tracking-[0.14em] text-amber-200/70 uppercase"
            >
              DATA &amp; BI ENGINEER · FULL-STACK WEB ENGINEER
            </motion.p>

            {/* Precision Calibration Progress Bar */}
            <div className="mt-8 w-64 sm:w-72">
              <div className="h-[2px] w-full bg-amber-100/10 rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-amber-300 via-emerald-400 to-blue-400 transition-[width] duration-75"
                  style={{ width: `${progress}%` }}
                />
              </div>
              <div className="mt-2.5 flex items-center justify-between font-mono text-[10px] tracking-wider text-stone-400">
                <span className="truncate pr-3">{statusLine}</span>
                <span className="tabular-nums text-amber-200 font-semibold">
                  {String(progress).padStart(3, '0')}%
                </span>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
