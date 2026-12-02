import { useRef, useState } from 'react';
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'motion/react';
import {
  ArrowDown,
  ArrowUpRight,
  Check,
  Copy,
  MapPin,
  Phone,
  Plus,
  StickyNote as StickyIcon,
} from 'lucide-react';
import {
  EDUCATION,
  EXPERIENCE,
  IMPACT_METRICS,
  PROFILE,
  PROJECTS,
  SKILL_GROUPS,
  type Project,
  type SkillCategoryId,
} from '../data/portfolio';
import { ProjectVisualFrame } from './ProjectVisuals';
import type { StickyPopupData } from './StickyPopover';
import { TypewriterDispatch } from './TypewriterDispatch';
import { soundEngine } from '../utils/soundEngine';

interface ChapterProps {
  onSelectProject: (project: Project) => void;
  onOpenSticky: (note: StickyPopupData) => void;
  onNavigateChapter: (id: string) => void;
}

/** Shared tactile sticky-note trigger button */
function StickyTrigger({
  label,
  tone,
  onClick,
}: {
  label: string;
  tone: 'yellow' | 'sage' | 'sky' | 'coral';
  onClick: () => void;
}) {
  const swatch =
    tone === 'yellow'
      ? 'var(--sticky-yellow-bg)'
      : tone === 'sage'
      ? 'var(--sticky-sage-bg)'
      : tone === 'sky'
      ? 'var(--sticky-sky-bg)'
      : 'var(--sticky-coral-bg)';

  return (
    <button
      type="button"
      onClick={onClick}
      className="group inline-flex items-center gap-2 px-3.5 py-2 rounded-[2px] border border-stone-300 hover:border-stone-800 bg-[#fffdf9] transition-colors font-mono text-[11px] font-medium text-stone-800 cursor-pointer"
    >
      <span
        className="w-2.5 h-2.5 rounded-[1px] border border-black/15 shrink-0"
        style={{ backgroundColor: swatch }}
      />
      <span>{label}</span>
      <Plus className="w-3 h-3 text-stone-500 group-hover:text-stone-900" />
    </button>
  );
}

/** Background Monumental Roman Numeral with 0.35x Parallax Drift */
function ChapterWatermark({
  roman,
  sectionRef,
}: {
  roman: string;
  sectionRef: React.RefObject<HTMLElement | null>;
}) {
  const prefersReduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });
  const y = useTransform(scrollYProgress, [0, 1], [70, -90]);

  return (
    <motion.div
      aria-hidden="true"
      style={prefersReduced ? undefined : { y }}
      className="pointer-events-none select-none absolute -top-6 right-4 sm:right-10 font-display text-[9rem] sm:text-[14rem] leading-none text-amber-100/[0.045] z-0 will-change-transform"
    >
      {roman}
    </motion.div>
  );
}

/* =============================================================================
   CHAPTER I — PROLOGUE (SCROLL-PINNED OPENING SEQUENCE WITH 4-PLANE PARALLAX)
   ============================================================================= */
export function PrologueChapter({
  onOpenSticky,
  onNavigateChapter,
}: ChapterProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const prefersReduced = useReducedMotion();
  const [copied, setCopied] = useState(false);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  const smooth = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 26,
    restDelta: 0.001,
  });

  // Multi-plane opening choreography as user scrolls down
  const backLeftRotate = useTransform(smooth, [0, 1], [-0.8, -3.4]);
  const backLeftX = useTransform(smooth, [0, 1], [-6, -34]);
  const backRightRotate = useTransform(smooth, [0, 1], [1.1, 3.6]);
  const backRightX = useTransform(smooth, [0, 1], [10, 38]);
  const sheetY = useTransform(smooth, [0, 1], [0, -34]);
  const noteY = useTransform(smooth, [0, 1], [0, -95]);
  const noteRotate = useTransform(smooth, [0, 1], [2.2, -1.8]);
  const cueOpacity = useTransform(smooth, [0, 0.25], [1, 0]);

  const handleCopy = async () => {
    soundEngine.playClick();
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  return (
    <section
      ref={sectionRef}
      id="prologue"
      data-chapter="prologue"
      className="relative min-h-[115vh] lg:min-h-[135vh]"
    >
      <div className="sticky top-0 min-h-screen flex flex-col justify-center px-4 sm:px-7 pt-20 pb-10">
        <div className="relative max-w-[980px] w-full mx-auto">
          <ChapterWatermark roman="I" sectionRef={sectionRef} />

          {/* Plane 1A & 1B: Archival Paper Stack Fanning Out on Scroll */}
          <motion.div
            aria-hidden="true"
            style={
              prefersReduced
                ? undefined
                : { x: backLeftX, rotate: backLeftRotate }
            }
            className="hidden sm:block pointer-events-none absolute inset-0 rounded-[2px] bg-[#dfd6c6] border border-[#c7bba6] shadow-xl will-change-transform"
          />
          <motion.div
            aria-hidden="true"
            style={
              prefersReduced
                ? undefined
                : { x: backRightX, rotate: backRightRotate }
            }
            className="hidden sm:block pointer-events-none absolute inset-0 rounded-[2px] bg-[#ece5d7] border border-[#d4cab7] shadow-xl will-change-transform"
          />

          {/* Plane 2: Primary Archival Cover Sheet */}
          <motion.div
            style={prefersReduced ? undefined : { y: sheetY }}
            className="paper-sheet relative z-10 p-7 sm:p-11 lg:p-14 will-change-transform"
          >
            <span
              aria-hidden="true"
              className="washi-tape pointer-events-none absolute -top-3 left-12 w-24 h-5 -rotate-2 z-20"
            />
            <span
              aria-hidden="true"
              className="washi-tape pointer-events-none absolute -top-3 right-12 w-24 h-5 rotate-2 z-20"
            />

            <div className="flex flex-wrap items-center justify-between gap-2 pb-5 border-b border-stone-300/80 font-mono text-[11px] text-stone-500">
              <span className="text-stone-800 font-medium">
                Chapter I · Prologue
              </span>
              <span>{PROFILE.location} · Open to Internships</span>
            </div>

            <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-8">
                <motion.h1
                  initial={prefersReduced ? false : { opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                  className="font-display text-[2.5rem] sm:text-[3.55rem] font-normal tracking-[-0.03em] leading-[1.01] text-stone-950 m-0"
                >
                  Emmanuel Ayobola Oladele
                </motion.h1>

                <motion.p
                  initial={prefersReduced ? false : { opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.65,
                    delay: 0.1,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="mt-5 text-[1.1rem] sm:text-[1.24rem] leading-[1.52] text-stone-700 max-w-[44ch]"
                >
                  {PROFILE.headlinePrefix}{' '}
                  <span className="font-display italic text-stone-950 underline decoration-[#9a4a18]/60 underline-offset-4">
                    {PROFILE.headlineSignalWord}
                  </span>
                </motion.p>

                <motion.p
                  initial={prefersReduced ? false : { opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.6,
                    delay: 0.18,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="mt-4 font-mono text-[11.5px] text-stone-500"
                >
                  {PROFILE.title}
                </motion.p>

                {/* Progressive-Disclosure Sticky Note Triggers */}
                <motion.div
                  initial={prefersReduced ? false : { opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.55,
                    delay: 0.25,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="mt-7 flex flex-wrap items-center gap-2.5"
                >
                  <StickyTrigger
                    tone="sage"
                    label="Credentials at a glance"
                    onClick={() =>
                      onOpenSticky({
                        id: 'prologue-credentials',
                        tone: 'sage',
                        tag: 'Credentials',
                        title: 'Key background',
                        content: (
                          <div className="space-y-3">
                            {IMPACT_METRICS.map((m) => (
                              <div
                                key={m.id}
                                className="pb-2.5 border-b border-black/10 last:border-0 last:pb-0"
                              >
                                <div className="font-display text-lg leading-snug font-semibold">
                                  {m.displayOverride ??
                                    `${m.prefix ?? ''}${m.value}${m.suffix ?? ''}`}{' '}
                                  <span className="font-sans text-xs font-medium text-stone-700">
                                    — {m.label}
                                  </span>
                                </div>
                                <p className="mt-0.5 text-xs opacity-80 m-0">
                                  {m.context}
                                </p>
                              </div>
                            ))}
                          </div>
                        ),
                      })
                    }
                  />

                  <StickyTrigger
                    tone="yellow"
                    label="Internship focus"
                    onClick={() =>
                      onOpenSticky({
                        id: 'prologue-focus',
                        tone: 'yellow',
                        tag: 'MBA (MIS) · Lincoln University',
                        title: 'What I’m seeking',
                        content: (
                          <div className="space-y-3">
                            <p className="m-0">{PROFILE.summary}</p>
                            <p className="m-0 font-mono text-[11px] opacity-80">
                              Expected Graduation: August 2027 · Oakland, CA
                            </p>
                          </div>
                        ),
                      })
                    }
                  />
                </motion.div>
              </div>

              {/* Plane 3: Foreground Counter-Parallax Paper Note */}
              <motion.div
                style={
                  prefersReduced
                    ? undefined
                    : { y: noteY, rotate: noteRotate }
                }
                className="lg:col-span-4 will-change-transform"
              >
                <div
                  className="relative p-5 rounded-[2px] border shadow-md"
                  style={{
                    backgroundColor: 'var(--sticky-yellow-bg)',
                    borderColor: 'var(--sticky-yellow-edge)',
                    color: 'var(--sticky-ink)',
                  }}
                >
                  <span
                    aria-hidden="true"
                    className="washi-tape pointer-events-none absolute -top-2.5 left-1/2 -translate-x-1/2 w-16 h-4 -rotate-2"
                  />
                  <div className="font-mono text-[10px] uppercase tracking-wider text-stone-600">
                    The Sequence
                  </div>
                  <div className="mt-1 font-hand text-[1.45rem] leading-tight font-semibold">
                    From London to Oakland
                  </div>
                  <ol className="mt-2.5 m-0 pl-4 space-y-1 text-[0.83rem] text-stone-800">
                    <li>London — BSc First-Class &amp; UX</li>
                    <li>Nottingham — E.ON Next BI &amp; CRM</li>
                    <li>Oakland — Sudd Studio &amp; MBA (MIS)</li>
                  </ol>
                </div>
              </motion.div>
            </div>

            {/* Bottom Contact + Scroll Prompt Row */}
            <div className="mt-9 pt-5 border-t border-stone-300/80 flex flex-wrap items-center justify-between gap-4">
              <div className="flex flex-wrap items-center gap-5">
                <button
                  type="button"
                  onClick={handleCopy}
                  className="editorial-link font-mono text-xs cursor-pointer bg-transparent border-0"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-[#1e5638]" />
                      <span className="text-[#1e5638]">Copied email</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5 text-stone-500" />
                      <span>{PROFILE.email}</span>
                    </>
                  )}
                </button>
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="editorial-link font-mono text-xs"
                >
                  <span>LinkedIn</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-stone-500" />
                </a>
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="editorial-link font-mono text-xs"
                >
                  <span>GitHub</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-stone-500" />
                </a>
              </div>

              <button
                type="button"
                onClick={() => {
                  soundEngine.playClick();
                  onNavigateChapter('foundations');
                }}
                className="px-4 py-2 rounded-[2px] bg-[#171513] hover:bg-[#2d2017] text-[#faf7f2] font-mono text-[11px] font-medium inline-flex items-center gap-2 cursor-pointer transition-colors"
              >
                <span>Begin the Story</span>
                <ArrowDown className="w-3.5 h-3.5" />
              </button>
            </div>
          </motion.div>

          {/* Subtle Scroll Hint Below Paper (fades out cleanly once scrolling) */}
          <motion.div
            style={prefersReduced ? undefined : { opacity: cueOpacity }}
            className="mt-6 flex items-center justify-center gap-2 font-mono text-[11px] text-stone-400"
          >
            <span>Scroll to follow the sequence</span>
            <ArrowDown className="w-3.5 h-3.5" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}

/* =============================================================================
   CHAPTER II — FOUNDATIONS (2021–2022 · LONDON, UK · SCROLL-DRAWN INK TIMELINE)
   ============================================================================= */
const ORIGIN_MILESTONES = [
  {
    year: '2021',
    place: 'Aptech Computer Education',
    title: 'Advanced Diploma in Software Engineering',
    note: 'Built core foundations in software architecture, relational database design, and full-stack web engineering.',
  },
  {
    year: '2022',
    place: 'Middlesex University · London',
    title: 'First-Class Honours BSc — IT & Business Information Systems',
    note: 'Focused on AI/ML, Systems Analysis, and UI/UX. Delivered the Real Estate Management System (3NF ERD + UAT) as a First-Class capstone.',
  },
  {
    year: 'May – Sep 2022',
    place: 'Gradprentice · London',
    title: 'Visual Designer (Apprenticeship)',
    note: 'Created wireframes, interactive prototypes, and high-fidelity specs in Figma & Miro; ran usability interviews and Agile engineering handoffs.',
  },
];

export function FoundationsChapter({ onOpenSticky }: ChapterProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start 85%', 'end 35%'],
  });
  const lineScaleY = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 26,
  });
  const noteParallaxY = useTransform(scrollYProgress, [0, 1], [48, -52]);

  const gradprentice = EXPERIENCE.find((e) => e.id === 'exp-3')!;

  return (
    <section
      ref={sectionRef}
      id="foundations"
      data-chapter="foundations"
      className="relative py-20 sm:py-28 px-4 sm:px-7"
    >
      <div className="relative max-w-[980px] w-full mx-auto">
        <ChapterWatermark roman="II" sectionRef={sectionRef} />

        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 36 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.18 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="paper-sheet relative z-10 p-7 sm:p-11 lg:p-14"
        >
          <span
            aria-hidden="true"
            className="washi-tape pointer-events-none absolute -top-3 left-1/4 w-24 h-5 rotate-1 z-20"
          />

          <div className="flex flex-wrap items-baseline justify-between gap-2 pb-5 border-b border-stone-300/80">
            <div>
              <span className="font-mono text-[11px] uppercase text-[#9a4a18]">
                Chapter II · 2021 – 2022 · London
              </span>
              <h2 className="mt-1 font-display text-3xl sm:text-4xl text-stone-950 m-0">
                Foundations in Systems &amp; Design
              </h2>
            </div>
            <StickyTrigger
              tone="sky"
              label="Gradprentice details"
              onClick={() =>
                onOpenSticky({
                  id: 'ch2-gradprentice',
                  tone: 'sky',
                  tag: `${gradprentice.period} · ${gradprentice.location}`,
                  title: `${gradprentice.role} — ${gradprentice.company}`,
                  content: (
                    <ul className="m-0 pl-4 space-y-2 text-[0.86rem]">
                      {gradprentice.bullets.map((b) => (
                        <li key={b}>{b}</li>
                      ))}
                    </ul>
                  ),
                })
              }
            />
          </div>

          <div className="mt-9 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* Left 8 Cols: Scroll-Drawn Ink Timeline Spine */}
            <div className="lg:col-span-8 relative pl-8">
              <div
                aria-hidden="true"
                className="absolute top-2 bottom-2 left-2 w-[1.5px] bg-stone-200"
              />
              <motion.div
                aria-hidden="true"
                style={
                  prefersReduced
                    ? undefined
                    : { scaleY: lineScaleY }
                }
                className="absolute top-2 bottom-2 left-2 w-[2px] bg-[#9a4a18] origin-top will-change-transform"
              />

              <ol className="list-none m-0 p-0 space-y-9">
                {ORIGIN_MILESTONES.map((step, idx) => (
                  <motion.li
                    key={step.title}
                    initial={prefersReduced ? false : { opacity: 0, x: -16 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.45 }}
                    transition={{
                      duration: 0.55,
                      delay: idx * 0.08,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="relative"
                  >
                    <span
                      aria-hidden="true"
                      className="absolute -left-[29px] top-1.5 w-2.5 h-2.5 rounded-full bg-[#faf7f2] border-2 border-[#9a4a18]"
                    />
                    <div className="font-mono text-[11px] text-stone-500">
                      <span className="text-stone-900 font-semibold">
                        {step.year}
                      </span>{' '}
                      · {step.place}
                    </div>
                    <h3 className="mt-1 font-display text-xl sm:text-2xl text-stone-950 leading-snug m-0">
                      {step.title}
                    </h3>
                    <p className="mt-2 text-sm text-stone-600 leading-relaxed m-0 max-w-[54ch]">
                      {step.note}
                    </p>
                  </motion.li>
                ))}
              </ol>
            </div>

            {/* Right 4 Cols: Foreground Counter-Parallax Note */}
            <motion.div
              style={prefersReduced ? undefined : { y: noteParallaxY }}
              className="lg:col-span-4 will-change-transform"
            >
              <div
                className="relative p-5 rounded-[2px] border shadow-md -rotate-1"
                style={{
                  backgroundColor: 'var(--sticky-sage-bg)',
                  borderColor: 'var(--sticky-sage-edge)',
                  color: 'var(--sticky-ink)',
                }}
              >
                <span
                  aria-hidden="true"
                  className="washi-tape pointer-events-none absolute -top-2.5 left-1/2 -translate-x-1/2 w-16 h-4 rotate-2"
                />
                <div className="font-mono text-[10px] uppercase tracking-wider text-stone-600">
                  First-Class Lesson
                </div>
                <div className="mt-1 font-hand text-[1.4rem] leading-tight font-semibold">
                  Understand the users before touching code.
                </div>
                <p className="mt-2 text-xs leading-relaxed text-stone-800 m-0">
                  Pairing systems analysis (ERD &amp; BPMN) with real usability
                  testing at Gradprentice set the pattern for everything that
                  came next.
                </p>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

/* =============================================================================
   CHAPTER III — ENTERPRISE SCALE (2022–2024 · E.ON NEXT ENERGY LTD.)
   ============================================================================= */
const EON_BEATS = [
  {
    step: '01 · Audit',
    heading: 'Exposing billing discrepancies in SQL & Python',
    body: 'Extracted, cleaned, and modeled residential energy transaction datasets to isolate recurring tariff and balance variances that manual spreadsheets kept missing.',
  },
  {
    step: '02 · Report',
    heading: 'Automated Tableau & SAP BI leadership views',
    body: 'Replaced slow recurring reporting cycles with interactive portfolio dashboards giving department leaders real-time visibility into billing health and debt queues.',
  },
  {
    step: '03 · Migrate',
    heading: 'Reconciling thousands of CRM accounts',
    body: 'Wrote multi-stage validation scripts across large-scale CRM cutovers to protect balance parity, regulatory compliance, and uninterrupted customer operations.',
  },
];

export function EnterpriseChapter({
  onSelectProject,
  onOpenSticky,
}: ChapterProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });
  const visualY = useTransform(scrollYProgress, [0, 1], [46, -46]);

  const eonProject = PROJECTS.find((p) => p.id === 'eon-next')!;
  const eonRole = EXPERIENCE.find((e) => e.id === 'exp-2')!;

  return (
    <section
      ref={sectionRef}
      id="enterprise"
      data-chapter="enterprise"
      className="relative py-20 sm:py-28 px-4 sm:px-7"
    >
      <div className="relative max-w-[1040px] w-full mx-auto">
        <ChapterWatermark roman="III" sectionRef={sectionRef} />

        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 36 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.16 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="paper-sheet relative z-10 p-7 sm:p-11 lg:p-14"
        >
          <span
            aria-hidden="true"
            className="washi-tape pointer-events-none absolute -top-3 left-14 w-24 h-5 -rotate-2 z-20"
          />
          <span
            aria-hidden="true"
            className="washi-tape pointer-events-none absolute -top-3 right-14 w-24 h-5 rotate-2 z-20"
          />

          <div className="flex flex-wrap items-baseline justify-between gap-3 pb-5 border-b border-stone-300/80">
            <div>
              <span className="font-mono text-[11px] uppercase text-[#9a4a18]">
                Chapter III · Sep 2022 – Sep 2024 · Nottingham, UK
              </span>
              <h2 className="mt-1 font-display text-3xl sm:text-4xl text-stone-950 m-0">
                Data Analyst at E.ON Next Energy
              </h2>
            </div>

            <div className="flex items-center gap-2">
              <StickyTrigger
                tone="sage"
                label="CV role bullets"
                onClick={() =>
                  onOpenSticky({
                    id: 'ch3-eon-bullets',
                    tone: 'sage',
                    tag: `${eonRole.period} · ${eonRole.location}`,
                    title: `${eonRole.role} — ${eonRole.company}`,
                    content: (
                      <ul className="m-0 pl-4 space-y-2 text-[0.86rem]">
                        {eonRole.bullets.map((b) => (
                          <li key={b}>{b}</li>
                        ))}
                      </ul>
                    ),
                  })
                }
              />
            </div>
          </div>

          <div className="mt-9 grid grid-cols-1 lg:grid-cols-12 gap-9 items-center">
            {/* Left 6 Cols: Sequential Storytelling Beats */}
            <div className="lg:col-span-6 space-y-6">
              {EON_BEATS.map((beat, idx) => (
                <motion.div
                  key={beat.step}
                  initial={prefersReduced ? false : { opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.45 }}
                  transition={{
                    duration: 0.55,
                    delay: idx * 0.1,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="pl-4 border-l-2 border-stone-300 hover:border-[#9a4a18] transition-colors"
                >
                  <div className="font-mono text-[10.5px] uppercase text-[#9a4a18]">
                    {beat.step}
                  </div>
                  <h3 className="mt-0.5 font-display text-xl text-stone-950 m-0">
                    {beat.heading}
                  </h3>
                  <p className="mt-1.5 text-sm text-stone-600 leading-relaxed m-0">
                    {beat.body}
                  </p>
                </motion.div>
              ))}

              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => {
                    soundEngine.playStickyPop(true);
                    onSelectProject(eonProject);
                  }}
                  className="px-4 py-2.5 rounded-[2px] bg-[#171513] hover:bg-[#2d2017] text-[#faf7f2] font-mono text-xs inline-flex items-center gap-2 cursor-pointer transition-colors"
                >
                  <span>Unfold Full E.ON Next Case Study</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {/* Right 6 Cols: Counter-Parallax Interactive BI / SQL Artifact */}
            <motion.div
              style={prefersReduced ? undefined : { y: visualY }}
              className="lg:col-span-6 will-change-transform"
            >
              <div className="relative p-3 rounded-[2px] border border-stone-300 bg-[#f2ede4] shadow-md">
                <span
                  aria-hidden="true"
                  className="washi-tape pointer-events-none absolute -top-2.5 right-10 w-16 h-4 rotate-2 z-20"
                />
                <div className="h-[310px]">
                  <ProjectVisualFrame projectId="eon-next" />
                </div>
                <p className="mt-2.5 mb-0 font-mono text-[10px] text-stone-500">
                  Interactive artifact — toggle between BI View &amp; SQL Audit
                  above.
                </p>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

/* =============================================================================
   CHAPTER IV — SELECTED WORK & SUDD STUDIO (STAGGERED PARALLAX CLIPPINGS)
   ============================================================================= */
function StoryProjectCard({
  project,
  idx,
  isHighlighted,
  onSelectProject,
  onOpenSticky,
}: {
  project: Project;
  idx: number;
  isHighlighted: boolean;
  onSelectProject: (p: Project) => void;
  onOpenSticky: (note: StickyPopupData) => void;
}) {
  const cardRef = useRef<HTMLLIElement | null>(null);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ['start end', 'end start'],
  });
  const cardY = useTransform(scrollYProgress, [0, 1], [32, -32]);
  const visualY = useTransform(scrollYProgress, [0, 1], [22, -22]);

  const isReversed = idx % 2 === 1;

  return (
    <motion.li
      ref={cardRef}
      style={{
        y: prefersReduced ? 0 : cardY,
        opacity: isHighlighted ? 1 : 0.35,
      }}
      className="transition-opacity duration-300 will-change-transform"
    >
      <div className="paper-sheet p-6 sm:p-9 grid grid-cols-1 lg:grid-cols-12 gap-7 items-center">
        <span
          aria-hidden="true"
          className="washi-tape pointer-events-none absolute -top-2.5 w-20 h-4 z-20"
          style={{
            left: isReversed ? 'auto' : '2.5rem',
            right: isReversed ? '2.5rem' : 'auto',
            transform: `rotate(${isReversed ? '2deg' : '-2deg'})`,
          }}
        />

        {/* Editorial Copy Column */}
        <div
          className={`lg:col-span-6 space-y-3.5 ${
            isReversed ? 'lg:order-2' : ''
          }`}
        >
          <div className="flex items-center justify-between font-mono text-[11px] text-stone-500">
            <span className="text-[#9a4a18] font-medium">
              {project.index} · {project.domain}
            </span>
            <span>{project.period}</span>
          </div>

          <h3 className="font-display text-2xl sm:text-[1.75rem] leading-tight text-stone-950 m-0">
            {project.title}
          </h3>

          <p className="text-sm sm:text-[0.95rem] text-stone-600 leading-relaxed m-0">
            {project.summary}
          </p>

          <div className="flex flex-wrap gap-1.5 pt-1">
            {project.stack.map((tech) => (
              <span
                key={tech}
                className="font-mono text-[10px] px-2 py-0.5 rounded-[2px] bg-[#f2ede4] text-stone-700"
              >
                {tech}
              </span>
            ))}
          </div>

          <div className="pt-3 flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() => {
                soundEngine.playStickyPop(true);
                onSelectProject(project);
              }}
              className="px-4 py-2 rounded-[2px] bg-[#171513] hover:bg-[#2d2017] text-[#faf7f2] font-mono text-[11px] inline-flex items-center gap-1.5 cursor-pointer transition-colors"
            >
              <span>Read Case Study</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>

            <button
              type="button"
              onClick={() =>
                onOpenSticky({
                  id: `work-note-${project.id}`,
                  tone: idx % 3 === 0 ? 'sage' : idx % 3 === 1 ? 'yellow' : 'sky',
                  tag: `${project.role} · ${project.period}`,
                  title: project.shortTitle,
                  content: (
                    <div className="space-y-3">
                      <p className="m-0">{project.problemCallout}</p>
                      <ul className="m-0 pl-4 space-y-1 text-xs">
                        {project.outcomes.map((o) => (
                          <li key={o.label}>
                            <strong>{o.value}</strong> — {o.label}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ),
                })
              }
              className="px-3 py-2 rounded-[2px] border border-stone-300 hover:border-stone-800 bg-[#fffdf9] text-stone-700 font-mono text-[11px] inline-flex items-center gap-1.5 cursor-pointer transition-colors"
            >
              <StickyIcon className="w-3.5 h-3.5" />
              <span>Quick Note</span>
            </button>
          </div>
        </div>

        {/* Counter-Parallax Visual Preview Column */}
        <div className={`lg:col-span-6 ${isReversed ? 'lg:order-1' : ''}`}>
          <div className="p-2.5 rounded-[2px] border border-stone-200 bg-[#f2ede4] overflow-hidden">
            <motion.div
              style={prefersReduced ? undefined : { y: visualY }}
              className="h-[225px] sm:h-[245px] will-change-transform"
            >
              <ProjectVisualFrame
                projectId={project.id}
                imageSrc={project.coverImage}
                imageAlt={project.coverAlt}
                compact
              />
            </motion.div>
          </div>
        </div>
      </div>
    </motion.li>
  );
}

export function CraftChapter({
  activeSkillCategory,
  onClearSkillFilter,
  onSelectProject,
  onOpenSticky,
}: ChapterProps & {
  activeSkillCategory: SkillCategoryId | null;
  onClearSkillFilter: () => void;
}) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const prefersReduced = useReducedMotion();
  const sudd = EXPERIENCE.find((e) => e.id === 'exp-1')!;
  const activeFilterLabel = activeSkillCategory
    ? SKILL_GROUPS.find((g) => g.id === activeSkillCategory)?.label
    : null;

  return (
    <section
      ref={sectionRef}
      id="craft"
      data-chapter="craft"
      className="relative py-20 sm:py-28 px-4 sm:px-7"
    >
      <div className="relative max-w-[1040px] w-full mx-auto">
        <ChapterWatermark roman="IV" sectionRef={sectionRef} />

        {/* Chapter Intro & Sudd Studio Header Band */}
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="paper-sheet relative z-10 p-7 sm:p-10 mb-10"
        >
          <div className="flex flex-wrap items-baseline justify-between gap-4">
            <div>
              <span className="font-mono text-[11px] uppercase text-[#9a4a18]">
                Chapter IV · 2024 – Present · Sudd Studio &amp; Research
              </span>
              <h2 className="mt-1 font-display text-3xl sm:text-4xl text-stone-950 m-0">
                Systems Built &amp; Shipped
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              {activeFilterLabel && (
                <button
                  type="button"
                  onClick={onClearSkillFilter}
                  className="px-3 py-1.5 rounded-[2px] border border-[#9a4a18] bg-[#9a4a18]/10 text-[#9a4a18] font-mono text-[11px] cursor-pointer"
                >
                  Filter: {activeFilterLabel} ×
                </button>
              )}

              <StickyTrigger
                tone="yellow"
                label="Sudd Studio leadership"
                onClick={() =>
                  onOpenSticky({
                    id: 'ch4-sudd',
                    tone: 'yellow',
                    tag: `${sudd.period} · ${sudd.location}`,
                    title: `${sudd.role} — ${sudd.company}`,
                    content: (
                      <ul className="m-0 pl-4 space-y-2 text-[0.86rem]">
                        {sudd.bullets.map((b) => (
                          <li key={b}>{b}</li>
                        ))}
                      </ul>
                    ),
                  })
                }
              />
            </div>
          </div>

          <p className="mt-3 text-sm sm:text-[0.96rem] text-stone-600 max-w-[66ch] m-0">
            Since 2024 I have led client discovery, database architecture, and
            web delivery at <strong>Sudd Studio</strong> while shipping
            privacy-first tools and enterprise analytics work.
          </p>

          {/* Real Shipped Sites Filmstrip (Live Screenshots) */}
          <div className="mt-6 pt-5 border-t border-stone-200">
            <div className="flex items-center justify-between font-mono text-[10.5px] text-stone-500 mb-3">
              <span>LIVE SHIPPED SITES · CLICK TO VISIT</span>
              <span>SUDD STUDIO &amp; OMNITOOL</span>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {[
                {
                  name: 'OmniTool (43+ Tools)',
                  img: '/images/omnitool-live.jpg',
                  href: 'https://omnitool.suddstudio.com',
                },
                {
                  name: 'Sudd Studio',
                  img: '/images/suddstudio-live.jpg',
                  href: 'https://suddstudio.com',
                },
                {
                  name: 'Triple Chris Logistics',
                  img: '/images/triplechris-live.jpg',
                  href: 'https://triplechrislogistic.web.app',
                },
                {
                  name: 'Swahili Spot · Oakland',
                  img: '/images/swahili-spot-live.jpg',
                  href: 'https://suddstudio.com/work/swahili-spot',
                },
              ].map((site) => (
                <a
                  key={site.name}
                  href={site.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group block rounded-[2px] border border-stone-200 bg-[#fffdf9] p-1.5 hover:border-stone-800 transition-colors"
                >
                  <div className="aspect-[16/10] overflow-hidden rounded-[1px] bg-stone-900">
                    <img
                      src={site.img}
                      alt={site.name}
                      loading="lazy"
                      className="w-full h-full object-cover object-top block transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="mt-1.5 px-0.5 flex items-center justify-between font-mono text-[10px] text-stone-700">
                    <span className="truncate">{site.name}</span>
                    <ArrowUpRight className="w-3 h-3 text-stone-400 group-hover:text-stone-900 shrink-0" />
                  </div>
                </a>
              ))}
            </div>
          </div>
        </motion.div>

        {/* 4 Staggered Multi-Plane Parallax Case Study Dossiers */}
        <ol className="list-none m-0 p-0 space-y-10 sm:space-y-12 relative z-10">
          {PROJECTS.map((project, idx) => (
            <StoryProjectCard
              key={project.id}
              project={project}
              idx={idx}
              isHighlighted={
                !activeSkillCategory ||
                project.categories.includes(activeSkillCategory)
              }
              onSelectProject={onSelectProject}
              onOpenSticky={onOpenSticky}
            />
          ))}
        </ol>
      </div>
    </section>
  );
}

/* =============================================================================
   CHAPTER V — NEXT CHAPTER: MBA (MIS), AWS & 4 CAPABILITY PILLARS
   ============================================================================= */
export function ToolkitChapter({
  activeSkillCategory,
  onSelectSkillCategory,
  onOpenSticky,
  onNavigateChapter,
}: ChapterProps & {
  activeSkillCategory: SkillCategoryId | null;
  onSelectSkillCategory: (cat: SkillCategoryId | null) => void;
}) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const prefersReduced = useReducedMotion();

  return (
    <section
      ref={sectionRef}
      id="toolkit"
      data-chapter="toolkit"
      className="relative py-20 sm:py-28 px-4 sm:px-7"
    >
      <div className="relative max-w-[1040px] w-full mx-auto">
        <ChapterWatermark roman="V" sectionRef={sectionRef} />

        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 34 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.16 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="paper-sheet relative z-10 p-7 sm:p-11 lg:p-14"
        >
          <span
            aria-hidden="true"
            className="washi-tape pointer-events-none absolute -top-3 right-16 w-24 h-5 rotate-2 z-20"
          />

          <div className="flex flex-wrap items-baseline justify-between gap-3 pb-5 border-b border-stone-300/80">
            <div>
              <span className="font-mono text-[11px] uppercase text-[#9a4a18]">
                Chapter V · Oakland, CA · Expected Aug 2027
              </span>
              <h2 className="mt-1 font-display text-3xl sm:text-4xl text-stone-950 m-0">
                MBA (MIS) &amp; Technical Toolkit
              </h2>
            </div>

            <StickyTrigger
              tone="yellow"
              label="Full education & certs"
              onClick={() =>
                onOpenSticky({
                  id: 'ch5-education',
                  tone: 'yellow',
                  tag: 'Education & Certifications',
                  title: 'Academic & Cloud Record',
                  content: (
                    <div className="space-y-3">
                      {EDUCATION.map((edu) => (
                        <div
                          key={edu.degree}
                          className="pb-2.5 border-b border-black/10 last:border-0 last:pb-0"
                        >
                          <div className="font-semibold text-sm">
                            {edu.degree}
                          </div>
                          <div className="font-mono text-[10.5px] opacity-75">
                            {edu.institution} · {edu.period}
                          </div>
                          <p className="mt-1 text-xs opacity-85 m-0">
                            {edu.detail}
                          </p>
                        </div>
                      ))}
                    </div>
                  ),
                })
              }
            />
          </div>

          <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left 4 Cols: Real Taped Portrait + Academic Standing */}
            <div className="lg:col-span-4 space-y-4">
              <figure className="relative m-0 p-2.5 pb-4 rounded-[2px] border border-stone-200 bg-[#fffdf9] shadow-sm -rotate-1 max-w-[260px]">
                <span
                  aria-hidden="true"
                  className="washi-tape pointer-events-none absolute -top-2.5 left-1/2 -translate-x-1/2 w-16 h-4 rotate-2"
                />
                <div className="aspect-square overflow-hidden rounded-[1px] bg-stone-900">
                  <img
                    src={PROFILE.portraitImage}
                    alt={PROFILE.name}
                    loading="lazy"
                    className="w-full h-full object-cover object-center block"
                  />
                </div>
                <figcaption className="mt-2.5 text-center font-hand text-lg text-stone-700 leading-none">
                  Emmanuel — Oakland, CA
                </figcaption>
              </figure>

              <div className="p-4 rounded-[2px] border border-stone-200 bg-[#f2ede4] space-y-2.5">
                <div className="font-mono text-[10.5px] uppercase text-stone-500">
                  Now in Oakland
                </div>
                <p className="text-[0.86rem] text-stone-700 leading-relaxed m-0">
                  Pursuing an <strong>MBA in Management Information Systems</strong>{' '}
                  at Lincoln University while holding{' '}
                  <strong>AWS Certified Cloud Practitioner</strong>{' '}
                  certification.
                </p>
                <div className="pt-2.5 border-t border-stone-300/70 space-y-1 font-mono text-[10.5px] text-stone-600">
                  <div className="flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-[#9a4a18]" />
                    <span>Oakland, CA · Bay Area</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Right 8 Cols: 4 Staggered Interactive Skill Pillars */}
            <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {SKILL_GROUPS.map((group, idx) => {
                const selected = activeSkillCategory === group.id;
                return (
                  <motion.button
                    key={group.id}
                    type="button"
                    initial={prefersReduced ? false : { opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{
                      duration: 0.5,
                      delay: idx * 0.07,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    onClick={() => {
                      soundEngine.playClick();
                      onSelectSkillCategory(selected ? null : group.id);
                    }}
                    aria-pressed={selected}
                    className="text-left p-5 rounded-[2px] border transition-colors cursor-pointer flex flex-col justify-between gap-3"
                    style={{
                      backgroundColor: selected ? '#f7f0e6' : '#fffdf9',
                      borderColor: selected ? '#9a4a18' : '#e2dacd',
                    }}
                  >
                    <div>
                      <div className="flex items-baseline justify-between gap-2">
                        <h3 className="font-display text-xl text-stone-950 m-0">
                          {group.label}
                        </h3>
                        {selected && (
                          <span className="font-mono text-[10px] text-[#9a4a18]">
                            Active
                          </span>
                        )}
                      </div>
                      <p className="mt-1.5 text-xs text-stone-500 leading-snug m-0">
                        {group.shortDesc}
                      </p>
                    </div>

                    <div className="pt-2.5 border-t border-stone-100 flex flex-wrap gap-1.5">
                      {group.items.map((skill) => (
                        <span
                          key={skill}
                          className="font-mono text-[10px] px-2 py-0.5 rounded-[2px] bg-[#f2ede4] text-stone-800"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </motion.button>
                );
              })}
            </div>
          </div>

          {activeSkillCategory && (
            <div className="mt-5 pt-4 border-t border-stone-200 flex items-center justify-between font-mono text-xs">
              <button
                type="button"
                onClick={() => onNavigateChapter('craft')}
                className="editorial-link bg-transparent border-0 p-0 cursor-pointer"
              >
                <span>Jump up to highlighted projects ↑</span>
              </button>
              <button
                type="button"
                onClick={() => onSelectSkillCategory(null)}
                className="text-stone-500 hover:text-stone-900 bg-transparent border-0 cursor-pointer"
              >
                Clear filter
              </button>
            </div>
          )}
        </motion.div>
      </div>
    </section>
  );
}

/* =============================================================================
   CHAPTER VI — WRITE A NOTE (CLOSING TYPEWRITER DESK)
   ============================================================================= */
export function ContactChapter() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const prefersReduced = useReducedMotion();
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    soundEngine.playClick();
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  return (
    <section
      ref={sectionRef}
      id="contact"
      data-chapter="contact"
      className="relative py-20 sm:py-28 pb-28 px-4 sm:px-7"
    >
      <div className="relative max-w-[980px] w-full mx-auto">
        <ChapterWatermark roman="VI" sectionRef={sectionRef} />

        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 34 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.18 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="paper-sheet relative z-10 p-7 sm:p-11 lg:p-14"
        >
          <span
            aria-hidden="true"
            className="washi-tape pointer-events-none absolute -top-3 left-16 w-24 h-5 -rotate-2 z-20"
          />
          <span
            aria-hidden="true"
            className="washi-tape pointer-events-none absolute -top-3 right-16 w-24 h-5 rotate-2 z-20"
          />

          <div className="flex flex-wrap items-baseline justify-between gap-2 pb-5 border-b border-stone-300/80 font-mono text-[11px] text-stone-500">
            <span className="text-[#9a4a18] uppercase font-medium">
              Chapter VI · Next Step
            </span>
            <span>Oakland, CA · Pacific Time</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-9 mt-8 items-start">
            <div className="lg:col-span-5 space-y-5">
              <div>
                <h2 className="font-display text-4xl text-stone-950 leading-[1.06] m-0">
                  Let&rsquo;s write the next chapter.
                </h2>
                <p className="mt-3 text-sm text-stone-600 leading-relaxed">
                  Seeking <strong>BI, Data &amp; Systems Analyst</strong>{' '}
                  internships (MBA MIS, Expected Aug 2027) and select technical
                  builds via <strong>Sudd Studio</strong>.
                </p>
              </div>

              <div className="space-y-2.5 font-mono text-xs">
                <button
                  type="button"
                  onClick={handleCopy}
                  className="w-full py-2.5 px-3 rounded-[2px] bg-[#171513] hover:bg-[#2d2017] text-[#faf7f2] font-medium flex items-center justify-center gap-2 cursor-pointer transition-colors"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-300" />
                      <span>Email copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>{PROFILE.email}</span>
                    </>
                  )}
                </button>

                <a
                  href={`tel:${PROFILE.phone.replace(/[^0-9+]/g, '')}`}
                  className="w-full py-2 px-3 rounded-[2px] bg-[#fffdf9] border border-stone-300 hover:border-stone-800 text-stone-800 flex items-center justify-center gap-2 text-[11px] transition-colors"
                >
                  <Phone className="w-3 h-3 text-stone-500" />
                  <span>{PROFILE.phone}</span>
                </a>

                <div className="grid grid-cols-2 gap-2">
                  <a
                    href={PROFILE.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="py-2 rounded-[2px] bg-[#fffdf9] border border-stone-300 hover:border-stone-800 text-center text-stone-800 text-[11px] transition-colors"
                  >
                    LinkedIn ↗
                  </a>
                  <a
                    href={PROFILE.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="py-2 rounded-[2px] bg-[#fffdf9] border border-stone-300 hover:border-stone-800 text-center text-stone-800 text-[11px] transition-colors"
                  >
                    GitHub ↗
                  </a>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <TypewriterDispatch compact />
            </div>
          </div>

          <footer className="mt-9 pt-5 border-t border-stone-300/80 flex flex-wrap items-center justify-between gap-4 font-mono text-[11px] text-stone-500">
            <span>&copy; {new Date().getFullYear()} {PROFILE.name}</span>
            <span>Click any typewriter line above to dim the desk &amp; type</span>
          </footer>
        </motion.div>
      </div>
    </section>
  );
}
