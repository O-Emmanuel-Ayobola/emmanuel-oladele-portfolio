import { motion } from 'motion/react';
import {
  Command,
  LayoutGrid,
  Maximize2,
  Minimize2,
  ScrollText,
  Sparkles,
} from 'lucide-react';
import {
  ZONE_LIST,
  ZONES,
  worldToRadarPercent,
  type ZoneId,
} from './spatialConfig';

interface SpatialHudProps {
  activeZone: ZoneId;
  isOverview: boolean;
  cameraReadout: { x: number; y: number };
  deskTidy: boolean;
  onNavigate: (zone: ZoneId) => void;
  onToggleOverview: () => void;
  onToggleDeskTidy: () => void;
  onSwitchToScroll: () => void;
  onOpenCommand: () => void;
}

export function SpatialHud({
  activeZone,
  isOverview,
  cameraReadout,
  deskTidy,
  onNavigate,
  onToggleOverview,
  onToggleDeskTidy,
  onSwitchToScroll,
  onOpenCommand,
}: SpatialHudProps) {
  const activeConfig = ZONES[activeZone];
  const reticle = worldToRadarPercent(cameraReadout.x, cameraReadout.y);

  return (
    <>
      {/* TOP CINEMATIC STUDIO BAR */}
      <header className="fixed top-0 left-0 right-0 z-50 px-5 xl:px-7 py-4 flex items-center justify-between gap-3 pointer-events-none">
        {/* Brand Badge */}
        <button
          type="button"
          onClick={() => onNavigate('home')}
          className="pointer-events-auto flex items-center gap-3 bg-[#120b07]/85 hover:bg-[#1d120c]/95 backdrop-blur-md px-4 py-2 rounded-full border border-amber-200/15 shadow-2xl cursor-pointer transition-colors"
        >
          <span className="relative inline-flex h-2 w-2 shrink-0">
            <span className="signal-dot-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
          </span>
          <span className="font-mono text-xs font-semibold tracking-widest text-amber-50 uppercase">
            EO.STUDIO
          </span>
          <span className="hidden xl:inline font-mono text-[10px] text-stone-400">
            / EMMANUEL AYOBOLA OLADELE
          </span>
        </button>

        {/* Live Sector & Camera Telemetry */}
        <div className="pointer-events-auto hidden lg:flex items-center gap-4 bg-[#120b07]/85 backdrop-blur-md px-4 py-2 rounded-full border border-amber-200/15 shadow-2xl font-mono text-[11px]">
          <span className="text-amber-200 font-semibold tracking-wider">
            {isOverview ? 'AERIAL OVERVIEW // FULL DESK' : activeConfig.hudTitle}
          </span>
          <span className="h-3 w-px bg-white/15" />
          <span className="text-stone-400 tabular-nums">
            X:<span className="text-stone-100 ml-1">{Math.round(cameraReadout.x)}</span>{' '}
            Y:<span className="text-stone-100 ml-1">{Math.round(cameraReadout.y)}</span>
          </span>
          <span className="text-[9px] px-1.5 py-0.5 rounded bg-emerald-500/15 text-emerald-300 border border-emerald-400/25">
            4-PLANE PARALLAX
          </span>
        </div>

        {/* Studio Controls */}
        <div className="pointer-events-auto flex items-center gap-2">
          <button
            type="button"
            onClick={onToggleOverview}
            title="Toggle aerial overview zoom (Shortcut: O)"
            className="px-3 py-2 rounded-full bg-[#1a110b]/90 hover:bg-[#2a1b12] text-amber-100 border border-amber-200/20 font-mono text-[11px] flex items-center gap-1.5 cursor-pointer shadow-xl transition-colors"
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
            onClick={onToggleDeskTidy}
            title="Tidy or scatter sticky notes"
            className="hidden sm:flex px-3 py-2 rounded-full bg-[#1a110b]/90 hover:bg-[#2a1b12] text-stone-200 border border-white/15 font-mono text-[11px] items-center gap-1.5 cursor-pointer shadow-xl transition-colors"
          >
            {deskTidy ? (
              <>
                <Sparkles className="w-3 h-3 text-emerald-400" />
                <span>SCATTER</span>
              </>
            ) : (
              <>
                <LayoutGrid className="w-3 h-3 text-amber-300" />
                <span>TIDY</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={onSwitchToScroll}
            title="Switch to classic vertical scroll view"
            className="px-3 py-2 rounded-full bg-[#1a110b]/90 hover:bg-[#2a1b12] text-stone-200 border border-white/15 font-mono text-[11px] flex items-center gap-1.5 cursor-pointer shadow-xl transition-colors"
          >
            <ScrollText className="w-3.5 h-3.5 text-blue-300" />
            <span className="hidden md:inline">SCROLL VIEW</span>
          </button>

          <button
            type="button"
            onClick={onOpenCommand}
            aria-label="Open command menu (Cmd+K)"
            className="px-2.5 py-2 rounded-full bg-[#1a110b]/90 hover:bg-[#2a1b12] text-stone-300 border border-white/15 font-mono text-[11px] flex items-center gap-1 cursor-pointer shadow-xl transition-colors"
          >
            <Command className="w-3 h-3" />
            <span>K</span>
          </button>
        </div>
      </header>

      {/* BOTTOM-LEFT LIVE RADAR MINI-MAP */}
      <aside className="fixed bottom-6 left-6 z-50 hidden xl:block pointer-events-auto">
        <div className="bg-[#120b07]/90 backdrop-blur-xl border border-amber-200/15 p-3 rounded-xl shadow-2xl w-48 font-mono">
          <div className="flex items-center justify-between pb-1.5 border-b border-white/10 text-[9.5px] text-stone-400">
            <span className="tracking-widest uppercase font-semibold text-amber-200/90">
              DESK RADAR
            </span>
            <span>6 ZONES</span>
          </div>

          <div className="relative w-full h-24 mt-2 bg-[#1c120b] rounded-lg border border-white/10 overflow-hidden">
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
                    width: isCurrent ? '11px' : '8px',
                    height: isCurrent ? '11px' : '8px',
                    backgroundColor: zone.dotColor,
                    borderColor: '#ffffff',
                    opacity: isCurrent ? 1 : 0.72,
                  }}
                />
              );
            })}

            {/* Live Camera Reticle */}
            <motion.div
              aria-hidden="true"
              animate={{
                left: `${reticle.left}%`,
                top: `${reticle.top}%`,
                width: isOverview ? '84%' : '26%',
                height: isOverview ? '82%' : '28%',
              }}
              transition={{ type: 'spring', stiffness: 260, damping: 28 }}
              className="pointer-events-none absolute -translate-x-1/2 -translate-y-1/2 rounded border border-amber-200/85 bg-amber-200/12"
            />
          </div>

          <div className="mt-1.5 text-[9px] text-stone-400 text-center tracking-wider">
            DRAG DESK · SCROLL · ARROWS
          </div>
        </div>
      </aside>

      {/* BOTTOM-CENTER FLOATING SPATIAL NAV DOCK */}
      <nav
        aria-label="Spatial desk navigation"
        className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 pointer-events-auto max-w-[95vw]"
      >
        <div className="bg-[#120b07]/92 backdrop-blur-xl border border-amber-200/20 p-1.5 rounded-full shadow-[0_20px_50px_rgba(0,0,0,0.85)] flex items-center gap-1 overflow-x-auto">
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
}
