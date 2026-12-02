import { memo, useState } from 'react';
import { AnimatePresence, motion, useScroll, useSpring } from 'motion/react';
import { Command, Download, Menu, Volume2, VolumeX, X } from 'lucide-react';
import { PROFILE } from '../data/portfolio';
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
 * Fully responsive editorial navigation bar:
 * - Mobile & Tablet (< xl): compact top bar + clean slide-down chapter menu
 * - Desktop (>= xl): full single-line chapter bar + right-margin Roman rail
 * - Pure GPU scroll progress hairline (zero per-frame React state updates)
 */
export const StoryNav = memo(function StoryNav({
  activeChapter,
  soundEnabled,
  onToggleSound,
  onNavigateChapter,
  onOpenCommand,
}: StoryNavProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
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
    setMobileMenuOpen(false);
    onNavigateChapter(id);
  };

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 bg-[#150f0bf8] border-b border-stone-800/85">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 py-2.5 sm:py-3 flex items-center justify-between gap-3">
          {/* Left Identity + Active Chapter Readout (Mobile/Tablet) */}
          <div className="flex items-center gap-2.5 min-w-0">
            <button
              type="button"
              onClick={() => handleJump('prologue')}
              className="font-display text-[0.98rem] sm:text-[1.06rem] tracking-tight text-[#faf7f2] hover:text-amber-100 bg-transparent border-0 p-0 cursor-pointer whitespace-nowrap"
            >
              Emmanuel Oladele
            </button>
            <span
              aria-hidden="true"
              className="hidden sm:inline xl:hidden text-stone-600"
            >
              /
            </span>
            <span className="hidden sm:inline xl:hidden font-mono text-[11px] text-stone-400 truncate">
              {current.roman}. {current.label}
            </span>
          </div>

          {/* Center Chapter Sequence Selector (Wide Desktop >= xl) */}
          <nav
            aria-label="Story chapters"
            className="hidden xl:flex items-center gap-1"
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
            <a
              href={PROFILE.cvUrl}
              download="Emmanuel-Oladele-CV.pdf"
              className="hidden sm:inline-flex items-center gap-1.5 px-2.5 h-8 rounded-[2px] bg-[#faf7f2] hover:bg-amber-50 text-[#171513] font-mono text-[11px] font-medium transition-colors"
            >
              <Download className="w-3 h-3" />
              <span>CV</span>
            </a>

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
              className="hidden md:inline-flex px-2.5 py-1.5 rounded-[2px] bg-[#211812] hover:bg-[#2c2017] text-stone-200 border border-stone-700/70 font-mono text-[11px] items-center gap-1 cursor-pointer transition-colors"
            >
              <Command className="w-3 h-3" />
              <span>K</span>
            </button>

            {/* Mobile & Tablet Chapter Menu Toggle (< xl) */}
            <button
              type="button"
              onClick={() => {
                soundEngine.playClick();
                setMobileMenuOpen((v) => !v);
              }}
              aria-expanded={mobileMenuOpen}
              aria-label="Toggle chapters menu"
              className="xl:hidden inline-flex items-center gap-1.5 px-2.5 h-8 rounded-[2px] bg-[#211812] hover:bg-[#2c2017] text-stone-200 border border-stone-700/70 font-mono text-[11px] cursor-pointer transition-colors"
            >
              {mobileMenuOpen ? (
                <X className="w-3.5 h-3.5" />
              ) : (
                <Menu className="w-3.5 h-3.5" />
              )}
              <span>Chapters</span>
            </button>
          </div>
        </div>

        {/* Pure GPU Reading Progress Hairline */}
        <motion.div
          aria-hidden="true"
          style={{ scaleX: smoothProgress }}
          className="h-[2px] w-full bg-[#c98442] origin-left will-change-transform"
        />

        {/* Responsive Mobile / Tablet Chapter Drawer */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.nav
              aria-label="Mobile chapters navigation"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.2 }}
              className="xl:hidden overflow-hidden bg-[#150f0b] border-t border-stone-800"
            >
              <div className="px-4 py-3 grid grid-cols-2 sm:grid-cols-3 gap-2 max-w-2xl mx-auto">
                {CHAPTERS.map((ch) => {
                  const active = ch.id === activeChapter;
                  return (
                    <button
                      key={ch.id}
                      type="button"
                      onClick={() => handleJump(ch.id)}
                      className="text-left px-3 py-2 rounded-[2px] border font-mono text-[11px] cursor-pointer transition-colors"
                      style={{
                        backgroundColor: active ? '#faf7f2' : '#1e1610',
                        borderColor: active ? '#c98442' : '#3a2d22',
                        color: active ? '#171513' : '#d6cfc7',
                      }}
                    >
                      <span className="font-semibold">{ch.roman}.</span>{' '}
                      {ch.label}
                    </button>
                  );
                })}
              </div>
            </motion.nav>
          )}
        </AnimatePresence>
      </header>

      {/* Right-Margin Vertical Story Chapter Rail (Wide Desktop >= 1280px) */}
      <aside
        aria-label="Chapter progress"
        className="fixed right-4 top-1/2 -translate-y-1/2 z-40 hidden 2xl:flex flex-col items-center gap-3"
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
