import { useEffect, useState, type FormEvent } from 'react';
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  ArrowUpRight,
  Check,
  Copy,
  Mail,
  MapPin,
  Sparkles,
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
import { NoiseToSignalCanvas } from './NoiseToSignalCanvas';
import { ProjectVisualFrame } from './ProjectVisuals';
import type { ZoneId } from './spatialConfig';

interface ZoneCommonProps {
  onNavigate: (zone: ZoneId) => void;
  onSelectProject: (project: Project) => void;
}

/* =============================================================================
   ZONE 01 — HOME (CENTER 0, 0)
   ============================================================================= */
export function HomeZoneCard({ onNavigate }: ZoneCommonProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  return (
    <div className="paper-sheet w-[940px] p-11 sm:p-12 rotate-[-0.45deg] select-text">
      {/* Physical Tape & Paperclip */}
      <span
        aria-hidden="true"
        className="washi-tape pointer-events-none absolute -top-3.5 left-12 w-28 h-6 -rotate-3 z-20"
      />
      <span
        aria-hidden="true"
        className="washi-tape pointer-events-none absolute -top-3.5 right-14 w-28 h-6 rotate-3 z-20"
      />
      <span
        aria-hidden="true"
        className="metallic-paperclip pointer-events-none absolute -top-4 left-1/2 -translate-x-1/2 z-20"
      />

      {/* Subtle Noise-to-Signal Blueprint Ink Sketch Behind Right Side */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden rounded-[3px] opacity-40">
        <div
          className="absolute inset-y-0 right-0 w-[56%]"
          style={{
            maskImage:
              'linear-gradient(to right, transparent 0%, rgba(0,0,0,0.45) 35%, rgba(0,0,0,1) 80%)',
            WebkitMaskImage:
              'linear-gradient(to right, transparent 0%, rgba(0,0,0,0.45) 35%, rgba(0,0,0,1) 80%)',
          }}
        >
          <NoiseToSignalCanvas theme="light" />
        </div>
      </div>

      <div className="relative z-10">
        {/* Letterhead Row */}
        <div
          className="flex items-center justify-between pb-4 border-b font-mono-label"
          style={{
            borderColor: 'var(--color-rule)',
            color: 'var(--color-muted)',
          }}
        >
          <div className="flex items-center gap-2.5">
            <span className="w-2.5 h-2.5 rounded-[2px] bg-blue-600 inline-block" />
            <span className="font-semibold text-stone-800 uppercase">
              FOLIO EDITION 2026
            </span>
            <span className="text-stone-400">// COORD: [0, 0] CENTER</span>
          </div>
          <div className="flex items-center gap-3">
            <span
              className="px-2 py-0.5 rounded-[2px] text-[10px] font-medium"
              style={{
                backgroundColor: 'var(--color-green-soft)',
                color: 'var(--color-green)',
              }}
            >
              ● OPEN TO {PROFILE.roleAvailability.toUpperCase()}
            </span>
            <span className="text-stone-500">OAKLAND, CA</span>
          </div>
        </div>

        {/* Name & Value Proposition */}
        <div className="mt-7">
          <p className="font-mono text-[11px] tracking-[0.14em] uppercase font-semibold text-blue-700">
            {PROFILE.title}
          </p>

          <h1 className="mt-2 font-sans text-[3.35rem] font-extrabold tracking-[-0.035em] leading-[0.98] text-stone-950">
            EMMANUEL AYOBOLA{' '}
            <span className="font-monument font-bold tracking-normal text-stone-800">
              OLADELE
            </span>
          </h1>

          <p className="mt-4 font-display text-[1.8rem] leading-[1.18] tracking-[-0.02em] text-stone-800 max-w-[34ch]">
            I turn messy business data into systems people can actually{' '}
            <span
              className="italic marker-highlight marker-highlight-green"
              style={{ color: 'var(--color-green)' }}
            >
              use.
            </span>
          </p>

          <p className="mt-3 text-[0.95rem] text-stone-600 max-w-[60ch] leading-relaxed">
            Bridging enterprise analytics (
            <span className="marker-highlight">
              SQL, Python, Tableau, SAP BI
            </span>
            ) with full-stack web engineering (React, Next.js, TypeScript, AWS).
            MSc MIS candidate at Lincoln University (2027) · First-Class BSc
            (Middlesex).
          </p>
        </div>

        {/* Verified Impact Strip Inside Home Dossier */}
        <div
          className="mt-7 grid grid-cols-4 gap-3 py-4 border-y"
          style={{ borderColor: 'var(--color-rule)' }}
        >
          {IMPACT_METRICS.map((m) => (
            <div key={m.id}>
              <div
                className="font-display tabular-nums text-[1.65rem] leading-none"
                style={{
                  color:
                    m.accent === 'green'
                      ? 'var(--color-green)'
                      : m.accent === 'blue'
                      ? 'var(--color-blue)'
                      : 'var(--color-text)',
                }}
              >
                {m.displayOverride ?? `${m.prefix ?? ''}${m.value}${m.suffix ?? ''}`}
              </div>
              <div className="mt-1 font-mono text-[10px] text-stone-600 leading-tight">
                {m.label}
              </div>
            </div>
          ))}
        </div>

        {/* Spatial Jump Actions */}
        <div className="mt-6 flex items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={handleCopy}
              className="editorial-link font-mono text-xs cursor-pointer bg-transparent border-0"
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-700" />
                  <span className="text-emerald-700">Copied {PROFILE.email}</span>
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
              className="px-3 py-2 rounded-[2px] bg-stone-900 hover:bg-stone-800 text-stone-100 font-mono text-[11px] flex items-center gap-1.5 cursor-pointer transition-colors"
            >
              <ArrowLeft className="w-3 h-3" />
              <span>ABOUT</span>
            </button>
            <button
              type="button"
              onClick={() => onNavigate('journey')}
              className="px-3 py-2 rounded-[2px] border border-stone-300 hover:bg-stone-100 text-stone-800 font-mono text-[11px] flex items-center gap-1.5 cursor-pointer transition-colors"
            >
              <ArrowUp className="w-3 h-3" />
              <span>JOURNEY</span>
            </button>
            <button
              type="button"
              onClick={() => onNavigate('work')}
              className="px-3.5 py-2 rounded-[2px] bg-blue-700 hover:bg-blue-600 text-white font-mono text-[11px] font-semibold flex items-center gap-1.5 cursor-pointer transition-colors shadow-sm"
            >
              <span>WORK</span>
              <ArrowRight className="w-3 h-3" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

/* =============================================================================
   ZONE 02 — ABOUT (WEST -1280, 0)
   ============================================================================= */
export function AboutZoneCard({ onNavigate }: ZoneCommonProps) {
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
    <div className="paper-sheet w-[940px] p-11 rotate-[0.6deg] select-text">
      <span
        aria-hidden="true"
        className="washi-tape pointer-events-none absolute -top-3.5 left-16 w-32 h-6 rotate-2 z-20"
      />
      <span
        aria-hidden="true"
        className="metallic-paperclip pointer-events-none absolute -top-4 right-24 z-20"
      />

      <div
        className="flex items-center justify-between pb-4 border-b font-mono-label"
        style={{ borderColor: 'var(--color-rule)', color: 'var(--color-muted)' }}
      >
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-blue-500 inline-block" />
          <span className="font-semibold text-stone-800 uppercase">
            SECTION 02 // BIOGRAPHY &amp; CREDENTIALS
          </span>
        </div>
        <span>WEST [-1280, 0]</span>
      </div>

      <div className="grid grid-cols-12 gap-8 mt-7">
        {/* Left: Polaroid Identity & Education */}
        <div className="col-span-5 space-y-4">
          <div className="bg-white p-3.5 pb-6 rounded-[2px] border border-stone-200 shadow-md -rotate-1">
            {portraitReady ? (
              <div className="aspect-4/4 overflow-hidden rounded-[1px]">
                <img
                  src={PROFILE.portraitImage}
                  alt={PROFILE.name}
                  className="w-full h-full object-cover"
                />
              </div>
            ) : (
              <div className="h-44 rounded-[1px] bg-[#1a120c] text-stone-100 p-4 flex flex-col justify-between">
                <div className="flex items-center justify-between font-mono text-[10px]">
                  <span className="px-1.5 py-0.5 rounded bg-white/15">
                    DOSSIER_EO
                  </span>
                  <span className="text-emerald-400">● ACTIVE 2026</span>
                </div>
                <div className="flex justify-center">
                  <div className="w-16 h-16 rounded-full border border-amber-300/40 flex items-center justify-center font-monument text-xl text-amber-100 bg-white/5">
                    EO
                  </div>
                </div>
                <div className="flex items-center justify-between font-mono text-[10px] text-stone-300 border-t border-white/15 pt-2">
                  <span className="flex items-center gap-1">
                    <MapPin className="w-3 h-3 text-amber-300" />
                    Oakland, CA
                  </span>
                  <span>37.80° N</span>
                </div>
              </div>
            )}
            <p className="mt-3 text-center font-hand text-lg text-stone-700 leading-none">
              Emmanuel Ayobola Oladele
            </p>
          </div>

          <div className="p-4 rounded-[2px] border border-stone-200 bg-[#f5f0e6] space-y-2.5">
            <div className="font-mono text-[10px] uppercase tracking-wider text-stone-500 font-semibold">
              Education &amp; Certifications
            </div>
            {EDUCATION.map((edu) => (
              <div key={edu.degree} className="leading-snug">
                <div className="text-xs font-semibold text-stone-900">
                  {edu.degree}
                </div>
                <div className="font-mono text-[10px] text-stone-500">
                  {edu.institution} · {edu.period}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right: Narrative & Pull-Quote */}
        <div className="col-span-7 flex flex-col justify-between gap-5">
          <div className="space-y-4">
            <h2 className="font-display text-3xl leading-[1.12] tracking-[-0.02em] text-stone-950">
              Systems-first data rigor, built for real human interfaces.
            </h2>
            <p className="text-sm text-stone-700 leading-relaxed">
              I am <strong>Emmanuel Ayobola Oladele</strong>, a Data Analyst,
              Business Intelligence Engineer, and Full-Stack Web Engineer based
              in Oakland, California. Holding a First-Class BSc from Middlesex
              University and currently pursuing an MSc in Management Information
              Systems at Lincoln University (expected 2027), I pair analytical
              precision with production web craft.
            </p>
            <p className="text-sm text-stone-700 leading-relaxed">
              Whether auditing enterprise energy billing ledgers in SQL, Python,
              Tableau, and SAP BI or launching real-time Next.js and Firestore
              platforms through <strong>Sudd Studio</strong>, I focus on
              understanding the data model before writing a single line of UI.
            </p>

            <blockquote
              className="pl-4 border-l-2 font-display text-lg leading-snug text-stone-900 italic"
              style={{ borderColor: 'var(--color-green)' }}
            >
              “Clean code means nothing if the underlying data is noisy. And
              actionable data is useless if the interface makes it unreadable.”
            </blockquote>
          </div>

          <div className="pt-4 border-t border-stone-200 flex items-center justify-between">
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="font-mono text-xs text-stone-600 hover:text-stone-950 flex items-center gap-1.5 cursor-pointer bg-transparent border-0"
            >
              <span>RECENTER (HOME)</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={() => onNavigate('work')}
              className="px-4 py-2 rounded-[2px] bg-stone-900 hover:bg-stone-800 text-stone-100 font-mono text-xs flex items-center gap-2 cursor-pointer"
            >
              <span>INSPECT SELECTED WORK</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

/* =============================================================================
   ZONE 03 — SELECTED WORK (EAST +1320, 0)
   ============================================================================= */
export function WorkZoneCard({ onNavigate, onSelectProject }: ZoneCommonProps) {
  return (
    <div className="paper-sheet w-[1020px] p-11 rotate-[-0.5deg] select-text">
      <span
        aria-hidden="true"
        className="washi-tape pointer-events-none absolute -top-3.5 left-20 w-32 h-6 rotate-1 z-20"
      />
      <span
        aria-hidden="true"
        className="washi-tape pointer-events-none absolute -top-3.5 right-24 w-28 h-6 -rotate-2 z-20"
      />

      <div
        className="flex items-center justify-between pb-4 border-b font-mono-label"
        style={{ borderColor: 'var(--color-rule)', color: 'var(--color-muted)' }}
      >
        <div className="flex items-center gap-2.5">
          <span className="w-2.5 h-2.5 rounded-[2px] bg-blue-600 inline-block" />
          <span className="font-semibold text-stone-900 uppercase">
            SECTION 03 // SELECTED CASE STUDIES
          </span>
        </div>
        <div className="flex items-center gap-3">
          <span className="font-hand text-base text-emerald-700">
            click any pinned card to unfold interactive dossier →
          </span>
          <span>EAST [+1320, 0]</span>
        </div>
      </div>

      {/* 3 Tactile Pinned Project Cards */}
      <div className="grid grid-cols-3 gap-5 mt-7">
        {PROJECTS.map((project, idx) => (
          <button
            key={project.id}
            type="button"
            onClick={() => onSelectProject(project)}
            className="group relative text-left p-5 rounded-[2px] border border-stone-300 bg-[#f6f1e7] hover:bg-white hover:-translate-y-1.5 hover:shadow-xl transition-all duration-300 flex flex-col justify-between gap-4 cursor-pointer"
          >
            <span
              aria-hidden="true"
              className="washi-tape pointer-events-none absolute -top-2.5 left-1/2 -translate-x-1/2 w-16 h-4"
              style={{
                transform: `rotate(${idx === 1 ? '2deg' : '-2deg'})`,
              }}
            />

            <div>
              <div className="flex items-center justify-between font-mono text-[10px] text-stone-500">
                <span className="font-bold text-blue-700">
                  CASE {project.index}
                </span>
                <span>{project.period}</span>
              </div>

              <h3 className="mt-2 font-display text-[1.32rem] leading-tight text-stone-950 group-hover:text-blue-700 transition-colors">
                {project.shortTitle}
              </h3>

              <p className="mt-2 text-xs text-stone-600 leading-relaxed">
                {project.summary}
              </p>

              {/* Key Metric Callout */}
              <div
                className="mt-3 px-2.5 py-1.5 rounded-[2px] font-mono text-[10px] font-medium"
                style={{
                  backgroundColor: 'var(--color-green-soft)',
                  color: 'var(--color-green)',
                }}
              >
                {project.outcomes[0].value} · {project.outcomes[0].label}
              </div>
            </div>

            <div className="pt-3 border-t border-stone-200 space-y-2.5">
              <div className="flex flex-wrap gap-1">
                {project.stack.slice(0, 3).map((tech) => (
                  <span
                    key={tech}
                    className="px-1.5 py-0.5 rounded-[2px] bg-white border border-stone-200 font-mono text-[9.5px] text-stone-700"
                  >
                    {tech}
                  </span>
                ))}
              </div>
              <div className="flex items-center justify-between font-mono text-[10.5px] font-semibold text-blue-700">
                <span>OPEN INTERACTIVE DOSSIER</span>
                <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </div>
            </div>
          </button>
        ))}
      </div>

      <div className="mt-7 pt-4 border-t border-stone-200 flex items-center justify-between">
        <button
          type="button"
          onClick={() => onNavigate('home')}
          className="font-mono text-xs text-stone-600 hover:text-stone-950 flex items-center gap-1.5 cursor-pointer bg-transparent border-0"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>CENTER (HOME)</span>
        </button>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => onNavigate('lab')}
            className="px-3.5 py-2 rounded-[2px] border border-stone-300 hover:bg-stone-100 text-stone-800 font-mono text-xs flex items-center gap-1.5 cursor-pointer"
          >
            <span>LIVE SYSTEMS LAB</span>
            <ArrowDown className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            onClick={() => onNavigate('contact')}
            className="px-3.5 py-2 rounded-[2px] bg-stone-900 hover:bg-stone-800 text-stone-100 font-mono text-xs flex items-center gap-1.5 cursor-pointer"
          >
            <span>CONTACT DESK</span>
            <ArrowDown className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
}

/* =============================================================================
   ZONE 04 — JOURNEY / CAREER LEDGER (NORTH 0, -900)
   ============================================================================= */
export function JourneyZoneCard({ onNavigate }: ZoneCommonProps) {
  const [selectedExpId, setSelectedExpId] = useState(EXPERIENCE[0].id);
  const selected =
    EXPERIENCE.find((e) => e.id === selectedExpId) ?? EXPERIENCE[0];

  return (
    <div className="paper-sheet w-[960px] p-11 rotate-[0.35deg] select-text">
      <span
        aria-hidden="true"
        className="washi-tape pointer-events-none absolute -top-3.5 left-1/4 w-32 h-6 -rotate-1 z-20"
      />
      <span
        aria-hidden="true"
        className="metallic-paperclip pointer-events-none absolute -top-4 right-16 z-20"
      />

      <div
        className="flex items-center justify-between pb-4 border-b font-mono-label"
        style={{ borderColor: 'var(--color-rule)', color: 'var(--color-muted)' }}
      >
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-600 inline-block" />
          <span className="font-semibold text-stone-900 uppercase">
            SECTION 04 // CHRONOLOGICAL CAREER LEDGER
          </span>
        </div>
        <span>NORTH [0, -900]</span>
      </div>

      <div className="grid grid-cols-12 gap-6 mt-7">
        {/* Left 5 Cols: Clickable Timeline Index */}
        <div className="col-span-5 space-y-2">
          {EXPERIENCE.map((item) => {
            const isActive = item.id === selected.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setSelectedExpId(item.id)}
                className="w-full text-left px-3.5 py-2.5 rounded-[2px] border transition-all cursor-pointer flex items-center justify-between gap-2"
                style={{
                  borderColor: isActive
                    ? 'var(--color-green)'
                    : 'var(--color-rule)',
                  backgroundColor: isActive ? '#ffffff' : 'var(--color-bg-soft)',
                }}
              >
                <div className="min-w-0">
                  <div className="text-xs font-semibold text-stone-900 truncate">
                    {item.role}
                  </div>
                  <div className="font-mono text-[10px] text-stone-500 truncate">
                    {item.company}
                  </div>
                </div>
                <span className="font-mono text-[9.5px] text-stone-500 shrink-0 tabular-nums">
                  {item.period.split('–')[0].trim()}
                </span>
              </button>
            );
          })}
        </div>

        {/* Right 7 Cols: Active Role Dossier Sheet */}
        <div className="col-span-7 p-6 rounded-[2px] border border-stone-200 bg-white flex flex-col justify-between gap-5">
          <div>
            <div className="flex items-center justify-between font-mono text-[11px] text-emerald-700 font-semibold">
              <span>{selected.period}</span>
              <span className="text-stone-500 font-normal">
                {selected.location}
              </span>
            </div>

            <h3 className="mt-2 font-display text-2xl text-stone-950">
              {selected.role}
            </h3>
            <p className="text-sm font-semibold text-stone-700">
              {selected.company}
            </p>

            <div className="mt-3 px-3 py-1.5 rounded-[2px] bg-[#f5f0e6] font-mono text-[10.5px] text-stone-600">
              Scope: {selected.scope}
            </div>

            <p className="mt-4 text-sm text-stone-700 leading-relaxed">
              {selected.summary}
            </p>
          </div>

          <div className="pt-3 border-t border-stone-200 flex items-center justify-between">
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="font-mono text-xs text-stone-600 hover:text-stone-950 flex items-center gap-1.5 cursor-pointer bg-transparent border-0"
            >
              <ArrowDown className="w-3.5 h-3.5" />
              <span>RETURN TO CENTER</span>
            </button>
            <span className="font-mono text-[10px] text-stone-400">
              6 ROLES · UK, US &amp; GLOBAL
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

/* =============================================================================
   ZONE 05 — INTERACTIVE STACK & SYSTEMS LAB (SOUTH 0, +900)
   ============================================================================= */
const LAB_TABS: { id: ProjectId; label: string; badge: string }[] = [
  { id: 'eon-next', label: 'E.ON Next BI / SQL', badge: 'DATA & BI' },
  { id: 'sudd-studio', label: 'Sudd Studio Live Menu', badge: 'FIRESTORE' },
  { id: 'property-radar', label: 'Property Radar ER Schema', badge: 'SQL + REACT' },
];

export function LabZoneCard({ onNavigate }: ZoneCommonProps) {
  const [activeLab, setActiveLab] = useState<ProjectId>('eon-next');

  return (
    <div className="paper-sheet w-[980px] p-11 rotate-[-0.4deg] select-text">
      <span
        aria-hidden="true"
        className="washi-tape pointer-events-none absolute -top-3.5 left-16 w-28 h-6 rotate-1 z-20"
      />
      <span
        aria-hidden="true"
        className="washi-tape pointer-events-none absolute -top-3.5 right-16 w-28 h-6 -rotate-2 z-20"
      />

      <div
        className="flex items-center justify-between pb-4 border-b font-mono-label"
        style={{ borderColor: 'var(--color-rule)', color: 'var(--color-muted)' }}
      >
        <div className="flex items-center gap-2">
          <Sparkles className="w-3.5 h-3.5 text-purple-700" />
          <span className="font-semibold text-stone-900 uppercase">
            SECTION 05 // INTERACTIVE SYSTEMS LAB &amp; STACK
          </span>
        </div>
        <span>SOUTH [0, +900]</span>
      </div>

      {/* Live Switcher Tabs */}
      <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          {LAB_TABS.map((tab) => {
            const active = activeLab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveLab(tab.id)}
                className="px-3 py-1.5 rounded-[2px] border font-mono text-[11px] transition-colors cursor-pointer"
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

        <span className="font-hand text-base text-purple-700">
          try clicking tabs &amp; toggles inside the workbench ↓
        </span>
      </div>

      {/* Interactive Embedded Live System */}
      <div className="mt-4 h-[290px]">
        <ProjectVisualFrame projectId={activeLab} />
      </div>

      {/* 3 Discipline Capability Columns */}
      <div className="mt-5 grid grid-cols-3 gap-3.5 pt-4 border-t border-stone-200">
        {SKILL_GROUPS.map((g) => (
          <div
            key={g.id}
            className="p-3 rounded-[2px] border border-stone-200 bg-[#f6f1e7]"
          >
            <div className="font-mono text-[10px] uppercase font-bold text-stone-800">
              {g.label}
            </div>
            <div className="mt-1.5 flex flex-wrap gap-1">
              {g.items.map((item) => (
                <span
                  key={item}
                  className="px-1.5 py-0.5 rounded-[2px] bg-white border border-stone-200 font-mono text-[9.5px] text-stone-700"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="mt-5 flex items-center justify-between">
        <button
          type="button"
          onClick={() => onNavigate('home')}
          className="font-mono text-xs text-stone-600 hover:text-stone-950 flex items-center gap-1.5 cursor-pointer bg-transparent border-0"
        >
          <ArrowUp className="w-3.5 h-3.5" />
          <span>CENTER (HOME)</span>
        </button>
        <button
          type="button"
          onClick={() => onNavigate('contact')}
          className="px-3.5 py-2 rounded-[2px] bg-stone-900 hover:bg-stone-800 text-stone-100 font-mono text-xs flex items-center gap-1.5 cursor-pointer"
        >
          <span>DIRECT DISPATCH</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
}

/* =============================================================================
   ZONE 06 — CONTACT DISPATCH (SOUTH-EAST +1320, +900)
   ============================================================================= */
export function ContactZoneCard({ onNavigate }: ZoneCommonProps) {
  const [copied, setCopied] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) {
      setStatus('Please complete all fields before dispatching.');
      return;
    }

    if (PROFILE.web3formsAccessKey) {
      setSubmitting(true);
      try {
        const res = await fetch('https://api.web3forms.com/submit', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify({
            access_key: PROFILE.web3formsAccessKey,
            name: name.trim(),
            email: email.trim(),
            message: message.trim(),
          }),
        });
        const data = await res.json();
        if (res.ok && data.success) {
          setStatus('Dispatch delivered. Thank you for reaching out!');
          setName('');
          setEmail('');
          setMessage('');
        } else {
          setStatus(`Could not send automatically—email ${PROFILE.email} directly.`);
        }
      } catch {
        setStatus(`Network issue—email ${PROFILE.email} directly.`);
      } finally {
        setSubmitting(false);
      }
      return;
    }

    const subject = encodeURIComponent(`Portfolio Inquiry from ${name.trim()}`);
    const body = encodeURIComponent(
      `Hi Emmanuel,\n\n${message.trim()}\n\n— ${name.trim()} (${email.trim()})`
    );
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
    setStatus(`Opened your email draft to ${PROFILE.email}.`);
  };

  return (
    <div className="paper-sheet w-[940px] p-11 rotate-[0.5deg] select-text">
      <span
        aria-hidden="true"
        className="washi-tape pointer-events-none absolute -top-3.5 left-20 w-28 h-6 -rotate-2 z-20"
      />
      <span
        aria-hidden="true"
        className="washi-tape pointer-events-none absolute -top-3.5 right-20 w-28 h-6 rotate-2 z-20"
      />

      {/* 3D Embossed Crimson Wax Seal */}
      <div
        aria-hidden="true"
        className="wax-seal pointer-events-none absolute -top-6 left-1/2 -translate-x-1/2 w-14 h-14 rounded-full border border-red-300/25 flex items-center justify-center font-monument font-bold text-sm text-amber-100 rotate-12 z-30"
      >
        EO
      </div>

      <div
        className="flex items-center justify-between pb-4 border-b font-mono-label"
        style={{ borderColor: 'var(--color-rule)', color: 'var(--color-muted)' }}
      >
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-amber-600 inline-block" />
          <span className="font-semibold text-stone-900 uppercase">
            SECTION 06 // DIRECT DISPATCH &amp; INQUIRIES
          </span>
        </div>
        <span>SOUTH-EAST [+1320, +900]</span>
      </div>

      <div className="grid grid-cols-12 gap-8 mt-7">
        {/* Left Info */}
        <div className="col-span-5 flex flex-col justify-between gap-5">
          <div>
            <h2 className="font-display text-3xl text-stone-950 leading-tight">
              Let&rsquo;s work together.
            </h2>
            <p className="mt-2.5 text-xs text-stone-600 leading-relaxed">
              Hiring for Data Analyst, BI Engineer, or Full-Stack roles—or
              building a product through <strong>Sudd Studio</strong>? Let’s
              talk.
            </p>

            <div className="mt-5 p-4 rounded-[2px] border border-stone-200 bg-white space-y-2 font-mono text-[11px]">
              <div className="flex justify-between">
                <span className="text-stone-400">STATUS</span>
                <span className="text-emerald-700 font-semibold">
                  OPEN · 2026
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-stone-400">BASE</span>
                <span className="text-stone-800">Oakland, CA (PT)</span>
              </div>
              <div className="flex justify-between">
                <span className="text-stone-400">REPLY</span>
                <span className="text-stone-800">&lt; 24 Hours</span>
              </div>
            </div>
          </div>

          <div className="space-y-2 font-mono text-xs">
            <button
              type="button"
              onClick={handleCopy}
              className="w-full py-2.5 px-3 rounded-[2px] bg-stone-900 hover:bg-stone-800 text-stone-100 font-semibold flex items-center justify-center gap-2 cursor-pointer transition-colors"
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-400" />
                  <span>COPIED {PROFILE.email.toUpperCase()}</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" />
                  <span>{PROFILE.email.toUpperCase()}</span>
                </>
              )}
            </button>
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

        {/* Right Memo Form */}
        <form
          onSubmit={handleSubmit}
          noValidate
          className="col-span-7 p-6 rounded-[2px] border border-stone-200 bg-white space-y-3.5"
        >
          <div className="pb-2.5 border-b border-stone-200 flex items-center justify-between font-mono text-[10px]">
            <span className="font-bold text-stone-800">
              TRANSMISSION MEMORANDUM
            </span>
            <span className="text-stone-400">REF: EMMAYOBOLA.WEB.APP</span>
          </div>

          <div>
            <label className="block font-mono text-[10px] uppercase text-stone-500 mb-1">
              Your Name / Team
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Jordan Lee · Data Platform Team"
              className="w-full px-3 py-2 rounded-[2px] bg-[#faf7f0] border border-stone-300 text-xs text-stone-900 focus:outline-none focus:border-blue-600"
            />
          </div>

          <div>
            <label className="block font-mono text-[10px] uppercase text-stone-500 mb-1">
              Email Address
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@company.com"
              className="w-full px-3 py-2 rounded-[2px] bg-[#faf7f0] border border-stone-300 text-xs text-stone-900 focus:outline-none focus:border-blue-600"
            />
          </div>

          <div>
            <label className="block font-mono text-[10px] uppercase text-stone-500 mb-1">
              Message
            </label>
            <textarea
              rows={3}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Tell me about the role, analytics challenge, or project..."
              className="w-full px-3 py-2 rounded-[2px] bg-[#faf7f0] border border-stone-300 text-xs text-stone-900 resize-none focus:outline-none focus:border-blue-600"
            />
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="w-full py-2.5 rounded-[2px] bg-[#1d120c] hover:bg-[#2c1c12] text-amber-50 font-mono text-xs font-semibold tracking-wider uppercase flex items-center justify-center gap-2 cursor-pointer transition-colors disabled:opacity-60"
          >
            <Mail className="w-3.5 h-3.5" />
            <span>{submitting ? 'DISPATCHING...' : 'DISPATCH TRANSMISSION'}</span>
          </button>

          {status && (
            <p className="font-mono text-[10.5px] text-emerald-700 m-0">
              {status}
            </p>
          )}
        </form>
      </div>

      <div className="mt-6 pt-4 border-t border-stone-200 flex items-center justify-between font-mono text-[11px]">
        <button
          type="button"
          onClick={() => onNavigate('home')}
          className="text-stone-600 hover:text-stone-950 flex items-center gap-1.5 cursor-pointer bg-transparent border-0"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>RECENTER ON WALNUT DESK</span>
        </button>
        <span className="text-stone-400">
          &copy; {new Date().getFullYear()} {PROFILE.name}
        </span>
      </div>
    </div>
  );
}
