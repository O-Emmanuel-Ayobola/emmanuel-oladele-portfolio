import { useState } from 'react';
import {
  CheckCircle2,
  Cpu,
  Database,
  Layers,
  MessageSquareText,
  ShieldCheck,
  Table2,
  Terminal,
  TrendingDown,
  TrendingUp,
} from 'lucide-react';
import type { ProjectId } from '../data/portfolio';
import { soundEngine } from '../utils/soundEngine';

interface VisualProps {
  compact?: boolean;
}

/* =============================================================================
   1. E.ON NEXT — INTERACTIVE BI VIEW & SQL / CRM RECONCILIATION
   ============================================================================= */
const EON_STAGES = [
  { q: 'Q1', billing: 88, parity: 76, note: 'Legacy billing anomaly audit' },
  { q: 'Q2', billing: 80, parity: 86, note: 'SQL & Python validation live' },
  { q: 'Q3', billing: 72, parity: 95, note: 'Tableau & SAP BI dashboards' },
  { q: 'Q4', billing: 64, parity: 99, note: 'CRM migration reconciled' },
];

function EonNextVisual({ compact = false }: VisualProps) {
  const [mode, setMode] = useState<'bi' | 'sql'>('bi');
  const [activeQ, setActiveQ] = useState(3);

  return (
    <div
      className="w-full h-full flex flex-col justify-between rounded-[2px] border overflow-hidden select-none"
      style={{
        backgroundColor: 'var(--color-bg-elevated)',
        borderColor: 'var(--color-rule)',
      }}
    >
      <div
        className="flex items-center justify-between gap-2 px-4 py-2 border-b"
        style={{
          borderColor: 'var(--color-rule)',
          backgroundColor: 'var(--color-bg-soft)',
        }}
      >
        <div className="flex items-center gap-2 min-w-0">
          <span
            className="w-2 h-2 rounded-full shrink-0"
            style={{ backgroundColor: 'var(--color-green)' }}
          />
          <span className="font-mono-label truncate text-stone-600">
            E.ON NEXT · BI &amp; CRM RECONCILIATION
          </span>
        </div>

        {!compact && (
          <div className="inline-flex rounded-[2px] border border-stone-300 p-0.5 bg-white">
            <button
              type="button"
              onClick={() => {
                soundEngine.playClick();
                setMode('bi');
              }}
              className="inline-flex items-center gap-1.5 px-2.5 py-1 font-mono text-[10px] rounded-[1px] cursor-pointer"
              style={{
                backgroundColor: mode === 'bi' ? '#151c26' : 'transparent',
                color: mode === 'bi' ? '#faf7f0' : '#4b5563',
              }}
            >
              <TrendingUp className="w-3 h-3" />
              <span>BI View</span>
            </button>
            <button
              type="button"
              onClick={() => {
                soundEngine.playClick();
                setMode('sql');
              }}
              className="inline-flex items-center gap-1.5 px-2.5 py-1 font-mono text-[10px] rounded-[1px] cursor-pointer"
              style={{
                backgroundColor: mode === 'sql' ? '#151c26' : 'transparent',
                color: mode === 'sql' ? '#faf7f0' : '#4b5563',
              }}
            >
              <Terminal className="w-3 h-3" />
              <span>SQL Audit</span>
            </button>
          </div>
        )}
      </div>

      {mode === 'bi' || compact ? (
        <div
          className={
            compact
              ? 'p-4 flex-1 flex flex-col justify-between gap-3'
              : 'p-5 flex-1 flex flex-col justify-between gap-4'
          }
        >
          <div className="grid grid-cols-2 gap-3">
            <div className="p-3 rounded-[2px] border border-stone-200 bg-white">
              <div className="flex items-center justify-between font-mono text-[10px] text-stone-500">
                <span>BILLING DISCREPANCY</span>
                <TrendingDown className="w-3.5 h-3.5 text-emerald-700" />
              </div>
              <div className="mt-1 font-display text-xl text-emerald-700 leading-none">
                Streamlined
              </div>
            </div>

            <div className="p-3 rounded-[2px] border border-stone-200 bg-white">
              <div className="flex items-center justify-between font-mono text-[10px] text-stone-500">
                <span>CRM PARITY</span>
                <TrendingUp className="w-3.5 h-3.5 text-blue-700" />
              </div>
              <div className="mt-1 font-display text-xl text-blue-700 leading-none">
                99.9% Verified
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-2">
            <div className="grid grid-cols-4 gap-2.5 items-end h-20 md:h-24 pt-1">
              {EON_STAGES.map((row, idx) => {
                const isSelected = activeQ === idx;
                const inner = (
                  <>
                    <div className="flex items-end gap-1.5 h-full">
                      <div
                        className="flex-1 rounded-t-[1px] transition-opacity duration-200"
                        style={{
                          height: `${row.billing}%`,
                          backgroundColor: '#15803d',
                          opacity: isSelected ? 0.92 : 0.4,
                        }}
                      />
                      <div
                        className="flex-1 rounded-t-[1px] transition-opacity duration-200"
                        style={{
                          height: `${row.parity}%`,
                          backgroundColor: '#1d4ed8',
                          opacity: isSelected ? 0.92 : 0.4,
                        }}
                      />
                    </div>
                    <span className="font-mono text-[10px] text-stone-600 tabular-nums">
                      {row.q}
                    </span>
                  </>
                );
                return compact ? (
                  <div
                    key={row.q}
                    className="h-full flex flex-col justify-end gap-1"
                  >
                    {inner}
                  </div>
                ) : (
                  <button
                    key={row.q}
                    type="button"
                    onClick={() => {
                      soundEngine.playClick();
                      setActiveQ(idx);
                    }}
                    className="h-full flex flex-col justify-end gap-1 text-left cursor-pointer bg-transparent border-0 p-0"
                  >
                    {inner}
                  </button>
                );
              })}
            </div>

            {!compact && (
              <div className="flex items-center justify-between pt-2 border-t border-stone-200 font-mono text-[10.5px] text-stone-600">
                <span>
                  {EON_STAGES[activeQ].q}: {EON_STAGES[activeQ].note}
                </span>
                <span>SQL · Python · Tableau · SAP BI</span>
              </div>
            )}
          </div>
        </div>
      ) : (
        <div className="p-5 flex-1 flex flex-col justify-between gap-3 font-mono text-[11px]">
          <pre className="p-3.5 rounded-[2px] border border-stone-200 bg-white overflow-x-auto m-0 text-stone-800 leading-relaxed">
            <code>{`SELECT a.account_id, a.tariff_code,
       a.legacy_balance_gbp - b.crm_balance_gbp AS variance_gbp
FROM legacy_billing_extract a
JOIN target_crm_accounts b ON a.account_id = b.account_id
WHERE ABS(a.legacy_balance_gbp - b.crm_balance_gbp) > 0.01
ORDER BY ABS(variance_gbp) DESC;`}</code>
          </pre>
          <div className="grid grid-cols-3 gap-2 text-[10px] text-stone-600">
            {[
              'Thousands of Accounts Audited',
              'SAP BI Automated Views',
              'Debt Pipeline Optimized',
            ].map((item) => (
              <div
                key={item}
                className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-[2px] border border-stone-200 bg-white"
              >
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-700 shrink-0" />
                <span className="truncate">{item}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

/* =============================================================================
   2. JUMIA BIS — INTERACTIVE WEKA SENTIMENT & OPERATIONAL BOTTLENECK DASHBOARD
   ============================================================================= */
const JUMIA_CLUSTERS = [
  {
    topic: 'Logistics & Tracking',
    sentiment: '64% Negative',
    signal: 'Last-mile ETA variance & hub scan delays',
    action: 'Real-time carrier webhook + SMS ETA alerts',
    bar: 78,
  },
  {
    topic: 'Order Fulfillment',
    sentiment: '52% Mixed',
    signal: 'Stockout cancellations across 3P vendors',
    action: 'Automated vendor inventory sync threshold',
    bar: 62,
  },
  {
    topic: 'CRM & Refunds',
    sentiment: '71% Positive',
    signal: 'Fast refund turnaround lifts repeat orders',
    action: 'Prioritize VIP dispute routing in CRM',
    bar: 86,
  },
];

function JumiaBisVisual({ compact = false }: VisualProps) {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const current = JUMIA_CLUSTERS[selectedIdx];

  return (
    <div
      className="w-full h-full flex flex-col justify-between rounded-[2px] border overflow-hidden select-none"
      style={{
        backgroundColor: 'var(--color-bg-elevated)',
        borderColor: 'var(--color-rule)',
      }}
    >
      <div
        className="flex items-center justify-between gap-2 px-4 py-2 border-b"
        style={{
          borderColor: 'var(--color-rule)',
          backgroundColor: 'var(--color-bg-soft)',
        }}
      >
        <div className="flex items-center gap-2 min-w-0">
          <MessageSquareText className="w-3.5 h-3.5 text-blue-700 shrink-0" />
          <span className="font-mono-label truncate text-stone-600">
            JUMIA BIS · WEKA TEXT MINING + TABLEAU
          </span>
        </div>
        <span className="font-mono text-[10px] text-emerald-700 font-semibold">
          SENTIMENT MODEL
        </span>
      </div>

      <div className={compact ? 'p-4 flex-1 flex flex-col justify-between gap-2.5' : 'p-5 flex-1 flex flex-col justify-between gap-4'}>
        <div className="space-y-2">
          {JUMIA_CLUSTERS.map((cluster, idx) => {
            const active = selectedIdx === idx;
            const inner = (
              <>
                <div className="flex items-center justify-between text-xs">
                  <span className="font-medium text-stone-900">
                    {cluster.topic}
                  </span>
                  <span className="font-mono text-[10px] text-stone-600">
                    {cluster.sentiment}
                  </span>
                </div>
                <div className="mt-1.5 h-1.5 w-full rounded-full bg-stone-200 overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all duration-300"
                    style={{
                      width: `${cluster.bar}%`,
                      backgroundColor:
                        idx === 0
                          ? '#d97706'
                          : idx === 1
                          ? '#1d4ed8'
                          : '#15803d',
                    }}
                  />
                </div>
              </>
            );

            return compact ? (
              <div
                key={cluster.topic}
                className="px-3 py-2 rounded-[2px] border border-stone-200 bg-white"
              >
                {inner}
              </div>
            ) : (
              <button
                key={cluster.topic}
                type="button"
                onClick={() => {
                  soundEngine.playClick();
                  setSelectedIdx(idx);
                }}
                className="w-full text-left px-3.5 py-2.5 rounded-[2px] border transition-colors cursor-pointer"
                style={{
                  borderColor: active ? '#1d4ed8' : '#e5e7eb',
                  backgroundColor: active ? '#eff6ff' : '#ffffff',
                }}
              >
                {inner}
              </button>
            );
          })}
        </div>

        {!compact && (
          <div className="p-3 rounded-[2px] border border-stone-200 bg-white font-mono text-[10.5px] space-y-1">
            <div className="text-stone-500">
              DETECTED FAILURE SIGNAL:{' '}
              <span className="text-stone-900 font-medium">{current.signal}</span>
            </div>
            <div className="text-emerald-700">
              RECOMMENDED ACTION: {current.action}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

/* =============================================================================
   3. OMNI TOOL — LIVE CLIENT-SIDE WEBASSEMBLY UTILITY PREVIEW
   ============================================================================= */
type OmniMode = 'csv' | 'hash' | 'b64';

const OMNI_SAMPLES: Record<
  OmniMode,
  { label: string; input: string; output: string; time: string }
> = {
  csv: {
    label: 'JSON → CSV',
    input: '[{"account":"EON-401","status":"reconciled","delta":0.00}]',
    output: 'account,status,delta\nEON-401,reconciled,0.00',
    time: '0.4ms · Local WASM',
  },
  hash: {
    label: 'SHA-256 Privacy',
    input: 'customer_id=849201 · Oakland_CA',
    output: '9f86d081884c7d659a2feaa0c55ad015a3bf4f1b2b0b822cd15d6c15b0f00a08',
    time: '0.2ms · Zero Upload',
  },
  b64: {
    label: 'Base64 Utility',
    input: 'emmayobola.web.app // Omni Tool',
    output: 'ZW1tYXlvYm9sYS53ZWIuYXBwIC8vIE9tbmkgVG9vbA==',
    time: '0.1ms · On-Device',
  },
};

function OmniToolVisual({ compact = false }: VisualProps) {
  const [tool, setTool] = useState<OmniMode>('csv');
  const sample = OMNI_SAMPLES[tool];

  return (
    <div
      className="w-full h-full flex flex-col justify-between rounded-[2px] border overflow-hidden select-none"
      style={{
        backgroundColor: 'var(--color-bg-elevated)',
        borderColor: 'var(--color-rule)',
      }}
    >
      <div
        className="flex items-center justify-between gap-2 px-4 py-2 border-b"
        style={{
          borderColor: 'var(--color-rule)',
          backgroundColor: 'var(--color-bg-soft)',
        }}
      >
        <div className="flex items-center gap-2 min-w-0">
          <Cpu className="w-3.5 h-3.5 text-emerald-700 shrink-0" />
          <span className="font-mono-label truncate text-stone-600">
            OMNI TOOL · 25+ WASM UTILITIES
          </span>
        </div>
        <span className="inline-flex items-center gap-1 font-mono text-[10px] text-emerald-700 font-semibold">
          <ShieldCheck className="w-3 h-3" />
          0% CLOUD
        </span>
      </div>

      <div className={compact ? 'p-4 flex-1 flex flex-col justify-between gap-2' : 'p-5 flex-1 flex flex-col justify-between gap-3.5'}>
        {!compact && (
          <div className="flex flex-wrap gap-2">
            {(Object.keys(OMNI_SAMPLES) as OmniMode[]).map((k) => (
              <button
                key={k}
                type="button"
                onClick={() => {
                  soundEngine.playClick();
                  setTool(k);
                }}
                className="px-2.5 py-1 rounded-[2px] border font-mono text-[10px] cursor-pointer transition-colors"
                style={{
                  borderColor: tool === k ? '#151c26' : '#d6d3d1',
                  backgroundColor: tool === k ? '#151c26' : '#ffffff',
                  color: tool === k ? '#faf7f0' : '#4b5563',
                }}
              >
                {OMNI_SAMPLES[k].label}
              </button>
            ))}
          </div>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 flex-1">
          <div className="p-3 rounded-[2px] border border-stone-200 bg-white font-mono text-[10.5px]">
            <div className="text-[9px] uppercase text-stone-400 mb-1">
              INPUT PAYLOAD
            </div>
            <div className="text-stone-700 break-all leading-relaxed">
              {sample.input}
            </div>
          </div>

          <div className="p-3 rounded-[2px] border border-emerald-200 bg-emerald-50/40 font-mono text-[10.5px]">
            <div className="text-[9px] uppercase text-emerald-700 mb-1">
              CLIENT OUTPUT ({sample.time})
            </div>
            <div className="text-stone-900 break-all whitespace-pre-wrap leading-relaxed">
              {sample.output}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* =============================================================================
   4. PROPERTY RADAR & REAL ESTATE MANAGEMENT SYSTEM — 3NF ERD + LEDGER
   ============================================================================= */
const UNITS_DATA = [
  { unit: 'OAK-104', tenant: 'M. Vance', status: 'Occupied', leaseEnd: 'Aug 2027' },
  { unit: 'OAK-209', tenant: 'D. Chen', status: 'Renewal Due', leaseEnd: 'Jan 2027' },
  { unit: 'OAK-312', tenant: '—', status: 'Vacant', leaseEnd: 'Ready' },
];

function PropertyRadarVisual({ compact = false }: VisualProps) {
  const [view, setView] = useState<'schema' | 'ledger'>('schema');

  return (
    <div
      className="w-full h-full flex flex-col justify-between rounded-[2px] border overflow-hidden select-none"
      style={{
        backgroundColor: 'var(--color-bg-elevated)',
        borderColor: 'var(--color-rule)',
      }}
    >
      <div
        className="flex items-center justify-between gap-2 px-4 py-2 border-b"
        style={{
          borderColor: 'var(--color-rule)',
          backgroundColor: 'var(--color-bg-soft)',
        }}
      >
        <div className="flex items-center gap-2 min-w-0">
          <Database className="w-3.5 h-3.5 text-blue-700 shrink-0" />
          <span className="font-mono-label truncate text-stone-600">
            PROPERTY RADAR · 3NF RELATIONAL ERD
          </span>
        </div>

        {!compact && (
          <div className="inline-flex rounded-[2px] border border-stone-300 p-0.5 bg-white">
            <button
              type="button"
              onClick={() => {
                soundEngine.playClick();
                setView('schema');
              }}
              className="inline-flex items-center gap-1 px-2 py-1 font-mono text-[10px] rounded-[1px] cursor-pointer"
              style={{
                backgroundColor: view === 'schema' ? '#151c26' : 'transparent',
                color: view === 'schema' ? '#faf7f0' : '#4b5563',
              }}
            >
              <Layers className="w-3 h-3" />
              <span>ERD</span>
            </button>
            <button
              type="button"
              onClick={() => {
                soundEngine.playClick();
                setView('ledger');
              }}
              className="inline-flex items-center gap-1 px-2 py-1 font-mono text-[10px] rounded-[1px] cursor-pointer"
              style={{
                backgroundColor: view === 'ledger' ? '#151c26' : 'transparent',
                color: view === 'ledger' ? '#faf7f0' : '#4b5563',
              }}
            >
              <Table2 className="w-3 h-3" />
              <span>Leases</span>
            </button>
          </div>
        )}
      </div>

      {view === 'schema' || compact ? (
        <div className="p-4 md:p-5 flex-1 flex flex-col justify-center gap-3">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
            {[
              { name: 'properties', pk: 'property_id', rel: '1 : N' },
              { name: 'units', pk: 'unit_id', rel: '1 : N' },
              { name: 'leases', pk: 'lease_id', rel: 'N : 1' },
              { name: 'payments', pk: 'txn_id', rel: 'N : 1' },
            ].map((tbl, idx) => (
              <div
                key={tbl.name}
                className="p-3 rounded-[2px] border bg-white"
                style={{ borderColor: idx === 2 ? '#1d4ed8' : '#e5e7eb' }}
              >
                <div className="flex items-center justify-between font-mono text-[11px] font-semibold text-stone-900">
                  <span>{tbl.name}</span>
                  <span className="text-[9px] text-emerald-700">{tbl.rel}</span>
                </div>
                <div className="mt-2 pt-1.5 border-t border-stone-100 font-mono text-[10px] text-stone-500">
                  PK {tbl.pk}
                </div>
              </div>
            ))}
          </div>
          {!compact && (
            <div className="font-mono text-[10px] text-stone-500 flex justify-between pt-2 border-t border-stone-200">
              <span>UCD → BPMN → 3NF ERD → UAT Validated</span>
              <span className="text-blue-700">First-Class BSc Capstone</span>
            </div>
          )}
        </div>
      ) : (
        <div className="p-5 flex-1 flex flex-col justify-center">
          <div className="rounded-[2px] border border-stone-200 bg-white divide-y divide-stone-100">
            {UNITS_DATA.map((row) => (
              <div
                key={row.unit}
                className="grid grid-cols-4 gap-2 px-3.5 py-2.5 text-xs items-center"
              >
                <span className="font-mono text-stone-900">{row.unit}</span>
                <span className="text-stone-600">{row.tenant}</span>
                <span
                  className="font-mono text-[10.5px]"
                  style={{
                    color:
                      row.status === 'Occupied'
                        ? '#15803d'
                        : row.status === 'Renewal Due'
                        ? '#1d4ed8'
                        : '#78716c',
                  }}
                >
                  {row.status}
                </span>
                <span className="text-right font-mono text-[10.5px] text-stone-500">
                  {row.leaseEnd}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

/* =============================================================================
   5. SUDD STUDIO — REAL LIVE CLIENT BUILDS GALLERY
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
    <div
      className="w-full h-full flex flex-col rounded-[2px] border overflow-hidden select-none"
      style={{
        backgroundColor: 'var(--color-bg-elevated)',
        borderColor: 'var(--color-rule)',
      }}
    >
      <div
        className="flex flex-wrap items-center justify-between gap-2 px-4 py-2 border-b"
        style={{
          borderColor: 'var(--color-rule)',
          backgroundColor: 'var(--color-bg-soft)',
        }}
      >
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

      <div className="relative flex-1 bg-stone-900 overflow-hidden min-h-[290px]">
        <img
          src={current.img}
          alt={current.caption}
          className="w-full h-full object-cover object-top block"
        />
      </div>

      <div className="px-4 py-2 border-t border-stone-200 bg-white font-mono text-[10.5px] text-stone-600">
        {current.caption}
      </div>
    </div>
  );
}

function OmniToolGalleryVisual() {
  const [tab, setTab] = useState<'home' | 'directory' | 'demo'>('home');

  return (
    <div
      className="w-full h-full flex flex-col rounded-[2px] border overflow-hidden select-none"
      style={{
        backgroundColor: 'var(--color-bg-elevated)',
        borderColor: 'var(--color-rule)',
      }}
    >
      <div
        className="flex flex-wrap items-center justify-between gap-2 px-4 py-2 border-b"
        style={{
          borderColor: 'var(--color-rule)',
          backgroundColor: 'var(--color-bg-soft)',
        }}
      >
        <div className="flex items-center gap-1">
          {(
            [
              { id: 'home', label: 'Live App Home' },
              { id: 'directory', label: '43 Tools Directory' },
              { id: 'demo', label: 'WASM Preview' },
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

      {tab === 'demo' ? (
        <div className="flex-1">
          <OmniToolVisual />
        </div>
      ) : (
        <div className="relative flex-1 bg-[#07151a] overflow-hidden min-h-[300px]">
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
      )}
    </div>
  );
}

/* =============================================================================
   SMART WRAPPER: REAL LIVE SCREENSHOTS FIRST, INTERACTIVE WALKTHROUGHS FOR NDA/DATA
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
      return compact ? (
        <OmniToolVisual compact />
      ) : (
        <OmniToolGalleryVisual />
      );
    case 'sudd-studio':
      return <SuddStudioVisual compact={compact} />;
    case 'jumia-bis':
      return <JumiaBisVisual compact={compact} />;
    case 'property-radar':
      return <PropertyRadarVisual compact={compact} />;
  }
}
