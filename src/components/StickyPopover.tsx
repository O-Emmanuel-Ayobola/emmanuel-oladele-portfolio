import { useEffect, type ReactNode } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { GripHorizontal, X } from 'lucide-react';
import type { StickyTone } from './StickyNote';
import { soundEngine } from '../utils/soundEngine';

export interface StickyPopupData {
  id: string;
  tone: StickyTone;
  tag: string;
  title: string;
  content: ReactNode;
}

interface StickyPopoverProps {
  note: StickyPopupData | null;
  onClose: () => void;
}

const TONE_STYLES: Record<StickyTone, { bg: string; edge: string; accent: string }> = {
  yellow: {
    bg: 'var(--sticky-yellow-bg)',
    edge: 'var(--sticky-yellow-edge)',
    accent: '#92400e',
  },
  sage: {
    bg: 'var(--sticky-sage-bg)',
    edge: 'var(--sticky-sage-edge)',
    accent: '#14532d',
  },
  sky: {
    bg: 'var(--sticky-sky-bg)',
    edge: 'var(--sticky-sky-edge)',
    accent: '#1e3a8a',
  },
  coral: {
    bg: 'var(--sticky-coral-bg)',
    edge: 'var(--sticky-coral-edge)',
    accent: '#9a3412',
  },
};

/**
 * Creative 3D Peel-and-Land Pop-Up Sticky Note
 * Used for progressive disclosure so main desk boards stay calm and minimal
 * while deeper recruiter info pops up on demand with tactile physics & audio.
 */
export function StickyPopover({ note, onClose }: StickyPopoverProps) {
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    if (!note) return;
    soundEngine.playStickyPop(true);

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        soundEngine.playStickyPop(false);
        onClose();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [note, onClose]);

  const handleClose = () => {
    soundEngine.playStickyPop(false);
    onClose();
  };

  if (typeof document === 'undefined') return null;

  return createPortal(
    <AnimatePresence>
      {note && (
        <motion.div
          key="sticky-popover-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={note.title}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          onClick={handleClose}
          className="fixed inset-0 z-[105] flex items-center justify-center p-5"
          style={{
            backgroundColor: 'rgba(10, 6, 4, 0.56)',
            backdropFilter: 'blur(5px)',
            perspective: '1200px',
          }}
        >
          <motion.div
            key={note.id}
            drag={!prefersReduced}
            dragElastic={0.15}
            dragConstraints={{ left: -240, right: 240, top: -180, bottom: 180 }}
            whileDrag={{
              scale: 1.04,
              rotate: 0,
              cursor: 'grabbing',
            }}
            onClick={(e) => e.stopPropagation()}
            initial={
              prefersReduced
                ? { opacity: 0, scale: 0.96 }
                : {
                    opacity: 0,
                    y: 48,
                    scale: 0.84,
                    rotateX: -28,
                    rotateZ: -6,
                  }
            }
            animate={
              prefersReduced
                ? { opacity: 1, scale: 1 }
                : {
                    opacity: 1,
                    y: 0,
                    scale: 1,
                    rotateX: 0,
                    rotateZ: -1.1,
                  }
            }
            exit={
              prefersReduced
                ? { opacity: 0 }
                : {
                    opacity: 0,
                    y: -26,
                    scale: 0.9,
                    rotateX: 20,
                    rotateZ: 4,
                    transition: { duration: 0.22, ease: [0.4, 0, 1, 1] },
                  }
            }
            transition={{
              type: 'spring',
              stiffness: 320,
              damping: 22,
              mass: 0.85,
            }}
            style={{
              backgroundColor: TONE_STYLES[note.tone].bg,
              borderColor: TONE_STYLES[note.tone].edge,
              color: 'var(--sticky-ink)',
              boxShadow:
                '0 28px 65px -12px rgba(0,0,0,0.62), 0 10px 24px -6px rgba(0,0,0,0.4)',
              transformStyle: 'preserve-3d',
            }}
            className="relative w-full max-w-md p-7 sm:p-8 rounded-[3px] border cursor-grab select-text"
          >
            {/* Animated Slap-Down Masking Tape Strip */}
            <motion.span
              aria-hidden="true"
              initial={
                prefersReduced
                  ? false
                  : { opacity: 0, y: -16, scaleY: 0.4 }
              }
              animate={{ opacity: 0.88, y: 0, scaleY: 1 }}
              transition={{
                delay: 0.12,
                type: 'spring',
                stiffness: 420,
                damping: 24,
              }}
              className="washi-tape pointer-events-none absolute -top-3.5 left-1/2 -translate-x-1/2 w-24 h-7 -rotate-2 origin-top"
            />

            {/* Bottom-Right Realistic Paper Curl Fold */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute bottom-0 right-0 w-7 h-7"
              style={{
                background: `linear-gradient(135deg, transparent 48%, rgba(0,0,0,0.11) 50%, ${
                  TONE_STYLES[note.tone].edge
                } 100%)`,
              }}
            />

            {/* Header Row */}
            <div className="flex items-center justify-between gap-3 mb-3">
              <div className="flex items-center gap-2">
                <GripHorizontal className="w-4 h-4 opacity-45" />
                <span
                  className="font-mono text-[10.5px] uppercase tracking-[0.08em] font-semibold"
                  style={{ color: TONE_STYLES[note.tone].accent }}
                >
                  {note.tag}
                </span>
              </div>

              <button
                type="button"
                onClick={handleClose}
                aria-label="Close sticky note"
                className="w-7 h-7 rounded-full bg-black/8 hover:bg-black/15 flex items-center justify-center cursor-pointer transition-colors border-0"
                style={{ color: 'var(--sticky-ink)' }}
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <h3 className="font-hand text-[2rem] font-semibold leading-[1.08] mb-3">
              {note.title}
            </h3>

            <div className="text-[0.94rem] leading-relaxed space-y-3">
              {note.content}
            </div>

            <div className="mt-5 pt-3 border-t border-black/10 flex items-center justify-between font-mono text-[10px] opacity-65">
              <span>DRAG TO MOVE · ESC TO PEEL OFF</span>
              <span>EO.NOTE</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
}
