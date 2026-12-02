import { useState, type ReactNode } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { GripHorizontal } from 'lucide-react';

export type StickyTone = 'yellow' | 'sage' | 'sky' | 'coral';

interface StickyNoteProps {
  tone: StickyTone;
  rotation?: number;
  fastener?: 'tape' | 'pin';
  tag?: string;
  title?: string;
  children: ReactNode;
  deskTidy: boolean;
  resetKey: number;
  className?: string;
  draggable?: boolean;
}

const TONE_MAP: Record<StickyTone, { bg: string; edge: string; pin: string }> = {
  yellow: {
    bg: 'var(--sticky-yellow-bg)',
    edge: 'var(--sticky-yellow-edge)',
    pin: '#dc2626',
  },
  sage: {
    bg: 'var(--sticky-sage-bg)',
    edge: 'var(--sticky-sage-edge)',
    pin: '#15803d',
  },
  sky: {
    bg: 'var(--sticky-sky-bg)',
    edge: 'var(--sticky-sky-edge)',
    pin: '#1d4ed8',
  },
  coral: {
    bg: 'var(--sticky-coral-bg)',
    edge: 'var(--sticky-coral-edge)',
    pin: '#c2410c',
  },
};

let globalZCounter = 30;

export function StickyNote({
  tone,
  rotation = -2,
  fastener = 'tape',
  tag,
  title,
  children,
  deskTidy,
  resetKey,
  className = '',
  draggable = true,
}: StickyNoteProps) {
  const prefersReduced = useReducedMotion();
  const [zIndex, setZIndex] = useState(20);
  const [isDragging, setIsDragging] = useState(false);

  const colors = TONE_MAP[tone];
  const targetRotate = deskTidy ? 0 : rotation;

  const bringToFront = () => {
    globalZCounter += 1;
    setZIndex(globalZCounter);
  };

  return (
    <motion.div
      key={resetKey}
      drag={draggable && !prefersReduced}
      dragElastic={0.14}
      dragMomentum={!prefersReduced}
      dragTransition={{ bounceStiffness: 320, bounceDamping: 26 }}
      onPointerDown={bringToFront}
      onDragStart={() => {
        bringToFront();
        setIsDragging(true);
      }}
      onDragEnd={() => setIsDragging(false)}
      initial={
        prefersReduced
          ? false
          : { opacity: 0, y: 14, rotate: targetRotate * 1.4 }
      }
      whileInView={{ opacity: 1, y: 0, rotate: targetRotate }}
      animate={{ rotate: targetRotate }}
      viewport={{ once: true, amount: 0.2 }}
      whileHover={
        prefersReduced
          ? undefined
          : {
              scale: 1.025,
              rotate: targetRotate * 0.4,
              transition: { type: 'spring', stiffness: 420, damping: 24 },
            }
      }
      whileDrag={{
        scale: 1.06,
        rotate: 0,
        boxShadow: '0 22px 42px -10px rgba(20, 16, 10, 0.34)',
      }}
      transition={{ type: 'spring', stiffness: 300, damping: 24 }}
      style={{
        zIndex,
        backgroundColor: colors.bg,
        borderColor: colors.edge,
        color: 'var(--sticky-ink)',
        boxShadow: 'var(--note-shadow)',
        cursor: draggable ? (isDragging ? 'grabbing' : 'grab') : 'default',
      }}
      className={`relative p-4 sm:p-5 rounded-[2px] border select-none ${className}`}
    >
      {/* Translucent Masking Tape OR Tactile Pushpin */}
      {fastener === 'tape' ? (
        <span
          aria-hidden="true"
          className="washi-tape pointer-events-none absolute -top-2.5 left-1/2 -translate-x-1/2 w-16 h-5 -rotate-2"
        />
      ) : (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -top-2 left-1/2 -translate-x-1/2 w-3.5 h-3.5 rounded-full flex items-center justify-center"
          style={{
            backgroundColor: colors.pin,
            boxShadow:
              '0 3px 5px rgba(0,0,0,0.32), inset -1px -1px 2px rgba(0,0,0,0.28), inset 1px 1px 2px rgba(255,255,255,0.45)',
          }}
        >
          <span className="w-1 h-1 rounded-full bg-white/70 -translate-x-[1px] -translate-y-[1px]" />
        </span>
      )}

      {/* Subtle Paper Bottom-Right Curl Fold */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 right-0 w-5 h-5"
        style={{
          background: `linear-gradient(135deg, transparent 48%, rgba(0,0,0,0.08) 50%, ${colors.edge} 100%)`,
        }}
      />

      {/* Top Meta + Drag Handle */}
      {(tag || draggable) && (
        <div className="flex items-center justify-between gap-2 mb-1.5">
          {tag ? (
            <span
              className="font-mono text-[0.63rem] uppercase tracking-[0.06em]"
              style={{ color: 'var(--sticky-muted)' }}
            >
              {tag}
            </span>
          ) : (
            <span />
          )}
          {draggable && (
            <GripHorizontal
              className="w-3.5 h-3.5 opacity-45 shrink-0"
              aria-hidden="true"
            />
          )}
        </div>
      )}

      {title && (
        <div className="font-hand text-[1.45rem] font-semibold leading-[1.1] mb-1.5">
          {title}
        </div>
      )}

      <div className="text-[0.86rem] leading-snug">{children}</div>
    </motion.div>
  );
}
