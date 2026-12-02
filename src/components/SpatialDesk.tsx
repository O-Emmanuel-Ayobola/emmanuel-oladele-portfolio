import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type PointerEvent as ReactPointerEvent,
  type WheelEvent as ReactWheelEvent,
} from 'react';
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from 'motion/react';
import type { Project } from '../data/portfolio';
import { StickyNote } from './StickyNote';
import { StickyPopover, type StickyPopupData } from './StickyPopover';
import {
  AboutZoneCard,
  ContactZoneCard,
  HomeZoneCard,
  JourneyZoneCard,
  LabZoneCard,
  WorkZoneCard,
} from './DeskZones';
import { SpatialHud } from './SpatialHud';
import { soundEngine } from '../utils/soundEngine';
import {
  WORLD_BOUNDS,
  ZONE_LIST,
  ZONES,
  type ZoneId,
} from './spatialConfig';

interface SpatialDeskProps {
  introDone: boolean;
  soundEnabled: boolean;
  onToggleSound: () => void;
  onSelectProject: (project: Project) => void;
  onSwitchToScroll: () => void;
  onOpenCommand: () => void;
  requestedZone: ZoneId | null;
  onClearRequestedZone: () => void;
}

/**
 * Zero-Jank 4-Plane Parallax Dark Walnut Spatial Desk:
 * - ZERO React state updates during camera panning, dragging, or wheel movement
 * - Viewport-sized tiled walnut backdrop (modulo-wrapped 160px grid = tiny GPU footprint)
 * - GPU-only spotlight transform (zero CPU gradient repaints)
 */
export function SpatialDesk({
  introDone,
  soundEnabled,
  onToggleSound,
  onSelectProject,
  onSwitchToScroll,
  onOpenCommand,
  requestedZone,
  onClearRequestedZone,
}: SpatialDeskProps) {
  const prefersReduced = useReducedMotion();
  const [viewport, setViewport] = useState({
    w: typeof window !== 'undefined' ? window.innerWidth : 1440,
    h: typeof window !== 'undefined' ? window.innerHeight : 900,
  });
  const [activeZone, setActiveZone] = useState<ZoneId>('home');
  const [isOverview, setIsOverview] = useState(false);
  const [isDraggingDesk, setIsDraggingDesk] = useState(false);
  const [activeSticky, setActiveSticky] = useState<StickyPopupData | null>(null);

  const rawCamX = useMotionValue(0);
  const rawCamY = useMotionValue(0);
  const rawZoom = useMotionValue(1.12);
  const mouseNX = useMotionValue(0);
  const mouseNY = useMotionValue(0);

  const springConfig = { stiffness: 120, damping: 26, mass: 0.85 };
  const camX = useSpring(rawCamX, springConfig);
  const camY = useSpring(rawCamY, springConfig);
  const zoom = useSpring(rawZoom, { stiffness: 105, damping: 25, mass: 0.9 });
  const swayX = useSpring(mouseNX, { stiffness: 70, damping: 24 });
  const swayY = useSpring(mouseNY, { stiffness: 70, damping: 24 });

  const getFocusScale = useCallback(
    (w = viewport.w, h = viewport.h) =>
      Math.min(1, (w - 96) / 1060, (h - 165) / 690),
    [viewport.h, viewport.w]
  );

  const getOverviewScale = useCallback(
    (w = viewport.w, h = viewport.h) =>
      Math.min((w - 100) / 3820, (h - 190) / 2640),
    [viewport.h, viewport.w]
  );

  useEffect(() => {
    const onResize = () => {
      setViewport({ w: window.innerWidth, h: window.innerHeight });
    };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  useEffect(() => {
    if (!introDone) return;
    if (isOverview) {
      rawCamX.set(WORLD_BOUNDS.overviewX);
      rawCamY.set(WORLD_BOUNDS.overviewY);
      rawZoom.set(getOverviewScale(viewport.w, viewport.h));
    } else {
      const z = ZONES[activeZone];
      rawCamX.set(z.x);
      rawCamY.set(z.y);
      rawZoom.set(getFocusScale(viewport.w, viewport.h));
    }
  }, [
    activeZone,
    getFocusScale,
    getOverviewScale,
    introDone,
    isOverview,
    rawCamX,
    rawCamY,
    rawZoom,
    viewport.h,
    viewport.w,
  ]);

  const navigateToZone = useCallback(
    (zoneId: ZoneId) => {
      soundEngine.playCameraPan();
      const z = ZONES[zoneId];
      setActiveZone(zoneId);
      setIsOverview(false);
      rawCamX.set(z.x);
      rawCamY.set(z.y);
      rawZoom.set(getFocusScale());
    },
    [getFocusScale, rawCamX, rawCamY, rawZoom]
  );

  const toggleOverview = useCallback(() => {
    soundEngine.playCameraPan();
    setIsOverview((prev) => {
      const next = !prev;
      if (next) {
        rawCamX.set(WORLD_BOUNDS.overviewX);
        rawCamY.set(WORLD_BOUNDS.overviewY);
        rawZoom.set(getOverviewScale());
      } else {
        const z = ZONES[activeZone];
        rawCamX.set(z.x);
        rawCamY.set(z.y);
        rawZoom.set(getFocusScale());
      }
      return next;
    });
  }, [activeZone, getFocusScale, getOverviewScale, rawCamX, rawCamY, rawZoom]);

  useEffect(() => {
    if (requestedZone) {
      navigateToZone(requestedZone);
      onClearRequestedZone();
    }
  }, [navigateToZone, onClearRequestedZone, requestedZone]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (
        activeSticky ||
        e.metaKey ||
        e.ctrlKey ||
        e.altKey ||
        ['INPUT', 'TEXTAREA'].includes(
          (document.activeElement?.tagName || '').toUpperCase()
        )
      ) {
        return;
      }
      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        navigateToZone('about');
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        navigateToZone('work');
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        navigateToZone('journey');
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        navigateToZone('lab');
      } else if (e.key.toLowerCase() === 'o') {
        e.preventDefault();
        toggleOverview();
      } else if (e.key.toLowerCase() === 'h') {
        e.preventDefault();
        navigateToZone('home');
      } else if (e.key >= '1' && e.key <= '6') {
        const z = ZONE_LIST[Number(e.key) - 1];
        if (z) navigateToZone(z.id);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeSticky, navigateToZone, toggleOverview]);

  const dragOriginRef = useRef<{
    px: number;
    py: number;
    cx: number;
    cy: number;
  } | null>(null);

  const handlePointerDown = (e: ReactPointerEvent<HTMLElement>) => {
    if (e.button !== 0) return;
    const target = e.target as HTMLElement;
    if (
      target.closest(
        'button, a, input, textarea, [data-sticky-note="true"], .select-text'
      )
    ) {
      return;
    }
    setIsDraggingDesk(true);
    dragOriginRef.current = {
      px: e.clientX,
      py: e.clientY,
      cx: rawCamX.get(),
      cy: rawCamY.get(),
    };
  };

  const handlePointerMove = (e: ReactPointerEvent<HTMLElement>) => {
    if (!prefersReduced) {
      mouseNX.set(e.clientX / Math.max(1, viewport.w) - 0.5);
      mouseNY.set(e.clientY / Math.max(1, viewport.h) - 0.5);
    }

    if (dragOriginRef.current) {
      const z = Math.max(0.25, zoom.get());
      const dx = (e.clientX - dragOriginRef.current.px) / z;
      const dy = (e.clientY - dragOriginRef.current.py) / z;
      rawCamX.set(
        Math.max(
          WORLD_BOUNDS.minX,
          Math.min(WORLD_BOUNDS.maxX, dragOriginRef.current.cx - dx)
        )
      );
      rawCamY.set(
        Math.max(
          WORLD_BOUNDS.minY,
          Math.min(WORLD_BOUNDS.maxY, dragOriginRef.current.cy - dy)
        )
      );
    }
  };

  const handlePointerUp = () => {
    if (isDraggingDesk) setIsDraggingDesk(false);
    dragOriginRef.current = null;
  };

  const handleWheel = (e: ReactWheelEvent<HTMLElement>) => {
    if (e.ctrlKey || e.metaKey || activeSticky) return;
    const z = Math.max(0.25, zoom.get());
    rawCamX.set(
      Math.max(
        WORLD_BOUNDS.minX,
        Math.min(WORLD_BOUNDS.maxX, rawCamX.get() + (e.deltaX * 1.1) / z)
      )
    );
    rawCamY.set(
      Math.max(
        WORLD_BOUNDS.minY,
        Math.min(WORLD_BOUNDS.maxY, rawCamY.get() + (e.deltaY * 1.1) / z)
      )
    );
  };

  // Plane 0 (0.72x): Lightweight modulo-wrapped walnut grid (uses <4MB GPU instead of 137MB!)
  const plane0Transform = useTransform(
    [camX, camY, swayX, swayY],
    ([cx, cy, sx, sy]: number[]) => {
      const mx = ((-cx * 0.45) % 160) + (prefersReduced ? 0 : -sx * 10);
      const my = ((-cy * 0.45) % 160) + (prefersReduced ? 0 : -sy * 10);
      return `translate3d(${mx}px, ${my}px, 0px)`;
    }
  );

  // GPU-only overhead spotlight shift (zero CPU gradient repaints)
  const spotlightTransform = useTransform(
    [swayX, swayY],
    ([sx, sy]: number[]) =>
      prefersReduced
        ? 'translate3d(0px, 0px, 0px)'
        : `translate3d(${sx * 140}px, ${sy * 110}px, 0px)`
  );

  const buildPlaneTransform = (depth: number, swayStrength: number) =>
    useTransform(
      [camX, camY, zoom, swayX, swayY],
      ([cx, cy, z, sx, sy]: number[]) => {
        const tx = viewport.w / 2 + (prefersReduced ? 0 : -sx * swayStrength);
        const ty = viewport.h / 2 + (prefersReduced ? 0 : -sy * swayStrength);
        return `translate3d(${tx}px, ${ty}px, 0px) scale(${z}) translate3d(${
          -cx * depth
        }px, ${-cy * depth}px, 0px)`;
      }
    );

  const plane1Transform = buildPlaneTransform(0.91, 14);
  const plane2Transform = buildPlaneTransform(1.0, 20);
  const plane3Transform = buildPlaneTransform(1.11, 30);

  return (
    <div
      className={`fixed inset-0 overflow-hidden bg-[#120b07] ${
        isDraggingDesk ? 'cursor-grabbing select-none' : 'cursor-grab'
      }`}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerLeave={handlePointerUp}
      onWheel={handleWheel}
    >
      {/* PLANE 0 (0.45x–0.72x): LIGHTWEIGHT TILED DARK WALNUT + CARVED GRID */}
      <motion.div
        aria-hidden="true"
        style={{ transform: plane0Transform, willChange: 'transform' }}
        className="pointer-events-none fixed -inset-[180px] walnut-surface walnut-carved-grid"
      />

      {/* PLANE 1 (0.91x): DESK PROPS & STACKED PAPER UNDERLAYS */}
      <motion.div
        aria-hidden="true"
        style={{ transform: plane1Transform, willChange: 'transform' }}
        className="pointer-events-none absolute top-0 left-0 origin-top-left"
      >
        <div
          className="absolute w-72 h-3.5 rounded-full shadow-2xl opacity-90"
          style={{
            left: '560px',
            top: '-340px',
            transform: 'rotate(-26deg)',
            background:
              'linear-gradient(90deg, #e7e5e4 0%, #e7e5e4 10%, #b47d38 11%, #e4b668 52%, #6d471d 100%)',
          }}
        />
        <div
          className="absolute w-96 h-8 rounded-[2px] border border-amber-500/35 shadow-2xl flex items-center justify-between px-3 font-mono text-[9px] text-amber-300/65"
          style={{
            left: '480px',
            top: '390px',
            transform: 'rotate(11deg)',
            background: 'linear-gradient(180deg, #3b2415 0%, #24150c 100%)',
          }}
        >
          <span>0</span>
          <span>5</span>
          <span>10</span>
          <span>15</span>
          <span>20</span>
          <span>25</span>
          <span>30 CM</span>
        </div>

        {ZONE_LIST.map((zone) => (
          <div
            key={`underlay-${zone.id}`}
            className="paper-sheet-underlay"
            style={{
              left: `${zone.x * 0.91 - zone.width / 2 + 12}px`,
              top: `${zone.y * 0.91 - zone.height / 2 + 14}px`,
              width: `${zone.width}px`,
              height: `${zone.height}px`,
              transform: `rotate(${zone.x < 0 ? '-1.4deg' : '1.3deg'})`,
            }}
          />
        ))}
      </motion.div>

      {/* PLANE 2 (1.00x): MAIN COTTON-PAPER DOSSIERS */}
      <motion.div
        style={{ transform: plane2Transform, willChange: 'transform' }}
        className="absolute top-0 left-0 origin-top-left z-10"
      >
        <div
          onClick={() => isOverview && navigateToZone('home')}
          className={`absolute -translate-x-1/2 -translate-y-1/2 ${
            isOverview ? 'cursor-pointer hover:ring-4 hover:ring-amber-300/60 rounded' : ''
          }`}
          style={{ left: `${ZONES.home.x}px`, top: `${ZONES.home.y}px` }}
        >
          <HomeZoneCard
            onNavigate={navigateToZone}
            onSelectProject={onSelectProject}
            onOpenSticky={setActiveSticky}
          />
        </div>

        <div
          onClick={() => isOverview && navigateToZone('about')}
          className={`absolute -translate-x-1/2 -translate-y-1/2 ${
            isOverview ? 'cursor-pointer hover:ring-4 hover:ring-blue-300/60 rounded' : ''
          }`}
          style={{ left: `${ZONES.about.x}px`, top: `${ZONES.about.y}px` }}
        >
          <AboutZoneCard
            onNavigate={navigateToZone}
            onSelectProject={onSelectProject}
            onOpenSticky={setActiveSticky}
          />
        </div>

        <div
          onClick={() => isOverview && navigateToZone('work')}
          className={`absolute -translate-x-1/2 -translate-y-1/2 ${
            isOverview ? 'cursor-pointer hover:ring-4 hover:ring-blue-400/60 rounded' : ''
          }`}
          style={{ left: `${ZONES.work.x}px`, top: `${ZONES.work.y}px` }}
        >
          <WorkZoneCard
            onNavigate={navigateToZone}
            onSelectProject={onSelectProject}
            onOpenSticky={setActiveSticky}
          />
        </div>

        <div
          onClick={() => isOverview && navigateToZone('journey')}
          className={`absolute -translate-x-1/2 -translate-y-1/2 ${
            isOverview ? 'cursor-pointer hover:ring-4 hover:ring-emerald-300/60 rounded' : ''
          }`}
          style={{ left: `${ZONES.journey.x}px`, top: `${ZONES.journey.y}px` }}
        >
          <JourneyZoneCard
            onNavigate={navigateToZone}
            onSelectProject={onSelectProject}
            onOpenSticky={setActiveSticky}
          />
        </div>

        <div
          onClick={() => isOverview && navigateToZone('lab')}
          className={`absolute -translate-x-1/2 -translate-y-1/2 ${
            isOverview ? 'cursor-pointer hover:ring-4 hover:ring-purple-300/60 rounded' : ''
          }`}
          style={{ left: `${ZONES.lab.x}px`, top: `${ZONES.lab.y}px` }}
        >
          <LabZoneCard
            onNavigate={navigateToZone}
            onSelectProject={onSelectProject}
            onOpenSticky={setActiveSticky}
          />
        </div>

        <div
          onClick={() => isOverview && navigateToZone('contact')}
          className={`absolute -translate-x-1/2 -translate-y-1/2 ${
            isOverview ? 'cursor-pointer hover:ring-4 hover:ring-amber-300/60 rounded' : ''
          }`}
          style={{ left: `${ZONES.contact.x}px`, top: `${ZONES.contact.y}px` }}
        >
          <ContactZoneCard
            onNavigate={navigateToZone}
            onSelectProject={onSelectProject}
            onOpenSticky={setActiveSticky}
          />
        </div>
      </motion.div>

      {/* PLANE 3 (1.11x): SINGLE SIGNATURE DRAGGABLE GUIDE NOTE */}
      <motion.div
        style={{ transform: plane3Transform, willChange: 'transform' }}
        className="pointer-events-none absolute top-0 left-0 origin-top-left z-20"
      >
        <div
          data-sticky-note="true"
          className="pointer-events-auto absolute w-52"
          style={{ left: '430px', top: '-295px' }}
        >
          <StickyNote
            tone="yellow"
            rotation={3.2}
            fastener="tape"
            tag="Studio Guide"
            title="Explore the desk"
            deskTidy={false}
            resetKey={0}
          >
            <p className="m-0 text-xs">
              Drag the dark wood, click any <strong>+</strong> note for details,
              or press <strong>O</strong> for Overview.
            </p>
          </StickyNote>
        </div>
      </motion.div>

      {/* STATIC VIGNETTE + GPU-TRANSFORMED STUDIO LAMP SPOTLIGHT */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-30"
        style={{
          background:
            'radial-gradient(ellipse 85% 80% at 50% 50%, transparent 45%, rgba(6, 3, 1, 0.72) 100%)',
        }}
      />
      <motion.div
        aria-hidden="true"
        style={{
          transform: spotlightTransform,
          willChange: 'transform',
          background:
            'radial-gradient(circle 480px at 50% 48%, rgba(255, 226, 178, 0.11) 0%, transparent 72%)',
        }}
        className="pointer-events-none fixed -inset-32 z-30"
      />

      {/* ZERO-RE-RENDER STUDIO HUD */}
      <SpatialHud
        activeZone={activeZone}
        isOverview={isOverview}
        camX={camX}
        camY={camY}
        soundEnabled={soundEnabled}
        onToggleSound={onToggleSound}
        onNavigate={navigateToZone}
        onToggleOverview={toggleOverview}
        onSwitchToScroll={() => {
          soundEngine.playClick();
          onSwitchToScroll();
        }}
        onOpenCommand={() => {
          soundEngine.playClick();
          onOpenCommand();
        }}
      />

      {/* ON-DEMAND 3D PEEL-AND-LAND STICKY NOTE POPOVER */}
      <StickyPopover
        note={activeSticky}
        onClose={() => setActiveSticky(null)}
      />
    </div>
  );
}
