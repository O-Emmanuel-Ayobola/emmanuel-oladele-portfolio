import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  ArrowRight,
  Check,
  Copy,
  FileText,
  Moon,
  Search,
  Sun,
  X,
} from 'lucide-react';
import { PROFILE, PROJECTS, type Project } from '../data/portfolio';
import type { Theme } from '../hooks/useTheme';

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  theme: Theme;
  onToggleTheme: () => void;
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
  theme,
  onToggleTheme,
  onSelectProject,
}: CommandPaletteProps) {
  const prefersReduced = useReducedMotion();
  const [query, setQuery] = useState('');
  const [selectedIdx, setSelectedIdx] = useState(0);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const inputRef = useRef<HTMLInputElement | null>(null);

  const actions: CommandAction[] = useMemo(
    () => [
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
        id: 'nav-work',
        group: 'Navigate',
        label: 'Jump to Selected Work',
        hint: '#work',
        keywords: 'projects portfolio work case studies',
        run: () => {
          onClose();
          document.getElementById('work')?.scrollIntoView({ behavior: 'smooth' });
        },
      },
      {
        id: 'nav-about',
        group: 'Navigate',
        label: 'Jump to About, Stack & Experience',
        hint: '#about',
        keywords: 'about bio skills experience resume education',
        run: () => {
          onClose();
          document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' });
        },
      },
      {
        id: 'nav-contact',
        group: 'Navigate',
        label: 'Jump to Contact',
        hint: '#contact',
        keywords: 'contact email hire message',
        run: () => {
          onClose();
          document
            .getElementById('contact')
            ?.scrollIntoView({ behavior: 'smooth' });
        },
      },
      {
        id: 'action-copy-email',
        group: 'Actions',
        label: copiedEmail ? 'Email copied to clipboard' : `Copy ${PROFILE.email}`,
        hint: 'Clipboard',
        keywords: 'copy email address mail',
        run: async () => {
          try {
            await navigator.clipboard.writeText(PROFILE.email);
            setCopiedEmail(true);
            window.setTimeout(() => {
              setCopiedEmail(false);
              onClose();
            }, 700);
          } catch {
            onClose();
          }
        },
      },
      {
        id: 'action-theme',
        group: 'Actions',
        label:
          theme === 'light'
            ? 'Switch to Dark Mode (Telemetry Slate)'
            : 'Switch to Light Mode (Editorial Paper)',
        hint: 'Theme',
        keywords: 'theme dark light mode appearance',
        run: () => {
          onToggleTheme();
          onClose();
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
    ],
    [copiedEmail, onClose, onSelectProject, onToggleTheme, theme]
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
          aria-label="Quick command palette"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          onClick={onClose}
          className="fixed inset-0 z-[95] flex items-start justify-center pt-[14vh] px-4"
          style={{
            backgroundColor: 'rgba(9, 17, 30, 0.52)',
            backdropFilter: 'blur(6px)',
          }}
        >
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, scale: 0.97, y: -8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={prefersReduced ? { opacity: 0 } : { opacity: 0, scale: 0.98, y: -6 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-xl rounded-[2px] border overflow-hidden shadow-2xl"
            style={{
              backgroundColor: 'var(--color-bg)',
              borderColor: 'var(--color-rule-strong)',
            }}
          >
            {/* Search Input */}
            <div
              className="flex items-center gap-3 px-4 py-3.5 border-b"
              style={{ borderColor: 'var(--color-rule)' }}
            >
              <Search
                className="w-4 h-4 shrink-0"
                style={{ color: 'var(--color-muted)' }}
              />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Jump to project, section, or action..."
                className="w-full bg-transparent border-0 focus:outline-none text-[0.98rem]"
                style={{ color: 'var(--color-text)' }}
              />
              <button
                type="button"
                onClick={onClose}
                aria-label="Close command menu"
                className="p-1 cursor-pointer bg-transparent border-0"
                style={{ color: 'var(--color-muted)' }}
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Results */}
            <ul className="max-h-[340px] overflow-y-auto list-none m-0 p-2 space-y-0.5">
              {filtered.length === 0 ? (
                <li
                  className="px-3 py-8 text-center font-mono-label"
                  style={{ color: 'var(--color-muted)' }}
                >
                  No matching commands.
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
                          backgroundColor: isActive
                            ? 'var(--color-blue-soft)'
                            : 'transparent',
                          color: isActive
                            ? 'var(--color-blue)'
                            : 'var(--color-text)',
                        }}
                      >
                        <div className="flex items-center gap-2.5 min-w-0">
                          {item.id === 'action-theme' ? (
                            theme === 'light' ? (
                              <Moon className="w-3.5 h-3.5 shrink-0" />
                            ) : (
                              <Sun className="w-3.5 h-3.5 shrink-0" />
                            )
                          ) : item.id === 'action-copy-email' ? (
                            copiedEmail ? (
                              <Check
                                className="w-3.5 h-3.5 shrink-0"
                                style={{ color: 'var(--color-green)' }}
                              />
                            ) : (
                              <Copy className="w-3.5 h-3.5 shrink-0" />
                            )
                          ) : item.group === 'Case Studies' ? (
                            <FileText className="w-3.5 h-3.5 shrink-0" />
                          ) : (
                            <ArrowRight className="w-3.5 h-3.5 shrink-0" />
                          )}
                          <span className="text-[0.92rem] truncate">
                            {item.label}
                          </span>
                        </div>

                        {item.hint && (
                          <span
                            className="font-mono-label text-[0.66rem] shrink-0"
                            style={{ color: 'var(--color-muted)' }}
                          >
                            {item.hint}
                          </span>
                        )}
                      </button>
                    </li>
                  );
                })
              )}
            </ul>

            {/* Footer Hints */}
            <div
              className="px-4 py-2.5 border-t flex items-center justify-between font-mono-label text-[0.66rem]"
              style={{
                borderColor: 'var(--color-rule)',
                backgroundColor: 'var(--color-bg-soft)',
                color: 'var(--color-subtle)',
              }}
            >
              <span>↑↓ Navigate · ↵ Select</span>
              <span>ESC Close</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
