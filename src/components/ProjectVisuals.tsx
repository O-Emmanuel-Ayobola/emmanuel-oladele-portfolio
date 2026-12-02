import { useState } from 'react';
import { Database, FileCode2, GitBranch, Layers, Terminal } from 'lucide-react';
import type { ProjectId } from '../data/portfolio';
import { soundEngine } from '../utils/soundEngine';

interface VisualProps {
  compact?: boolean;
}

/* =============================================================================
   1. E.ON NEXT — HONEST SQL RECONCILIATION & BI PIPELINE ARTIFACT (NDA-SAFE)
   Zero fabricated chart metrics or synthetic KPI cards.
   ============================================================================= */
const EON_PIPELINE = [
  {
    stage: '01 · Extraction & Audit',
    tools: 'SQL · Python · Excel',
    detail:
      'Isolate tariff variances and balance mismatches across legacy consumer billing extracts prior to statement runs.',
  },
  {
    stage: '02 · Executive Reporting',
    tools: 'Tableau · SAP BI',
    detail:
      'Standardized portfolio health views tracking arrears aging, debt recovery queues, and resolution turnaround.',
  },
  {
    stage: '03 · CRM Cutover Parity',
    tools: 'SQL Validation Scripts',
    detail:
      'Pre- and post-migration account reconciliation across thousands of customer records safeguarding billing compliance.',
  },
];

function EonNextVisual({ compact = false }: VisualProps) {
  const [mode, setMode] = useState<'sql' | 'pipeline'>('sql');

  return (
    <div className="w-full h-full flex flex-col justify-between rounded-[2px] border border-stone-200 bg-[#fffdf9] overflow-hidden">
      <div className="flex flex-wrap items-center justify-between gap-2 px-3.5 py-2 border-b border-stone-200 bg-[#f2ede4]">
        <div className="flex items-center gap-2 min-w-0">
          <Terminal className="w-3.5 h-3.5 text-stone-600 shrink-0" />
          <span className="font-mono text-[10px] text-stone-700 truncate">
            E.ON NEXT · SQL &amp; BI ARCHITECTURE (NDA)
          </span>
        </div>

        {!compact && (
          <div className="inline-flex rounded-[2px] border border-stone-300 p-0.5 bg-white">
            <button
              type="button"
              onClick={() => {
                soundEngine.playClick();
                setMode('sql');
              }}
              className="px-2.5 py-1 font-mono text-[10px] rounded-[1px] cursor-pointer border-0"
              style={{
                backgroundColor: mode === 'sql' ? '#171513' : 'transparent',
                color: mode === 'sql' ? '#faf7f2' : '#57524c',
              }}
            >
              SQL Audit
            </button>
            <button
              type="button"
              onClick={() => {
                soundEngine.playClick();
                setMode('pipeline');
              }}
              className="px-2.5 py-1 font-mono text-[10px] rounded-[1px] cursor-pointer border-0"
              style={{
                backgroundColor: mode === 'pipeline' ? '#171513' : 'transparent',
                color: mode === 'pipeline' ? '#faf7f2' : '#57524c',
              }}
            >
              Pipeline
            </button>
          </div>
        )}
      </div>

      {mode === 'sql' ? (
        <div className="p-3.5 sm:p-4 flex-1 flex flex-col justify-between gap-3 font-mono text-[10.5px] sm:text-[11px]">
          <pre className="p-3 rounded-[2px] border border-stone-200 bg-[#faf7f2] overflow-x-auto m-0 text-stone-800 leading-relaxed">
            <code>{`-- CRM Cutover Balance Parity Check
SELECT a.account_id,
       a.tariff_code,
       a.legacy_balance - b.crm_balance AS variance
FROM   legacy_billing_extract a
JOIN   target_crm_accounts b
  ON   a.account_id = b.account_id
WHERE  ABS(a.legacy_balance - b.crm_balance) > 0.01
ORDER  BY ABS(variance) DESC;`}</code>
          </pre>
          <div className="flex flex-wrap items-center justify-between gap-2 text-[10px] text-stone-500">
            <span>SQL · Python (Pandas) · Tableau · SAP BI</span>
            <span>Representative NDA-safe query pattern</span>
          </div>
        </div>
      ) : (
        <div className="p-4 flex-1 flex flex-col justify-center gap-2.5">
          {EON_PIPELINE.map((item) => (
            <div
              key={item.stage}
              className="p-3 rounded-[2px] border border-stone-200 bg-[#faf7f2]"
            >
              <div className="flex flex-wrap items-baseline justify-between gap-2 font-mono text-[10.5px]">
                <span className="font-semibold text-stone-900">{item.stage}</span>
                <span className="text-[#9a4a18]">{item.tools}</span>
              </div>
              <p className="mt-1 text-xs text-stone-600 leading-snug m-0">
                {item.detail}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

/* =============================================================================
   2. JUMIA BIS — HONEST WEKA TEXT-MINING & TABLEAU METHODOLOGY
   Zero fabricated percentages or fake bar gauges.
   ============================================================================= */
const JUMIA_STAGES = [
  {
    phase: '01 · Corpus Preparation',
    tool: 'WEKA StringToWordVector',
    detail: 'Tokenization, lowercase normalization, and stop-word removal on unstructured consumer app reviews.',
  },
  {
    phase: '02 · Classification',
    tool: 'WEKA Text Mining',
    detail: 'Grouped operational complaints across last-mile logistics tracking, 3P stockouts, and post-purchase refunds.',
  },
  {
    phase: '03 · Executive BI Views',
    tool: 'Tableau Dashboards',
    detail: 'Mapped categorized pain points against supply-chain fulfillment stages and CRM retention playbooks.',
  },
];

function JumiaBisVisual({ compact = false }: VisualProps) {
  return (
    <div className="w-full h-full flex flex-col justify-between rounded-[2px] border border-stone-200 bg-[#fffdf9] overflow-hidden">
      <div className="flex items-center justify-between gap-2 px-3.5 py-2 border-b border-stone-200 bg-[#f2ede4]">
        <div className="flex items-center gap-2 min-w-0">
          <GitBranch className="w-3.5 h-3.5 text-stone-600 shrink-0" />
          <span className="font-mono text-[10px] text-stone-700 truncate">
            JUMIA BIS · WEKA TEXT MINING + TABLEAU
          </span>
        </div>
        <span className="font-mono text-[9.5px] text-stone-500 shrink-0">
          METHODOLOGY
        </span>
      </div>

      <div className={compact ? 'p-3.5 flex-1 flex flex-col justify-center gap-2' : 'p-4 sm:p-5 flex-1 flex flex-col justify-center gap-3'}>
        {JUMIA_STAGES.map((st) => (
          <div
            key={st.phase}
            className="p-2.5 sm:p-3 rounded-[2px] border border-stone-200 bg-[#faf7f2]"
          >
            <div className="flex flex-wrap items-baseline justify-between gap-2 font-mono text-[10px]">
              <span className="font-semibold text-stone-900">{st.phase}</span>
              <span className="text-[#9a4a18]">{st.tool}</span>
            </div>
            <p className="mt-1 text-[11.5px] sm:text-xs text-stone-600 leading-snug m-0">
              {st.detail}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

/* =============================================================================
   3. PROPERTY RADAR & REMS — HONEST 3NF ERD SCHEMA & SDLC ARTIFACT
   Zero fake tenant rows ("M. Vance" / "D. Chen" removed completely).
   ============================================================================= */
const ERD_TABLES = [
  { name: 'properties', pk: 'property_id', fk: 'broker_id', rel: '1 : N' },
  { name: 'units', pk: 'unit_id', fk: 'property_id', rel: '1 : N' },
  { name: 'leases', pk: 'lease_id', fk: 'unit_id, tenant_id', rel: 'N : 1' },
  { name: 'payments', pk: 'payment_id', fk: 'lease_id', rel: 'N : 1' },
];

const SDLC_STEPS = [
  'Qualitative interviews & broker transparency gap analysis',
  'BPMN 2.0 leasing workflow models & functional specifications',
  '3NF relational SQL schema eliminating redundant lease records',
  'Interactive Figma prototypes validated through unit, integration & UAT testing',
];

function PropertyRadarVisual({ compact = false }: VisualProps) {
  const [view, setView] = useState<'erd' | 'sdlc'>('erd');

  return (
    <div className="w-full h-full flex flex-col justify-between rounded-[2px] border border-stone-200 bg-[#fffdf9] overflow-hidden">
      <div className="flex flex-wrap items-center justify-between gap-2 px-3.5 py-2 border-b border-stone-200 bg-[#f2ede4]">
        <div className="flex items-center gap-2 min-w-0">
          <Database className="w-3.5 h-3.5 text-stone-600 shrink-0" />
          <span className="font-mono text-[10px] text-stone-700 truncate">
            PROPERTY RADAR · 3NF RELATIONAL SCHEMA
          </span>
        </div>

        {!compact && (
          <div className="inline-flex rounded-[2px] border border-stone-300 p-0.5 bg-white">
            <button
              type="button"
              onClick={() => {
                soundEngine.playClick();
                setView('erd');
              }}
              className="inline-flex items-center gap-1 px-2 py-1 font-mono text-[10px] rounded-[1px] cursor-pointer border-0"
              style={{
                backgroundColor: view === 'erd' ? '#171513' : 'transparent',
                color: view === 'erd' ? '#faf7f2' : '#57524c',
              }}
            >
              <Layers className="w-3 h-3" />
              <span>3NF ERD</span>
            </button>
            <button
              type="button"
              onClick={() => {
                soundEngine.playClick();
                setView('sdlc');
              }}
              className="inline-flex items-center gap-1 px-2 py-1 font-mono text-[10px] rounded-[1px] cursor-pointer border-0"
              style={{
                backgroundColor: view === 'sdlc' ? '#171513' : 'transparent',
                color: view === 'sdlc' ? '#faf7f2' : '#57524c',
              }}
            >
              <FileCode2 className="w-3 h-3" />
              <span>SDLC / UAT</span>
            </button>
          </div>
        )}
      </div>

      {view === 'erd' || compact ? (
        <div className="p-3.5 sm:p-4 flex-1 flex flex-col justify-center gap-3">
          <div className="grid grid-cols-2 gap-2.5">
            {ERD_TABLES.map((tbl) => (
              <div
                key={tbl.name}
                className="p-2.5 sm:p-3 rounded-[2px] border border-stone-200 bg-[#faf7f2]"
              >
                <div className="flex items-center justify-between font-mono text-[11px] font-semibold text-stone-900">
                  <span>{tbl.name}</span>
                  <span className="text-[9.5px] text-[#9a4a18]">{tbl.rel}</span>
                </div>
                <div className="mt-1.5 pt-1.5 border-t border-stone-200/80 font-mono text-[9.5px] text-stone-600 space-y-0.5">
                  <div>PK · {tbl.pk}</div>
                  <div className="truncate text-stone-500">FK · {tbl.fk}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div className="p-4 sm:p-5 flex-1 flex flex-col justify-center">
          <ol className="m-0 pl-5 space-y-2.5 text-xs sm:text-sm text-stone-700">
            {SDLC_STEPS.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ol>
        </div>
      )}
    </div>
  );
}

/* =============================================================================
   4. SUDD STUDIO — REAL LIVE CLIENT BUILDS GALLERY
   ============================================================================= */
const SUDD_GALLERY = [
  {
    id: 'studio',
    label: 'Sudd Studio',
    img: '/images/suddstudio-live.jpg',
    caption: 'suddstudio.com — Creative technology studio & digital craft',
    href: 'https://suddstudio.com',
  },
  {
    id: 'triple-chris',
    label: 'Triple Chris LLC',
    img: '/images/triplechris-live.jpg',
    caption: 'triplechrislogistic.web.app — Forney, TX freight & owner-operator portal',
    href: 'https://triplechrislogistic.web.app',
  },
  {
    id: 'swahili-spot',
    label: 'Swahili Spot',
    img: '/images/swahili-spot-live.jpg',
    caption: 'suddstudio.com/work/swahili-spot — Oakland East African hospitality',
    href: 'https://suddstudio.com/work/swahili-spot',
  },
  {
    id: 'damos',
    label: 'Damos Vet',
    img: '/images/damos-live.jpg',
    caption: 'suddstudio.com/work/damos-animal-hospital — Veterinary care hub',
    href: 'https://suddstudio.com/work/damos-animal-hospital',
  },
  {
    id: 'lightsome',
    label: 'Lightsome',
    img: '/images/lightsome-live.jpg',
    caption: 'suddstudio.com/work/lightsome — Next.js + PostgreSQL school platform',
    href: 'https://suddstudio.com/work/lightsome',
  },
];

function SuddStudioVisual({ compact = false }: VisualProps) {
  const [idx, setIdx] = useState(0);
  const current = SUDD_GALLERY[idx];

  if (compact) {
    return (
      <div className="w-full h-full rounded-[2px] border border-stone-200 overflow-hidden bg-stone-100">
        <img
          src="/images/suddstudio-live.jpg"
          alt="Sudd Studio live website screenshot"
          className="w-full h-full object-cover object-top block"
          loading="lazy"
        />
      </div>
    );
  }

  return (
    <div className="w-full h-full flex flex-col rounded-[2px] border border-stone-200 bg-[#fffdf9] overflow-hidden">
      <div className="flex flex-wrap items-center justify-between gap-2 px-3.5 py-2 border-b border-stone-200 bg-[#f2ede4]">
        <div className="flex flex-wrap items-center gap-1">
          {SUDD_GALLERY.map((item, i) => (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                soundEngine.playClick();
                setIdx(i);
              }}
              className="px-2.5 py-1 rounded-[2px] font-mono text-[10px] cursor-pointer border-0 transition-colors"
              style={{
                backgroundColor: idx === i ? '#171513' : 'transparent',
                color: idx === i ? '#faf7f2' : '#57524c',
              }}
            >
              {item.label}
            </button>
          ))}
        </div>

        <a
          href={current.href}
          target="_blank"
          rel="noopener noreferrer"
          className="font-mono text-[10px] text-[#9a4a18] hover:underline"
        >
          Open Live ↗
        </a>
      </div>

      <div className="relative flex-1 bg-stone-900 overflow-hidden aspect-[16/10]">
        <img
          src={current.img}
          alt={current.caption}
          className="w-full h-full object-cover object-top block"
        />
      </div>

      <div className="px-3.5 py-2 border-t border-stone-200 bg-white font-mono text-[10.5px] text-stone-600">
        {current.caption}
      </div>
    </div>
  );
}

/* =============================================================================
   5. OMNITOOL — REAL LIVE SCREENSHOT GALLERY (HOME + 43 TOOLS DIRECTORY)
   ============================================================================= */
function OmniToolGalleryVisual() {
  const [tab, setTab] = useState<'home' | 'directory'>('home');

  return (
    <div className="w-full h-full flex flex-col rounded-[2px] border border-stone-200 bg-[#fffdf9] overflow-hidden">
      <div className="flex flex-wrap items-center justify-between gap-2 px-3.5 py-2 border-b border-stone-200 bg-[#f2ede4]">
        <div className="flex items-center gap-1">
          {(
            [
              { id: 'home', label: 'Live App Home' },
              { id: 'directory', label: '43 Tools Directory' },
            ] as const
          ).map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => {
                soundEngine.playClick();
                setTab(t.id);
              }}
              className="px-2.5 py-1 rounded-[2px] font-mono text-[10px] cursor-pointer border-0 transition-colors"
              style={{
                backgroundColor: tab === t.id ? '#171513' : 'transparent',
                color: tab === t.id ? '#faf7f2' : '#57524c',
              }}
            >
              {t.label}
            </button>
          ))}
        </div>

        <a
          href="https://omnitool.suddstudio.com"
          target="_blank"
          rel="noopener noreferrer"
          className="font-mono text-[10px] text-[#9a4a18] hover:underline"
        >
          omnitool.suddstudio.com ↗
        </a>
      </div>

      <div className="relative flex-1 bg-[#07151a] overflow-hidden aspect-[16/10]">
        <img
          src={
            tab === 'home'
              ? '/images/omnitool-live.jpg'
              : '/images/omnitool-tools-live.jpg'
          }
          alt="Live screenshot of OmniTool WebAssembly suite"
          className="w-full h-full object-cover object-top block"
        />
      </div>
    </div>
  );
}

/* =============================================================================
   WRAPPER: REAL LIVE SCREENSHOTS FIRST, DOCUMENTARY ARTIFACTS FOR NDA/ACADEMIC
   ============================================================================= */
interface ProjectVisualFrameProps {
  projectId: ProjectId;
  imageSrc?: string;
  imageAlt?: string;
  compact?: boolean;
}

export function ProjectVisualFrame({
  projectId,
  imageSrc,
  imageAlt,
  compact = false,
}: ProjectVisualFrameProps) {
  if (compact && imageSrc) {
    return (
      <div className="w-full h-full rounded-[2px] border border-stone-200 overflow-hidden bg-stone-900">
        <img
          src={imageSrc}
          alt={imageAlt || ''}
          className="w-full h-full object-cover object-top block"
          loading="lazy"
        />
      </div>
    );
  }

  switch (projectId) {
    case 'eon-next':
      return <EonNextVisual compact={compact} />;
    case 'omni-tool':
      return <OmniToolGalleryVisual />;
    case 'sudd-studio':
      return <SuddStudioVisual compact={compact} />;
    case 'jumia-bis':
      return <JumiaBisVisual compact={compact} />;
    case 'property-radar':
      return <PropertyRadarVisual compact={compact} />;
  }
}
