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
import { useTheme } from './hooks/useTheme';
import { useSmoothScroll } from './hooks/useSmoothScroll';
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

const SECTION_IDS = ['top', 'work', 'about', 'contact'] as const;

export default function App() {
  const { theme, toggleTheme } = useTheme();
  const prefersReduced = useReducedMotion();
  const [activeSection, setActiveSection] = useState<string>('top');
  const [activeProject, setActiveProject] = useState<Project | null>(null);
  const [activeSkillCategory, setActiveSkillCategory] =
    useState<SkillCategoryId | null>(null);
  const [commandOpen, setCommandOpen] = useState(false);

  // Desk state: scattered (organic tilted notes) vs tidy (aligned + resets dragged positions)
  const [deskTidy, setDeskTidy] = useState(false);
  const [resetKey, setResetKey] = useState(0);

  // Global Lenis inertial smooth scroll (auto-pauses when modal/palette is open)
  useSmoothScroll(Boolean(activeProject) || commandOpen);

  // Layer 1 Parallax: Peeking second cotton-paper sheet subtly shifts & rotates on scroll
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

  useEffect(() => {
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
  }, []);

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
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-4 focus:z-[100] focus:px-4 focus:py-2 focus:font-mono-label"
        style={{
          backgroundColor: 'var(--color-text)',
          color: 'var(--color-bg)',
        }}
      >
        Skip to main content
      </a>

      {/* Layer 0: Deep Parallax Drafting Desk Grid, Millimeter Ruler & Lamp Glow */}
      <ParallaxDeskBackdrop />

      {/* Floating Desk Toolbar Above the Cotton Paper Sheet */}
      <Header
        activeSection={activeSection}
        theme={theme}
        onToggleTheme={toggleTheme}
        deskTidy={deskTidy}
        onToggleDeskTidy={handleToggleDeskTidy}
        onOpenCommand={() => setCommandOpen(true)}
      />

      {/* Physical Right-Edge Manila Folder Index Tabs (xl+) */}
      <DeskTabs activeSection={activeSection} />

      {/* Warm Drafting Desk Stage Holding the Multi-Layered Cotton Paper Sheet */}
      <div className="desk-stage relative z-10">
        <div className="relative">
          {/* Layer 1: Slightly Angled Second Sheet Peeking Underneath with Scroll Counter-Drift */}
          <motion.div
            style={
              prefersReduced
                ? undefined
                : { y: underlayY, rotate: underlayRotate, willChange: 'transform' }
            }
            className="paper-sheet-underlay hidden sm:block"
            aria-hidden="true"
          />

          {/* Main Elevated Cotton-Paper Dossier */}
          <div className="paper-sheet relative z-10">
            {/* Faint Notebook Left Margin Line on Desktop */}
            <div className="paper-margin-rule hidden lg:block" aria-hidden="true" />

            <main id="main-content" tabIndex={-1}>
              <Hero theme={theme} deskTidy={deskTidy} resetKey={resetKey} />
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

      <CaseStudyModal
        project={activeProject}
        onClose={handleCloseProject}
        onSelectProject={handleOpenProject}
      />

      <CommandPalette
        open={commandOpen}
        onClose={() => setCommandOpen(false)}
        theme={theme}
        onToggleTheme={toggleTheme}
        onSelectProject={handleOpenProject}
      />
    </>
  );
}
