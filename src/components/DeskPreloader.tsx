import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { PROFILE } from '../data/portfolio';

interface DeskPreloaderProps {
  onComplete: () => void;
}

/**
 * Pure-GPU Editorial Preloader (~820ms):
 * Zero requestAnimationFrame React re-renders, zero fake telemetry,
 * zero full-screen blur filter. Instant skip on click or keypress.
 */
export function DeskPreloader({ onComplete }: DeskPreloaderProps) {
  const prefersReduced = useReducedMotion();
  const [visible, setVisible] = useState(() => {
    if (typeof window === 'undefined') return false;
    if (new URLSearchParams(window.location.search).get('skip') === '1') {
      return false;
    }
    return true;
  });

  useEffect(() => {
    if (!visible || prefersReduced) {
      setVisible(false);
      onComplete();
      return;
    }

    const doneTimer = window.setTimeout(() => {
      setVisible(false);
      onComplete();
    }, 840);

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' || e.key === 'Enter' || e.key === ' ') {
        window.clearTimeout(doneTimer);
        setVisible(false);
        onComplete();
      }
    };
    window.addEventListener('keydown', onKey);

    return () => {
      window.clearTimeout(doneTimer);
      window.removeEventListener('keydown', onKey);
    };
  }, [onComplete, prefersReduced, visible]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="desk-preloader"
          initial={{ opacity: 1 }}
          exit={{
            opacity: 0,
            transition: { duration: 0.34, ease: [0.22, 1, 0.36, 1] },
          }}
          onClick={() => {
            setVisible(false);
            onComplete();
          }}
          role="status"
          aria-label="Loading Emmanuel Ayobola Oladele portfolio"
          className="fixed inset-0 z-[120] walnut-surface flex flex-col items-center justify-center px-6 cursor-pointer overflow-hidden select-none"
        >
          <div className="relative z-10 flex flex-col items-center text-center max-w-md">
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
              className="wax-seal w-12 h-12 rounded-full flex items-center justify-center border border-amber-200/20"
            >
              <span className="font-display text-base font-medium tracking-wide text-[#faf7f2]">
                EO
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.42, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="mt-5 font-display text-2xl sm:text-3xl font-normal tracking-[-0.02em] text-[#faf7f2] m-0"
            >
              {PROFILE.name}
            </motion.h1>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.35, delay: 0.16 }}
              className="mt-2 font-mono text-[11px] tracking-wider text-stone-400 uppercase m-0"
            >
              Business Intelligence · Data &amp; Systems Analyst
            </motion.p>

            {/* Pure GPU scaleX progress hairline */}
            <div className="mt-7 w-52 h-[1.5px] bg-stone-700/70 overflow-hidden">
              <div className="h-full w-full bg-[#d6a972] preloader-bar-fill" />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
