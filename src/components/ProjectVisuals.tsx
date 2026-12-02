import { useState } from 'react';
import {
  BarChart3,
  Database,
  FileCode2,
  GitBranch,
  Layers,
  Terminal,
} from 'lucide-react';
import type { ProjectId } from '../data/portfolio';
import { soundEngine } from '../utils/soundEngine';

interface VisualProps {
  compact?: boolean;
}

/* =============================================================================
   1. E.ON NEXT — VECTOR RECONCILIATION ARCHITECTURE CHART + SQL AUDIT (NDA-SAFE)
   ============================================================================= */
const EON_STAGES = [
  {
    id: 'extract',
    short: 'Extract',
    label: '01 · Legacy Billing Extract',
    tools: 'SQL · Python · Excel',
    barWidth: 100,
    detail:
      'Ingested residential tariff, meter-read, and statement ledgers across legacy billing tables.',
  },
  {
    id: 'audit',
    short: 'Audit',
    label: '02 · Discrepancy Isolation',
    tools: 'SQL Variance Joins',
    barWidth: 82,
    detail:
      'Isolated recurring tariff misalignments and balance anomalies before statement dispatch.',
  },
  {
    id: 'bi',
    short: 'BI Views',
    label: '03 · Executive Dashboards',
    tools: 'Tableau · SAP BI',
    barWidth: 92,
    detail:
      'Automated leadership reporting on portfolio health, arrears aging, and debt-resolution queues.',
  },
  {
    id: 'crm',
    short: 'CRM Cutover',
    label: '04 · Account Reconciliation',
    tools: 'Migration Parity Scripts',
    barWidth: 98,
    detail:
      'Validated thousands of customer accounts across CRM migrations with full compliance parity.',
  },
];

function EonNextVisual({ compact = false }: VisualProps) {
  const [mode, setMode] = useState<'chart' | 'sql'>('chart');
  const [activeStage, setActiveStage] = useState(3);

  return (
    <div className="w-full h-full flex flex-col justify-between rounded-[2px] border border-stone-200 bg-[#fffdf9] overflow-hidden">
      <div className="flex flex-wrap items-center justify-between gap-2 px-3.5 py-2 border-b border-stone-200 bg-[#f2ede4]">
        <div className="flex items-center gap-2 min-w-0">
          <BarChart3 className="w-3.5 h-3.5 text-[#9a4a18] shrink-0" />
          <span className="font-mono text-[10px] text-stone-700 truncate">
            E.ON NEXT · BI &amp; CRM RECONCILIATION (NDA)
          </span>
        </div>

        {!compact && (
          <div className="inline-flex rounded-[2px] border border-stone-300 p-0.5 bg-white">
            <button
              type="button"
              onClick={() => {
                soundEngine.playClick();
                setMode('chart');
              }}
              className="inline-flex items-center gap-1 px-2.5 py-1 font-mono text-[10px] rounded-[1px] cursor-pointer border-0"
              style={{
                backgroundColor: mode === 'chart' ? '#171513' : 'transparent',
                color: mode === 'chart' ? '#faf7f2' : '#57524c',
              }}
            >
              <BarChart3 className="w-3 h-3" />
              <span>Pipeline Flow</span>
            </button>
            <button
              type="button"
              onClick={() => {
                soundEngine.playClick();
                setMode('sql');
              }}
              className="inline-flex items-center gap-1 px-2.5 py-1 font-mono text-[10px] rounded-[1px] cursor-pointer border-0"
              style={{
                backgroundColor: mode === 'sql' ? '#171513' : 'transparent',
                color: mode === 'sql' ? '#faf7f2' : '#57524c',
              }}
            >
              <Terminal className="w-3 h-3" />
              <span>SQL Audit</span>
            </button>
          </div>
        )}
      </div>

      {mode === 'chart' ? (
        <div className="p-3.5 sm:p-4 flex-1 flex flex-col justify-between gap-3">
          {/* Clean Vector SVG Pipeline & Parity Architecture Chart */}
          <svg
            viewBox="0 0 520 158"
            className="w-full h-auto block"
            role="img"
            aria-label="E.ON Next data reconciliation workflow from legacy billing extract to CRM cutover"
          >
            {/* Subtle horizontal editorial gridlines */}
            {[24, 62, 100, 138].map((y) => (
              <line
                key={y}
                x1="126"
                y1={y}
                x2="508"
                y2={y}
                stroke="#ebe4d7"
                strokeWidth="1"
              />
            ))}

            {EON_STAGES.map((st, idx) => {
              const y = 12 + idx * 37;
              const isSelected = activeStage === idx;
              const barLen = Math.round((st.barWidth / 100) * 356);
              return (
                <g
                  key={st.id}
                  onClick={() => {
                    if (!compact) {
                      soundEngine.playClick();
                      setActiveStage(idx);
                    }
                  }}
                  style={{ cursor: compact ? 'default' : 'pointer' }}
                >
                  <text
                    x="4"
                    y={y + 15}
                    fill={isSelected ? '#171513' : '#6b655e'}
                    fontSize="10.5"
                    fontFamily="IBM Plex Mono, monospace"
                    fontWeight={isSelected ? '600' : '400'}
                  >
                    0{idx + 1} · {st.short}
                  </text>

                  {/* Track */}
                  <rect
                    x="126"
                    y={y + 4}
                    width="374"
                    height="15"
                    rx="1.5"
                    fill="#f2ede4"
                  />
                  {/* Active Editorial Bar */}
                  <rect
                    x="126"
                    y={y + 4}
                    width={barLen}
                    height="15"
                    rx="1.5"
                    fill={
                      idx === 3
                        ? '#1e5638'
                        : isSelected
                        ? '#9a4a18'
                        : '#8c7e70'
                    }
                    opacity={isSelected ? 1 : 0.72}
                  />
                  {/* Stage Tools Tag */}
                  <text
                    x={Math.min(494, 134 + barLen)}
                    y={y + 15}
                    textAnchor={barLen > 240 ? 'end' : 'start'}
                    fill={barLen > 240 ? '#faf7f2' : '#57524c'}
                    fontSize="9"
                    fontFamily="IBM Plex Mono, monospace"
                    dx={barLen > 240 ? -8 : 8}
                  >
                    {st.tools}
                  </text>
                </g>
              );
            })}
          </svg>

          <div className="p-2.5 sm:p-3 rounded-[2px] border border-stone-200 bg-[#faf7f2] text-xs">
            <div className="flex flex-wrap items-baseline justify-between gap-2 font-mono text-[10px]">
              <span className="font-semibold text-stone-900">
                {EON_STAGES[activeStage].label}
              </span>
              <span className="text-[#9a4a18]">
                {EON_STAGES[activeStage].tools}
              </span>
            </div>
            <p className="mt-1 text-stone-600 leading-snug m-0">
              {EON_STAGES[activeStage].detail}
            </p>
          </div>
        </div>
      ) : (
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
            <span>Representative NDA-safe reconciliation pattern</span>
          </div>
        </div>
      )}
    </div>
  );
}

/* =============================================================================
   2. JUMIA BIS — TABLEAU-STYLE VECTOR BOTTLENECK MATRIX + WEKA PIPELINE
   ============================================================================= */
const JUMIA_CLUSTERS = [
  {
    id: 'logistics',
    name: 'Logistics & Tracking',
    severity: 'High Friction',
    impactX: 84,
    volumeY: 28,
    radius: 18,
    tone: '#9a4a18',
    finding:
      'WEKA tokenization clustered delivery ETA variance and hub scan delays as the top source of negative customer reviews.',
    action: 'Surface live carrier scan milestones directly in order tracking.',
  },
  {
    id: 'fulfillment',
    name: '3P Vendor Stockouts',
    severity: 'Moderate Friction',
    impactX: 60,
    volumeY: 56,
    radius: 14,
    tone: '#b47b34',
    finding:
      'Post-checkout cancellations clustered around third-party marketplace sellers with delayed inventory sync.',
    action: 'Enforce automated vendor stock thresholds before order confirmation.',
  },
  {
    id: 'payments',
    name: 'Checkout & Payments',
    severity: 'Targeted Friction',
    impactX: 44,
    volumeY: 82,
    radius: 11,
    tone: '#57524c',
    finding:
      'Mobile payment retries created duplicate pending holds requiring manual support reconciliation.',
    action: 'Add idempotent payment retry tokens & instant status webhooks.',
  },
  {
    id: 'crm',
    name: 'Refunds & CRM',
    severity: 'Retention Driver',
    impactX: 24,
    volumeY: 42,
    radius: 13,
    tone: '#1e5638',
    finding:
      'Prompt refund resolution correlated strongly with repeat-order sentiment in classified review corpora.',
    action: 'Route repeat-buyer refund tickets through priority CRM queues.',
  },
];

const JUMIA_STAGES = [
  {
    phase: '01 · Corpus Preparation',
    tool: 'WEKA StringToWordVector',
    detail:
      'Tokenization, lowercase normalization, and stop-word removal on unstructured consumer app reviews.',
  },
  {
    phase: '02 · Classification',
    tool: 'WEKA Text Mining',
    detail:
      'Categorized recurring operational failures across logistics tracking, 3P stockouts, payments, and CRM refunds.',
  },
  {
    phase: '03 · Executive BI Views',
    tool: 'Tableau Dashboards',
    detail:
      'Mapped classified pain-point clusters directly onto supply-chain fulfillment stages for leadership action.',
  },
];

function JumiaBisVisual({ compact = false }: VisualProps) {
  const [tab, setTab] = useState<'matrix' | 'weka'>('matrix');
  const [selectedIdx, setSelectedIdx] = useState(0);
  const active = JUMIA_CLUSTERS[selectedIdx];

  return (
    <div className="w-full h-full flex flex-col justify-between rounded-[2px] border border-stone-200 bg-[#fffdf9] overflow-hidden">
      <div className="flex flex-wrap items-center justify-between gap-2 px-3.5 py-2 border-b border-stone-200 bg-[#f2ede4]">
        <div className="flex items-center gap-2 min-w-0">
          <GitBranch className="w-3.5 h-3.5 text-[#9a4a18] shrink-0" />
          <span className="font-mono text-[10px] text-stone-700 truncate">
            JUMIA BIS · WEKA TEXT MINING + TABLEAU
          </span>
        </div>

        {!compact && (
          <div className="inline-flex rounded-[2px] border border-stone-300 p-0.5 bg-white">
            <button
              type="button"
              onClick={() => {
                soundEngine.playClick();
                setTab('matrix');
              }}
              className="px-2.5 py-1 font-mono text-[10px] rounded-[1px] cursor-pointer border-0"
              style={{
                backgroundColor: tab === 'matrix' ? '#171513' : 'transparent',
                color: tab === 'matrix' ? '#faf7f2' : '#57524c',
              }}
            >
              Impact Matrix
            </button>
            <button
              type="button"
              onClick={() => {
                soundEngine.playClick();
                setTab('weka');
              }}
              className="px-2.5 py-1 font-mono text-[10px] rounded-[1px] cursor-pointer border-0"
              style={{
                backgroundColor: tab === 'weka' ? '#171513' : 'transparent',
                color: tab === 'weka' ? '#faf7f2' : '#57524c',
              }}
            >
              WEKA Pipeline
            </button>
          </div>
        )}
      </div>

      {tab === 'matrix' ? (
        <div className="p-3.5 sm:p-4 flex-1 flex flex-col justify-between gap-2.5">
          {/* Crisp Tableau-Inspired Vector Quadrant Scatter Matrix */}
          <svg
            viewBox="0 0 520 156"
            className="w-full h-auto block"
            role="img"
            aria-label="Jumia BIS operational friction quadrant chart derived from WEKA review clustering"
          >
            <rect
              x="44"
              y="10"
              width="462"
              height="120"
              fill="#faf7f2"
              stroke="#ded6c7"
              strokeWidth="1"
            />
            {/* Quadrant crosshairs */}
            <line
              x1="275"
              y1="10"
              x2="275"
              y2="130"
              stroke="#ded6c7"
              strokeDasharray="4 4"
            />
            <line
              x1="44"
              y1="70"
              x2="506"
              y2="70"
              stroke="#ded6c7"
              strokeDasharray="4 4"
            />

            {/* Axis Labels */}
            <text
              x="275"
              y="148"
              textAnchor="middle"
              fill="#78716c"
              fontSize="9.5"
              fontFamily="IBM Plex Mono, monospace"
            >
              OPERATIONAL FRICTION SEVERITY →
            </text>
            <text
              x="14"
              y="72"
              textAnchor="middle"
              fill="#78716c"
              fontSize="9"
              fontFamily="IBM Plex Mono, monospace"
              transform="rotate(-90 14 72)"
            >
              REVIEW VOLUME ↑
            </text>

            {/* Cluster Nodes */}
            {JUMIA_CLUSTERS.map((c, idx) => {
              const cx = 56 + (c.impactX / 100) * 432;
              const cy = 18 + (c.volumeY / 100) * 100;
              const isSelected = selectedIdx === idx;
              return (
                <g
                  key={c.id}
                  onClick={() => {
                    if (!compact) {
                      soundEngine.playClick();
                      setSelectedIdx(idx);
                    }
                  }}
                  style={{ cursor: compact ? 'default' : 'pointer' }}
                >
                  {isSelected && (
                    <circle
                      cx={cx}
                      cy={cy}
                      r={c.radius + 5}
                      fill="none"
                      stroke={c.tone}
                      strokeWidth="1.4"
                      strokeDasharray="3 2"
                    />
                  )}
                  <circle
                    cx={cx}
                    cy={cy}
                    r={c.radius}
                    fill={c.tone}
                    fillOpacity={isSelected ? 0.9 : 0.65}
                  />
                  <text
                    x={cx}
                    y={cy + c.radius + 12}
                    textAnchor="middle"
                    fill="#171513"
                    fontSize="9.5"
                    fontFamily="IBM Plex Mono, monospace"
                    fontWeight={isSelected ? '600' : '400'}
                  >
                    {c.name}
                  </text>
                </g>
              );
            })}
          </svg>

          <div className="p-2.5 sm:p-3 rounded-[2px] border border-stone-200 bg-[#faf7f2] text-xs">
            <div className="flex flex-wrap items-baseline justify-between gap-2 font-mono text-[10px]">
              <span className="font-semibold text-stone-900">{active.name}</span>
              <span style={{ color: active.tone }}>{active.severity}</span>
            </div>
            <p className="mt-1 text-stone-600 leading-snug m-0">
              {active.finding}
            </p>
            {!compact && (
              <p className="mt-1.5 font-mono text-[10px] text-[#1e5638] m-0">
                Action: {active.action}
              </p>
            )}
          </div>
        </div>
      ) : (
        <div className="p-4 flex-1 flex flex-col justify-center gap-2.5">
          {JUMIA_STAGES.map((st) => (
            <div
              key={st.phase}
              className="p-3 rounded-[2px] border border-stone-200 bg-[#faf7f2]"
            >
              <div className="flex flex-wrap items-baseline justify-between gap-2 font-mono text-[10px]">
                <span className="font-semibold text-stone-900">{st.phase}</span>
                <span className="text-[#9a4a18]">{st.tool}</span>
              </div>
              <p className="mt-1 text-xs text-stone-600 leading-snug m-0">
                {st.detail}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

/* =============================================================================
   3. PROPERTY RADAR & REMS — INTERACTIVE VECTOR 3NF CROW'S-FOOT ERD + SDLC
   ============================================================================= */
const ERD_NODES = [
  {
    id: 'properties',
    x: 16,
    y: 20,
    pk: 'property_id',
    cols: ['broker_id (FK)', 'address_line', 'market_zone'],
  },
  {
    id: 'units',
    x: 196,
    y: 20,
    pk: 'unit_id',
    cols: ['property_id (FK)', 'unit_code', 'status'],
  },
  {
    id: 'leases',
    x: 376,
    y: 20,
    pk: 'lease_id',
    cols: ['unit_id (FK)', 'tenant_id (FK)', 'end_date'],
  },
  {
    id: 'tenants',
    x: 106,
    y: 122,
    pk: 'tenant_id',
    cols: ['full_name', 'verified_id'],
  },
  {
    id: 'payments',
    x: 336,
    y: 122,
    pk: 'payment_id',
    cols: ['lease_id (FK)', 'amount_paid'],
  },
];

const SDLC_STEPS = [
  'Qualitative interviews & broker transparency gap analysis',
  'BPMN 2.0 leasing workflow models & functional specifications',
  '3NF relational SQL schema eliminating redundant lease records',
  'Interactive Figma prototypes validated through unit, integration & UAT testing',
];

function PropertyRadarVisual({ compact = false }: VisualProps) {
  const [view, setView] = useState<'erd' | 'editorial' | 'sdlc'>('erd');

  return (
    <div className="w-full h-full flex flex-col justify-between rounded-[2px] border border-stone-200 bg-[#fffdf9] overflow-hidden">
      <div className="flex flex-wrap items-center justify-between gap-2 px-3.5 py-2 border-b border-stone-200 bg-[#f2ede4]">
        <div className="flex items-center gap-2 min-w-0">
          <Database className="w-3.5 h-3.5 text-[#9a4a18] shrink-0" />
          <span className="font-mono text-[10px] text-stone-700 truncate">
            PROPERTY RADAR · 3NF RELATIONAL ERD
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
                setView('editorial');
              }}
              className="inline-flex items-center gap-1 px-2 py-1 font-mono text-[10px] rounded-[1px] cursor-pointer border-0"
              style={{
                backgroundColor:
                  view === 'editorial' ? '#171513' : 'transparent',
                color: view === 'editorial' ? '#faf7f2' : '#57524c',
              }}
            >
              <span>Concept</span>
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

      {view === 'editorial' && !compact ? (
        <div className="relative flex-1 bg-stone-900 overflow-hidden aspect-[16/10]">
          <img
            src="/images/property-radar-editorial.jpg"
            alt="Property Radar commercial real estate concept architectural view"
            className="w-full h-full object-cover block"
          />
        </div>
      ) : view === 'erd' || compact ? (
        <div className="p-3 sm:p-4 flex-1 flex flex-col justify-center">
          <svg
            viewBox="0 0 536 202"
            className="w-full h-auto block"
            role="img"
            aria-label="Third Normal Form Entity Relationship Diagram connecting properties, units, leases, tenants, and payments"
          >
            {/* Crow's-foot Relational Connectors */}
            <g stroke="#9a4a18" strokeWidth="1.4" fill="none">
              {/* properties 1:N units */}
              <line x1="158" y1="54" x2="196" y2="54" />
              <path d="M188 49 L196 54 L188 59" />
              {/* units 1:N leases */}
              <line x1="338" y1="54" x2="376" y2="54" />
              <path d="M368 49 L376 54 L368 59" />
              {/* tenants 1:N leases */}
              <path d="M248 156 L300 156 L300 100 L376 74" />
              {/* leases 1:N payments */}
              <path d="M446 96 L446 122" />
              <path d="M441 114 L446 122 L451 114" />
            </g>

            {/* Cardinality Labels */}
            <g
              fill="#78716c"
              fontSize="8.5"
              fontFamily="IBM Plex Mono, monospace"
            >
              <text x="167" y="47">
                1:N
              </text>
              <text x="347" y="47">
                1:N
              </text>
              <text x="454" y="113">
                1:N
              </text>
            </g>

            {/* Entity Boxes */}
            {ERD_NODES.map((node) => (
              <g key={node.id} transform={`translate(${node.x}, ${node.y})`}>
                <rect
                  width="142"
                  height={node.cols.length > 2 ? 76 : 64}
                  rx="2"
                  fill="#faf7f2"
                  stroke={node.id === 'leases' ? '#9a4a18' : '#c9bfb0'}
                  strokeWidth={node.id === 'leases' ? '1.4' : '1'}
                />
                <rect
                  width="142"
                  height="21"
                  rx="1"
                  fill={node.id === 'leases' ? '#171513' : '#ece5d8'}
                />
                <text
                  x="8"
                  y="14"
                  fill={node.id === 'leases' ? '#faf7f2' : '#171513'}
                  fontSize="10"
                  fontFamily="IBM Plex Mono, monospace"
                  fontWeight="600"
                >
                  {node.id}
                </text>
                <text
                  x="8"
                  y="35"
                  fill="#9a4a18"
                  fontSize="8.8"
                  fontFamily="IBM Plex Mono, monospace"
                  fontWeight="600"
                >
                  PK {node.pk}
                </text>
                {node.cols.map((col, ci) => (
                  <text
                    key={col}
                    x="8"
                    y={48 + ci * 11.5}
                    fill="#57524c"
                    fontSize="8.4"
                    fontFamily="IBM Plex Mono, monospace"
                  >
                    {col}
                  </text>
                ))}
              </g>
            ))}
          </svg>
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
    caption:
      'triplechrislogistic.web.app — Forney, TX freight & owner-operator portal',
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
    caption:
      'suddstudio.com/work/lightsome — Next.js + PostgreSQL school platform',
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
   WRAPPER: REAL LIVE SCREENSHOTS FIRST, VECTOR CHARTS & ERD FOR DATA/NDA WORK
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
