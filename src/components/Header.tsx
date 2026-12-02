import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { Command, Compass, LayoutGrid, Sparkles, Volume2, VolumeX } from 'lucide-react';
import { PROFILE } from '../data/portfolio';

interface HeaderProps {
  activeSection: string;
  deskTidy: boolean;
  soundEnabled: boolean;
  onToggleSound: () => void;
  onToggleDeskTidy: () => void;
  onSwitchToSpatial?: () => void;
  onOpenCommand: () => void;
}

const NAV_ITEMS = [
  { id: 'work', label: 'Work', href: '#work' },
  { id: 'about', label: 'About', href: '#about' },
  { id: 'contact', label: 'Contact', href: '#contact' },
];

export function Header({
  activeSection,
  deskTidy,
  soundEnabled,
  onToggleSound,
  onToggleDeskTidy,
  onSwitchToSpatial,
  onOpenCommand,
}: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [oaklandTime, setOaklandTime] = useState('');

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const formatTime = () => {
      try {
        const formatted = new Intl.DateTimeFormat('en-US', {
          timeZone: PROFILE.timezone,
          hour: '2-digit',
          minute: '2-digit',
          hour12: false,
        }).format(new Date());
        setOaklandTime(formatted);
      } catch {
        setOaklandTime('');
      }
    };
    formatTime();
    const interval = window.setInterval(formatTime, 30_000);
    return () => window.clearInterval(interval);
  }, []);

  return (
    <header
      id="site-header"
      className="sticky top-0 z-50 transition-all duration-300"
      style={{
        backgroundColor: scrolled ? 'rgba(18, 11, 7, 0.9)' : 'rgba(18, 11, 7, 0.72)',
        backdropFilter: 'blur(14px)',
        WebkitBackdropFilter: 'blur(14px)',
        borderBottom: '1px solid rgba(255, 224, 178, 0.14)',
      }}
    >
      <div className="max-w-[1260px] mx-auto px-3 sm:px-7 xl:px-[4.25rem] flex items-center justify-between gap-2 sm:gap-4 py-3">
        <div className="flex items-center gap-3.5 shrink-0">
          <a
            href="#top"
            className="font-display text-[1rem] sm:text-[1.125rem] tracking-[-0.02em] whitespace-nowrap transition-opacity hover:opacity-85 flex items-center gap-2 text-amber-50"
            style={{ fontWeight: 480 }}
          >
            <span className="relative inline-flex h-2 w-2 shrink-0" aria-hidden="true">
              <span className="signal-dot-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            <span className="hidden sm:inline">{PROFILE.shortName}</span>
            <span className="sm:hidden">E. Oladele</span>
          </a>

          {oaklandTime && (
            <span className="hidden lg:inline-flex items-center gap-1.5 font-mono-label tabular-nums pl-3.5 border-l border-white/15 text-stone-400">
              <span>OAK</span>
              <span className="text-stone-200">{oaklandTime}</span>
              <span>PT</span>
            </span>
          )}
        </div>

        <div className="flex items-center gap-2 sm:gap-4 shrink-0">
          <nav aria-label="Primary navigation">
            <ul className="flex items-center gap-3 sm:gap-6 list-none m-0 p-0">
              {NAV_ITEMS.map((item) => {
                const isActive = activeSection === item.id;
                const isContact = item.id === 'contact';
                return (
                  <li key={item.id} className="relative">
                    <a
                      href={item.href}
                      className="relative inline-block py-1 text-[0.85rem] sm:text-[0.94rem] font-medium transition-colors duration-200"
                      style={{
                        color:
                          isActive || isContact ? '#93c5fd' : '#f5f5f4',
                      }}
                    >
                      {item.label}
                      {isActive && (
                        <motion.span
                          layoutId="scroll-nav-underline"
                          className="absolute left-0 right-0 -bottom-0.5 h-[1.5px] bg-blue-400"
                          transition={{
                            type: 'spring',
                            stiffness: 420,
                            damping: 36,
                          }}
                        />
                      )}
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="flex items-center gap-1.5 sm:gap-2 pl-2 sm:pl-4 border-l border-white/15">
            <button
              type="button"
              onClick={onToggleSound}
              aria-label={soundEnabled ? 'Mute sound effects' : 'Enable sound effects'}
              className="inline-flex items-center justify-center w-8 h-8 rounded-full border border-white/15 bg-white/5 hover:bg-white/10 text-amber-200 cursor-pointer transition-colors"
            >
              {soundEnabled ? (
                <Volume2 className="w-3.5 h-3.5" />
              ) : (
                <VolumeX className="w-3.5 h-3.5 text-stone-500" />
              )}
            </button>

            {onSwitchToSpatial && (
              <button
                type="button"
                onClick={onSwitchToSpatial}
                className="hidden lg:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-amber-300/30 bg-amber-200/10 hover:bg-amber-200/20 text-amber-200 font-mono text-[11px] cursor-pointer transition-colors"
              >
                <Compass className="w-3.5 h-3.5" />
                <span>SPATIAL DESK</span>
              </button>
            )}

            <button
              type="button"
              onClick={onToggleDeskTidy}
              className="hidden md:inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-full border border-white/15 bg-white/5 hover:bg-white/10 text-stone-200 font-mono text-[11px] cursor-pointer transition-colors"
            >
              {deskTidy ? (
                <>
                  <Sparkles className="w-3 h-3 text-emerald-400" />
                  <span>Scatter</span>
                </>
              ) : (
                <>
                  <LayoutGrid className="w-3 h-3 text-amber-300" />
                  <span>Tidy</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={onOpenCommand}
              aria-label="Open quick command menu"
              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-full border border-white/15 bg-white/5 hover:bg-white/10 text-stone-300 font-mono text-[11px] cursor-pointer transition-colors"
            >
              <Command className="w-3 h-3" />
              <span className="hidden sm:inline">K</span>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
