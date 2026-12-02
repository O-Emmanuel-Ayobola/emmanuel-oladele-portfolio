import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { Command, LampDesk, LayoutGrid, Moon, Sparkles } from 'lucide-react';
import { PROFILE } from '../data/portfolio';
import type { Theme } from '../hooks/useTheme';

interface HeaderProps {
  activeSection: string;
  theme: Theme;
  onToggleTheme: () => void;
  deskTidy: boolean;
  onToggleDeskTidy: () => void;
  onOpenCommand: () => void;
}

const NAV_ITEMS = [
  { id: 'work', label: 'Work', href: '#work' },
  { id: 'about', label: 'About', href: '#about' },
  { id: 'contact', label: 'Contact', href: '#contact' },
];

export function Header({
  activeSection,
  theme,
  onToggleTheme,
  deskTidy,
  onToggleDeskTidy,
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
        backgroundColor: scrolled ? 'var(--color-header-bg)' : 'transparent',
        backdropFilter: scrolled ? 'blur(14px)' : 'none',
        WebkitBackdropFilter: scrolled ? 'blur(14px)' : 'none',
        borderBottom: scrolled
          ? '1px solid var(--color-paper-border)'
          : '1px solid transparent',
      }}
    >
      <div className="max-w-[1260px] mx-auto px-3 sm:px-7 xl:px-[4.25rem] flex items-center justify-between gap-2 sm:gap-4 py-3">
        {/* Brand + Live Telemetry */}
        <div className="flex items-center gap-3.5 shrink-0">
          <a
            href="#top"
            className="font-display text-[1rem] sm:text-[1.125rem] tracking-[-0.02em] whitespace-nowrap transition-opacity hover:opacity-80 flex items-center gap-2"
            style={{ color: 'var(--color-text)', fontWeight: 480 }}
          >
            <span className="relative inline-flex h-2 w-2 shrink-0" aria-hidden="true">
              <span
                className="signal-dot-ping absolute inline-flex h-full w-full rounded-full"
                style={{ backgroundColor: 'var(--color-green)' }}
              />
              <span
                className="relative inline-flex h-2 w-2 rounded-full"
                style={{ backgroundColor: 'var(--color-green)' }}
              />
            </span>
            <span className="hidden sm:inline">{PROFILE.shortName}</span>
            <span className="sm:hidden">E. Oladele</span>
          </a>

          {oaklandTime && (
            <span
              className="hidden lg:inline-flex items-center gap-1.5 font-mono-label tabular-nums pl-3.5 border-l"
              style={{
                color: 'var(--color-muted)',
                borderColor: 'var(--color-rule-strong)',
              }}
              title="Local time in Oakland, California"
            >
              <span>OAK</span>
              <span>{oaklandTime}</span>
              <span style={{ color: 'var(--color-subtle)' }}>PT</span>
            </span>
          )}
        </div>

        {/* Navigation + Tactile Desk Controls */}
        <div className="flex items-center gap-2 sm:gap-5 shrink-0">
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
                          isActive || isContact
                            ? 'var(--color-blue)'
                            : 'var(--color-text)',
                      }}
                    >
                      {item.label}
                      {isActive && (
                        <motion.span
                          layoutId="header-nav-underline"
                          className="absolute left-0 right-0 -bottom-0.5 h-[1.5px]"
                          style={{ backgroundColor: 'var(--color-blue)' }}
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

          <div
            className="flex items-center gap-1.5 sm:gap-2 pl-2 sm:pl-4 border-l"
            style={{ borderColor: 'var(--color-rule-strong)' }}
          >
            {/* Tidy / Scatter Desk Notes Toggle */}
            <button
              type="button"
              onClick={onToggleDeskTidy}
              title={
                deskTidy
                  ? 'Scatter sticky notes organically'
                  : 'Tidy and reset sticky notes'
              }
              className="hidden md:inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-[2px] border font-mono-label text-[0.7rem] transition-colors cursor-pointer"
              style={{
                borderColor: 'var(--color-paper-border)',
                backgroundColor: 'var(--color-bg)',
                color: deskTidy ? 'var(--color-green)' : 'var(--color-text)',
              }}
            >
              {deskTidy ? (
                <>
                  <Sparkles className="w-3 h-3" aria-hidden="true" />
                  <span>Scatter</span>
                </>
              ) : (
                <>
                  <LayoutGrid className="w-3 h-3" aria-hidden="true" />
                  <span>Tidy Desk</span>
                </>
              )}
            </button>

            {/* Command Palette Trigger */}
            <button
              type="button"
              onClick={onOpenCommand}
              aria-label="Open quick command menu (Ctrl+K or Cmd+K)"
              className="hidden sm:inline-flex items-center gap-1 px-2 py-1.5 rounded-[2px] border font-mono-label text-[0.7rem] transition-colors cursor-pointer"
              style={{
                borderColor: 'var(--color-paper-border)',
                color: 'var(--color-muted)',
                backgroundColor: 'var(--color-bg)',
              }}
            >
              <Command className="w-3 h-3" aria-hidden="true" />
              <span>K</span>
            </button>

            {/* Desk Lamp / Theme Switch */}
            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={
                theme === 'light'
                  ? 'Switch to dark cutting mat desk'
                  : 'Switch to warm daylight desk'
              }
              title={
                theme === 'light'
                  ? 'Late-night cutting mat (Dark)'
                  : 'Warm drafting desk (Light)'
              }
              className="inline-flex items-center justify-center w-8 h-8 rounded-[2px] border transition-colors cursor-pointer"
              style={{
                borderColor: 'var(--color-paper-border)',
                color: 'var(--color-text)',
                backgroundColor: 'var(--color-bg)',
              }}
            >
              {theme === 'light' ? (
                <Moon className="w-3.5 h-3.5" aria-hidden="true" />
              ) : (
                <LampDesk className="w-3.5 h-3.5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
