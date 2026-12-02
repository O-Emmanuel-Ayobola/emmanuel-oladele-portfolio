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
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from 'motion/react';
import { PROFILE, type Project } from '../data/portfolio';
import { StickyNote } from './StickyNote';
import {
  AboutZoneCard,
  ContactZoneCard,
  HomeZoneCard,
  JourneyZoneCard,
  LabZoneCard,
  WorkZoneCard,
} from './DeskZones';
import { SpatialHud } from './SpatialHud';
import {
  WORLD_BOUNDS,
  ZONE_LIST,
  ZONES,
  type ZoneId,
} from './spatialConfig';

interface SpatialDeskProps {
  introDone: boolean;
  deskTidy: boolean;
  resetKey: number;
  onToggleDeskTidy: () => void;
  onSelectProject: (project: Project) => void;
  onSwitchToScroll: () => void;
  onOpenCommand: () => void;
  requestedZone: ZoneId | null;
  onClearRequestedZone: () => void;
}

export function SpatialDesk({
  introDone,
  deskTidy,
  resetKey,
  onToggleDeskTidy,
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
  const [cameraReadout, setCameraReadout] = useState({ x: 0, y: 0 });

  // Raw camera targets in world coordinates (0, 0 = Home center)
  const rawCamX = useMotionValue(0);
  const rawCamY = useMotionValue(0);
  const rawZoom = useMotionValue(1.16); // Starts zoomed slightly in for dramatic intro drop

  // Normalized cursor (-0.5..+0.5) for subtle 3D overhead lens sway & live desk lamp
  const mouseNX = useMotionValue(0);
  const mouseNY = useMotionValue(0);
  const lampX = useMotionValue(50);
  const lampY = useMotionValue(45);

  // Spring-damped camera physics
  const springConfig = { stiffness: 105, damping: 24, mass: 0.92 };
  const camX = useSpring(rawCamX, springConfig);
  const camY = useSpring(rawCamY, springConfig);
  const zoom = useSpring(rawZoom, { stiffness: 95, damping: 24, mass: 0.95 });
  const swayX = useSpring(mouseNX, { stiffness: 80, damping: 22 });
  const swayY = useSpring(mouseNY, { stiffness: 80, damping: 22 });
  const smoothLampX = useSpring(lampX, { stiffness: 65, damping: 24 });
  const smoothLampY = useSpring(lampY, { stiffness: 65, damping: 24 });

  // Compute responsive auto-fit zoom so nothing clips on 1280x720 or ultrawide
  const getFocusScale = useCallback(
    (w = viewport.w, h = viewport.h) =>
      Math.min(1, (w - 84) / 1100, (h - 170) / 710),
    [viewport.h, viewport.w]
  );

  const getOverviewScale = useCallback(
    (w = viewport.w, h = viewport.h) =>
      Math.min((w - 100) / 3820, (h - 190) / 2640),
    [viewport.h, viewport.w]
  );

  // Resize listener
  useEffect(() => {
    const onResize = () => {
      setViewport({ w: window.innerWidth, h: window.innerHeight });
    };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  // Sync zoom when viewport resizes or intro finishes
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

  // Keep HUD coordinate readout synced cleanly
  useEffect(() => {
    const unsubX = camX.on('change', (x) =>
      setCameraReadout((prev) => ({ ...prev, x }))
    );
    const unsubY = camY.on('change', (y) =>
      setCameraReadout((prev) => ({ ...prev, y }))
    );
    return () => {
      unsubX();
      unsubY();
    };
  }, [camX, camY]);

  const navigateToZone = useCallback(
    (zoneId: ZoneId) => {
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

  // External navigation requests (e.g. from Command Palette)
  useEffect(() => {
    if (requestedZone) {
      navigateToZone(requestedZone);
      onClearRequestedZone();
    }
  }, [navigateToZone, onClearRequestedZone, requestedZone]);

  // Keyboard spatial navigation (Arrows, 1-6, O for Overview, H for Home)
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (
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
  }, [navigateToZone, toggleOverview]);

  // Mouse drag-to-pan on empty walnut surface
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
    const nx = e.clientX / Math.max(1, viewport.w) - 0.5;
    const ny = e.clientY / Math.max(1, viewport.h) - 0.5;
    if (!prefersReduced) {
      mouseNX.set(nx);
      mouseNY.set(ny);
      lampX.set((e.clientX / Math.max(1, viewport.w)) * 100);
      lampY.set((e.clientY / Math.max(1, viewport.h)) * 100);
    }

    if (dragOriginRef.current) {
      const z = Math.max(0.25, zoom.get());
      const dx = (e.clientX - dragOriginRef.current.px) / z;
      const dy = (e.clientY - dragOriginRef.current.py) / z;
      const nextX = Math.max(
        WORLD_BOUNDS.minX,
        Math.min(WORLD_BOUNDS.maxX, dragOriginRef.current.cx - dx)
      );
      const nextY = Math.max(
        WORLD_BOUNDS.minY,
        Math.min(WORLD_BOUNDS.maxY, dragOriginRef.current.cy - dy)
      );
      rawCamX.set(nextX);
      rawCamY.set(nextY);
    }
  };

  const handlePointerUp = () => {
    setIsDraggingDesk(false);
    dragOriginRef.current = null;
  };

  // Smooth trackpad / mousewheel spatial panning across the walnut desk
  const handleWheel = (e: ReactWheelEvent<HTMLElement>) => {
    if (e.ctrlKey || e.metaKey) return;
    const z = Math.max(0.25, zoom.get());
    const nextX = Math.max(
      WORLD_BOUNDS.minX,
      Math.min(WORLD_BOUNDS.maxX, rawCamX.get() + (e.deltaX * 1.15) / z)
    );
    const nextY = Math.max(
      WORLD_BOUNDS.minY,
      Math.min(WORLD_BOUNDS.maxY, rawCamY.get() + (e.deltaY * 1.15) / z)
    );
    rawCamX.set(nextX);
    rawCamY.set(nextY);
  };

  // ===========================================================================
  // 4-PLANE PARALLAX GPU TRANSFORMS (Exact viewport-center matrix!)
  // ===========================================================================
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

  // Plane 0: Deep Walnut Wood & Carved Grid (0.72x speed — lags behind paper!)
  const plane0Transform = buildPlaneTransform(0.72, 10);
  // Plane 1: Heavy Desk Props & Stacked Paper Underlays (0.91x speed)
  const plane1Transform = buildPlaneTransform(0.91, 18);
  // Plane 2: Main Archival Cotton-Paper Dossiers (1.00x speed — locked center)
  const plane2Transform = buildPlaneTransform(1.0, 24);
  // Plane 3: Foreground Draggable Sticky Notes & Floating Callouts (1.11x speed)
  const plane3Transform = buildPlaneTransform(1.11, 36);

  // Dynamic Overhead Studio Desk Lamp Spotlight tracking cursor smoothly
  const lampBackground = useMotionTemplate`radial-gradient(circle 760px at ${smoothLampX}% ${smoothLampY}%, rgba(255, 226, 178, 0.13) 0%, rgba(168, 110, 56, 0.04) 38%, rgba(8, 5, 3, 0.72) 100%)`;

  return (
    <div
      className={`fixed inset-0 overflow-hidden bg-[#0d0805] tactile-grain ${
        isDraggingDesk ? 'cursor-grabbing select-none' : 'cursor-grab'
      }`}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerLeave={handlePointerUp}
      onWheel={handleWheel}
    >
      {/* =====================================================================
          PLANE 0 (DEPTH 0.72x): DEEP WALNUT WOOD GRAIN & CARVED ARCHITECT GRID
         ===================================================================== */}
      <motion.div
        aria-hidden="true"
        style={{ transform: plane0Transform, willChange: 'transform' }}
        className="pointer-events-none absolute top-0 left-0 origin-top-left"
      >
        <div
          className="walnut-surface walnut-carved-grid relative"
          style={{
            width: '6600px',
            height: '5200px',
            transform: 'translate(-50%, -50%)',
          }}
        >
          {/* Desk Border Archival Spec Engravings */}
          <div className="absolute top-[1100px] left-[1350px] font-mono text-xs tracking-[0.22em] text-amber-200/20">
            ┌── SOLID DARK WALNUT STUDIO DESK // 4-PLANE PARALLAX RIG // EMMANUEL AYOBOLA OLADELE ──┐
          </div>
          <div className="absolute bottom-[1100px] right-[1350px] font-mono text-xs tracking-[0.22em] text-amber-200/20">
            └── EMMAYOBOLA.WEB.APP // OAKLAND, CA // 35MM OVERHEAD LENS ──┘
          </div>
        </div>
      </motion.div>

      {/* =====================================================================
          PLANE 1 (DEPTH 0.91x): DESK PROPS & STACKED PAPER UNDERLAYS
         ===================================================================== */}
      <motion.div
        aria-hidden="true"
        style={{ transform: plane1Transform, willChange: 'transform' }}
        className="pointer-events-none absolute top-0 left-0 origin-top-left"
      >
        {/* Brass Stylus Pen resting on walnut between Home and Work */}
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

        {/* Brass-Inlaid Architect's Scale Ruler north-east of Center */}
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

        {/* Espresso Cup Ring Stain on Walnut near About */}
        <div
          className="absolute w-28 h-28 rounded-full border-2 border-amber-900/45 opacity-50 blur-[0.5px]"
          style={{ left: '-760px', top: '340px' }}
        />

        {/* Subtle Stacked Second Paper Sheets Peeking Under Each Zone (Depth-Compensated at 0.91x) */}
        {ZONE_LIST.map((zone) => (
          <div
            key={`underlay-${zone.id}`}
            className="paper-sheet-underlay"
            style={{
              left: `${zone.x * 0.91 - zone.width / 2 + 12}px`,
              top: `${zone.y * 0.91 - zone.height / 2 + 14}px`,
              width: `${zone.width}px`,
              height: `${zone.height}px`,
              transform: `rotate(${zone.x < 0 ? '-1.6deg' : '1.4deg'})`,
            }}
          />
        ))}
      </motion.div>

      {/* =====================================================================
          PLANE 2 (DEPTH 1.00x): MAIN ARCHIVAL COTTON-PAPER DOSSIERS
         ===================================================================== */}
      <motion.div
        style={{ transform: plane2Transform, willChange: 'transform' }}
        className="absolute top-0 left-0 origin-top-left z-10"
      >
        {/* ZONE 01: HOME (0, 0) */}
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
          />
        </div>

        {/* ZONE 02: ABOUT (-1280, 0) */}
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
          />
        </div>

        {/* ZONE 03: SELECTED WORK (+1320, 0) */}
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
          />
        </div>

        {/* ZONE 04: JOURNEY (0, -900) */}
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
          />
        </div>

        {/* ZONE 05: INTERACTIVE LAB & STACK (0, +900) */}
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
          />
        </div>

        {/* ZONE 06: CONTACT (+1320, +900) */}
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
          />
        </div>
      </motion.div>

      {/* =====================================================================
          PLANE 3 (DEPTH 1.11x): FOREGROUND DRAGGABLE STICKY NOTES & CALLOUTS
          Float physically ABOVE the dossiers and glide faster on camera pan!
         ===================================================================== */}
      <motion.div
        style={{ transform: plane3Transform, willChange: 'transform' }}
        className="pointer-events-none absolute top-0 left-0 origin-top-left z-20"
      >
        {/* Butter-Yellow Sticky Note — Top-Right Margin of Home (clear of top HUD) */}
        <div
          data-sticky-note="true"
          className="pointer-events-auto absolute w-56"
          style={{ left: '410px', top: '-320px' }}
        >
          <StickyNote
            tone="yellow"
            rotation={3.2}
            fastener="tape"
            tag="Drag Me · 2026"
            title="Open to new roles!"
            deskTidy={deskTidy}
            resetKey={resetKey}
          >
            <p className="m-0">
              <strong>{PROFILE.roleAvailability}</strong> — drag the dark wood
              to explore all 6 zones, or hit <strong>O</strong> for Overview!
            </p>
          </StickyNote>
        </div>

        {/* Sage-Mint Sticky Note — Top-Left Margin of Home (clear of email & radar) */}
        <div
          data-sticky-note="true"
          className="pointer-events-auto absolute w-52"
          style={{ left: '-620px', top: '-325px' }}
        >
          <StickyNote
            tone="sage"
            rotation={-3.5}
            fastener="pin"
            tag="Verified Proof"
            title="Real outcomes"
            deskTidy={deskTidy}
            resetKey={resetKey}
          >
            <p className="m-0">
              <strong>-10%</strong> customer bills &amp; <strong>+15%</strong>{' '}
              debt recovery @ E.ON Next.
            </p>
          </StickyNote>
        </div>

        {/* Sky-Blue Sticky Note — Beside About Zone (depth 1.11x compensated) */}
        <div
          data-sticky-note="true"
          className="pointer-events-auto absolute w-56"
          style={{ left: '-1920px', top: '210px' }}
        >
          <StickyNote
            tone="sky"
            rotation={-2.6}
            fastener="pin"
            tag="How I Work"
            title="Systems first."
            deskTidy={deskTidy}
            resetKey={resetKey}
          >
            <p className="m-0">
              Model the business data cleanly before touching the interface.
            </p>
          </StickyNote>
        </div>

        {/* Cobalt Blueprint Note — Top-Right of Work Zone (depth 1.11x compensated) */}
        <div
          data-sticky-note="true"
          className="pointer-events-auto absolute w-60"
          style={{ left: '1785px', top: '-375px' }}
        >
          <div className="relative p-4 rounded-[2px] bg-[#0f2447] text-blue-100 border border-blue-400/35 shadow-2xl rotate-[4deg] font-mono text-[10.5px]">
            <span
              aria-hidden="true"
              className="washi-tape pointer-events-none absolute -top-2.5 left-12 w-16 h-4"
            />
            <div className="text-blue-300 font-bold mb-1">
              ARCHITECTURAL NOTE
            </div>
            <p className="m-0 leading-relaxed text-blue-100/90">
              Every project card unfolds into a live interactive walkthrough—BI
              charts, SQL pipelines, Firestore sync &amp; ER schemas.
            </p>
          </div>
        </div>

        {/* Warm Coral Sticky Note — Beside Contact Zone (depth 1.11x compensated) */}
        <div
          data-sticky-note="true"
          className="pointer-events-auto absolute w-56"
          style={{ left: '1815px', top: '1165px' }}
        >
          <StickyNote
            tone="coral"
            rotation={2.8}
            fastener="tape"
            tag="Quick Note"
            title="Say hello!"
            deskTidy={deskTidy}
            resetKey={resetKey}
          >
            <p className="m-0">
              Grab <strong>{PROFILE.email}</strong> or send a memo directly from
              this desk.
            </p>
          </StickyNote>
        </div>
      </motion.div>

      {/* =====================================================================
          DYNAMIC OVERHEAD DESK LAMP SPOTLIGHT & STUDIO VIGNETTE
         ===================================================================== */}
      <motion.div
        aria-hidden="true"
        style={{ background: lampBackground }}
        className="pointer-events-none fixed inset-0 z-30"
      />

      {/* =====================================================================
          CINEMATIC STUDIO HUD (TOP BAR, LIVE RADAR MINI-MAP, BOTTOM DOCK)
         ===================================================================== */}
      <SpatialHud
        activeZone={activeZone}
        isOverview={isOverview}
        cameraReadout={cameraReadout}
        deskTidy={deskTidy}
        onNavigate={navigateToZone}
        onToggleOverview={toggleOverview}
        onToggleDeskTidy={onToggleDeskTidy}
        onSwitchToScroll={onSwitchToScroll}
        onOpenCommand={onOpenCommand}
      />
    </div>
  );
}
