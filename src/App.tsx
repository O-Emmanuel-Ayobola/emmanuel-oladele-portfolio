import { lazy, Suspense, useCallback, useEffect, useState } from 'react';
import { PROFILE, PROJECTS, type Project } from './data/portfolio';
import { DeskPreloader } from './components/DeskPreloader';
import { StoryExperience } from './components/StoryExperience';
import { soundEngine } from './utils/soundEngine';
import type { ChapterId } from './components/spatialConfig';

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

const DEFAULT_TITLE =
  'Emmanuel Ayobola Oladele — Business Intelligence · Data & Systems Analyst · MBA (MIS)';
const DEFAULT_DESC =
  'Official portfolio of Emmanuel Ayobola Oladele (Emmanuel A. Oladele) — Business Intelligence, Data & Systems Analyst, and MBA Candidate (MIS) at Lincoln University, Oakland CA.';

function resolveProjectFromLocation(): Project | null {
  const path = window.location.pathname.replace(/\/+$/, '');
  const matchPath = path.match(/^\/work\/([a-z0-9-]+)$/i);
  if (matchPath) {
    const slug = matchPath[1].toLowerCase();
    const byId = PROJECTS.find((p) => p.id === slug);
    if (byId) return byId;
  }
  const hash = window.location.hash;
  if (hash.startsWith('#case-')) {
    return PROJECTS.find((p) => p.hash === hash) ?? null;
  }
  return null;
}

export default function App() {
  const [_introDone, setIntroDone] = useState(false);
  const [activeProject, setActiveProject] = useState<Project | null>(() =>
    typeof window !== 'undefined' ? resolveProjectFromLocation() : null
  );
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

  // Sync browser URL (/work/:slug or legacy #case-...) with modal state
  useEffect(() => {
    const sync = () => setActiveProject(resolveProjectFromLocation());
    window.addEventListener('popstate', sync);
    window.addEventListener('hashchange', sync);
    return () => {
      window.removeEventListener('popstate', sync);
      window.removeEventListener('hashchange', sync);
    };
  }, []);

  // Update per-route <title> and <meta name="description"> for SEO & shareability
  useEffect(() => {
    const metaDesc = document.querySelector<HTMLMetaElement>(
      'meta[name="description"]'
    );
    if (activeProject) {
      document.title = `${activeProject.shortTitle} — ${PROFILE.name}`;
      if (metaDesc) {
        metaDesc.content = `${activeProject.title}: ${activeProject.summary}`;
      }
    } else {
      document.title = DEFAULT_TITLE;
      if (metaDesc) metaDesc.content = DEFAULT_DESC;
    }
  }, [activeProject]);

  const handleOpenProject = useCallback((project: Project) => {
    setActiveProject(project);
    const nextPath = `/work/${project.id}`;
    if (window.location.pathname !== nextPath) {
      window.history.pushState({ projectId: project.id }, '', nextPath);
    }
  }, []);

  const handleCloseProject = useCallback(() => {
    setActiveProject(null);
    if (
      window.location.pathname.startsWith('/work/') ||
      window.location.hash.startsWith('#case-')
    ) {
      window.history.pushState(null, '', '/');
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
