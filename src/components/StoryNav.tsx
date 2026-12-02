import { memo } from 'react';
import { motion, useScroll, useSpring } from 'motion/react';
import { Command, Volume2, VolumeX } from 'lucide-react';
import { CHAPTERS, type ChapterId } from './spatialConfig';
import { soundEngine } from '../utils/soundEngine';

interface StoryNavProps {
  activeChapter: ChapterId;
  soundEnabled: boolean;
  onToggleSound: () => void;
  onNavigateChapter: (id: ChapterId) => void;
  onOpenCommand: () => void;
}

/**
 * Quiet editorial top bar + live scroll-progress hairline + right-edge chapter spine.
 * Driven by MotionValue scaleX/scaleY (zero per-frame React re-renders, zero backdrop-filter).
 */
export const StoryNav = memo(function StoryNav({
  activeChapter,
  soundEnabled,
  onToggleSound,
  onNavigateChapter,
  onOpenCommand,
}: StoryNavProps) {
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  const current =
    CHAPTERS.find((c) => c.id === activeChapter) ?? CHAPTERS[0];

  const handleJump = (id: ChapterId) => {
    soundEngine.playClick();
    onNavigateChapter(id);
  };

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 bg-[#150f0bf5] border-b border-stone-800/80">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-7 py-3 flex items-center justify-between gap-3">
          {/* Left Identity + Active Chapter Readout */}
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => handleJump('prologue')}
              className="font-display text-[1rem] sm:text-[1.08rem] tracking-tight text-[#faf7f2] hover:text-amber-100 bg-transparent border-0 p-0 cursor-pointer whitespace-nowrap"
            >
              Emmanuel Oladele
            </button>
            <span
              aria-hidden="true"
              className="hidden sm:inline lg:hidden text-stone-600"
            >
              /
            </span>
            <span className="hidden sm:inline lg:hidden font-mono text-[11px] text-stone-400 truncate">
              {current.roman}. {current.label}
            </span>
          </div>

          {/* Center Chapter Sequence Selector (Desktop) */}
          <nav
            aria-label="Story chapters"
            className="hidden lg:flex items-center gap-1"
          >
            {CHAPTERS.map((ch) => {
              const active = ch.id === activeChapter;
              return (
                <button
                  key={ch.id}
                  type="button"
                  onClick={() => handleJump(ch.id)}
                  className="px-2.5 py-1.5 rounded-[2px] font-mono text-[11px] whitespace-nowrap transition-colors cursor-pointer border-0"
                  style={{
                    backgroundColor: active ? '#faf7f2' : 'transparent',
                    color: active ? '#171513' : '#a8a096',
                    fontWeight: active ? 600 : 400,
                  }}
                >
                  {ch.roman} · {ch.label}
                </button>
              );
            })}
          </nav>

          {/* Right Utility Controls */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={onToggleSound}
              aria-label={soundEnabled ? 'Mute sound effects' : 'Enable sound effects'}
              title={soundEnabled ? 'Sound on' : 'Sound muted'}
              className="w-8 h-8 rounded-[2px] bg-[#211812] hover:bg-[#2c2017] text-stone-200 border border-stone-700/70 flex items-center justify-center cursor-pointer transition-colors"
            >
              {soundEnabled ? (
                <Volume2 className="w-3.5 h-3.5" />
              ) : (
                <VolumeX className="w-3.5 h-3.5 text-stone-500" />
              )}
            </button>

            <button
              type="button"
              onClick={() => {
                soundEngine.playClick();
                onOpenCommand();
              }}
              aria-label="Open command menu (Cmd+K)"
              className="px-2.5 py-1.5 rounded-[2px] bg-[#211812] hover:bg-[#2c2017] text-stone-200 border border-stone-700/70 font-mono text-[11px] flex items-center gap-1 cursor-pointer transition-colors"
            >
              <Command className="w-3 h-3" />
              <span className="hidden sm:inline">K</span>
            </button>
          </div>
        </div>

        {/* Pure GPU Reading Progress Hairline */}
        <motion.div
          aria-hidden="true"
          style={{ scaleX: smoothProgress }}
          className="h-[2px] w-full bg-[#c98442] origin-left will-change-transform"
        />
      </header>

      {/* Right-Margin Vertical Story Chapter Rail (Wide Desktop) */}
      <aside
        aria-label="Chapter progress"
        className="fixed right-5 top-1/2 -translate-y-1/2 z-40 hidden xl:flex flex-col items-center gap-3"
      >
        <div className="relative flex flex-col items-center gap-3.5 py-2">
          <div
            aria-hidden="true"
            className="absolute top-3 bottom-3 left-1/2 -translate-x-1/2 w-[1px] bg-stone-700/60"
          />
          <motion.div
            aria-hidden="true"
            style={{ scaleY: smoothProgress }}
            className="absolute top-3 bottom-3 left-1/2 -translate-x-1/2 w-[1.5px] bg-[#c98442] origin-top will-change-transform"
          />

          {CHAPTERS.map((ch) => {
            const active = ch.id === activeChapter;
            return (
              <button
                key={ch.id}
                type="button"
                onClick={() => handleJump(ch.id)}
                title={`${ch.roman}. ${ch.label} (${ch.era})`}
                className="group relative z-10 w-7 h-7 rounded-full flex items-center justify-center font-mono text-[10px] border transition-colors cursor-pointer"
                style={{
                  backgroundColor: active ? '#faf7f2' : '#1b130e',
                  borderColor: active ? '#c98442' : '#4a3a2d',
                  color: active ? '#171513' : '#9c9286',
                  fontWeight: active ? 600 : 400,
                }}
              >
                {ch.roman}
                <span className="pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity absolute right-9 whitespace-nowrap px-2 py-1 rounded-[2px] bg-[#16100b] border border-stone-700 text-[10px] text-stone-200">
                  {ch.label}
                </span>
              </button>
            );
          })}
        </div>
      </aside>
    </>
  );
});
