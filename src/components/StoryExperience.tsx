import { useCallback, useEffect, useState } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import type { Project, SkillCategoryId } from '../data/portfolio';
import { CHAPTERS, type ChapterId } from './spatialConfig';
import { StoryNav } from './StoryNav';
import {
  ContactChapter,
  CraftChapter,
  EnterpriseChapter,
  FoundationsChapter,
  PrologueChapter,
  ToolkitChapter,
} from './StoryChapters';
import { StickyPopover, type StickyPopupData } from './StickyPopover';

interface StoryExperienceProps {
  soundEnabled: boolean;
  onToggleSound: () => void;
  onSelectProject: (project: Project) => void;
  onOpenCommand: () => void;
  requestedChapter: ChapterId | null;
  onClearRequestedChapter: () => void;
}

/**
 * Unified 60fps Scrollytelling Walnut Desk Experience:
 * - Pure native browser scrolling (zero wheel-hijack lag)
 * - 4 GPU-composited parallax planes (Walnut 0.15x, Watermarks 0.35x, Sheets 1.0x, Sticky Notes 1.3x)
 * - IntersectionObserver chapter detection (fires only on chapter crossings)
 * - Identical silky sequential story across desktop, tablet, and mobile
 */
export function StoryExperience({
  soundEnabled,
  onToggleSound,
  onSelectProject,
  onOpenCommand,
  requestedChapter,
  onClearRequestedChapter,
}: StoryExperienceProps) {
  const prefersReduced = useReducedMotion();
  const [activeChapter, setActiveChapter] = useState<ChapterId>('prologue');
  const [activeSticky, setActiveSticky] = useState<StickyPopupData | null>(null);
  const [activeSkillCategory, setActiveSkillCategory] =
    useState<SkillCategoryId | null>(null);

  // Plane 0: Slow-drifting espresso walnut desk backdrop (pure GPU translateY)
  const { scrollYProgress } = useScroll();
  const deskY = useTransform(scrollYProgress, [0, 1], [0, -140]);

  const navigateToChapter = useCallback((id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  useEffect(() => {
    if (requestedChapter) {
      navigateToChapter(requestedChapter);
      onClearRequestedChapter();
    }
  }, [navigateToChapter, onClearRequestedChapter, requestedChapter]);

  // Zero-lag IntersectionObserver for active chapter highlight
  useEffect(() => {
    const sections = Array.from(
      document.querySelectorAll<HTMLElement>('[data-chapter]')
    );
    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        const id = visible?.target.getAttribute('data-chapter') as
          | ChapterId
          | null;
        if (id) setActiveChapter(id);
      },
      {
        rootMargin: '-28% 0px -42% 0px',
        threshold: [0.1, 0.25, 0.5],
      }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  // Keyboard chapter jump shortcuts (1–6)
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
      if (e.key >= '1' && e.key <= '6') {
        const ch = CHAPTERS[Number(e.key) - 1];
        if (ch) navigateToChapter(ch.id);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeSticky, navigateToChapter]);

  return (
    <div className="relative min-h-screen bg-[#110c09]">
      {/* Skip to main content */}
      <a
        href="#prologue"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-4 focus:z-[130] focus:px-4 focus:py-2 focus:font-mono text-xs bg-[#171513] text-[#faf7f2]"
      >
        Skip to main content
      </a>

      {/* PLANE 0 (0.15x PARALLAX): SLOW-DRIFTING DARK WALNUT SURFACE */}
      <motion.div
        aria-hidden="true"
        style={prefersReduced ? undefined : { y: deskY }}
        className="pointer-events-none fixed -inset-x-0 -top-24 -bottom-44 walnut-surface z-0 will-change-transform"
      />

      {/* QUIET OVERHEAD STUDIO LAMP VIGNETTE */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0"
        style={{
          background:
            'radial-gradient(ellipse 76% 68% at 50% 42%, rgba(255, 224, 184, 0.055) 0%, transparent 56%, rgba(7, 4, 2, 0.66) 100%)',
        }}
      />

      {/* EDITORIAL TOP BAR + RIGHT-EDGE CHAPTER SPINE */}
      <StoryNav
        activeChapter={activeChapter}
        soundEnabled={soundEnabled}
        onToggleSound={onToggleSound}
        onNavigateChapter={navigateToChapter}
        onOpenCommand={onOpenCommand}
      />

      {/* SEQUENTIAL 6-CHAPTER STORYTELLING FLOW */}
      <main className="relative z-10">
        {/* Continuous vertical narrative thread connecting chapters on the walnut desk */}
        <div
          aria-hidden="true"
          className="pointer-events-none hidden md:block absolute top-[92vh] bottom-40 left-1/2 -translate-x-1/2 w-[1px] bg-amber-100/12 z-0"
        />

        <PrologueChapter
          onSelectProject={onSelectProject}
          onOpenSticky={setActiveSticky}
          onNavigateChapter={navigateToChapter}
        />

        <FoundationsChapter
          onSelectProject={onSelectProject}
          onOpenSticky={setActiveSticky}
          onNavigateChapter={navigateToChapter}
        />

        <EnterpriseChapter
          onSelectProject={onSelectProject}
          onOpenSticky={setActiveSticky}
          onNavigateChapter={navigateToChapter}
        />

        <CraftChapter
          activeSkillCategory={activeSkillCategory}
          onClearSkillFilter={() => setActiveSkillCategory(null)}
          onSelectProject={onSelectProject}
          onOpenSticky={setActiveSticky}
          onNavigateChapter={navigateToChapter}
        />

        <ToolkitChapter
          activeSkillCategory={activeSkillCategory}
          onSelectSkillCategory={setActiveSkillCategory}
          onSelectProject={onSelectProject}
          onOpenSticky={setActiveSticky}
          onNavigateChapter={navigateToChapter}
        />

        <ContactChapter />
      </main>

      {/* ON-DEMAND 3D PEEL-AND-LAND STICKY NOTE POPOVER */}
      <StickyPopover
        note={activeSticky}
        onClose={() => setActiveSticky(null)}
      />
    </div>
  );
}
