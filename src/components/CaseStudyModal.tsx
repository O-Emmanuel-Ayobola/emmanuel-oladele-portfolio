import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  CheckCircle2,
  Link2,
  Paperclip,
  X,
} from 'lucide-react';
import { PROJECTS, type Project } from '../data/portfolio';
import { ProjectVisualFrame } from './ProjectVisuals';

interface CaseStudyModalProps {
  project: Project | null;
  onClose: () => void;
  onSelectProject: (project: Project) => void;
}

export function CaseStudyModal({
  project,
  onClose,
  onSelectProject,
}: CaseStudyModalProps) {
  const prefersReduced = useReducedMotion();
  const scrollContainerRef = useRef<HTMLDivElement | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);
  const [readProgress, setReadProgress] = useState(0);
  const [linkCopied, setLinkCopied] = useState(false);

  const handleCopyShareLink = async () => {
    if (!project) return;
    const shareUrl = `${window.location.origin}/work/${project.id}`;
    try {
      await navigator.clipboard.writeText(shareUrl);
      setLinkCopied(true);
      window.setTimeout(() => setLinkCopied(false), 2000);
    } catch {
      /* ignore clipboard refusal */
    }
  };

  useEffect(() => {
    if (!project) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollTop = 0;
    }
    setReadProgress(0);
    closeBtnRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [project, onClose]);

  const handleScroll = () => {
    const el = scrollContainerRef.current;
    if (!el) return;
    const max = el.scrollHeight - el.clientHeight;
    setReadProgress(max > 0 ? Math.min(1, Math.max(0, el.scrollTop / max)) : 0);
  };

  const nextProject = project
    ? PROJECTS.find((p) => p.id === project.nextId) ?? PROJECTS[0]
    : null;

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          key="case-study-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="case-study-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.24 }}
          ref={scrollContainerRef}
          onScroll={handleScroll}
          onClick={onClose}
          className="fixed inset-0 z-[80] overflow-y-auto px-2 py-4 sm:px-6 sm:py-8"
          style={{
            backgroundColor: 'rgba(14, 10, 7, 0.78)',
          }}
        >
          {/* Unfolded Cotton-Paper Dossier Sheet Resting Over the Desk */}
          <motion.div
            initial={
              prefersReduced ? false : { opacity: 0, y: 28, scale: 0.985 }
            }
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={
              prefersReduced
                ? { opacity: 0 }
                : { opacity: 0, y: 18, scale: 0.99 }
            }
            transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="paper-sheet max-w-[1120px] mx-auto overflow-hidden"
          >
            {/* Sticky Dossier Top Bar + Reading Progress Hairline */}
            <div
              className="sticky top-0 z-20 border-b"
              style={{
                backgroundColor: 'var(--color-bg)',
                borderColor: 'var(--color-rule)',
              }}
            >
              <div className="paper-inner py-4 flex items-center justify-between gap-4">
                <div className="flex items-center gap-2.5 min-w-0">
                  <Paperclip
                    className="w-3.5 h-3.5 shrink-0"
                    style={{ color: 'var(--color-green)' }}
                  />
                  <span
                    className="font-mono-label shrink-0"
                    style={{ color: 'var(--color-green)' }}
                  >
                    DOSSIER {project.index}
                  </span>
                  <span
                    className="hidden sm:inline font-mono-label truncate"
                    style={{ color: 'var(--color-subtle)' }}
                  >
                    · {project.shortTitle}
                  </span>
                </div>

                <div className="flex items-center gap-3 sm:gap-4">
                  <button
                    type="button"
                    onClick={handleCopyShareLink}
                    className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-1 rounded-[2px] border font-mono text-[11px] cursor-pointer transition-colors"
                    style={{
                      borderColor: 'var(--color-rule)',
                      backgroundColor: 'var(--color-bg-soft)',
                      color: linkCopied
                        ? 'var(--color-green)'
                        : 'var(--color-muted)',
                    }}
                  >
                    {linkCopied ? (
                      <>
                        <Check className="w-3 h-3" />
                        <span>Link copied</span>
                      </>
                    ) : (
                      <>
                        <Link2 className="w-3 h-3" />
                        <span>Share /work/{project.id}</span>
                      </>
                    )}
                  </button>
                  <button
                    ref={closeBtnRef}
                    type="button"
                    onClick={onClose}
                    className="editorial-link font-mono-label cursor-pointer bg-transparent border-0"
                  >
                    <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Back</span>
                  </button>
                  <button
                    type="button"
                    onClick={onClose}
                    aria-label="Close case study"
                    className="inline-flex items-center justify-center w-8 h-8 rounded-[2px] border cursor-pointer"
                    style={{
                      borderColor: 'var(--color-rule)',
                      color: 'var(--color-muted)',
                      backgroundColor: 'var(--color-bg-soft)',
                    }}
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <div
                className="h-[2px] origin-left transition-transform duration-75"
                style={{
                  backgroundColor: 'var(--color-green)',
                  transform: `scaleX(${readProgress})`,
                }}
              />
            </div>

            <article className="paper-inner py-10 md:py-16">
              <header className="max-w-4xl">
                <span
                  className="font-mono-label uppercase"
                  style={{ color: 'var(--color-muted)' }}
                >
                  {project.domain}
                </span>
                <h2 id="case-study-title" className="mt-3 hero-display">
                  {project.title}
                </h2>
                <p
                  className="mt-5 text-[1.1rem] md:text-[1.28rem] leading-relaxed max-w-[60ch]"
                  style={{ color: 'var(--color-muted)' }}
                >
                  {project.summary}
                </p>
              </header>

              <div
                className="mt-8 py-4 border-y flex flex-wrap items-center justify-between gap-4"
                style={{ borderColor: 'var(--color-rule)' }}
              >
                <div
                  className="font-mono-label"
                  style={{ color: 'var(--color-muted)' }}
                >
                  {project.role} · {project.period}
                </div>
                <div className="flex flex-wrap gap-2">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="font-mono-label text-[0.68rem] px-2.5 py-1 rounded-[2px] border"
                      style={{
                        borderColor: 'var(--color-rule)',
                        backgroundColor: 'var(--color-bg-soft)',
                        color: 'var(--color-text)',
                      }}
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Interactive System Artifact */}
              <div className="mt-10">
                <div className="min-h-[340px] md:min-h-[400px]">
                  <ProjectVisualFrame
                    projectId={project.id}
                    imageSrc={project.coverImage}
                    imageAlt={project.coverAlt}
                  />
                </div>
                <p
                  className="mt-3 font-mono-label"
                  style={{ color: 'var(--color-subtle)' }}
                >
                  Fig. 01 — Interactive walkthrough ({project.shortTitle}).
                  Explore the tabs and toggles directly above.
                </p>
              </div>

              {/* Outcomes Strip */}
              <div
                className="mt-10 grid grid-cols-1 sm:grid-cols-3 gap-6 p-6 rounded-[2px] border"
                style={{
                  borderColor: 'var(--color-rule)',
                  backgroundColor: 'var(--color-bg-soft)',
                }}
              >
                {project.outcomes.map((stat) => (
                  <div key={stat.label}>
                    <div
                      className="font-display text-[1.9rem] md:text-[2.25rem] leading-none tracking-[-0.02em]"
                      style={{ color: 'var(--color-green)' }}
                    >
                      {stat.value}
                    </div>
                    <div
                      className="mt-2 font-mono-label"
                      style={{ color: 'var(--color-muted)' }}
                    >
                      {stat.label}
                    </div>
                  </div>
                ))}
              </div>

              <section
                className="mt-12 pt-10 border-t grid grid-cols-12 gap-y-4 md:gap-x-8"
                style={{ borderColor: 'var(--color-rule)' }}
              >
                <div className="col-span-12 md:col-span-4">
                  <span
                    className="font-mono-label uppercase"
                    style={{ color: 'var(--color-muted)' }}
                  >
                    01 / The Problem
                  </span>
                </div>
                <div className="col-span-12 md:col-span-8 space-y-5">
                  <p className="max-w-[62ch] leading-relaxed">
                    {project.problem}
                  </p>
                  <blockquote
                    className="pl-5 border-l-2 font-display text-[1.3rem] md:text-[1.5rem] leading-snug max-w-[44ch]"
                    style={{
                      borderColor: 'var(--color-green)',
                      color: 'var(--color-text)',
                    }}
                  >
                    {project.problemCallout}
                  </blockquote>
                </div>
              </section>

              <section
                className="mt-12 pt-10 border-t grid grid-cols-12 gap-y-4 md:gap-x-8"
                style={{ borderColor: 'var(--color-rule)' }}
              >
                <div className="col-span-12 md:col-span-4">
                  <span
                    className="font-mono-label uppercase"
                    style={{ color: 'var(--color-muted)' }}
                  >
                    02 / Execution &amp; Architecture
                  </span>
                </div>
                <div className="col-span-12 md:col-span-8 space-y-5">
                  <p className="max-w-[62ch] leading-relaxed">
                    {project.whatIDidP1}
                  </p>
                  <p className="max-w-[62ch] leading-relaxed">
                    {project.whatIDidP2}
                  </p>

                  <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    {project.architectureHighlights.map((highlight) => (
                      <div
                        key={highlight}
                        className="flex items-start gap-3 p-4 rounded-[2px] border"
                        style={{
                          borderColor: 'var(--color-rule)',
                          backgroundColor: 'var(--color-bg-soft)',
                        }}
                      >
                        <CheckCircle2
                          className="w-4 h-4 mt-0.5 shrink-0"
                          style={{ color: 'var(--color-blue)' }}
                        />
                        <span className="text-[0.9rem] leading-snug">
                          {highlight}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </section>

              <section
                className="mt-12 pt-10 border-t grid grid-cols-12 gap-y-4 md:gap-x-8"
                style={{ borderColor: 'var(--color-rule)' }}
              >
                <div className="col-span-12 md:col-span-4">
                  <span
                    className="font-mono-label uppercase"
                    style={{ color: 'var(--color-muted)' }}
                  >
                    03 / The Outcome
                  </span>
                </div>
                <div className="col-span-12 md:col-span-8">
                  <p className="max-w-[62ch] leading-relaxed">
                    {project.outcomeNarrative}
                  </p>
                </div>
              </section>

              <footer
                className="mt-14 pt-10 border-t flex flex-wrap items-end justify-between gap-8"
                style={{ borderColor: 'var(--color-rule)' }}
              >
                <div className="flex flex-wrap items-center gap-6">
                  {project.links.map((link) =>
                    link.href ? (
                      <a
                        key={link.label}
                        href={link.href}
                        onClick={link.href.startsWith('#') ? onClose : undefined}
                        target={link.external ? '_blank' : undefined}
                        rel={link.external ? 'noopener noreferrer' : undefined}
                        className="editorial-link font-medium"
                      >
                        <span>{link.label}</span>
                        <ArrowUpRight className="w-4 h-4" />
                      </a>
                    ) : (
                      <span
                        key={link.label}
                        className="font-mono-label"
                        style={{ color: 'var(--color-muted)' }}
                      >
                        {link.label}
                      </span>
                    )
                  )}
                </div>

                {nextProject && (
                  <button
                    type="button"
                    onClick={() => onSelectProject(nextProject)}
                    className="group text-left sm:text-right cursor-pointer bg-transparent border-0 p-0"
                  >
                    <span
                      className="block font-mono-label uppercase"
                      style={{ color: 'var(--color-muted)' }}
                    >
                      Next dossier
                    </span>
                    <span
                      className="mt-1 inline-flex items-center gap-2 font-display text-[1.35rem] md:text-[1.7rem]"
                      style={{ color: 'var(--color-blue)' }}
                    >
                      <span>{nextProject.shortTitle}</span>
                      <ArrowRight className="w-5 h-5 transition-transform duration-200 group-hover:translate-x-1" />
                    </span>
                  </button>
                )}
              </footer>
            </article>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
