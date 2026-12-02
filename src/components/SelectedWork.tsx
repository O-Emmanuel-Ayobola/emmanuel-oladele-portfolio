import { useRef } from 'react';
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'motion/react';
import { ArrowUpRight, Paperclip, X } from 'lucide-react';
import {
  PROJECTS,
  SKILL_GROUPS,
  type Project,
  type SkillCategoryId,
} from '../data/portfolio';
import { SectionHeader } from './SectionHeader';
import { ProjectVisualFrame } from './ProjectVisuals';

interface SelectedWorkProps {
  activeSkillCategory: SkillCategoryId | null;
  onClearSkillFilter: () => void;
  onSelectProject: (project: Project) => void;
  deskTidy: boolean;
}

const CARD_TILTS = [-0.75, 0.65, -0.55, 0.5];
const HAND_NOTES = [
  'Enterprise BI & SQL impact →',
  'WEKA ML & Tableau sentiment →',
  '25+ local-first WASM tools →',
  '3NF SQL & UAT capstone →',
];

interface ParallaxWorkCardProps {
  project: Project;
  idx: number;
  isHighlighted: boolean;
  deskTidy: boolean;
  onSelectProject: (project: Project) => void;
}

function ParallaxWorkCard({
  project,
  idx,
  isHighlighted,
  deskTidy,
  onSelectProject,
}: ParallaxWorkCardProps) {
  const cardRef = useRef<HTMLLIElement | null>(null);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ['start end', 'end start'],
  });

  const smooth = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 26,
    restDelta: 0.001,
  });

  // Multi-plane parallax within each physical pinned card
  const cardScale = useTransform(smooth, [0, 0.45, 1], [0.965, 1, 0.985]);
  const cardY = useTransform(smooth, [0, 1], [26, -26]);
  const printoutY = useTransform(smooth, [0, 1], [20, -20]);
  const fastenerY = useTransform(smooth, [0, 1], [-6, 6]);

  const restTilt =
    deskTidy || prefersReduced ? 0 : CARD_TILTS[idx % CARD_TILTS.length];
  const fastenerType =
    idx === 1 ? 'clip' : idx === 0 ? 'corners' : 'center-tape';

  return (
    <motion.li
      ref={cardRef}
      style={{
        opacity: isHighlighted ? 1 : 0.38,
        y: prefersReduced ? 0 : cardY,
        scale: prefersReduced ? 1 : cardScale,
        willChange: 'transform',
      }}
      className="relative transition-opacity duration-300"
    >
      <motion.div
        initial={
          prefersReduced ? false : { opacity: 0, rotate: restTilt * 1.5 }
        }
        whileInView={{ opacity: 1, rotate: restTilt }}
        animate={{ rotate: restTilt }}
        viewport={{ once: true, amount: 0.2 }}
        whileHover={
          prefersReduced
            ? undefined
            : {
                y: -4,
                rotate: 0,
                transition: { type: 'spring', stiffness: 340, damping: 26 },
              }
        }
        transition={{
          duration: 0.52,
          delay: idx * 0.06,
          ease: [0.22, 1, 0.36, 1],
        }}
        className="relative"
      >
        {/* Foreground Fasteners with Subtle Independent Parallax */}
        {fastenerType === 'corners' && (
          <>
            <motion.span
              aria-hidden="true"
              style={prefersReduced ? undefined : { y: fastenerY }}
              className="washi-tape pointer-events-none absolute -top-2.5 left-5 z-20 w-16 h-5 -rotate-6"
            />
            <motion.span
              aria-hidden="true"
              style={prefersReduced ? undefined : { y: fastenerY }}
              className="washi-tape pointer-events-none absolute -top-2.5 right-6 z-20 w-14 h-5 rotate-6"
            />
          </>
        )}

        {fastenerType === 'clip' && (
          <motion.span
            aria-hidden="true"
            style={{
              y: prefersReduced ? 0 : fastenerY,
              backgroundColor: 'var(--color-bg)',
              borderColor: 'var(--color-rule-strong)',
              color: 'var(--color-muted)',
              boxShadow: '0 4px 10px -2px var(--color-shadow)',
            }}
            className="pointer-events-none absolute -top-3.5 right-10 z-20 inline-flex items-center justify-center w-8 h-8 rounded-full border"
          >
            <Paperclip className="w-4 h-4 -rotate-12" />
          </motion.span>
        )}

        {fastenerType === 'center-tape' && (
          <motion.span
            aria-hidden="true"
            style={prefersReduced ? undefined : { y: fastenerY }}
            className="washi-tape pointer-events-none absolute -top-2.5 left-1/2 -translate-x-1/2 z-20 w-20 h-5 rotate-1"
          />
        )}

        <button
          type="button"
          onClick={() => onSelectProject(project)}
          className="group relative w-full text-left p-5 sm:p-7 md:p-8 rounded-[3px] border cursor-pointer transition-shadow duration-300 grid grid-cols-12 gap-y-6 lg:gap-x-8 items-center"
          style={{
            backgroundColor: 'var(--color-bg-elevated)',
            borderColor: 'var(--color-paper-border)',
            boxShadow:
              '0 2px 5px rgba(42,34,22,0.05), 0 12px 28px -12px var(--color-shadow)',
          }}
        >
          {/* Left 7 Cols: Dossier Typography & Metadata */}
          <div className="col-span-12 lg:col-span-7 flex flex-col justify-between gap-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-3">
                <span
                  className="font-mono-label px-2 py-0.5 rounded-[2px] border tabular-nums"
                  style={{
                    borderColor: 'var(--color-rule)',
                    backgroundColor: 'var(--color-bg-soft)',
                    color: 'var(--color-text)',
                  }}
                >
                  {project.index}
                </span>
                <span
                  className="font-mono-label text-[0.7rem]"
                  style={{ color: 'var(--color-muted)' }}
                >
                  {project.role} · {project.period}
                </span>
              </div>

              <span
                className="font-hand text-[1.1rem] hidden sm:inline"
                style={{ color: 'var(--color-green)' }}
              >
                {HAND_NOTES[idx % HAND_NOTES.length]}
              </span>
            </div>

            <div>
              <div className="flex items-baseline gap-2.5">
                <h3
                  className="project-display"
                  style={{ color: 'var(--color-text)' }}
                >
                  {project.title}
                </h3>
                <ArrowUpRight
                  className="w-5 h-5 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  style={{ color: 'var(--color-blue)' }}
                  aria-hidden="true"
                />
              </div>

              <p
                className="mt-2.5 max-w-[54ch] text-[0.98rem] leading-relaxed"
                style={{ color: 'var(--color-muted)' }}
              >
                {project.summary}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2 pt-1">
              <span
                className="font-mono-label text-[0.68rem] px-2.5 py-0.5 rounded-[2px]"
                style={{
                  backgroundColor: 'var(--color-green-soft)',
                  color: 'var(--color-green)',
                }}
              >
                {project.outcomes[0].value} · {project.outcomes[0].label}
              </span>
              {project.stack.slice(0, 3).map((tech) => (
                <span
                  key={tech}
                  className="font-mono-label text-[0.68rem] px-2 py-0.5 rounded-[2px] border"
                  style={{
                    borderColor: 'var(--color-rule)',
                    backgroundColor: 'var(--color-bg-soft)',
                    color: 'var(--color-muted)',
                  }}
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {/* Right 5 Cols: Counter-Parallax Framed Visual Printout */}
          <div className="col-span-12 lg:col-span-5">
            <div
              className="p-2 rounded-[2px] border overflow-hidden transition-transform duration-300 group-hover:scale-[1.015]"
              style={{
                backgroundColor: 'var(--color-bg)',
                borderColor: 'var(--color-rule)',
              }}
            >
              <motion.div
                style={
                  prefersReduced
                    ? undefined
                    : { y: printoutY, willChange: 'transform' }
                }
                className="h-[210px] sm:h-[225px]"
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
        </button>
      </motion.div>
    </motion.li>
  );
}

export function SelectedWork({
  activeSkillCategory,
  onClearSkillFilter,
  onSelectProject,
  deskTidy,
}: SelectedWorkProps) {
  const activeFilterLabel = activeSkillCategory
    ? SKILL_GROUPS.find((g) => g.id === activeSkillCategory)?.label
    : null;

  return (
    <section
      id="work"
      aria-labelledby="work-heading"
      className="py-16 md:py-24 border-b"
      style={{ borderColor: 'var(--color-rule)' }}
    >
      <div className="paper-inner">
        <SectionHeader index="01" label="Selected Work" />

        <div className="flex flex-wrap items-end justify-between gap-4 mb-10 md:mb-12">
          <div>
            <h2 id="work-heading" className="section-display">
              Selected Work
            </h2>
            <p
              className="mt-2 font-hand text-[1.3rem]"
              style={{ color: 'var(--color-muted)' }}
            >
              Pinned dossiers — click any card to unfold the full interactive
              case study.
            </p>
          </div>

          {activeFilterLabel && (
            <button
              type="button"
              onClick={onClearSkillFilter}
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-[2px] border font-mono-label cursor-pointer"
              style={{
                borderColor: 'var(--color-blue)',
                backgroundColor: 'var(--color-blue-soft)',
                color: 'var(--color-blue)',
              }}
            >
              <span>Filtered by: {activeFilterLabel}</span>
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>

        <ol
          className="list-none m-0 p-0 space-y-10 md:space-y-12"
          aria-label="Selected projects"
        >
          {PROJECTS.map((project, idx) => (
            <ParallaxWorkCard
              key={project.id}
              project={project}
              idx={idx}
              isHighlighted={
                !activeSkillCategory ||
                project.categories.includes(activeSkillCategory)
              }
              deskTidy={deskTidy}
              onSelectProject={onSelectProject}
            />
          ))}
        </ol>
      </div>
    </section>
  );
}
