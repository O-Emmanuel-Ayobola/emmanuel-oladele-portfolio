import { memo, useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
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
} from '../data/portfolio';
import type { StickyPopupData } from './StickyPopover';
import { TypewriterDispatch } from './TypewriterDispatch';
import { soundEngine } from '../utils/soundEngine';
import type { ZoneId } from './spatialConfig';

interface ZoneCommonProps {
  onNavigate: (zone: ZoneId) => void;
  onSelectProject: (project: Project) => void;
  onOpenSticky: (note: StickyPopupData) => void;
}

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

/* =============================================================================
   SHEET 01 — OVERVIEW (HOME)
   ============================================================================= */
export const HomeZoneCard = memo(function HomeZoneCard({
  onNavigate,
  onOpenSticky,
}: ZoneCommonProps) {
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
    <div className="paper-sheet w-full p-8 sm:p-12 lg:p-14 select-text">
      <span
        aria-hidden="true"
        className="washi-tape pointer-events-none absolute -top-3 left-12 w-24 h-5 -rotate-2 z-20"
      />
      <span
        aria-hidden="true"
        className="washi-tape pointer-events-none absolute -top-3 right-12 w-24 h-5 rotate-2 z-20"
      />

      {/* Top Letterhead Rule */}
      <div className="flex flex-wrap items-center justify-between gap-2 pb-5 border-b border-stone-300/80 font-mono text-[11px] text-stone-500">
        <span className="text-stone-800 font-medium">
          {PROFILE.title}
        </span>
        <span>Oakland, CA · Open to Internships</span>
      </div>

      {/* Editorial Asymmetric Main Body */}
      <div className="mt-9 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-8">
          <h1 className="font-display text-[2.65rem] sm:text-[3.5rem] font-normal tracking-[-0.03em] leading-[1.01] text-stone-950 m-0">
            Emmanuel Ayobola Oladele
          </h1>

          <p className="mt-6 text-[1.12rem] sm:text-[1.22rem] leading-[1.55] text-stone-700 max-w-[46ch]">
            {PROFILE.headlinePrefix}{' '}
            <span className="font-display italic text-stone-950 underline decoration-[#9a4a18]/60 underline-offset-4">
              {PROFILE.headlineSignalWord}
            </span>
          </p>

          {/* Progressive Disclosure Sticky-Note Triggers */}
          <div className="mt-8 flex flex-wrap items-center gap-2.5">
            <StickyTrigger
              tone="sage"
              label="Credentials at a glance"
              onClick={() =>
                onOpenSticky({
                  id: 'home-highlights',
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
              label="Internship availability"
              onClick={() =>
                onOpenSticky({
                  id: 'home-focus',
                  tone: 'yellow',
                  tag: 'MBA (MIS) · Lincoln University',
                  title: 'What I’m looking for',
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

            <StickyTrigger
              tone="sky"
              label="Core skill set"
              onClick={() =>
                onOpenSticky({
                  id: 'home-skills',
                  tone: 'sky',
                  tag: 'Skills',
                  title: 'Technical & Business Toolkit',
                  content: (
                    <div className="space-y-2.5">
                      {SKILL_GROUPS.map((g) => (
                        <div key={g.id}>
                          <div className="font-mono text-[10px] uppercase font-semibold opacity-75">
                            {g.label}
                          </div>
                          <p className="mt-0.5 text-xs m-0">
                            {g.items.join(' · ')}
                          </p>
                        </div>
                      ))}
                    </div>
                  ),
                })
              }
            />
          </div>
        </div>

        {/* Right Margin Column: Compact Editorial Index + Subtle Note */}
        <aside className="lg:col-span-4 lg:border-l lg:border-stone-200 lg:pl-7 space-y-5">
          <div className="space-y-2.5 font-mono text-[11px]">
            <div className="text-stone-400 uppercase">Current</div>
            <div className="text-stone-900 font-medium leading-snug">
              MBA Candidate (MIS)
              <br />
              <span className="text-stone-500 font-normal">
                Lincoln University · Aug 2027
              </span>
            </div>
            <div className="pt-2 text-stone-900 font-medium leading-snug">
              Digital Operations &amp; Tech Lead
              <br />
              <span className="text-stone-500 font-normal">
                Sudd Studio · 2024 – Present
              </span>
            </div>
            <div className="pt-2 text-stone-900 font-medium leading-snug">
              Previously Data Analyst
              <br />
              <span className="text-stone-500 font-normal">
                E.ON Next Energy · UK (2 yrs)
              </span>
            </div>
          </div>

          <div className="pt-4 border-t border-stone-200 font-hand text-[1.15rem] leading-snug text-stone-600">
            Click any <span className="font-mono text-xs text-stone-900">+</span>{' '}
            button to pop up a paper note, or scroll / use keys 1–5 to move
            across sheets.
          </div>
        </aside>
      </div>

      {/* Bottom Action & Contact Row */}
      <div className="mt-10 pt-5 border-t border-stone-300/80 flex flex-wrap items-center justify-between gap-4">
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

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => onNavigate('journey')}
            className="px-3.5 py-2 rounded-[2px] border border-stone-300 hover:border-stone-800 text-stone-800 font-mono text-[11px] cursor-pointer transition-colors bg-transparent"
          >
            Experience
          </button>
          <button
            type="button"
            onClick={() => onNavigate('work')}
            className="px-4 py-2 rounded-[2px] bg-[#171513] hover:bg-[#2d2017] text-[#faf7f2] font-mono text-[11px] font-medium flex items-center gap-1.5 cursor-pointer transition-colors"
          >
            <span>Selected Work</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
});

/* =============================================================================
   SHEET 02 — SELECTED WORK (EDITORIAL INDEX LIST — NO SYMMETRICAL SAAS BOXES)
   ============================================================================= */
export const WorkZoneCard = memo(function WorkZoneCard({
  onNavigate,
  onSelectProject,
  onOpenSticky,
}: ZoneCommonProps) {
  return (
    <div className="paper-sheet w-full p-7 sm:p-9 lg:p-10 select-text">
      <span
        aria-hidden="true"
        className="washi-tape pointer-events-none absolute -top-3 left-16 w-24 h-5 rotate-1 z-20"
      />

      <div className="flex flex-wrap items-baseline justify-between gap-2 pb-3.5 border-b border-stone-300/80">
        <div>
          <span className="font-mono text-[10.5px] text-stone-500 uppercase">
            02 · Selected Work
          </span>
          <h2 className="mt-0.5 font-display text-[1.75rem] text-stone-950 m-0 leading-tight">
            Case Studies &amp; Systems
          </h2>
        </div>
        <span className="font-mono text-[10.5px] text-stone-500">
          Each case study includes an interactive walkthrough
        </span>
      </div>

      {/* Editorial Publication-Style Ledger List */}
      <ol className="list-none m-0 p-0 divide-y divide-stone-200 mt-1">
        {PROJECTS.map((project, idx) => (
          <li
            key={project.id}
            className="py-3.5 grid grid-cols-1 md:grid-cols-12 gap-3 items-center"
          >
            <div className="md:col-span-2 font-mono text-[10.5px] text-stone-500">
              <div className="text-stone-900 font-semibold">{project.index}</div>
              <div>{project.period}</div>
            </div>

            <div className="md:col-span-7">
              <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-0.5">
                <h3 className="font-display text-[1.3rem] leading-tight text-stone-950 m-0">
                  {project.shortTitle}
                </h3>
                <span className="font-mono text-[10px] text-[#9a4a18]">
                  {project.domain}
                </span>
              </div>
              <p className="mt-1 text-[0.86rem] text-stone-600 leading-snug m-0 max-w-[56ch]">
                {project.summary}
              </p>
              <div className="mt-1.5 font-mono text-[10px] text-stone-500">
                {project.stack.join(' · ')}
              </div>
            </div>

            <div className="md:col-span-3 flex items-center md:justify-end gap-2">
              <button
                type="button"
                onClick={() =>
                  onOpenSticky({
                    id: `quick-${project.id}`,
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
                        <div className="font-mono text-[10.5px] pt-2 border-t border-black/10">
                          {project.stack.join(' · ')}
                        </div>
                      </div>
                    ),
                  })
                }
                className="px-2.5 py-2 rounded-[2px] border border-stone-300 hover:border-stone-800 bg-[#fffdf9] text-stone-700 font-mono text-[10.5px] inline-flex items-center gap-1 cursor-pointer transition-colors"
                title="Open quick summary note"
              >
                <StickyIcon className="w-3 h-3" />
                <span>Note</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  soundEngine.playStickyPop(true);
                  onSelectProject(project);
                }}
                className="px-3.5 py-2 rounded-[2px] bg-[#171513] hover:bg-[#2d2017] text-[#faf7f2] font-mono text-[10.5px] inline-flex items-center gap-1.5 cursor-pointer transition-colors"
              >
                <span>Read</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </li>
        ))}
      </ol>

      <div className="mt-5 pt-4 border-t border-stone-300/80 flex items-center justify-between font-mono text-xs">
        <button
          type="button"
          onClick={() => onNavigate('home')}
          className="text-stone-600 hover:text-stone-950 flex items-center gap-1.5 cursor-pointer bg-transparent border-0"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Overview</span>
        </button>

        <button
          type="button"
          onClick={() => onNavigate('journey')}
          className="text-stone-900 hover:text-[#9a4a18] flex items-center gap-1.5 cursor-pointer bg-transparent border-0 font-medium"
        >
          <span>Experience</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
});

/* =============================================================================
   SHEET 03 — EXPERIENCE (3 EXACT CV ROLES WITH ON-DEMAND STICKY ACHIEVEMENTS)
   ============================================================================= */
export const JourneyZoneCard = memo(function JourneyZoneCard({
  onNavigate,
  onOpenSticky,
}: ZoneCommonProps) {
  return (
    <div className="paper-sheet w-full p-7 sm:p-9 lg:p-10 select-text">
      <span
        aria-hidden="true"
        className="washi-tape pointer-events-none absolute -top-3 left-1/4 w-24 h-5 -rotate-1 z-20"
      />

      <div className="flex flex-wrap items-baseline justify-between gap-2 pb-3.5 border-b border-stone-300/80">
        <div>
          <span className="font-mono text-[10.5px] text-stone-500 uppercase">
            03 · Experience
          </span>
          <h2 className="mt-0.5 font-display text-[1.75rem] text-stone-950 m-0 leading-tight">
            Work History
          </h2>
        </div>
        <span className="font-mono text-[10.5px] text-stone-500">
          Select any role to read full responsibilities
        </span>
      </div>

      <ol className="list-none m-0 p-0 divide-y divide-stone-200 mt-2">
        {EXPERIENCE.map((item, idx) => (
          <li key={item.id} className="py-4">
            <button
              type="button"
              onClick={() =>
                onOpenSticky({
                  id: item.id,
                  tone: idx === 0 ? 'yellow' : idx === 1 ? 'sage' : 'sky',
                  tag: `${item.period} · ${item.location}`,
                  title: `${item.role} — ${item.company}`,
                  content: (
                    <ul className="m-0 pl-4 space-y-2 text-[0.86rem]">
                      {item.bullets.map((b) => (
                        <li key={b}>{b}</li>
                      ))}
                    </ul>
                  ),
                })
              }
              className="group w-full text-left grid grid-cols-1 md:grid-cols-12 gap-4 items-start bg-transparent border-0 p-0 cursor-pointer"
            >
              <div className="md:col-span-3 font-mono text-[11px] text-stone-500 tabular-nums">
                <div className="text-stone-900 font-medium">{item.period}</div>
                <div className="mt-0.5">{item.location}</div>
              </div>

              <div className="md:col-span-7">
                <h3 className="font-display text-[1.5rem] leading-tight text-stone-950 group-hover:text-[#9a4a18] transition-colors m-0">
                  {item.role}
                </h3>
                <div className="mt-1 text-sm font-medium text-stone-700">
                  {item.company}
                </div>
                <p className="mt-2 text-sm text-stone-600 leading-relaxed m-0">
                  {item.summary}
                </p>
              </div>

              <div className="md:col-span-2 flex md:justify-end">
                <span className="inline-flex items-center gap-1 px-3 py-1.5 rounded-[2px] border border-stone-300 group-hover:border-stone-800 bg-[#fffdf9] font-mono text-[10.5px] text-stone-700">
                  <span>Bullets</span>
                  <Plus className="w-3 h-3" />
                </span>
              </div>
            </button>
          </li>
        ))}
      </ol>

      <div className="mt-4 pt-4 border-t border-stone-300/80 flex items-center justify-between font-mono text-xs">
        <button
          type="button"
          onClick={() => onNavigate('work')}
          className="text-stone-600 hover:text-stone-950 flex items-center gap-1.5 cursor-pointer bg-transparent border-0"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Selected Work</span>
        </button>
        <button
          type="button"
          onClick={() => onNavigate('about')}
          className="text-stone-900 hover:text-[#9a4a18] flex items-center gap-1.5 cursor-pointer bg-transparent border-0 font-medium"
        >
          <span>About &amp; Skills</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
});

/* =============================================================================
   SHEET 04 — ABOUT, EDUCATION & 4 SKILL PILLARS
   ============================================================================= */
export const AboutZoneCard = memo(function AboutZoneCard({
  onNavigate,
  onOpenSticky,
}: ZoneCommonProps) {
  const [portraitReady, setPortraitReady] = useState(false);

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

  return (
    <div className="paper-sheet w-full p-7 sm:p-9 lg:p-10 select-text">
      <span
        aria-hidden="true"
        className="washi-tape pointer-events-none absolute -top-3 right-16 w-24 h-5 rotate-2 z-20"
      />

      <div className="flex flex-wrap items-baseline justify-between gap-2 pb-3.5 border-b border-stone-300/80">
        <div>
          <span className="font-mono text-[10.5px] text-stone-500 uppercase">
            04 · About &amp; Skills
          </span>
          <h2 className="mt-0.5 font-display text-[1.75rem] text-stone-950 m-0 leading-tight">
            Background &amp; Capabilities
          </h2>
        </div>
        <StickyTrigger
          tone="yellow"
          label="Full Education & Certs"
          onClick={() =>
            onOpenSticky({
              id: 'about-edu',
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
                      <div className="font-semibold text-sm">{edu.degree}</div>
                      <div className="font-mono text-[10.5px] opacity-75">
                        {edu.institution} · {edu.period}
                      </div>
                      <p className="mt-1 text-xs opacity-85 m-0">{edu.detail}</p>
                    </div>
                  ))}
                </div>
              ),
            })
          }
        />
      </div>

      <div className="mt-5 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-4 space-y-4">
          {portraitReady ? (
            <div className="bg-[#fffdf9] p-2.5 pb-4 rounded-[2px] border border-stone-200">
              <div className="aspect-square overflow-hidden rounded-[1px]">
                <img
                  src={PROFILE.portraitImage}
                  alt={PROFILE.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <p className="mt-2.5 text-center font-hand text-lg text-stone-700 m-0">
                Emmanuel A. Oladele
              </p>
            </div>
          ) : (
            <div className="p-4 rounded-[2px] border border-stone-200 bg-[#f2ede4] space-y-2.5">
              <div className="font-mono text-[10px] text-stone-500 uppercase">
                Profile
              </div>
              <p className="text-[0.84rem] text-stone-700 leading-relaxed m-0">
                {PROFILE.summary}
              </p>
              <div className="pt-2.5 border-t border-stone-300/70 font-mono text-[10.5px] text-stone-600 flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-[#9a4a18]" />
                <span>Oakland, California</span>
              </div>
            </div>
          )}
        </div>

        {/* 4 Clean Skill Pillars directly from CV */}
        <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          {SKILL_GROUPS.map((group) => (
            <div
              key={group.id}
              className="p-3.5 rounded-[2px] border border-stone-200 bg-[#fffdf9]"
            >
              <h3 className="font-display text-[1.05rem] text-stone-950 m-0 leading-snug">
                {group.label}
              </h3>
              <p className="mt-1 text-[11.5px] text-stone-500 leading-snug m-0">
                {group.shortDesc}
              </p>
              <div className="mt-2.5 pt-2 border-t border-stone-100 flex flex-wrap gap-1">
                {group.items.map((skill) => (
                  <span
                    key={skill}
                    className="font-mono text-[9.5px] px-1.5 py-0.5 rounded-[2px] bg-[#f2ede4] text-stone-800"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-5 pt-3.5 border-t border-stone-300/80 flex items-center justify-between font-mono text-xs">
        <button
          type="button"
          onClick={() => onNavigate('journey')}
          className="text-stone-600 hover:text-stone-950 flex items-center gap-1.5 cursor-pointer bg-transparent border-0"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Experience</span>
        </button>
        <button
          type="button"
          onClick={() => onNavigate('contact')}
          className="px-4 py-2 rounded-[2px] bg-[#171513] hover:bg-[#2d2017] text-[#faf7f2] font-mono text-xs flex items-center gap-1.5 cursor-pointer"
        >
          <span>Contact</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
});

/* =============================================================================
   SHEET 05 — CONTACT & MECHANICAL TYPEWRITER NOTE
   ============================================================================= */
export const ContactZoneCard = memo(function ContactZoneCard({
  onNavigate,
}: ZoneCommonProps) {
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
    <div className="paper-sheet w-full p-8 sm:p-11 lg:p-12 select-text">
      <span
        aria-hidden="true"
        className="washi-tape pointer-events-none absolute -top-3 left-16 w-24 h-5 -rotate-2 z-20"
      />
      <span
        aria-hidden="true"
        className="washi-tape pointer-events-none absolute -top-3 right-16 w-24 h-5 rotate-2 z-20"
      />

      <div className="flex flex-wrap items-baseline justify-between gap-2 pb-4 border-b border-stone-300/80 font-mono text-[11px] text-stone-500">
        <span className="text-stone-900 uppercase font-medium">
          05 · Contact
        </span>
        <span>Oakland, CA · Pacific Time</span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-9 mt-8 items-start">
        <div className="lg:col-span-5 space-y-5">
          <div>
            <h2 className="font-display text-4xl text-stone-950 leading-[1.06] m-0">
              Get in touch.
            </h2>
            <p className="mt-3 text-sm text-stone-600 leading-relaxed">
              Open to <strong>BI, Data &amp; Systems Analyst</strong>{' '}
              internships (Lincoln University MBA MIS, Expected Aug 2027) and
              selected client builds through <strong>Sudd Studio</strong>.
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

      <div className="mt-7 pt-4 border-t border-stone-300/80 flex items-center justify-between font-mono text-[11px]">
        <button
          type="button"
          onClick={() => onNavigate('about')}
          className="text-stone-600 hover:text-stone-950 flex items-center gap-1.5 cursor-pointer bg-transparent border-0"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>About &amp; Skills</span>
        </button>
        <span className="text-stone-500">
          &copy; {new Date().getFullYear()} {PROFILE.name}
        </span>
      </div>
    </div>
  );
});
