import { lazy, Suspense, useCallback, useEffect, useState } from 'react';
import { PROJECTS, type Project } from './data/portfolio';
import { DeskPreloader } from './components/DeskPreloader';
import { StoryExperience } from './components/StoryExperience';
import { soundEngine } from './utils/soundEngine';
import type { ChapterId } from './components/spatialConfig';

// Lazy-loaded overlays keep initial JS fast and lean
const CaseStudyModal = lazy(() =>
  import('./components/CaseStudyModal').then((m) => ({
    default: m.CaseStudyModal,
  }))
);
const CommandPalette = lazy(() =>
  import('./components/CommandPalette').then((m) => ({
    default: m.CommandPalette,
  }))
);

export default function App() {
  const [_introDone, setIntroDone] = useState(false);
  const [activeProject, setActiveProject] = useState<Project | null>(null);
  const [commandOpen, setCommandOpen] = useState(false);
  const [requestedChapter, setRequestedChapter] = useState<ChapterId | null>(
    null
  );
  const [soundEnabled, setSoundEnabled] = useState(() =>
    soundEngine.isEnabled()
  );

  const handleToggleSound = useCallback(() => {
    setSoundEnabled(soundEngine.toggle());
  }, []);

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
      <DeskPreloader onComplete={() => setIntroDone(true)} />

      <StoryExperience
        soundEnabled={soundEnabled}
        onToggleSound={handleToggleSound}
        onSelectProject={handleOpenProject}
        onOpenCommand={() => setCommandOpen(true)}
        requestedChapter={requestedChapter}
        onClearRequestedChapter={() => setRequestedChapter(null)}
      />

      <Suspense fallback={null}>
        {activeProject && (
          <CaseStudyModal
            project={activeProject}
            onClose={handleCloseProject}
            onSelectProject={handleOpenProject}
          />
        )}
      </Suspense>

      <Suspense fallback={null}>
        {commandOpen && (
          <CommandPalette
            open={commandOpen}
            onClose={() => setCommandOpen(false)}
            onNavigateChapter={(id) => setRequestedChapter(id)}
            onSelectProject={handleOpenProject}
          />
        )}
      </Suspense>
    </>
  );
}
