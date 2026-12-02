import { motion, useReducedMotion } from 'motion/react';

interface SectionHeaderProps {
  index: string;
  label: string;
}

export function SectionHeader({ index, label }: SectionHeaderProps) {
  const prefersReduced = useReducedMotion();

  return (
    <div className="mb-12 md:mb-14">
      <div className="flex items-center justify-between gap-4">
        <span
          className="font-mono-label uppercase"
          style={{ color: 'var(--color-muted)' }}
        >
          {index} / {label}
        </span>
      </div>
      <motion.span
        aria-hidden="true"
        initial={prefersReduced ? false : { scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true, amount: 0.8 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className="block w-full h-px mt-3 origin-left"
        style={{ backgroundColor: 'var(--color-green)' }}
      />
    </div>
  );
}
