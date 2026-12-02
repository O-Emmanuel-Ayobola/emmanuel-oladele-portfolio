import { useRef, type ReactNode } from 'react';
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'motion/react';

interface ParallaxLayerProps {
  children: ReactNode;
  /** Vertical travel range in pixels across viewport pass, e.g. [40, -40] */
  yRange?: [number, number];
  /** Optional horizontal drift range in pixels */
  xRange?: [number, number];
  /** Optional rotation range in degrees */
  rotateRange?: [number, number];
  /** Optional scale range */
  scaleRange?: [number, number];
  className?: string;
}

/**
 * Reusable spring-damped GPU parallax wrapper.
 * Wraps any card, sticky note, or editorial block cleanly without conflicting
 * with inner drag gestures (`motion.div drag`).
 */
export function ParallaxLayer({
  children,
  yRange = [30, -30],
  xRange,
  rotateRange,
  scaleRange,
  className = '',
}: ParallaxLayerProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 26,
    restDelta: 0.001,
  });

  const y = useTransform(smoothProgress, [0, 1], yRange);
  const x = useTransform(smoothProgress, [0, 1], xRange ?? [0, 0]);
  const rotate = useTransform(smoothProgress, [0, 1], rotateRange ?? [0, 0]);
  const scale = useTransform(
    smoothProgress,
    [0, 0.5, 1],
    scaleRange
      ? [scaleRange[0], 1, scaleRange[1]]
      : [1, 1, 1]
  );

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <div ref={ref} className={className}>
      <motion.div
        style={{
          y,
          x: xRange ? x : undefined,
          rotate: rotateRange ? rotate : undefined,
          scale: scaleRange ? scale : undefined,
          willChange: 'transform',
        }}
      >
        {children}
      </motion.div>
    </div>
  );
}
