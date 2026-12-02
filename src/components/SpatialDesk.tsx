import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type PointerEvent as ReactPointerEvent,
  type WheelEvent as ReactWheelEvent,
} from 'react';
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from 'motion/react';
import type { Project } from '../data/portfolio';
import { StickyPopover, type StickyPopupData } from './StickyPopover';
import {
  AboutZoneCard,
  ContactZoneCard,
  HomeZoneCard,
  JourneyZoneCard,
  WorkZoneCard,
} from './DeskZones';
import { SpatialHud } from './SpatialHud';
import { soundEngine } from '../utils/soundEngine';
import { ZONE_LIST, ZONES, type ZoneId } from './spatialConfig';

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

const ORDERED_ZONES: ZoneId[] = ['home', 'work', 'journey', 'about', 'contact'];

/**
 * Locked-60fps Editorial Walnut Desk Stage:
 * - Native 1:1 DOM rendering (zero giant scaled 3600x2400px GPU layers, zero blurry text)
 * - Only the active sheet is mounted in the stage (1/6th GPU & DOM footprint)
 * - Zero backdrop-filter, zero per-frame React state updates, zero modulo grid snapping
 * - True 3-plane GPU parallax: Walnut surface (0.25x) -> Backing stack (0.85x) -> Active sheet (1.0x)
 * - Effortless navigation via Dock, Arrow keys / 1-5, Wheel step, or Drag-on-wood gesture
 */
export function SpatialDesk({
  introDone: _introDone,
  soundEnabled,
  onToggleSound,
  onSelectProject,
  onSwitchToScroll,
  onOpenCommand,
  requestedZone,
  onClearRequestedZone,
}: SpatialDeskProps) {
  const prefersReduced = useReducedMotion();
  const [activeZone, setActiveZone] = useState<ZoneId>('home');
  const [direction, setDirection] = useState<{ dx: number; dy: number }>({
    dx: 0,
    dy: 0,
  });
  const [isOverview, setIsOverview] = useState(false);
  const [isDraggingDesk, setIsDraggingDesk] = useState(false);
  const [activeSticky, setActiveSticky] = useState<StickyPopupData | null>(null);

  const stageRef = useRef<HTMLDivElement | null>(null);
  const wheelLockRef = useRef(0);

  // Subtle GPU-only drag offset when grabbing the walnut surface
  const rawDragX = useMotionValue(0);
  const rawDragY = useMotionValue(0);
  const dragX = useSpring(rawDragX, { stiffness: 320, damping: 32 });
  const dragY = useSpring(rawDragY, { stiffness: 320, damping: 32 });

  const deskDragTransform = useTransform(
    [dragX, dragY],
    ([x, y]: number[]) => `translate3d(${x * 0.25}px, ${y * 0.25}px, 0px)`
  );
  const underlayDragTransform = useTransform(
    [dragX, dragY],
    ([x, y]: number[]) => `translate3d(${x * 0.72}px, ${y * 0.72}px, 0px)`
  );
  const sheetDragTransform = useTransform(
    [dragX, dragY],
    ([x, y]: number[]) => `translate3d(${x}px, ${y}px, 0px)`
  );

  const navigateToZone = useCallback(
    (nextId: ZoneId) => {
      if (nextId === activeZone && !isOverview) return;
      soundEngine.playCameraPan();
      const prev = ZONES[activeZone];
      const next = ZONES[nextId];
      setDirection({
        dx: next.gridX - prev.gridX,
        dy: next.gridY - prev.gridY,
      });
      setActiveZone(nextId);
      setIsOverview(false);
      if (stageRef.current) {
        stageRef.current.scrollTop = 0;
      }
    },
    [activeZone, isOverview]
  );

  const toggleOverview = useCallback(() => {
    soundEngine.playCameraPan();
    setIsOverview((prev) => !prev);
  }, []);

  useEffect(() => {
    if (requestedZone) {
      navigateToZone(requestedZone);
      onClearRequestedZone();
    }
  }, [navigateToZone, onClearRequestedZone, requestedZone]);

  // Keyboard shortcuts (1–5, Arrow keys, O for Overview, H for Overview home)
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
      if (e.key === 'Escape' && isOverview) {
        e.preventDefault();
        setIsOverview(false);
        return;
      }
      if (e.key === 'ArrowRight') {
        e.preventDefault();
        const idx = ORDERED_ZONES.indexOf(activeZone);
        navigateToZone(ORDERED_ZONES[(idx + 1) % ORDERED_ZONES.length]);
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        const idx = ORDERED_ZONES.indexOf(activeZone);
        navigateToZone(
          ORDERED_ZONES[(idx - 1 + ORDERED_ZONES.length) % ORDERED_ZONES.length]
        );
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        navigateToZone('journey');
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        navigateToZone('contact');
      } else if (e.key.toLowerCase() === 'o') {
        e.preventDefault();
        toggleOverview();
      } else if (e.key.toLowerCase() === 'h') {
        e.preventDefault();
        navigateToZone('home');
      } else if (e.key >= '1' && e.key <= '5') {
        const z = ZONE_LIST[Number(e.key) - 1];
        if (z) navigateToZone(z.id);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeSticky, activeZone, isOverview, navigateToZone, toggleOverview]);

  // Click-and-drag on dark walnut wood to gesture between sheets
  const dragStartRef = useRef<{ x: number; y: number } | null>(null);

  const handlePointerDown = (e: ReactPointerEvent<HTMLElement>) => {
    if (e.button !== 0 || isOverview || activeSticky) return;
    const target = e.target as HTMLElement;
    if (
      target.closest(
        'button, a, input, textarea, [data-sticky-note="true"], .paper-sheet'
      )
    ) {
      return;
    }
    setIsDraggingDesk(true);
    dragStartRef.current = { x: e.clientX, y: e.clientY };
  };

  const handlePointerMove = (e: ReactPointerEvent<HTMLElement>) => {
    if (!dragStartRef.current) return;
    const dx = Math.max(-140, Math.min(140, (e.clientX - dragStartRef.current.x) * 0.45));
    const dy = Math.max(-110, Math.min(110, (e.clientY - dragStartRef.current.y) * 0.45));
    rawDragX.set(dx);
    rawDragY.set(dy);
  };

  const handlePointerUp = () => {
    if (!dragStartRef.current) return;
    const finalX = rawDragX.get();
    const finalY = rawDragY.get();
    dragStartRef.current = null;
    setIsDraggingDesk(false);
    rawDragX.set(0);
    rawDragY.set(0);

    const idx = ORDERED_ZONES.indexOf(activeZone);
    if (Math.abs(finalX) > 62) {
      const nextIdx =
        finalX < 0
          ? (idx + 1) % ORDERED_ZONES.length
          : (idx - 1 + ORDERED_ZONES.length) % ORDERED_ZONES.length;
      navigateToZone(ORDERED_ZONES[nextIdx]);
    } else if (finalY > 56) {
      navigateToZone('journey');
    } else if (finalY < -56) {
      navigateToZone('contact');
    }
  };

  // Smooth debounced wheel navigation between sheets (respects inner scroll if tall)
  const handleWheel = (e: ReactWheelEvent<HTMLElement>) => {
    if (isOverview || activeSticky || e.ctrlKey || e.metaKey) return;
    const scroller = stageRef.current;
    if (scroller && scroller.scrollHeight > scroller.clientHeight + 8) {
      const atTop = scroller.scrollTop <= 2;
      const atBottom =
        scroller.scrollTop + scroller.clientHeight >= scroller.scrollHeight - 2;
      if ((e.deltaY < 0 && !atTop) || (e.deltaY > 0 && !atBottom)) {
        return;
      }
    }

    const now = performance.now();
    if (now - wheelLockRef.current < 560) return;
    const magnitude = Math.abs(e.deltaY) > Math.abs(e.deltaX) ? e.deltaY : e.deltaX;
    if (Math.abs(magnitude) < 38) return;

    wheelLockRef.current = now;
    const idx = ORDERED_ZONES.indexOf(activeZone);
    const nextIdx =
      magnitude > 0
        ? Math.min(ORDERED_ZONES.length - 1, idx + 1)
        : Math.max(0, idx - 1);
    if (nextIdx !== idx) {
      navigateToZone(ORDERED_ZONES[nextIdx]);
    }
  };

  const currentZone = ZONES[activeZone];
  const enterX = prefersReduced ? 0 : direction.dx === 0 ? 0 : direction.dx > 0 ? 64 : -64;
  const enterY = prefersReduced ? 0 : direction.dy === 0 ? (direction.dx === 0 ? 18 : 0) : direction.dy > 0 ? 52 : -52;

  return (
    <div
      className={`fixed inset-0 overflow-hidden bg-[#110c09] ${
        isDraggingDesk ? 'cursor-grabbing select-none' : 'cursor-default'
      }`}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerLeave={handlePointerUp}
      onWheel={handleWheel}
    >
      {/* PLANE 0 (0.25x PARALLAX): SINGLE GPU-COMPOSITED DARK WALNUT SURFACE */}
      <motion.div
        aria-hidden="true"
        style={{ transform: deskDragTransform }}
        className="pointer-events-none fixed -inset-24 will-change-transform"
      >
        <div
          className="w-full h-full walnut-surface transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
          style={{
            transform: prefersReduced
              ? 'translate3d(0, 0, 0)'
              : `translate3d(${-currentZone.gridX * 36}px, ${-currentZone.gridY * 28}px, 0)`,
          }}
        />
      </motion.div>

      {/* QUIET STATIC OVERHEAD LAMP VIGNETTE (ZERO ANIMATION REPAINTS) */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-10"
        style={{
          background:
            'radial-gradient(ellipse 76% 68% at 50% 46%, rgba(255, 224, 184, 0.06) 0%, transparent 56%, rgba(7, 4, 2, 0.68) 100%)',
        }}
      />

      {/* CENTERED 1:1 CRISP DESK STAGE */}
      <main
        ref={stageRef}
        className="relative z-20 h-full w-full overflow-y-auto flex items-center justify-center px-5 sm:px-8 pt-[72px] pb-[88px]"
      >
        <div className="relative w-full max-w-[940px] my-auto">
          {/* PLANE 1 (0.85x PARALLAX): SINGLE ARCHIVAL STACK BACKING SHEET */}
          <motion.div
            aria-hidden="true"
            style={{ transform: underlayDragTransform }}
            className="pointer-events-none absolute inset-0 will-change-transform"
          >
            <div
              className="paper-sheet-underlay transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
              style={{
                transform: prefersReduced
                  ? 'translate3d(10px, 10px, 0)'
                  : `translate3d(${10 - currentZone.gridX * 8}px, ${12 - currentZone.gridY * 6}px, 0) rotate(${
                      currentZone.gridX < 0 ? '-1.1deg' : '1.1deg'
                    })`,
              }}
            />
          </motion.div>

          {/* PLANE 2 (1.0x CRISP NATIVE RESOLUTION): ACTIVE EDITORIAL SHEET */}
          <motion.div
            style={{ transform: sheetDragTransform }}
            className="relative z-10 will-change-transform"
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={activeZone}
                initial={{ opacity: 0, x: enterX, y: enterY }}
                animate={{ opacity: 1, x: 0, y: 0 }}
                exit={{ opacity: 0, x: -enterX * 0.55, y: -enterY * 0.55 }}
                transition={{
                  duration: prefersReduced ? 0.14 : 0.34,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                {activeZone === 'home' && (
                  <HomeZoneCard
                    onNavigate={navigateToZone}
                    onSelectProject={onSelectProject}
                    onOpenSticky={setActiveSticky}
                  />
                )}
                {activeZone === 'work' && (
                  <WorkZoneCard
                    onNavigate={navigateToZone}
                    onSelectProject={onSelectProject}
                    onOpenSticky={setActiveSticky}
                  />
                )}
                {activeZone === 'journey' && (
                  <JourneyZoneCard
                    onNavigate={navigateToZone}
                    onSelectProject={onSelectProject}
                    onOpenSticky={setActiveSticky}
                  />
                )}
                {activeZone === 'about' && (
                  <AboutZoneCard
                    onNavigate={navigateToZone}
                    onSelectProject={onSelectProject}
                    onOpenSticky={setActiveSticky}
                  />
                )}
                {activeZone === 'contact' && (
                  <ContactZoneCard
                    onNavigate={navigateToZone}
                    onSelectProject={onSelectProject}
                    onOpenSticky={setActiveSticky}
                  />
                )}
              </motion.div>
            </AnimatePresence>
          </motion.div>
        </div>
      </main>

      {/* FAST ARCHITECTURAL DESK INDEX (REPLACES HEAVY 3600PX SCALED ZOOM) */}
      <AnimatePresence>
        {isOverview && (
          <motion.div
            key="desk-index"
            role="dialog"
            aria-modal="true"
            aria-label="Desk sheet index"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setIsOverview(false)}
            className="fixed inset-0 z-[70] bg-[#110c09f7] flex items-center justify-center p-6 sm:p-10"
          >
            <motion.div
              initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 10 }}
              transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-4xl"
            >
              <div className="flex items-end justify-between pb-5 border-b border-stone-700/60">
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-widest text-stone-400 m-0">
                    Desk Index
                  </p>
                  <h2 className="mt-1 font-display text-3xl text-[#faf7f2] m-0">
                    All Five Sheets
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => setIsOverview(false)}
                  className="px-3 py-1.5 rounded-[2px] border border-stone-600 hover:border-stone-300 text-stone-200 font-mono text-[11px] bg-transparent cursor-pointer"
                >
                  ESC · Close
                </button>
              </div>

              <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {ZONE_LIST.map((zone) => {
                  const isCurrent = zone.id === activeZone;
                  return (
                    <button
                      key={zone.id}
                      type="button"
                      onClick={() => navigateToZone(zone.id)}
                      className="group text-left p-6 rounded-[2px] border transition-transform duration-200 hover:-translate-y-0.5 cursor-pointer flex flex-col justify-between min-h-[150px]"
                      style={{
                        backgroundColor: isCurrent ? '#faf7f2' : '#f2ede4',
                        borderColor: isCurrent ? '#9a4a18' : '#d8d0c2',
                        color: '#171513',
                      }}
                    >
                      <div className="flex items-center justify-between font-mono text-[11px] text-stone-500">
                        <span>{zone.num}</span>
                        <span>{isCurrent ? 'Current' : `Key ${zone.shortcut}`}</span>
                      </div>
                      <div className="mt-4">
                        <div className="font-display text-2xl leading-tight text-stone-950">
                          {zone.label}
                        </div>
                        <p className="mt-1.5 text-xs text-stone-600 m-0 leading-relaxed">
                          {zone.summary}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* RESTRAINED EDITORIAL NAVIGATION HUD */}
      <SpatialHud
        activeZone={activeZone}
        isOverview={isOverview}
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
