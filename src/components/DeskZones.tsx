import { memo, useEffect, useState } from 'react';
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  ArrowUpRight,
  Check,
  Copy,
  MapPin,
  Phone,
  Plus,
  Sparkles,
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
  type ProjectId,
} from '../data/portfolio';
import { ProjectVisualFrame } from './ProjectVisuals';
import type { StickyPopupData } from './StickyPopover';
import { TypewriterDispatch } from './TypewriterDispatch';
import { soundEngine } from '../utils/soundEngine';
import type { ZoneId } from './spatialConfig';

interface ZoneCommonProps {
  onNavigate: (zone: ZoneId) => void;
  onSelectProject: (project: Project) => void;
  onOpenSticky: (note: StickyPopupData) => void;
}

/** Zero-CPU decorative SVG signal curve (replaces heavy 60fps canvas inside Home) */
function StaticSignalSketch() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 420 260"
      fill="none"
      className="w-full h-full opacity-55"
    >
      <path
        d="M20 210 L65 140 L110 195 L155 95 L200 155 L250 112 L300 98 L350 82 L400 72"
        stroke="rgba(21, 128, 61, 0.28)"
        strokeWidth="1.5"
      />
      {[
        [20, 210],
        [65, 140],
        [110, 195],
        [155, 95],
        [200, 155],
        [250, 112],
        [300, 98],
        [350, 82],
        [400, 72],
      ].map(([cx, cy], idx) => (
        <circle
          key={idx}
          cx={cx}
          cy={cy}
          r={idx >= 5 ? 3.5 : 2.5}
          fill={idx >= 5 ? 'rgba(21,128,61,0.55)' : 'rgba(75,85,99,0.35)'}
        />
      ))}
    </svg>
  );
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
      ? '#fef09a'
      : tone === 'sage'
      ? '#d4f0da'
      : tone === 'sky'
      ? '#d7e8ff'
      : '#fedfd1';

  return (
    <button
      type="button"
      onClick={onClick}
      className="group inline-flex items-center gap-2 px-3.5 py-2 rounded-[2px] border border-stone-300 hover:border-stone-800 bg-white hover:-translate-y-0.5 transition-all duration-200 font-mono text-[11px] font-medium text-stone-800 cursor-pointer shadow-xs"
    >
      <span
        className="w-2.5 h-2.5 rounded-[1px] border border-black/15 shrink-0"
        style={{ backgroundColor: swatch }}
      />
      <span>{label}</span>
      <Plus className="w-3 h-3 text-stone-500 transition-transform duration-200 group-hover:rotate-90 group-hover:text-stone-900" />
    </button>
  );
}

/* =============================================================================
   ZONE 01 — HOME (CENTER 0, 0)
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
    <div className="paper-sheet w-[920px] p-12 sm:p-14 rotate-[-0.4deg] select-text">
      <span
        aria-hidden="true"
        className="washi-tape pointer-events-none absolute -top-3.5 left-14 w-28 h-6 -rotate-3 z-20"
      />
      <span
        aria-hidden="true"
        className="washi-tape pointer-events-none absolute -top-3.5 right-14 w-28 h-6 rotate-3 z-20"
      />
      <span
        aria-hidden="true"
        className="metallic-paperclip pointer-events-none absolute -top-4 left-1/2 -translate-x-1/2 z-20"
      />

      <div className="pointer-events-none absolute bottom-14 right-8 w-[340px] h-[200px]">
        <StaticSignalSketch />
      </div>

      <div className="relative z-10">
        <div className="flex items-center justify-between pb-5 border-b border-stone-200 font-mono text-[11px] text-stone-500">
          <span className="text-stone-800 font-semibold tracking-wider">
            {PROFILE.title.toUpperCase()}
          </span>
          <span className="text-emerald-700 font-medium">
            ● OPEN TO INTERNSHIPS · OAKLAND, CA
          </span>
        </div>

        <div className="mt-10">
          <h1 className="font-sans text-[3.35rem] font-extrabold tracking-[-0.035em] leading-[0.98] text-stone-950">
            EMMANUEL AYOBOLA{' '}
            <span className="font-monument font-bold tracking-normal text-stone-800">
              OLADELE
            </span>
          </h1>

          <p className="mt-6 font-display text-[1.95rem] leading-[1.18] tracking-[-0.02em] text-stone-800 max-w-[33ch]">
            {PROFILE.headlinePrefix}{' '}
            <span
              className="italic marker-highlight marker-highlight-green"
              style={{ color: 'var(--color-green)' }}
            >
              {PROFILE.headlineSignalWord}
            </span>
          </p>
        </div>

        {/* Clean Progressive-Disclosure Sticky Triggers */}
        <div className="mt-10 flex flex-wrap items-center gap-3">
          <StickyTrigger
            tone="sage"
            label="Highlights & Credentials"
            onClick={() =>
              onOpenSticky({
                id: 'home-highlights',
                tone: 'sage',
                tag: 'Key Credentials',
                title: 'At a glance',
                content: (
                  <div className="space-y-3">
                    {IMPACT_METRICS.map((m) => (
                      <div
                        key={m.id}
                        className="pb-2.5 border-b border-black/10 last:border-0 last:pb-0"
                      >
                        <div className="font-display text-xl leading-none font-semibold">
                          {m.displayOverride ??
                            `${m.prefix ?? ''}${m.value}${m.suffix ?? ''}`}{' '}
                          <span className="font-sans text-sm font-medium">
                            — {m.label}
                          </span>
                        </div>
                        <p className="mt-1 text-xs opacity-80 m-0">{m.context}</p>
                      </div>
                    ))}
                  </div>
                ),
              })
            }
          />

          <StickyTrigger
            tone="yellow"
            label="Internship Focus"
            onClick={() =>
              onOpenSticky({
                id: 'home-focus',
                tone: 'yellow',
                tag: 'MBA (MIS) · Lincoln University',
                title: 'Seeking BI & Data Internships',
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
            label="Core Skills"
            onClick={() =>
              onOpenSticky({
                id: 'home-skills',
                tone: 'sky',
                tag: 'Technical & Business Toolkit',
                title: '4 Core Skill Pillars',
                content: (
                  <div className="space-y-2.5">
                    {SKILL_GROUPS.map((g) => (
                      <div key={g.id}>
                        <div className="font-mono text-[10px] uppercase font-bold opacity-75">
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

        <div className="mt-11 pt-6 border-t border-stone-200 flex items-center justify-between gap-4">
          <div className="flex items-center gap-5">
            <button
              type="button"
              onClick={handleCopy}
              className="editorial-link font-mono text-xs cursor-pointer bg-transparent border-0"
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-700" />
                  <span className="text-emerald-700">Copied email</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" />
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
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              className="editorial-link font-mono text-xs"
            >
              <span>GitHub</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => onNavigate('about')}
              className="px-3.5 py-2 rounded-[2px] border border-stone-300 hover:bg-stone-100 text-stone-800 font-mono text-[11px] flex items-center gap-1.5 cursor-pointer transition-colors"
            >
              <ArrowLeft className="w-3 h-3" />
              <span>ABOUT</span>
            </button>
            <button
              type="button"
              onClick={() => onNavigate('work')}
              className="px-4 py-2 rounded-[2px] bg-stone-900 hover:bg-stone-800 text-amber-50 font-mono text-[11px] font-semibold flex items-center gap-1.5 cursor-pointer transition-colors shadow-sm"
            >
              <span>PROJECTS</span>
              <ArrowRight className="w-3 h-3" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
});

/* =============================================================================
   ZONE 02 — ABOUT (WEST -1280, 0)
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
    <div className="paper-sheet w-[920px] p-12 rotate-[0.5deg] select-text">
      <span
        aria-hidden="true"
        className="washi-tape pointer-events-none absolute -top-3.5 left-16 w-28 h-6 rotate-2 z-20"
      />
      <span
        aria-hidden="true"
        className="metallic-paperclip pointer-events-none absolute -top-4 right-24 z-20"
      />

      <div className="flex items-center justify-between pb-4 border-b border-stone-200 font-mono text-[11px] text-stone-500">
        <span className="font-semibold text-stone-900 uppercase">
          02 // ABOUT
        </span>
        <span>WEST</span>
      </div>

      <div className="grid grid-cols-12 gap-10 mt-9 items-center">
        <div className="col-span-5">
          <div className="bg-white p-3.5 pb-7 rounded-[2px] border border-stone-200 shadow-md -rotate-1">
            {portraitReady ? (
              <div className="aspect-square overflow-hidden rounded-[1px]">
                <img
                  src={PROFILE.portraitImage}
                  alt={PROFILE.name}
                  className="w-full h-full object-cover"
                />
              </div>
            ) : (
              <div className="h-52 rounded-[1px] bg-[#1a120c] text-stone-100 p-5 flex flex-col justify-between">
                <div className="flex items-center justify-between font-mono text-[10px]">
                  <span className="text-amber-200/80">MBA CANDIDATE (MIS)</span>
                  <span className="text-emerald-400">● 2027</span>
                </div>
                <div className="flex justify-center">
                  <div className="w-20 h-20 rounded-full border border-amber-300/40 flex items-center justify-center font-monument text-2xl text-amber-100 bg-white/5">
                    EO
                  </div>
                </div>
                <div className="flex items-center justify-between font-mono text-[10px] text-stone-300 border-t border-white/15 pt-2.5">
                  <span className="flex items-center gap-1">
                    <MapPin className="w-3 h-3 text-amber-300" />
                    Oakland, CA
                  </span>
                  <span>AWS CCP</span>
                </div>
              </div>
            )}
            <p className="mt-3.5 text-center font-hand text-xl text-stone-700 leading-none">
              Emmanuel A. Oladele
            </p>
          </div>
        </div>

        <div className="col-span-7 space-y-6">
          <h2 className="font-display text-[2.05rem] leading-[1.12] tracking-[-0.02em] text-stone-950">
            Bridging technical architecture and business strategy.
          </h2>

          <blockquote
            className="pl-4 border-l-2 font-display text-lg leading-snug text-stone-700 italic"
            style={{ borderColor: 'var(--color-green)' }}
          >
            “Clean code means nothing if the underlying data is noisy. And
            actionable data is useless if the interface makes it unreadable.”
          </blockquote>

          <div className="flex flex-wrap gap-3 pt-1">
            <StickyTrigger
              tone="sky"
              label="Professional Summary"
              onClick={() =>
                onOpenSticky({
                  id: 'about-summary',
                  tone: 'sky',
                  tag: 'Professional Summary',
                  title: 'Who I am & what I bring',
                  content: <p className="m-0">{PROFILE.summary}</p>,
                })
              }
            />

            <StickyTrigger
              tone="yellow"
              label="Education & Certifications"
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

          <div className="pt-5 border-t border-stone-200 flex items-center justify-between">
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="font-mono text-xs text-stone-600 hover:text-stone-950 flex items-center gap-1.5 cursor-pointer bg-transparent border-0"
            >
              <span>HOME</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={() => onNavigate('work')}
              className="px-4 py-2 rounded-[2px] bg-stone-900 hover:bg-stone-800 text-amber-50 font-mono text-xs flex items-center gap-2 cursor-pointer"
            >
              <span>SELECTED PROJECTS</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
});

/* =============================================================================
   ZONE 03 — SELECTED PROJECTS (EAST +1320, 0) — 2x2 CLEAN GRID OF 4 CV PROJECTS
   ============================================================================= */
export const WorkZoneCard = memo(function WorkZoneCard({
  onNavigate,
  onSelectProject,
  onOpenSticky,
}: ZoneCommonProps) {
  return (
    <div className="paper-sheet w-[980px] p-11 rotate-[-0.45deg] select-text">
      <span
        aria-hidden="true"
        className="washi-tape pointer-events-none absolute -top-3.5 left-20 w-28 h-6 rotate-1 z-20"
      />
      <span
        aria-hidden="true"
        className="washi-tape pointer-events-none absolute -top-3.5 right-20 w-28 h-6 -rotate-2 z-20"
      />

      <div className="flex items-center justify-between pb-4 border-b border-stone-200 font-mono text-[11px] text-stone-500">
        <span className="font-semibold text-stone-900 uppercase">
          03 // SELECTED PROJECTS &amp; CASE STUDIES
        </span>
        <span className="font-hand text-base text-emerald-700">
          unfold full dossier or pop a quick sticky note →
        </span>
      </div>

      <div className="grid grid-cols-2 gap-5 mt-6">
        {PROJECTS.map((project, idx) => (
          <div
            key={project.id}
            className="relative p-5 rounded-[2px] border border-stone-300 bg-[#f7f2e8] hover:bg-white hover:-translate-y-0.5 transition-all duration-200 flex flex-col justify-between gap-4"
          >
            <span
              aria-hidden="true"
              className="washi-tape pointer-events-none absolute -top-2.5 left-8 w-14 h-4"
              style={{ transform: `rotate(${idx % 2 === 0 ? '-2deg' : '2deg'})` }}
            />

            <div>
              <div className="flex items-center justify-between font-mono text-[10px] text-stone-500">
                <span className="font-bold text-blue-700">
                  {project.index} · {project.domain.split('·')[0].trim()}
                </span>
                <span>{project.period}</span>
              </div>

              <h3 className="mt-2 font-display text-[1.35rem] leading-tight text-stone-950">
                {project.shortTitle}
              </h3>

              <div
                className="mt-2.5 inline-block px-2 py-0.5 rounded-[2px] font-mono text-[10px] font-medium"
                style={{
                  backgroundColor: 'var(--color-green-soft)',
                  color: 'var(--color-green)',
                }}
              >
                {project.outcomes[0].value} · {project.outcomes[0].label}
              </div>
            </div>

            <div className="pt-3 border-t border-stone-200 flex items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  soundEngine.playStickyPop(true);
                  onSelectProject(project);
                }}
                className="flex-1 py-1.5 px-3 rounded-[2px] bg-stone-900 hover:bg-stone-800 text-amber-50 font-mono text-[10px] font-semibold flex items-center justify-between cursor-pointer transition-colors"
              >
                <span>CASE STUDY</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </button>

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
                        <p className="m-0">{project.summary}</p>
                        <p className="m-0 text-xs opacity-85">
                          {project.problemCallout}
                        </p>
                        <div className="font-mono text-[11px] pt-2 border-t border-black/10">
                          <strong>Stack:</strong> {project.stack.join(' · ')}
                        </div>
                      </div>
                    ),
                  })
                }
                className="py-1.5 px-2.5 rounded-[2px] border border-stone-300 hover:bg-stone-100 text-stone-700 font-mono text-[10px] flex items-center gap-1 cursor-pointer transition-colors bg-white"
                title="Open quick sticky note"
              >
                <StickyIcon className="w-3 h-3" />
                <span>NOTE</span>
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-6 pt-4 border-t border-stone-200 flex items-center justify-between">
        <button
          type="button"
          onClick={() => onNavigate('home')}
          className="font-mono text-xs text-stone-600 hover:text-stone-950 flex items-center gap-1.5 cursor-pointer bg-transparent border-0"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>HOME</span>
        </button>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => onNavigate('lab')}
            className="px-3.5 py-2 rounded-[2px] border border-stone-300 hover:bg-stone-100 text-stone-800 font-mono text-xs flex items-center gap-1.5 cursor-pointer"
          >
            <span>LIVE LAB</span>
            <ArrowDown className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            onClick={() => onNavigate('contact')}
            className="px-4 py-2 rounded-[2px] bg-stone-900 hover:bg-stone-800 text-amber-50 font-mono text-xs flex items-center gap-1.5 cursor-pointer"
          >
            <span>CONTACT</span>
            <ArrowDown className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
});

/* =============================================================================
   ZONE 04 — CAREER EXPERIENCE (NORTH 0, -900) — 3 EXACT CV ROLES + STICKY NOTES
   ============================================================================= */
export const JourneyZoneCard = memo(function JourneyZoneCard({
  onNavigate,
  onOpenSticky,
}: ZoneCommonProps) {
  return (
    <div className="paper-sheet w-[920px] p-12 rotate-[0.35deg] select-text">
      <span
        aria-hidden="true"
        className="washi-tape pointer-events-none absolute -top-3.5 left-1/4 w-28 h-6 -rotate-1 z-20"
      />
      <span
        aria-hidden="true"
        className="metallic-paperclip pointer-events-none absolute -top-4 right-16 z-20"
      />

      <div className="flex items-center justify-between pb-4 border-b border-stone-200 font-mono text-[11px] text-stone-500">
        <span className="font-semibold text-stone-900 uppercase">
          04 // PROFESSIONAL EXPERIENCE
        </span>
        <span className="font-hand text-base text-emerald-700">
          click any role to pop open full achievements →
        </span>
      </div>

      <div className="mt-8 space-y-4">
        {EXPERIENCE.map((item, idx) => (
          <button
            key={item.id}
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
            className="group w-full text-left p-5 rounded-[2px] border border-stone-200 hover:border-stone-800 bg-[#f7f2e8] hover:bg-white hover:-translate-y-0.5 transition-all cursor-pointer flex items-center justify-between gap-4"
          >
            <div>
              <div className="font-mono text-[10.5px] text-emerald-700 font-semibold tabular-nums">
                {item.period} · {item.location}
              </div>
              <div className="mt-1 font-display text-2xl text-stone-950 leading-snug">
                {item.role}{' '}
                <span className="text-stone-500 font-normal">
                  @ {item.company}
                </span>
              </div>
              <div className="mt-1 font-mono text-[10.5px] text-stone-500">
                {item.scope}
              </div>
            </div>
            <span className="inline-flex items-center gap-1 px-3 py-1.5 rounded-[2px] bg-white border border-stone-300 font-mono text-[10px] text-stone-700 shrink-0">
              <span>DETAILS</span>
              <Plus className="w-3 h-3 group-hover:rotate-90 transition-transform" />
            </span>
          </button>
        ))}
      </div>

      <div className="mt-7 pt-4 border-t border-stone-200 flex items-center justify-between font-mono text-xs">
        <button
          type="button"
          onClick={() => onNavigate('home')}
          className="text-stone-600 hover:text-stone-950 flex items-center gap-1.5 cursor-pointer bg-transparent border-0"
        >
          <ArrowDown className="w-3.5 h-3.5" />
          <span>HOME</span>
        </button>
        <span className="text-stone-400">OAKLAND, CA · NOTTINGHAM &amp; LONDON, UK</span>
      </div>
    </div>
  );
});

/* =============================================================================
   ZONE 05 — INTERACTIVE SYSTEMS LAB (SOUTH 0, +900)
   ============================================================================= */
const LAB_TABS: { id: ProjectId; label: string }[] = [
  { id: 'eon-next', label: 'E.ON Next BI / SQL' },
  { id: 'jumia-bis', label: 'Jumia WEKA Sentiment' },
  { id: 'omni-tool', label: 'Omni Tool (WASM)' },
  { id: 'property-radar', label: 'Property Radar ERD' },
];

export const LabZoneCard = memo(function LabZoneCard({
  onNavigate,
  onOpenSticky,
}: ZoneCommonProps) {
  const [activeLab, setActiveLab] = useState<ProjectId>('eon-next');

  return (
    <div className="paper-sheet w-[940px] p-11 rotate-[-0.35deg] select-text">
      <span
        aria-hidden="true"
        className="washi-tape pointer-events-none absolute -top-3.5 left-16 w-28 h-6 rotate-1 z-20"
      />
      <span
        aria-hidden="true"
        className="washi-tape pointer-events-none absolute -top-3.5 right-16 w-28 h-6 -rotate-2 z-20"
      />

      <div className="flex items-center justify-between pb-4 border-b border-stone-200 font-mono text-[11px] text-stone-500">
        <span className="font-semibold text-stone-900 uppercase flex items-center gap-2">
          <Sparkles className="w-3.5 h-3.5 text-purple-700" />
          <span>05 // INTERACTIVE LAB</span>
        </span>
        <StickyTrigger
          tone="sky"
          label="All 4 Skill Pillars"
          onClick={() =>
            onOpenSticky({
              id: 'lab-stack',
              tone: 'sky',
              tag: 'Core Skills Matrix',
              title: 'Full CV Toolkit',
              content: (
                <div className="space-y-3">
                  {SKILL_GROUPS.map((g) => (
                    <div
                      key={g.id}
                      className="pb-2 border-b border-black/10 last:border-0"
                    >
                      <div className="font-mono text-[10px] uppercase font-bold">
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

      <div className="mt-5 flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-1.5">
          {LAB_TABS.map((tab) => {
            const active = activeLab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => {
                  soundEngine.playClick();
                  setActiveLab(tab.id);
                }}
                className="px-3 py-1.5 rounded-[2px] border font-mono text-[10.5px] transition-colors cursor-pointer"
                style={{
                  borderColor: active ? '#151c26' : 'var(--color-rule)',
                  backgroundColor: active ? '#151c26' : '#ffffff',
                  color: active ? '#faf7f0' : '#4b5563',
                }}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="mt-4 h-[310px]">
        <ProjectVisualFrame projectId={activeLab} />
      </div>

      <div className="mt-5 pt-4 border-t border-stone-200 flex items-center justify-between">
        <button
          type="button"
          onClick={() => onNavigate('home')}
          className="font-mono text-xs text-stone-600 hover:text-stone-950 flex items-center gap-1.5 cursor-pointer bg-transparent border-0"
        >
          <ArrowUp className="w-3.5 h-3.5" />
          <span>HOME</span>
        </button>
        <button
          type="button"
          onClick={() => onNavigate('contact')}
          className="px-4 py-2 rounded-[2px] bg-stone-900 hover:bg-stone-800 text-amber-50 font-mono text-xs flex items-center gap-1.5 cursor-pointer"
        >
          <span>CONTACT DESK</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
});

/* =============================================================================
   ZONE 06 — CONTACT (SOUTH-EAST +1320, +900)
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
    <div className="paper-sheet w-[920px] p-12 rotate-[0.45deg] select-text">
      <span
        aria-hidden="true"
        className="washi-tape pointer-events-none absolute -top-3.5 left-20 w-28 h-6 -rotate-2 z-20"
      />
      <span
        aria-hidden="true"
        className="washi-tape pointer-events-none absolute -top-3.5 right-20 w-28 h-6 rotate-2 z-20"
      />

      <div
        aria-hidden="true"
        className="wax-seal pointer-events-none absolute -top-6 left-1/2 -translate-x-1/2 w-14 h-14 rounded-full border border-red-300/25 flex items-center justify-center font-monument font-bold text-sm text-amber-100 rotate-12 z-30"
      >
        EO
      </div>

      <div className="flex items-center justify-between pb-4 border-b border-stone-200 font-mono text-[11px] text-stone-500">
        <span className="font-semibold text-stone-900 uppercase">
          06 // CONTACT
        </span>
        <span className="text-emerald-700 font-medium">OAKLAND, CA · PT</span>
      </div>

      <div className="grid grid-cols-12 gap-9 mt-8 items-center">
        <div className="col-span-5 space-y-5">
          <div>
            <h2 className="font-display text-4xl text-stone-950 leading-[1.06]">
              Let&rsquo;s work together.
            </h2>
            <p className="mt-3 text-sm text-stone-600 leading-relaxed">
              Seeking <strong>BI, Data &amp; Systems Analyst</strong>{' '}
              internships (MBA MIS, Aug 2027) or high-impact product builds via{' '}
              <strong>Sudd Studio</strong>.
            </p>
          </div>

          <div className="space-y-2.5 font-mono text-xs">
            <button
              type="button"
              onClick={handleCopy}
              className="w-full py-2.5 px-3 rounded-[2px] bg-stone-900 hover:bg-stone-800 text-amber-50 font-semibold flex items-center justify-center gap-2 cursor-pointer transition-colors"
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-400" />
                  <span>COPIED EMAIL</span>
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
              className="w-full py-2 px-3 rounded-[2px] bg-white border border-stone-300 hover:bg-stone-50 text-stone-800 flex items-center justify-center gap-2 text-[11px]"
            >
              <Phone className="w-3 h-3 text-stone-500" />
              <span>{PROFILE.phone}</span>
            </a>

            <div className="grid grid-cols-2 gap-2">
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="py-2 rounded-[2px] bg-white border border-stone-300 hover:bg-stone-50 text-center text-stone-800 text-[11px]"
              >
                LINKEDIN ↗
              </a>
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                className="py-2 rounded-[2px] bg-white border border-stone-300 hover:bg-stone-50 text-center text-stone-800 text-[11px]"
              >
                GITHUB ↗
              </a>
            </div>
          </div>
        </div>

        <div className="col-span-7">
          <TypewriterDispatch compact />
        </div>
      </div>

      <div className="mt-7 pt-4 border-t border-stone-200 flex items-center justify-between font-mono text-[11px]">
        <button
          type="button"
          onClick={() => onNavigate('home')}
          className="text-stone-600 hover:text-stone-950 flex items-center gap-1.5 cursor-pointer bg-transparent border-0"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>HOME</span>
        </button>
        <span className="text-stone-400">
          &copy; {new Date().getFullYear()} {PROFILE.name}
        </span>
      </div>
    </div>
  );
});
