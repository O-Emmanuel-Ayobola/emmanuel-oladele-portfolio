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
    accent: '#784814',
  },
  sage: {
    bg: 'var(--sticky-sage-bg)',
    edge: 'var(--sticky-sage-edge)',
    accent: '#1e5638',
  },
  sky: {
    bg: 'var(--sticky-sky-bg)',
    edge: 'var(--sticky-sky-edge)',
    accent: '#1e4273',
  },
  coral: {
    bg: 'var(--sticky-coral-bg)',
    edge: 'var(--sticky-coral-edge)',
    accent: '#8a3d1c',
  },
};

/**
 * Tactile 3D Peel-and-Land Pop-Up Sticky Note (GPU-only, zero backdrop-filter lag).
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
          transition={{ duration: 0.18 }}
          onClick={handleClose}
          className="fixed inset-0 z-[105] flex items-center justify-center p-5"
          style={{
            backgroundColor: 'rgba(12, 8, 5, 0.72)',
            perspective: '1100px',
          }}
        >
          <motion.div
            key={note.id}
            drag={!prefersReduced}
            dragElastic={0.12}
            dragConstraints={{ left: -220, right: 220, top: -160, bottom: 160 }}
            whileDrag={{
              scale: 1.03,
              rotate: 0,
              cursor: 'grabbing',
            }}
            onClick={(e) => e.stopPropagation()}
            initial={
              prefersReduced
                ? { opacity: 0 }
                : {
                    opacity: 0,
                    y: 36,
                    scale: 0.9,
                    rotateX: -22,
                    rotateZ: -4,
                  }
            }
            animate={
              prefersReduced
                ? { opacity: 1 }
                : {
                    opacity: 1,
                    y: 0,
                    scale: 1,
                    rotateX: 0,
                    rotateZ: -0.9,
                  }
            }
            exit={
              prefersReduced
                ? { opacity: 0 }
                : {
                    opacity: 0,
                    y: -20,
                    scale: 0.94,
                    rotateX: 16,
                    rotateZ: 3,
                    transition: { duration: 0.18, ease: [0.4, 0, 1, 1] },
                  }
            }
            transition={{
              type: 'spring',
              stiffness: 360,
              damping: 26,
              mass: 0.8,
            }}
            style={{
              backgroundColor: TONE_STYLES[note.tone].bg,
              borderColor: TONE_STYLES[note.tone].edge,
              color: 'var(--sticky-ink)',
              boxShadow: '0 24px 52px -14px rgba(0,0,0,0.58)',
            }}
            className="relative w-full max-w-md p-7 sm:p-8 rounded-[2px] border cursor-grab select-text will-change-transform"
          >
            {/* Masking Tape Strip */}
            <motion.span
              aria-hidden="true"
              initial={
                prefersReduced ? false : { opacity: 0, y: -12, scaleY: 0.5 }
              }
              animate={{ opacity: 0.9, y: 0, scaleY: 1 }}
              transition={{
                delay: 0.08,
                type: 'spring',
                stiffness: 420,
                damping: 26,
              }}
              className="washi-tape pointer-events-none absolute -top-3 left-1/2 -translate-x-1/2 w-20 h-6 -rotate-2 origin-top"
            />

            {/* Paper Bottom-Right Curl Fold */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute bottom-0 right-0 w-6 h-6"
              style={{
                background: `linear-gradient(135deg, transparent 48%, rgba(0,0,0,0.1) 50%, ${
                  TONE_STYLES[note.tone].edge
                } 100%)`,
              }}
            />

            {/* Header Row */}
            <div className="flex items-center justify-between gap-3 mb-2.5">
              <div className="flex items-center gap-2">
                <GripHorizontal className="w-4 h-4 opacity-40" />
                <span
                  className="font-mono text-[10.5px] uppercase tracking-[0.06em] font-semibold"
                  style={{ color: TONE_STYLES[note.tone].accent }}
                >
                  {note.tag}
                </span>
              </div>

              <button
                type="button"
                onClick={handleClose}
                aria-label="Close sticky note"
                className="w-7 h-7 rounded-[2px] bg-black/8 hover:bg-black/15 flex items-center justify-center cursor-pointer transition-colors border-0"
                style={{ color: 'var(--sticky-ink)' }}
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <h3 className="font-hand text-[1.9rem] font-semibold leading-[1.08] mb-3">
              {note.title}
            </h3>

            <div className="text-[0.92rem] leading-relaxed space-y-3">
              {note.content}
            </div>

            <div className="mt-5 pt-3 border-t border-black/10 flex items-center justify-between font-mono text-[10px] opacity-65">
              <span>Drag to move · Esc to close</span>
              <span>Note</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
}
