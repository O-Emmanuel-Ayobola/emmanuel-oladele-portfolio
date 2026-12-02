import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ArrowRight, Check, Copy, Download, FileText, Search, X } from 'lucide-react';
import { PROFILE, PROJECTS, type Project } from '../data/portfolio';
import { CHAPTERS, type ChapterId } from './spatialConfig';

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  onNavigateChapter: (chapter: ChapterId) => void;
  onSelectProject: (project: Project) => void;
}

interface CommandAction {
  id: string;
  group: string;
  label: string;
  hint?: string;
  keywords: string;
  run: () => void;
}

export function CommandPalette({
  open,
  onClose,
  onNavigateChapter,
  onSelectProject,
}: CommandPaletteProps) {
  const prefersReduced = useReducedMotion();
  const [query, setQuery] = useState('');
  const [selectedIdx, setSelectedIdx] = useState(0);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const inputRef = useRef<HTMLInputElement | null>(null);

  const actions: CommandAction[] = useMemo(
    () => [
      ...CHAPTERS.map((ch) => ({
        id: `chapter-${ch.id}`,
        group: 'Chapters',
        label: `${ch.roman}. ${ch.label}`,
        hint: `${ch.era} · ${ch.location}`,
        keywords: `${ch.label} ${ch.summary} ${ch.location} chapter`,
        run: () => {
          onNavigateChapter(ch.id);
          onClose();
        },
      })),
      ...PROJECTS.map((project) => ({
        id: `project-${project.id}`,
        group: 'Case Studies',
        label: `${project.index} · ${project.shortTitle}`,
        hint: project.domain,
        keywords: `${project.title} ${project.stack.join(' ')} ${project.role}`,
        run: () => {
          onSelectProject(project);
          onClose();
        },
      })),
      {
        id: 'action-download-cv',
        group: 'Contact',
        label: 'Download CV (PDF)',
        hint: 'Emmanuel-Oladele-CV.pdf',
        keywords: 'cv resume pdf download experience',
        run: () => {
          window.open(PROFILE.cvUrl, '_blank', 'noopener,noreferrer');
          onClose();
        },
      },
      {
        id: 'action-copy-email',
        group: 'Contact',
        label: copiedEmail
          ? 'Email copied to clipboard'
          : `Copy ${PROFILE.email}`,
        hint: 'Clipboard',
        keywords: 'copy email address mail contact',
        run: async () => {
          try {
            await navigator.clipboard.writeText(PROFILE.email);
            setCopiedEmail(true);
            window.setTimeout(() => {
              setCopiedEmail(false);
              onClose();
            }, 650);
          } catch {
            onClose();
          }
        },
      },
      {
        id: 'action-linkedin',
        group: 'External',
        label: 'Open LinkedIn Profile',
        hint: 'External ↗',
        keywords: 'linkedin social profile',
        run: () => {
          window.open(PROFILE.linkedin, '_blank', 'noopener,noreferrer');
          onClose();
        },
      },
      {
        id: 'action-github',
        group: 'External',
        label: 'Open GitHub Profile (@O-Emmanuel-Ayobola)',
        hint: 'External ↗',
        keywords: 'github code repo profile',
        run: () => {
          window.open(PROFILE.github, '_blank', 'noopener,noreferrer');
          onClose();
        },
      },
    ],
    [copiedEmail, onClose, onNavigateChapter, onSelectProject]
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return actions;
    return actions.filter(
      (a) =>
        a.label.toLowerCase().includes(q) ||
        a.keywords.toLowerCase().includes(q) ||
        a.group.toLowerCase().includes(q)
    );
  }, [actions, query]);

  useEffect(() => {
    if (!open) return;
    setQuery('');
    setSelectedIdx(0);
    const timer = window.setTimeout(() => inputRef.current?.focus(), 20);
    return () => window.clearTimeout(timer);
  }, [open]);

  useEffect(() => {
    setSelectedIdx(0);
  }, [query]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setSelectedIdx((prev) =>
          filtered.length ? (prev + 1) % filtered.length : 0
        );
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setSelectedIdx((prev) =>
          filtered.length ? (prev - 1 + filtered.length) % filtered.length : 0
        );
      } else if (e.key === 'Enter' && filtered[selectedIdx]) {
        e.preventDefault();
        filtered[selectedIdx].run();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [filtered, onClose, open, selectedIdx]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Quick navigation menu"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.16 }}
          onClick={onClose}
          className="fixed inset-0 z-[110] flex items-start justify-center pt-[14vh] px-4"
          style={{ backgroundColor: 'rgba(12, 8, 5, 0.78)' }}
        >
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, scale: 0.97, y: -8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={
              prefersReduced ? { opacity: 0 } : { opacity: 0, scale: 0.98, y: -6 }
            }
            transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-xl rounded-[3px] border border-stone-600/40 overflow-hidden shadow-2xl bg-[#faf7f2] text-stone-900"
          >
            <div className="flex items-center gap-3 px-4 py-3.5 border-b border-stone-200">
              <Search className="w-4 h-4 shrink-0 text-stone-500" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Jump to chapter, case study, or contact..."
                className="w-full bg-transparent border-0 focus:outline-none text-[0.95rem] text-stone-900"
              />
              <button
                type="button"
                onClick={onClose}
                aria-label="Close command menu"
                className="p-1 cursor-pointer bg-transparent border-0 text-stone-500"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <ul className="max-h-[340px] overflow-y-auto list-none m-0 p-2 space-y-0.5">
              {filtered.length === 0 ? (
                <li className="px-3 py-8 text-center font-mono text-xs text-stone-500">
                  No matching items.
                </li>
              ) : (
                filtered.map((item, idx) => {
                  const isActive = idx === selectedIdx;
                  return (
                    <li key={item.id}>
                      <button
                        type="button"
                        onMouseEnter={() => setSelectedIdx(idx)}
                        onClick={item.run}
                        className="w-full flex items-center justify-between gap-3 px-3 py-2.5 rounded-[2px] text-left cursor-pointer border-0 transition-colors"
                        style={{
                          backgroundColor: isActive ? '#efe8dc' : 'transparent',
                          color: isActive ? '#9a4a18' : '#171513',
                        }}
                      >
                        <div className="flex items-center gap-2.5 min-w-0">
                          {item.id === 'action-download-cv' ? (
                            <Download className="w-3.5 h-3.5 shrink-0" />
                          ) : item.id === 'action-copy-email' ? (
                            copiedEmail ? (
                              <Check className="w-3.5 h-3.5 shrink-0 text-[#1e5638]" />
                            ) : (
                              <Copy className="w-3.5 h-3.5 shrink-0" />
                            )
                          ) : item.group === 'Case Studies' ? (
                            <FileText className="w-3.5 h-3.5 shrink-0" />
                          ) : (
                            <ArrowRight className="w-3.5 h-3.5 shrink-0" />
                          )}
                          <span className="text-[0.9rem] truncate">
                            {item.label}
                          </span>
                        </div>

                        {item.hint && (
                          <span className="font-mono text-[10px] text-stone-500 shrink-0">
                            {item.hint}
                          </span>
                        )}
                      </button>
                    </li>
                  );
                })
              )}
            </ul>

            <div className="px-4 py-2.5 border-t border-stone-200 bg-[#f2ede4] flex items-center justify-between font-mono text-[10px] text-stone-500">
              <span>↑↓ Navigate · ↵ Jump</span>
              <span>ESC Close</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
