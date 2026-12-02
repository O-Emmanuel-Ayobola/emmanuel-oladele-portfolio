import { useCallback, useEffect, useState } from 'react';
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'motion/react';
import {
  PROJECTS,
  type Project,
  type SkillCategoryId,
} from './data/portfolio';
import { useSmoothScroll } from './hooks/useSmoothScroll';
import { DeskPreloader } from './components/DeskPreloader';
import { SpatialDesk } from './components/SpatialDesk';
import { Header } from './components/Header';
import { DeskTabs } from './components/DeskTabs';
import { ParallaxDeskBackdrop } from './components/ParallaxDeskBackdrop';
import { Hero } from './components/Hero';
import { ImpactStrip } from './components/ImpactStrip';
import { SelectedWork } from './components/SelectedWork';
import { AboutSection } from './components/AboutSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { CaseStudyModal } from './components/CaseStudyModal';
import { CommandPalette } from './components/CommandPalette';
import { soundEngine } from './utils/soundEngine';
import type { ZoneId } from './components/spatialConfig';

const SECTION_IDS = ['top', 'work', 'about', 'contact'] as const;

export default function App() {
  const prefersReduced = useReducedMotion();
  const [introDone, setIntroDone] = useState(false);

  // Desktop (>=960px) defaults to 4-Plane Spatial Walnut Desk; Mobile/Tablet auto-uses Classic Walnut Scroll
  const [viewMode, setViewMode] = useState<'spatial' | 'scroll'>(() => {
    if (typeof window === 'undefined') return 'spatial';
    const param = new URLSearchParams(window.location.search).get('mode');
    if (param === 'scroll') return 'scroll';
    if (param === 'spatial') return 'spatial';
    return window.innerWidth >= 960 ? 'spatial' : 'scroll';
  });

  const [isDesktopWidth, setIsDesktopWidth] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth >= 960 : true
  );
  const [activeSection, setActiveSection] = useState<string>('top');
  const [activeProject, setActiveProject] = useState<Project | null>(null);
  const [activeSkillCategory, setActiveSkillCategory] =
    useState<SkillCategoryId | null>(null);
  const [commandOpen, setCommandOpen] = useState(false);
  const [requestedZone, setRequestedZone] = useState<ZoneId | null>(null);

  const [deskTidy, setDeskTidy] = useState(false);
  const [resetKey, setResetKey] = useState(0);
  const [soundEnabled, setSoundEnabled] = useState(() =>
    soundEngine.isEnabled()
  );

  const handleToggleSound = useCallback(() => {
    setSoundEnabled(soundEngine.toggle());
  }, []);

  const effectiveMode: 'spatial' | 'scroll' = isDesktopWidth
    ? viewMode
    : 'scroll';

  // Lenis inertial smooth scroll active only in Classic Scroll mode
  useSmoothScroll(
    effectiveMode === 'spatial' || Boolean(activeProject) || commandOpen
  );

  // Responsive check so narrow viewports always stay cleanly scrollable
  useEffect(() => {
    const onResize = () => {
      setIsDesktopWidth(window.innerWidth >= 960);
    };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  // Classic Scroll underlay subtle parallax
  const { scrollYProgress } = useScroll();
  const smoothScroll = useSpring(scrollYProgress, {
    stiffness: 95,
    damping: 26,
  });
  const underlayY = useTransform(smoothScroll, [0, 1], [0, 32]);
  const underlayRotate = useTransform(smoothScroll, [0, 1], [-0.55, 0.35]);

  const handleToggleDeskTidy = () => {
    setDeskTidy((prev) => !prev);
    setResetKey((k) => k + 1);
  };

  const syncHashToProject = useCallback(() => {
    const hash = window.location.hash;
    const match = PROJECTS.find((p) => p.hash === hash) ?? null;
    setActiveProject(match);
  }, []);

  useEffect(() => {
    syncHashToProject();
    window.addEventListener('hashchange', syncHashToProject);
    return () => window.removeEventListener('hashchange', syncHashToProject);
  }, [syncHashToProject]);

  const handleOpenProject = useCallback((project: Project) => {
    setActiveProject(project);
    if (window.location.hash !== project.hash) {
      window.history.pushState(null, '', project.hash);
    }
  }, []);

  const handleCloseProject = useCallback(() => {
    setActiveProject(null);
    if (window.location.hash.startsWith('#case-')) {
      window.history.pushState(
        null,
        '',
        window.location.pathname + window.location.search
      );
    }
  }, []);

  const handleNavigateZone = useCallback(
    (zone: ZoneId) => {
      if (effectiveMode === 'spatial') {
        setRequestedZone(zone);
        return;
      }
      const sectionMap: Record<ZoneId, string> = {
        home: 'top',
        about: 'about',
        work: 'work',
        journey: 'about',
        lab: 'work',
        contact: 'contact',
      };
      const el = document.getElementById(sectionMap[zone]);
      el?.scrollIntoView({ behavior: 'smooth' });
    },
    [effectiveMode]
  );

  // Scroll-spy for Classic Scroll mode
  useEffect(() => {
    if (effectiveMode !== 'spatial') {
      const onScroll = () => {
        const marker = window.scrollY + window.innerHeight * 0.36;
        let current = 'top';
        for (const id of SECTION_IDS) {
          const el = document.getElementById(id);
          if (el && el.offsetTop <= marker) {
            current = id;
          }
        }
        setActiveSection(current);
      };
      onScroll();
      window.addEventListener('scroll', onScroll, { passive: true });
      window.addEventListener('resize', onScroll, { passive: true });
      return () => {
        window.removeEventListener('scroll', onScroll);
        window.removeEventListener('resize', onScroll);
      };
    }
  }, [effectiveMode]);

  // Global Cmd+K / Ctrl+K shortcut
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setCommandOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <>
      {/* Cinematic Overhead Lamp & Wax-Seal Preloader Sequence */}
      <DeskPreloader onComplete={() => setIntroDone(true)} />

      {effectiveMode === 'spatial' ? (
        <SpatialDesk
          introDone={introDone}
          soundEnabled={soundEnabled}
          onToggleSound={handleToggleSound}
          onSelectProject={handleOpenProject}
          onSwitchToScroll={() => setViewMode('scroll')}
          onOpenCommand={() => setCommandOpen(true)}
          requestedZone={requestedZone}
          onClearRequestedZone={() => setRequestedZone(null)}
        />
      ) : (
        <div className="walnut-surface min-h-screen relative tactile-grain">
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-4 focus:z-[100] focus:px-4 focus:py-2 focus:font-mono-label bg-stone-900 text-amber-50"
          >
            Skip to main content
          </a>

          <ParallaxDeskBackdrop />

          <Header
            activeSection={activeSection}
            deskTidy={deskTidy}
            soundEnabled={soundEnabled}
            onToggleSound={handleToggleSound}
            onToggleDeskTidy={handleToggleDeskTidy}
            onSwitchToSpatial={
              isDesktopWidth ? () => setViewMode('spatial') : undefined
            }
            onOpenCommand={() => setCommandOpen(true)}
          />

          <DeskTabs activeSection={activeSection} />

          <div className="relative z-10 max-w-[1220px] mx-auto px-2.5 sm:px-7 xl:px-14 pt-4 pb-16">
            <div className="relative">
              <motion.div
                style={
                  prefersReduced
                    ? undefined
                    : {
                        y: underlayY,
                        rotate: underlayRotate,
                        willChange: 'transform',
                      }
                }
                className="paper-sheet-underlay hidden sm:block"
                aria-hidden="true"
              />

              <div className="paper-sheet relative z-10">
                <div
                  className="paper-margin-rule hidden lg:block"
                  aria-hidden="true"
                />

                <main id="main-content" tabIndex={-1}>
                  <Hero theme="light" deskTidy={deskTidy} resetKey={resetKey} />
                  <ImpactStrip />
                  <SelectedWork
                    activeSkillCategory={activeSkillCategory}
                    onClearSkillFilter={() => setActiveSkillCategory(null)}
                    onSelectProject={handleOpenProject}
                    deskTidy={deskTidy}
                  />
                  <AboutSection
                    activeSkillCategory={activeSkillCategory}
                    onSelectSkillCategory={setActiveSkillCategory}
                    deskTidy={deskTidy}
                    resetKey={resetKey}
                  />
                  <ContactSection deskTidy={deskTidy} resetKey={resetKey} />
                </main>

                <Footer onOpenCommand={() => setCommandOpen(true)} />
              </div>
            </div>
          </div>
        </div>
      )}

      <CaseStudyModal
        project={activeProject}
        onClose={handleCloseProject}
        onSelectProject={handleOpenProject}
      />

      <CommandPalette
        open={commandOpen}
        onClose={() => setCommandOpen(false)}
        viewMode={effectiveMode}
        onToggleViewMode={() =>
          setViewMode((m) => (m === 'spatial' ? 'scroll' : 'spatial'))
        }
        onNavigateZone={handleNavigateZone}
        onSelectProject={handleOpenProject}
      />
    </>
  );
}
