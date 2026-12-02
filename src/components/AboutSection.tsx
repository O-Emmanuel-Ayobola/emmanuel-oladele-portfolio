import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ArrowUpRight, ChevronDown, MapPin } from 'lucide-react';
import {
  EDUCATION,
  EXPERIENCE,
  PROFILE,
  SKILL_GROUPS,
  type SkillCategoryId,
} from '../data/portfolio';
import { SectionHeader } from './SectionHeader';
import { StickyNote } from './StickyNote';
import { ParallaxLayer } from './ParallaxLayer';

interface AboutSectionProps {
  activeSkillCategory: SkillCategoryId | null;
  onSelectSkillCategory: (category: SkillCategoryId | null) => void;
  deskTidy: boolean;
  resetKey: number;
}

const PULLQUOTE_WORDS =
  '“Clean code means nothing if the underlying data is noisy. And actionable data is useless if the interface makes it unreadable.”'.split(
    ' '
  );

export function AboutSection({
  activeSkillCategory,
  onSelectSkillCategory,
  deskTidy,
  resetKey,
}: AboutSectionProps) {
  const prefersReduced = useReducedMotion();
  const [portraitReady, setPortraitReady] = useState(false);
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({});

  useEffect(() => {
    let active = true;
    const img = new Image();
    img.onload = () => {
      if (active && img.naturalWidth > 0) setPortraitReady(true);
    };
    img.src = PROFILE.portraitImage;
    return () => {
      active = false;
    };
  }, []);

  const toggleExp = (id: string) => {
    setExpandedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="py-16 md:py-24 border-b"
      style={{ borderColor: 'var(--color-rule)' }}
    >
      <div className="paper-inner">
        <SectionHeader index="02" label="About" />

        <div className="grid grid-cols-12 gap-y-12 md:gap-x-10 items-start">
          {/* Left Sticky Column: Taped Identity Dossier Card + Draggable Sky Sticky Note */}
          <div className="col-span-12 md:col-span-4 md:sticky md:top-24 space-y-7">
            <h2 id="about-heading" className="section-display">
              About
            </h2>

            {portraitReady ? (
              <figure className="relative max-w-[290px]">
                <span
                  aria-hidden="true"
                  className="washi-tape pointer-events-none absolute -top-2.5 left-1/2 -translate-x-1/2 z-10 w-16 h-5 -rotate-2"
                />
                <div
                  className="p-2.5 pb-7 rounded-[2px] border"
                  style={{
                    borderColor: 'var(--color-paper-border)',
                    backgroundColor: 'var(--color-bg-elevated)',
                    boxShadow: 'var(--note-shadow)',
                  }}
                >
                  <div className="aspect-4/5 overflow-hidden">
                    <img
                      src={PROFILE.portraitImage}
                      alt={`Portrait of ${PROFILE.shortName}`}
                      className="w-full h-full object-cover block"
                      loading="lazy"
                    />
                  </div>
                  <figcaption
                    className="mt-3 text-center font-hand text-[1.15rem]"
                    style={{ color: 'var(--color-muted)' }}
                  >
                    Emmanuel — Oakland, CA
                  </figcaption>
                </div>
              </figure>
            ) : (
              /* Taped Tactile Identity Polaroid / Dossier Card */
              <div
                className="relative max-w-[300px] p-5 rounded-[2px] border space-y-5"
                style={{
                  borderColor: 'var(--color-paper-border)',
                  backgroundColor: 'var(--color-bg-elevated)',
                  boxShadow:
                    '0 2px 5px rgba(42,34,22,0.05), 0 12px 24px -10px var(--color-shadow)',
                }}
              >
                <span
                  aria-hidden="true"
                  className="washi-tape pointer-events-none absolute -top-2.5 left-1/2 -translate-x-1/2 w-16 h-5 rotate-1"
                />

                <div className="flex items-center justify-between pt-1">
                  <span
                    className="inline-flex items-center justify-center w-11 h-11 rounded-[2px] border font-display text-lg"
                    style={{
                      borderColor: 'var(--color-rule-strong)',
                      backgroundColor: 'var(--color-bg-soft)',
                      color: 'var(--color-text)',
                    }}
                  >
                    EO
                  </span>
                  <span
                    className="font-mono-label text-[0.68rem]"
                    style={{ color: 'var(--color-green)' }}
                  >
                    ACTIVE · 2026
                  </span>
                </div>

                <div
                  className="pt-4 border-t space-y-1.5 font-mono-label"
                  style={{ borderColor: 'var(--color-rule)' }}
                >
                  <div
                    className="flex items-center gap-1.5"
                    style={{ color: 'var(--color-text)' }}
                  >
                    <MapPin
                      className="w-3.5 h-3.5"
                      style={{ color: 'var(--color-blue)' }}
                    />
                    <span>{PROFILE.location}</span>
                  </div>
                  <div
                    className="text-[0.68rem]"
                    style={{ color: 'var(--color-subtle)' }}
                  >
                    {PROFILE.coordinates}
                  </div>
                </div>

                <div
                  className="pt-4 border-t space-y-3"
                  style={{ borderColor: 'var(--color-rule)' }}
                >
                  <span
                    className="block font-mono-label text-[0.66rem] uppercase"
                    style={{ color: 'var(--color-subtle)' }}
                  >
                    Education &amp; Credentials
                  </span>
                  {EDUCATION.map((edu) => (
                    <div key={edu.degree} className="space-y-0.5">
                      <div
                        className="text-[0.84rem] font-medium leading-snug"
                        style={{ color: 'var(--color-text)' }}
                      >
                        {edu.degree}
                      </div>
                      <div
                        className="font-mono-label text-[0.66rem]"
                        style={{ color: 'var(--color-muted)' }}
                      >
                        {edu.institution} · {edu.period}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Draggable Sky-Blue Philosophy Sticky Note with Foreground Parallax */}
            <ParallaxLayer yRange={[34, -42]} rotateRange={[-2, 1.4]}>
              <StickyNote
                tone="sky"
                rotation={-1.8}
                fastener="pin"
                tag="How I Work"
                title="Systems first, always."
                deskTidy={deskTidy}
                resetKey={resetKey}
                className="max-w-[300px]"
              >
                <p className="m-0">
                  Understand the data model and business bottleneck{' '}
                  <strong>before</strong> writing a single line of UI code.
                </p>
              </StickyNote>
            </ParallaxLayer>
          </div>

          {/* Right Column: Narrative, Pull-Quote, Interactive Stack Matrix, Experience */}
          <div className="col-span-12 md:col-span-8">
            <div className="space-y-5 max-w-[62ch]">
              <p className="leading-relaxed">
                I am <strong>Emmanuel Ayobola Oladele</strong>, a Business
                Intelligence, Data &amp; Systems Analyst, and MBA Candidate in
                Management Information Systems at Lincoln University (Oakland,
                CA · Expected August 2027), with a First-Class Honours BSc in IT
                &amp; Business Information Systems from Middlesex University and
                AWS Certified Cloud Practitioner certification.
              </p>
              <p className="leading-relaxed">
                I bridge technical architecture and business strategy—translating
                complex operational datasets into actionable Tableau &amp; SAP BI
                intelligence, executing large-scale CRM migrations, and shipping
                data-driven web platforms through <strong>Sudd Studio</strong>.
              </p>
            </div>

            {/* Word-by-Word Scroll-Revealed Editorial Pull-Quote with Subtle Spatial Drift */}
            <ParallaxLayer yRange={[18, -18]} xRange={[-14, 10]}>
              <blockquote
                className="my-10 md:my-14 pl-5 md:pl-7 border-l-2 font-display text-[clamp(1.4rem,2.6vw,2.25rem)] leading-[1.18] tracking-[-0.025em] max-w-[27ch]"
                style={{
                  borderColor: 'var(--color-green)',
                  color: 'var(--color-text)',
                  fontVariationSettings: '"opsz" 72, "wght" 400',
                }}
              >
                {PULLQUOTE_WORDS.map((word, idx) => (
                  <motion.span
                    key={`${word}-${idx}`}
                    initial={prefersReduced ? false : { opacity: 0.14, y: 6 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.6 }}
                    transition={{
                      duration: 0.45,
                      delay: Math.min(idx * 0.026, 0.5),
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="inline-block mr-[0.25em]"
                  >
                    {word}
                  </motion.span>
                ))}
              </blockquote>
            </ParallaxLayer>

            <p className="max-w-[62ch] leading-relaxed">
              I am currently open to{' '}
              <span className="marker-highlight font-medium">
                {PROFILE.roleAvailability}
              </span>{' '}
              roles where I can bridge analytical rigor, business intelligence,
              and modern web engineering.
            </p>

            {/* Interactive Capabilities & Systems Stack Matrix */}
            <div
              className="mt-14 pt-10 border-t"
              style={{ borderColor: 'var(--color-rule)' }}
              aria-labelledby="skills-label"
            >
              <div className="flex flex-wrap items-baseline justify-between gap-3 mb-6">
                <span
                  id="skills-label"
                  className="font-mono-label uppercase"
                  style={{ color: 'var(--color-muted)' }}
                >
                  Capabilities &amp; Stack
                </span>
                <span
                  className="font-hand text-[1.15rem]"
                  style={{ color: 'var(--color-muted)' }}
                >
                  click any card to highlight matching work ↑
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {SKILL_GROUPS.map((group) => {
                  const isSelected = activeSkillCategory === group.id;
                  return (
                    <button
                      key={group.id}
                      type="button"
                      onClick={() =>
                        onSelectSkillCategory(isSelected ? null : group.id)
                      }
                      aria-pressed={isSelected}
                      className="text-left p-5 rounded-[2px] border transition-all duration-200 flex flex-col justify-between gap-4 cursor-pointer"
                      style={{
                        borderColor: isSelected
                          ? 'var(--color-blue)'
                          : 'var(--color-paper-border)',
                        backgroundColor: isSelected
                          ? 'var(--color-blue-soft)'
                          : 'var(--color-bg-elevated)',
                      }}
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2">
                          <span
                            className="font-display text-[1.18rem] tracking-[-0.015em]"
                            style={{
                              color: isSelected
                                ? 'var(--color-blue)'
                                : 'var(--color-text)',
                            }}
                          >
                            {group.label}
                          </span>
                          <span
                            className="font-mono-label text-[0.65rem] whitespace-nowrap shrink-0"
                            style={{
                              color: isSelected
                                ? 'var(--color-blue)'
                                : 'var(--color-subtle)',
                            }}
                          >
                            {isSelected
                              ? 'ACTIVE'
                              : `${group.items.length} TOOLS`}
                          </span>
                        </div>
                        <p
                          className="mt-2 text-[0.83rem] leading-snug"
                          style={{ color: 'var(--color-muted)' }}
                        >
                          {group.shortDesc}
                        </p>
                      </div>

                      <div className="flex flex-wrap gap-1.5">
                        {group.items.map((item) => (
                          <span
                            key={item}
                            className="font-mono-label text-[0.66rem] px-2 py-0.5 rounded-[2px] border"
                            style={{
                              borderColor: 'var(--color-rule)',
                              backgroundColor: 'var(--color-bg-soft)',
                              color: 'var(--color-text)',
                            }}
                          >
                            {item}
                          </span>
                        ))}
                      </div>
                    </button>
                  );
                })}
              </div>

              {activeSkillCategory && (
                <div className="mt-4 flex items-center justify-between">
                  <a
                    href="#work"
                    className="editorial-link font-mono-label text-[0.72rem]"
                  >
                    <span>Jump to highlighted projects</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                  <button
                    type="button"
                    onClick={() => onSelectSkillCategory(null)}
                    className="font-mono-label text-[0.72rem] cursor-pointer bg-transparent border-0"
                    style={{ color: 'var(--color-muted)' }}
                  >
                    Clear filter
                  </button>
                </div>
              )}
            </div>

            {/* Editorial Experience Timeline */}
            <div
              className="mt-14 pt-10 border-t"
              style={{ borderColor: 'var(--color-rule)' }}
              aria-labelledby="experience-label"
            >
              <span
                id="experience-label"
                className="font-mono-label uppercase block mb-6"
                style={{ color: 'var(--color-muted)' }}
              >
                Experience
              </span>

              <ol
                className="list-none m-0 p-0 border-t"
                style={{ borderColor: 'var(--color-rule)' }}
                aria-label="Professional experience history"
              >
                {EXPERIENCE.map((exp) => {
                  const isExpanded =
                    !exp.expandable || Boolean(expandedIds[exp.id]);
                  const matchesSkill =
                    !activeSkillCategory ||
                    exp.categories.includes(activeSkillCategory);

                  return (
                    <li
                      key={exp.id}
                      className="py-7 md:py-8 border-b grid grid-cols-1 md:grid-cols-12 gap-y-3 md:gap-x-6 transition-opacity duration-300"
                      style={{
                        borderColor: 'var(--color-rule)',
                        opacity: matchesSkill ? 1 : 0.35,
                      }}
                    >
                      <div className="md:col-span-4 font-mono-label space-y-1">
                        <div
                          className="tabular-nums"
                          style={{ color: 'var(--color-text)' }}
                        >
                          {exp.period}
                        </div>
                        <div style={{ color: 'var(--color-muted)' }}>
                          {exp.location}
                        </div>
                      </div>

                      <div className="md:col-span-8">
                        <h3
                          className="font-display text-[clamp(1.25rem,2vw,1.65rem)] leading-tight tracking-[-0.02em]"
                          style={{ color: 'var(--color-text)' }}
                        >
                          {exp.role}
                        </h3>
                        <p
                          className="mt-1 font-medium text-[0.96rem]"
                          style={{ color: 'var(--color-text)' }}
                        >
                          {exp.company}
                        </p>
                        <p
                          className="mt-2 font-mono-label text-[0.71rem]"
                          style={{ color: 'var(--color-muted)' }}
                        >
                          Scope: {exp.scope}
                        </p>

                        {exp.expandable && (
                          <button
                            type="button"
                            onClick={() => toggleExp(exp.id)}
                            aria-expanded={isExpanded}
                            aria-controls={`${exp.id}-summary`}
                            className="mt-3 inline-flex items-center gap-1.5 font-mono-label cursor-pointer bg-transparent border-0 p-0"
                            style={{ color: 'var(--color-blue)' }}
                          >
                            <span>{isExpanded ? 'Read less' : 'Read more'}</span>
                            <ChevronDown
                              className="w-3.5 h-3.5 transition-transform duration-200"
                              style={{
                                transform: isExpanded
                                  ? 'rotate(180deg)'
                                  : 'rotate(0deg)',
                              }}
                            />
                          </button>
                        )}

                        <AnimatePresence initial={false}>
                          {isExpanded && (
                            <motion.div
                              id={`${exp.id}-summary`}
                              initial={
                                prefersReduced
                                  ? false
                                  : { height: 0, opacity: 0 }
                              }
                              animate={{ height: 'auto', opacity: 1 }}
                              exit={
                                prefersReduced
                                  ? { opacity: 0 }
                                  : { height: 0, opacity: 0 }
                              }
                              transition={{
                                duration: 0.3,
                                ease: [0.22, 1, 0.36, 1],
                              }}
                              className="overflow-hidden"
                            >
                              <p
                                className="mt-3.5 text-[0.96rem] leading-relaxed max-w-[60ch]"
                                style={{ color: 'var(--color-muted)' }}
                              >
                                {exp.summary}
                              </p>
                              {exp.bullets.length > 0 && (
                                <ul
                                  className="mt-3 pl-4 space-y-1.5 text-[0.88rem] leading-relaxed max-w-[60ch]"
                                  style={{ color: 'var(--color-muted)' }}
                                >
                                  {exp.bullets.map((b, bIdx) => (
                                    <li key={bIdx}>{b}</li>
                                  ))}
                                </ul>
                              )}
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    </li>
                  );
                })}
              </ol>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
