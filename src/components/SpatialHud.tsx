import { memo } from 'react';
import {
  Command,
  LayoutGrid,
  ScrollText,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { ZONE_LIST, ZONES, type ZoneId } from './spatialConfig';

interface SpatialHudProps {
  activeZone: ZoneId;
  isOverview: boolean;
  soundEnabled: boolean;
  onToggleSound: () => void;
  onNavigate: (zone: ZoneId) => void;
  onToggleOverview: () => void;
  onSwitchToScroll: () => void;
  onOpenCommand: () => void;
}

/**
 * Quiet, zero-re-render editorial top bar and bottom sheet selector.
 * No pulsing status dots, no rainbow radar dots, no backdrop-filter lag.
 */
export const SpatialHud = memo(function SpatialHud({
  activeZone,
  isOverview,
  soundEnabled,
  onToggleSound,
  onNavigate,
  onToggleOverview,
  onSwitchToScroll,
  onOpenCommand,
}: SpatialHudProps) {
  const activeConfig = ZONES[activeZone];

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 px-5 xl:px-8 py-4 flex items-center justify-between gap-3 pointer-events-none">
        <button
          type="button"
          onClick={() => onNavigate('home')}
          className="pointer-events-auto flex items-center gap-2.5 bg-[#16100bf2] hover:bg-[#221811] px-3.5 py-2 rounded-[2px] border border-stone-700/60 cursor-pointer transition-colors"
        >
          <span className="font-display text-sm tracking-tight text-[#faf7f2]">
            Emmanuel Oladele
          </span>
          <span className="hidden sm:inline font-mono text-[10px] text-stone-400">
            · Oakland, CA
          </span>
        </button>

        <div className="pointer-events-auto hidden lg:flex items-center bg-[#16100bf2] px-3.5 py-1.5 rounded-[2px] border border-stone-700/50 font-mono text-[11px] text-stone-300">
          <span>{isOverview ? 'Index · 5 Sheets' : activeConfig.hudTitle}</span>
        </div>

        <div className="pointer-events-auto flex items-center gap-2">
          <button
            type="button"
            onClick={onToggleSound}
            aria-label={soundEnabled ? 'Mute sound effects' : 'Enable sound effects'}
            title={soundEnabled ? 'Sound on' : 'Sound muted'}
            className="w-8 h-8 rounded-[2px] bg-[#16100bf2] hover:bg-[#221811] text-stone-200 border border-stone-700/60 flex items-center justify-center cursor-pointer transition-colors"
          >
            {soundEnabled ? (
              <Volume2 className="w-3.5 h-3.5" />
            ) : (
              <VolumeX className="w-3.5 h-3.5 text-stone-500" />
            )}
          </button>

          <button
            type="button"
            onClick={onToggleOverview}
            title="Show all sheets (Shortcut: O)"
            className="px-3 py-1.5 rounded-[2px] bg-[#16100bf2] hover:bg-[#221811] text-stone-200 border border-stone-700/60 font-mono text-[11px] flex items-center gap-1.5 cursor-pointer transition-colors"
          >
            <LayoutGrid className="w-3.5 h-3.5 text-stone-400" />
            <span>{isOverview ? 'Close Index' : 'Index'}</span>
          </button>

          <button
            type="button"
            onClick={onSwitchToScroll}
            title="Switch to continuous vertical scroll"
            className="px-3 py-1.5 rounded-[2px] bg-[#16100bf2] hover:bg-[#221811] text-stone-200 border border-stone-700/60 font-mono text-[11px] flex items-center gap-1.5 cursor-pointer transition-colors"
          >
            <ScrollText className="w-3.5 h-3.5 text-stone-400" />
            <span className="hidden md:inline">Scroll View</span>
          </button>

          <button
            type="button"
            onClick={onOpenCommand}
            aria-label="Open command menu (Cmd+K)"
            className="px-2.5 py-1.5 rounded-[2px] bg-[#16100bf2] hover:bg-[#221811] text-stone-300 border border-stone-700/60 font-mono text-[11px] flex items-center gap-1 cursor-pointer transition-colors"
          >
            <Command className="w-3 h-3" />
            <span>K</span>
          </button>
        </div>
      </header>

      <nav
        aria-label="Portfolio sections"
        className="fixed bottom-5 left-1/2 -translate-x-1/2 z-50 pointer-events-auto max-w-[94vw]"
      >
        <div className="bg-[#16100bf5] border border-stone-700/65 p-1 rounded-[3px] shadow-2xl flex items-center gap-1 overflow-x-auto">
          {ZONE_LIST.map((zone) => {
            const isCurrent = activeZone === zone.id && !isOverview;
            return (
              <button
                key={zone.id}
                type="button"
                onClick={() => onNavigate(zone.id)}
                className="px-3.5 py-2 rounded-[2px] font-mono text-[11px] whitespace-nowrap cursor-pointer border-0 transition-colors"
                style={{
                  backgroundColor: isCurrent ? '#faf7f2' : 'transparent',
                  color: isCurrent ? '#171513' : '#b8b0a6',
                  fontWeight: isCurrent ? 600 : 400,
                }}
              >
                {zone.num} · {zone.label}
              </button>
            );
          })}
        </div>
      </nav>
    </>
  );
});
