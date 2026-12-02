import { motion, useScroll, useSpring } from 'motion/react';
import { useEffect, useState } from 'react';

interface DeskTabsProps {
  activeSection: string;
}

const TABS = [
  { id: 'top', num: '00', label: 'Intro', href: '#top', accent: '#fef29c' },
  { id: 'work', num: '01', label: 'Work', href: '#work', accent: '#d9f2de' },
  { id: 'about', num: '02', label: 'About', href: '#about', accent: '#dcebff' },
  { id: 'contact', num: '03', label: 'Contact', href: '#contact', accent: '#fee2d5' },
];

/**
 * Physical Manila Folder / Sticky Index Tabs protruding from the right edge of
 * the cotton-paper sheet on desktop (xl+), plus a subtle scroll-percentage gauge.
 */
export function DeskTabs({ activeSection }: DeskTabsProps) {
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 32,
  });
  const [percent, setPercent] = useState(0);

  useEffect(() => {
    return scrollYProgress.on('change', (v) => setPercent(Math.round(v * 100)));
  }, [scrollYProgress]);

  return (
    <aside
      aria-label="Paper dossier section tabs"
      className="hidden xl:flex fixed right-3 top-1/2 -translate-y-1/2 z-40 flex-col items-end gap-2 select-none"
    >
      {/* Compact Desk Ruler / Progress Meter */}
      <div
        className="mb-2 px-2 py-1 rounded-[2px] border font-mono-label text-[0.65rem] tabular-nums flex items-center gap-2"
        style={{
          backgroundColor: 'var(--color-bg)',
          borderColor: 'var(--color-paper-border)',
          color: 'var(--color-muted)',
          boxShadow: '0 4px 12px -4px var(--color-shadow)',
        }}
      >
        <div
          className="w-8 h-1 rounded-full overflow-hidden"
          style={{ backgroundColor: 'var(--color-rule)' }}
        >
          <motion.div
            className="h-full origin-left"
            style={{
              backgroundColor: 'var(--color-green)',
              scaleX: smoothProgress,
            }}
          />
        </div>
        <span>{String(percent).padStart(2, '0')}%</span>
      </div>

      {/* Physical Index Tabs */}
      {TABS.map((tab) => {
        const isActive =
          activeSection === tab.id || (tab.id === 'top' && !activeSection);
        return (
          <motion.a
            key={tab.id}
            href={tab.href}
            whileHover={{ x: -5 }}
            transition={{ type: 'spring', stiffness: 420, damping: 28 }}
            className="group flex items-center gap-2 pl-3 pr-3.5 py-2 rounded-l-[3px] border border-r-0 font-mono-label text-[0.7rem] transition-shadow"
            style={{
              backgroundColor: isActive ? 'var(--tab-active-bg)' : 'var(--tab-bg)',
              borderColor: 'var(--color-paper-border)',
              color: isActive ? 'var(--color-text)' : 'var(--color-muted)',
              boxShadow: isActive
                ? '-4px 6px 16px -4px var(--color-shadow)'
                : '-2px 3px 8px -4px var(--color-shadow)',
              transform: isActive ? 'translateX(-6px)' : 'translateX(0)',
            }}
          >
            <span
              className="w-2 h-2 rounded-full shrink-0 border"
              style={{
                backgroundColor: tab.accent,
                borderColor: 'rgba(20, 32, 46, 0.2)',
              }}
            />
            <span style={{ color: 'var(--color-subtle)' }}>{tab.num}</span>
            <span className="font-medium">{tab.label}</span>
          </motion.a>
        );
      })}
    </aside>
  );
}
