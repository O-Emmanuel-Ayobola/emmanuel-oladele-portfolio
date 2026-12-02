import { useEffect, useRef, useState } from 'react';
import { motion, useInView, useReducedMotion } from 'motion/react';
import { IMPACT_METRICS, type ImpactMetric } from '../data/portfolio';

function AnimatedMetricValue({ metric }: { metric: ImpactMetric }) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const prefersReduced = useReducedMotion();
  const [current, setCurrent] = useState(prefersReduced ? metric.value : 0);

  useEffect(() => {
    if (metric.displayOverride || prefersReduced || !inView) return;
    let rafId = 0;
    const duration = 900;
    const start = performance.now();

    const step = (now: number) => {
      const progress = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCurrent(Math.round(metric.value * eased));
      if (progress < 1) rafId = requestAnimationFrame(step);
    };

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [inView, metric.displayOverride, metric.value, prefersReduced]);

  const accentColor =
    metric.accent === 'green'
      ? 'var(--color-green)'
      : metric.accent === 'blue'
      ? 'var(--color-blue)'
      : 'var(--color-text)';

  return (
    <span
      ref={ref}
      className={`font-display tabular-nums text-[clamp(2rem,3.3vw,3rem)] leading-none tracking-[-0.03em] inline-block ${
        metric.accent === 'green' ? 'marker-highlight marker-highlight-green' : ''
      }`}
      style={{
        color: accentColor,
        fontVariationSettings: '"opsz" 72, "wght" 430',
      }}
    >
      {metric.displayOverride
        ? metric.displayOverride
        : `${metric.prefix ?? ''}${current}${metric.suffix ?? ''}`}
    </span>
  );
}

export function ImpactStrip() {
  const prefersReduced = useReducedMotion();

  return (
    <section
      aria-label="Verified career outcomes and credentials"
      className="border-b"
      style={{
        borderColor: 'var(--color-rule)',
        backgroundColor: 'var(--color-bg-soft)',
      }}
    >
      <div className="paper-inner">
        <div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x"
          style={{ borderColor: 'var(--color-rule)' }}
        >
          {IMPACT_METRICS.map((metric, idx) => (
            <motion.div
              key={metric.id}
              initial={prefersReduced ? false : { opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{
                duration: 0.5,
                delay: idx * 0.07,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="py-7 sm:px-5 first:sm:pl-0 last:sm:pr-0 flex flex-col justify-between gap-3"
              style={{ borderColor: 'var(--color-rule)' }}
            >
              <span
                className="font-mono-label"
                style={{ color: 'var(--color-subtle)' }}
              >
                {metric.index}
              </span>

              <div>
                <AnimatedMetricValue metric={metric} />
                <p
                  className="mt-2 font-medium text-[0.92rem]"
                  style={{ color: 'var(--color-text)' }}
                >
                  {metric.label}
                </p>
                <p
                  className="mt-1 text-[0.82rem] leading-snug"
                  style={{ color: 'var(--color-muted)' }}
                >
                  {metric.context}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
