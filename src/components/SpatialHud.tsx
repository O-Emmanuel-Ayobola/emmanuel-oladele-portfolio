import { memo } from 'react';
import { motion, useTransform, type MotionValue } from 'motion/react';
import {
  Command,
  Maximize2,
  Minimize2,
  ScrollText,
  Volume2,
  VolumeX,
} from 'lucide-react';
import {
  WORLD_BOUNDS,
  ZONE_LIST,
  ZONES,
  worldToRadarPercent,
  type ZoneId,
} from './spatialConfig';

interface SpatialHudProps {
  activeZone: ZoneId;
  isOverview: boolean;
  camX: MotionValue<number>;
  camY: MotionValue<number>;
  soundEnabled: boolean;
  onToggleSound: () => void;
  onNavigate: (zone: ZoneId) => void;
  onToggleOverview: () => void;
  onSwitchToScroll: () => void;
  onOpenCommand: () => void;
}

/**
 * Zero-re-render Studio HUD:
 * The Radar Mini-Map reticle binds directly to `camX` and `camY` MotionValues
 * via `useTransform`, so panning across the desk triggers ZERO React re-renders!
 */
export const SpatialHud = memo(function SpatialHud({
  activeZone,
  isOverview,
  camX,
  camY,
  soundEnabled,
  onToggleSound,
  onNavigate,
  onToggleOverview,
  onSwitchToScroll,
  onOpenCommand,
}: SpatialHudProps) {
  const activeConfig = ZONES[activeZone];

  const reticleLeft = useTransform(camX, (x) => {
    const pct =
      ((x - WORLD_BOUNDS.minX) / (WORLD_BOUNDS.maxX - WORLD_BOUNDS.minX)) * 100;
    return `${Math.max(8, Math.min(92, pct))}%`;
  });

  const reticleTop = useTransform(camY, (y) => {
    const pct =
      ((y - WORLD_BOUNDS.minY) / (WORLD_BOUNDS.maxY - WORLD_BOUNDS.minY)) * 100;
    return `${Math.max(10, Math.min(90, pct))}%`;
  });

  return (
    <>
      {/* TOP MINIMAL STUDIO BAR */}
      <header className="fixed top-0 left-0 right-0 z-50 px-5 xl:px-7 py-4 flex items-center justify-between gap-3 pointer-events-none">
        <button
          type="button"
          onClick={() => onNavigate('home')}
          className="pointer-events-auto flex items-center gap-2.5 bg-[#120b07f2] hover:bg-[#1d120c] px-4 py-2 rounded-full border border-amber-200/15 shadow-xl cursor-pointer transition-colors"
        >
          <span className="relative inline-flex h-2 w-2 shrink-0">
            <span className="signal-dot-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
          </span>
          <span className="font-mono text-xs font-semibold tracking-widest text-amber-50 uppercase">
            EO.STUDIO
          </span>
        </button>

        {/* Minimal Active Zone Pill */}
        <div className="pointer-events-auto hidden lg:flex items-center gap-3 bg-[#120b07f0] px-4 py-2 rounded-full border border-amber-200/12 shadow-xl font-mono text-[11px]">
          <span className="text-amber-200 font-semibold tracking-wider">
            {isOverview ? 'OVERVIEW // ALL 6 ZONES' : activeConfig.hudTitle}
          </span>
        </div>

        {/* Clean Studio Controls */}
        <div className="pointer-events-auto flex items-center gap-2">
          <button
            type="button"
            onClick={onToggleSound}
            aria-label={soundEnabled ? 'Mute sound effects' : 'Enable sound effects'}
            title={soundEnabled ? 'Studio sound ON' : 'Studio sound MUTED'}
            className="w-8 h-8 rounded-full bg-[#1a110bf2] hover:bg-[#2a1b12] text-amber-200 border border-amber-200/20 flex items-center justify-center cursor-pointer shadow-xl transition-colors"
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
            title="Toggle aerial overview zoom (Shortcut: O)"
            className="px-3 py-2 rounded-full bg-[#1a110bf2] hover:bg-[#2a1b12] text-amber-100 border border-amber-200/20 font-mono text-[11px] flex items-center gap-1.5 cursor-pointer shadow-xl transition-colors"
          >
            {isOverview ? (
              <>
                <Maximize2 className="w-3.5 h-3.5 text-amber-300" />
                <span>FOCUS</span>
              </>
            ) : (
              <>
                <Minimize2 className="w-3.5 h-3.5 text-amber-300" />
                <span>OVERVIEW</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={onSwitchToScroll}
            title="Switch to classic vertical scroll view"
            className="px-3 py-2 rounded-full bg-[#1a110bf2] hover:bg-[#2a1b12] text-stone-200 border border-white/15 font-mono text-[11px] flex items-center gap-1.5 cursor-pointer shadow-xl transition-colors"
          >
            <ScrollText className="w-3.5 h-3.5 text-blue-300" />
            <span className="hidden md:inline">SCROLL</span>
          </button>

          <button
            type="button"
            onClick={onOpenCommand}
            aria-label="Open command menu (Cmd+K)"
            className="px-2.5 py-2 rounded-full bg-[#1a110bf2] hover:bg-[#2a1b12] text-stone-300 border border-white/15 font-mono text-[11px] flex items-center gap-1 cursor-pointer shadow-xl transition-colors"
          >
            <Command className="w-3 h-3" />
            <span>K</span>
          </button>
        </div>
      </header>

      {/* BOTTOM-LEFT COMPACT RADAR MINI-MAP */}
      <aside className="fixed bottom-6 left-6 z-50 hidden xl:block pointer-events-auto">
        <div className="bg-[#120b07f2] border border-amber-200/15 p-2.5 rounded-xl shadow-2xl w-44 font-mono">
          <div className="flex items-center justify-between pb-1.5 border-b border-white/10 text-[9px] text-stone-400">
            <span className="tracking-widest uppercase font-semibold text-amber-200/90">
              DESK MAP
            </span>
            <span>O = ZOOM</span>
          </div>

          <div className="relative w-full h-20 mt-2 bg-[#1c120b] rounded-lg border border-white/10 overflow-hidden">
            {ZONE_LIST.map((zone) => {
              const pos = worldToRadarPercent(zone.x, zone.y);
              const isCurrent = activeZone === zone.id && !isOverview;
              return (
                <button
                  key={zone.id}
                  type="button"
                  onClick={() => onNavigate(zone.id)}
                  title={`${zone.num}. ${zone.label}`}
                  className="absolute -translate-x-1/2 -translate-y-1/2 rounded-full transition-transform hover:scale-150 cursor-pointer border"
                  style={{
                    left: `${pos.left}%`,
                    top: `${pos.top}%`,
                    width: isCurrent ? '10px' : '7px',
                    height: isCurrent ? '10px' : '7px',
                    backgroundColor: zone.dotColor,
                    borderColor: '#ffffff',
                    opacity: isCurrent ? 1 : 0.72,
                  }}
                />
              );
            })}

            <motion.div
              aria-hidden="true"
              style={{
                left: reticleLeft,
                top: reticleTop,
              }}
              animate={{
                width: isOverview ? '84%' : '26%',
                height: isOverview ? '82%' : '28%',
              }}
              transition={{ type: 'spring', stiffness: 260, damping: 28 }}
              className="pointer-events-none absolute -translate-x-1/2 -translate-y-1/2 rounded border border-amber-200/85 bg-amber-200/12"
            />
          </div>
        </div>
      </aside>

      {/* BOTTOM-CENTER FLOATING NAV DOCK */}
      <nav
        aria-label="Spatial desk navigation"
        className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 pointer-events-auto max-w-[95vw]"
      >
        <div className="bg-[#120b07f5] border border-amber-200/20 p-1.5 rounded-full shadow-[0_20px_50px_rgba(0,0,0,0.85)] flex items-center gap-1 overflow-x-auto">
          {ZONE_LIST.map((zone) => {
            const isCurrent = activeZone === zone.id && !isOverview;
            return (
              <button
                key={zone.id}
                type="button"
                onClick={() => onNavigate(zone.id)}
                className="relative px-3.5 py-2 rounded-full font-mono text-[11px] font-medium whitespace-nowrap cursor-pointer bg-transparent border-0 transition-colors"
                style={{
                  color: isCurrent ? '#140c07' : '#d6d3d1',
                }}
              >
                {isCurrent && (
                  <motion.span
                    layoutId="spatial-nav-pill"
                    className="absolute inset-0 rounded-full bg-[#faf7f0] shadow-md"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                  />
                )}
                <span className="relative z-10">
                  {zone.num}. {zone.label.toUpperCase()}
                </span>
              </button>
            );
          })}
        </div>
      </nav>
    </>
  );
});
