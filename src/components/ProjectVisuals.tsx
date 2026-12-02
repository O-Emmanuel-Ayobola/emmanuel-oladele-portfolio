import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import {
  CheckCircle2,
  Database,
  Layers,
  Radio,
  Table2,
  Terminal,
  TrendingDown,
  TrendingUp,
} from 'lucide-react';
import type { ProjectId } from '../data/portfolio';

interface VisualProps {
  compact?: boolean;
}

/* =============================================================================
   1. E.ON NEXT — INTERACTIVE ENERGY ANALYTICS & SQL/PYTHON PIPELINE VISUAL
   ============================================================================= */
const EON_QUARTERS = [
  { q: 'Q1', billIdx: 100, recovery: 68, note: 'Baseline legacy reporting' },
  { q: 'Q2', billIdx: 97, recovery: 72, note: 'Tariff anomaly audit live' },
  { q: 'Q3', billIdx: 94, recovery: 76, note: 'Cohort scoring deployed' },
  { q: 'Q4', billIdx: 90, recovery: 83, note: '-10% bills · +15% recovery' },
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
      {/* Top Bar */}
      <div
        className="flex items-center justify-between gap-2 px-4 py-2.5 border-b"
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
          <span
            className="font-mono-label truncate"
            style={{ color: 'var(--color-muted)' }}
          >
            E.ON NEXT · ANONYMIZED TELEMETRY
          </span>
        </div>

        {!compact && (
          <div
            className="inline-flex rounded-[2px] border p-0.5"
            style={{
              borderColor: 'var(--color-rule)',
              backgroundColor: 'var(--color-bg)',
            }}
          >
            <button
              type="button"
              onClick={() => setMode('bi')}
              className="inline-flex items-center gap-1.5 px-2.5 py-1 font-mono-label text-[0.68rem] rounded-[1px] transition-colors cursor-pointer"
              style={{
                backgroundColor:
                  mode === 'bi' ? 'var(--color-text)' : 'transparent',
                color: mode === 'bi' ? 'var(--color-bg)' : 'var(--color-muted)',
              }}
            >
              <TrendingUp className="w-3 h-3" />
              <span>BI View</span>
            </button>
            <button
              type="button"
              onClick={() => setMode('sql')}
              className="inline-flex items-center gap-1.5 px-2.5 py-1 font-mono-label text-[0.68rem] rounded-[1px] transition-colors cursor-pointer"
              style={{
                backgroundColor:
                  mode === 'sql' ? 'var(--color-text)' : 'transparent',
                color:
                  mode === 'sql' ? 'var(--color-bg)' : 'var(--color-muted)',
              }}
            >
              <Terminal className="w-3 h-3" />
              <span>SQL Logic</span>
            </button>
          </div>
        )}
      </div>

      {/* Body */}
      {mode === 'bi' || compact ? (
        <div className={compact ? 'p-4 flex-1 flex flex-col justify-between gap-3' : 'p-5 md:p-7 flex-1 flex flex-col justify-between gap-6'}>
          {/* KPI Row */}
          <div className="grid grid-cols-2 gap-3">
            <div
              className="p-3 rounded-[2px] border"
              style={{
                borderColor: 'var(--color-rule)',
                backgroundColor: 'var(--color-bg)',
              }}
            >
              <div className="flex items-center justify-between">
                <span
                  className="font-mono-label text-[0.66rem]"
                  style={{ color: 'var(--color-muted)' }}
                >
                  AVG CUSTOMER BILL
                </span>
                <TrendingDown
                  className="w-3.5 h-3.5"
                  style={{ color: 'var(--color-green)' }}
                />
              </div>
              <div
                className="mt-1 font-display tabular-nums text-2xl md:text-3xl leading-none"
                style={{ color: 'var(--color-green)' }}
              >
                -10%
              </div>
            </div>

            <div
              className="p-3 rounded-[2px] border"
              style={{
                borderColor: 'var(--color-rule)',
                backgroundColor: 'var(--color-bg)',
              }}
            >
              <div className="flex items-center justify-between">
                <span
                  className="font-mono-label text-[0.66rem]"
                  style={{ color: 'var(--color-muted)' }}
                >
                  DEBT RECOVERY
                </span>
                <TrendingUp
                  className="w-3.5 h-3.5"
                  style={{ color: 'var(--color-blue)' }}
                />
              </div>
              <div
                className="mt-1 font-display tabular-nums text-2xl md:text-3xl leading-none"
                style={{ color: 'var(--color-blue)' }}
              >
                +15%
              </div>
            </div>
          </div>

          {/* Interactive Cohort Bars */}
          <div className="flex flex-col gap-2">
            <div className="grid grid-cols-4 gap-2.5 items-end h-24 md:h-32 pt-2">
              {EON_QUARTERS.map((row, idx) => {
                const isSelected = activeQ === idx;
                const barContent = (
                  <>
                    <div className="flex items-end gap-1.5 h-full">
                      <motion.div
                        initial={{ scaleY: 0 }}
                        animate={{ scaleY: 1 }}
                        transition={{ duration: 0.55, delay: idx * 0.07 }}
                        className="flex-1 rounded-t-[1px] origin-bottom transition-opacity"
                        style={{
                          height: `${row.billIdx * 0.85}%`,
                          backgroundColor: 'var(--color-green)',
                          opacity: isSelected ? 0.95 : 0.45,
                        }}
                      />
                      <motion.div
                        initial={{ scaleY: 0 }}
                        animate={{ scaleY: 1 }}
                        transition={{ duration: 0.55, delay: idx * 0.07 + 0.08 }}
                        className="flex-1 rounded-t-[1px] origin-bottom transition-opacity"
                        style={{
                          height: `${row.recovery}%`,
                          backgroundColor: 'var(--color-blue)',
                          opacity: isSelected ? 0.95 : 0.45,
                        }}
                      />
                    </div>
                    <span
                      className="font-mono-label text-[0.65rem] tabular-nums"
                      style={{
                        color: isSelected
                          ? 'var(--color-text)'
                          : 'var(--color-subtle)',
                      }}
                    >
                      {row.q}
                    </span>
                  </>
                );

                return compact ? (
                  <div
                    key={row.q}
                    className="h-full flex flex-col justify-end gap-1.5 text-left"
                  >
                    {barContent}
                  </div>
                ) : (
                  <button
                    key={row.q}
                    type="button"
                    onClick={() => setActiveQ(idx)}
                    onMouseEnter={() => setActiveQ(idx)}
                    className="h-full flex flex-col justify-end gap-1.5 text-left group cursor-pointer bg-transparent border-0 p-0"
                  >
                    {barContent}
                  </button>
                );
              })}
            </div>

            {!compact && (
              <div
                className="flex flex-wrap items-center justify-between gap-2 pt-2.5 border-t font-mono-label text-[0.68rem]"
                style={{
                  borderColor: 'var(--color-rule)',
                  color: 'var(--color-muted)',
                }}
              >
                <span>
                  {EON_QUARTERS[activeQ].q}: {EON_QUARTERS[activeQ].note}
                </span>
                <span className="flex items-center gap-3">
                  <span className="inline-flex items-center gap-1">
                    <span
                      className="w-2 h-2 rounded-[1px]"
                      style={{ backgroundColor: 'var(--color-green)' }}
                    />
                    Bill Index
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <span
                      className="w-2 h-2 rounded-[1px]"
                      style={{ backgroundColor: 'var(--color-blue)' }}
                    />
                    Recovery Rate
                  </span>
                </span>
              </div>
            )}
          </div>
        </div>
      ) : (
        <div className="p-5 md:p-7 flex-1 flex flex-col justify-between gap-4 font-mono text-[0.76rem] leading-relaxed">
          <pre
            className="p-4 rounded-[2px] border overflow-x-auto m-0"
            style={{
              backgroundColor: 'var(--color-bg)',
              borderColor: 'var(--color-rule)',
              color: 'var(--color-text)',
            }}
          >
            <code>{`WITH cohort_usage AS (
  SELECT account_id, tariff_band,
         AVG(kwh_monthly) AS avg_kwh,
         SUM(arrears_gbp) AS open_debt
  FROM enterprise_billing_ledger
  WHERE billing_period >= DATE '2023-01-01'
  GROUP BY account_id, tariff_band
)
SELECT tariff_band,
       COUNT(*) AS accounts_audited,
       ROUND(AVG(open_debt), 2) AS avg_arrears_gbp
FROM cohort_usage
WHERE avg_kwh > tariff_p90_threshold
GROUP BY tariff_band
ORDER BY avg_arrears_gbp DESC;`}</code>
          </pre>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
            {[
              'CRM Record Parity Verified',
              'SAP BI Scheduled Views',
              'Pandas Anomaly Flagging',
            ].map((item) => (
              <div
                key={item}
                className="flex items-center gap-2 px-3 py-2 rounded-[2px] border text-[0.7rem]"
                style={{
                  borderColor: 'var(--color-rule)',
                  backgroundColor: 'var(--color-bg)',
                  color: 'var(--color-muted)',
                }}
              >
                <CheckCircle2
                  className="w-3.5 h-3.5 shrink-0"
                  style={{ color: 'var(--color-green)' }}
                />
                <span>{item}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

/* =============================================================================
   2. SUDD STUDIO — INTERACTIVE LIVE MENU & FIRESTORE SYNC SIMULATOR
   ============================================================================= */
const INITIAL_MENU = [
  { id: 'm1', name: 'Smoky Jollof Tasting Tray', serves: '25 guests', available: true },
  { id: 'm2', name: 'Chargrilled Suya Skewers', serves: '40 pcs', available: true },
  { id: 'm3', name: 'Sweet Plantain Canapé Box', serves: '30 pcs', available: false },
];

function SuddStudioVisual({ compact = false }: VisualProps) {
  const [menu, setMenu] = useState(INITIAL_MENU);
  const [lastSyncMs, setLastSyncMs] = useState(38);
  const [pulseCount, setPulseCount] = useState(0);

  const toggleItem = (id: string) => {
    if (compact) return;
    setMenu((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, available: !item.available } : item
      )
    );
    setLastSyncMs(28 + Math.floor(Math.random() * 24));
    setPulseCount((c) => c + 1);
  };

  const liveCount = menu.filter((m) => m.available).length;

  return (
    <div
      className="w-full h-full flex flex-col justify-between rounded-[2px] border overflow-hidden select-none"
      style={{
        backgroundColor: 'var(--color-bg-elevated)',
        borderColor: 'var(--color-rule)',
      }}
    >
      <div
        className="flex items-center justify-between gap-2 px-4 py-2.5 border-b"
        style={{
          borderColor: 'var(--color-rule)',
          backgroundColor: 'var(--color-bg-soft)',
        }}
      >
        <div className="flex items-center gap-2 min-w-0">
          <Radio
            className="w-3.5 h-3.5 shrink-0"
            style={{ color: 'var(--color-green)' }}
          />
          <span
            className="font-mono-label truncate"
            style={{ color: 'var(--color-muted)' }}
          >
            FIRESTORE LIVE SYNC · {lastSyncMs}ms
          </span>
        </div>
        <span
          className="font-mono-label text-[0.68rem] tabular-nums"
          style={{ color: 'var(--color-green)' }}
        >
          {liveCount}/{menu.length} LIVE
        </span>
      </div>

      <div
        className={
          compact
            ? 'p-4 flex-1 flex flex-col justify-between gap-2.5'
            : 'p-5 md:p-7 flex-1 grid grid-cols-1 md:grid-cols-2 gap-5 items-stretch'
        }
      >
        {/* Kitchen Admin Toggle Panel */}
        <div className="flex flex-col justify-between gap-2.5">
          <div className="flex items-center justify-between">
            <span
              className="font-mono-label text-[0.68rem]"
              style={{ color: 'var(--color-subtle)' }}
            >
              {compact ? 'LIVE MENU STATE' : 'KITCHEN ADMIN — CLICK TO TOGGLE'}
            </span>
          </div>

          <div className="flex flex-col gap-2">
            {menu.map((item) => {
              const rowStyle = {
                borderColor: item.available
                  ? 'var(--color-rule-strong)'
                  : 'var(--color-rule)',
                backgroundColor: 'var(--color-bg)',
              };
              const rowInner = (
                <>
                  <div className="min-w-0">
                    <div
                      className="text-[0.82rem] font-medium truncate"
                      style={{
                        color: item.available
                          ? 'var(--color-text)'
                          : 'var(--color-muted)',
                        textDecoration: item.available
                          ? 'none'
                          : 'line-through',
                      }}
                    >
                      {item.name}
                    </div>
                    {!compact && (
                      <div
                        className="font-mono-label text-[0.65rem]"
                        style={{ color: 'var(--color-subtle)' }}
                      >
                        {item.serves}
                      </div>
                    )}
                  </div>

                  <span
                    className="shrink-0 font-mono-label text-[0.64rem] px-2 py-0.5 rounded-[2px]"
                    style={{
                      backgroundColor: item.available
                        ? 'var(--color-green-soft)'
                        : 'var(--color-bg-soft)',
                      color: item.available
                        ? 'var(--color-green)'
                        : 'var(--color-muted)',
                    }}
                  >
                    {item.available ? 'LIVE' : 'PAUSED'}
                  </span>
                </>
              );

              return compact ? (
                <div
                  key={item.id}
                  className="flex items-center justify-between gap-3 px-3 py-2.5 rounded-[2px] border text-left"
                  style={rowStyle}
                >
                  {rowInner}
                </div>
              ) : (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => toggleItem(item.id)}
                  className="flex items-center justify-between gap-3 px-3 py-2.5 rounded-[2px] border text-left transition-colors cursor-pointer"
                  style={rowStyle}
                >
                  {rowInner}
                </button>
              );
            })}
          </div>
        </div>

        {/* Storefront Snapshot (Full Mode) */}
        {!compact && (
          <div
            className="p-4 rounded-[2px] border flex flex-col justify-between gap-4"
            style={{
              borderColor: 'var(--color-rule)',
              backgroundColor: 'var(--color-bg)',
            }}
          >
            <div>
              <div className="flex items-center justify-between pb-2.5 border-b" style={{ borderColor: 'var(--color-rule)' }}>
                <span
                  className="font-mono-label text-[0.68rem]"
                  style={{ color: 'var(--color-blue)' }}
                >
                  CUSTOMER BOOKING QUEUE
                </span>
                <motion.span
                  key={pulseCount}
                  initial={{ opacity: 0.3, scale: 0.92 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="font-mono-label text-[0.64rem]"
                  style={{ color: 'var(--color-green)' }}
                >
                  SYNCED
                </motion.span>
              </div>

              <div className="mt-3 space-y-2.5">
                <div className="flex items-center justify-between text-[0.82rem]">
                  <span style={{ color: 'var(--color-text)' }}>
                    #BK-204 · Tech Mixer (60)
                  </span>
                  <span
                    className="font-mono-label text-[0.65rem]"
                    style={{ color: 'var(--color-green)' }}
                  >
                    CONFIRMED
                  </span>
                </div>
                <div className="flex items-center justify-between text-[0.82rem]">
                  <span style={{ color: 'var(--color-text)' }}>
                    #BK-205 · Studio Launch (35)
                  </span>
                  <span
                    className="font-mono-label text-[0.65rem]"
                    style={{ color: 'var(--color-blue)' }}
                  >
                    IN PREP
                  </span>
                </div>
                <div className="flex items-center justify-between text-[0.82rem]">
                  <span style={{ color: 'var(--color-muted)' }}>
                    Storefront selectable items
                  </span>
                  <span
                    className="font-mono-label tabular-nums text-[0.72rem]"
                    style={{ color: 'var(--color-text)' }}
                  >
                    {liveCount} active packages
                  </span>
                </div>
              </div>
            </div>

            <div
              className="pt-3 border-t font-mono-label text-[0.66rem]"
              style={{
                borderColor: 'var(--color-rule)',
                color: 'var(--color-subtle)',
              }}
            >
              onSnapshot(collection(db, &quot;menus&quot;)) → Zero stale orders
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

/* =============================================================================
   3. PROPERTY RADAR — RELATIONAL ER SCHEMA & OCCUPANCY LEDGER VISUAL
   ============================================================================= */
const UNITS_DATA = [
  { unit: 'OAK-104', tenant: 'M. Vance', status: 'Occupied', leaseEnd: 'Aug 2027' },
  { unit: 'OAK-209', tenant: 'D. Chen', status: 'Renewal Due', leaseEnd: 'Jan 2027' },
  { unit: 'OAK-312', tenant: '—', status: 'Vacant', leaseEnd: 'Ready' },
  { unit: 'OAK-405', tenant: 'A. Patel', status: 'Occupied', leaseEnd: 'Nov 2027' },
];

function PropertyRadarVisual({ compact = false }: VisualProps) {
  const [view, setView] = useState<'schema' | 'ledger'>('schema');
  const [filter, setFilter] = useState<'All' | 'Occupied' | 'Renewal Due' | 'Vacant'>('All');

  const filteredUnits =
    filter === 'All'
      ? UNITS_DATA
      : UNITS_DATA.filter((u) => u.status === filter);

  return (
    <div
      className="w-full h-full flex flex-col justify-between rounded-[2px] border overflow-hidden select-none"
      style={{
        backgroundColor: 'var(--color-bg-elevated)',
        borderColor: 'var(--color-rule)',
      }}
    >
      <div
        className="flex items-center justify-between gap-2 px-4 py-2.5 border-b"
        style={{
          borderColor: 'var(--color-rule)',
          backgroundColor: 'var(--color-bg-soft)',
        }}
      >
        <div className="flex items-center gap-2 min-w-0">
          <Database
            className="w-3.5 h-3.5 shrink-0"
            style={{ color: 'var(--color-blue)' }}
          />
          <span
            className="font-mono-label truncate"
            style={{ color: 'var(--color-muted)' }}
          >
            PROPERTY RADAR · RELATIONAL CORE
          </span>
        </div>

        {!compact && (
          <div
            className="inline-flex rounded-[2px] border p-0.5"
            style={{
              borderColor: 'var(--color-rule)',
              backgroundColor: 'var(--color-bg)',
            }}
          >
            <button
              type="button"
              onClick={() => setView('schema')}
              className="inline-flex items-center gap-1.5 px-2.5 py-1 font-mono-label text-[0.68rem] rounded-[1px] cursor-pointer"
              style={{
                backgroundColor:
                  view === 'schema' ? 'var(--color-text)' : 'transparent',
                color:
                  view === 'schema' ? 'var(--color-bg)' : 'var(--color-muted)',
              }}
            >
              <Layers className="w-3 h-3" />
              <span>ER Schema</span>
            </button>
            <button
              type="button"
              onClick={() => setView('ledger')}
              className="inline-flex items-center gap-1.5 px-2.5 py-1 font-mono-label text-[0.68rem] rounded-[1px] cursor-pointer"
              style={{
                backgroundColor:
                  view === 'ledger' ? 'var(--color-text)' : 'transparent',
                color:
                  view === 'ledger' ? 'var(--color-bg)' : 'var(--color-muted)',
              }}
            >
              <Table2 className="w-3 h-3" />
              <span>Occupancy</span>
            </button>
          </div>
        )}
      </div>

      {view === 'schema' || compact ? (
        <div className={compact ? 'p-4 flex-1 flex items-center' : 'p-5 md:p-7 flex-1 flex flex-col justify-center gap-4'}>
          <div className="w-full grid grid-cols-2 sm:grid-cols-4 gap-2.5">
            {[
              { name: 'properties', pk: 'property_id', fk: 'owner_id', rel: '1 : N' },
              { name: 'units', pk: 'unit_id', fk: 'property_id', rel: '1 : N' },
              { name: 'leases', pk: 'lease_id', fk: 'unit_id', rel: 'N : 1' },
              { name: 'tenants', pk: 'tenant_id', fk: 'email_uniq', rel: '1 : N' },
            ].map((tbl, idx) => (
              <div
                key={tbl.name}
                className="p-3 rounded-[2px] border flex flex-col justify-between gap-2"
                style={{
                  borderColor:
                    idx === 2 ? 'var(--color-blue)' : 'var(--color-rule)',
                  backgroundColor: 'var(--color-bg)',
                }}
              >
                <div className="flex items-center justify-between gap-1">
                  <span
                    className="font-mono text-[0.72rem] font-medium"
                    style={{ color: 'var(--color-text)' }}
                  >
                    {tbl.name}
                  </span>
                  <span
                    className="font-mono text-[0.6rem]"
                    style={{ color: 'var(--color-green)' }}
                  >
                    {tbl.rel}
                  </span>
                </div>
                <div
                  className="pt-2 border-t font-mono text-[0.64rem] space-y-0.5"
                  style={{
                    borderColor: 'var(--color-rule)',
                    color: 'var(--color-muted)',
                  }}
                >
                  <div>PK {tbl.pk}</div>
                  {!compact && (
                    <div style={{ color: 'var(--color-subtle)' }}>
                      FK {tbl.fk}
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>

          {!compact && (
            <div
              className="flex flex-wrap items-center justify-between gap-2 pt-3 border-t font-mono-label text-[0.68rem]"
              style={{
                borderColor: 'var(--color-rule)',
                color: 'var(--color-muted)',
              }}
            >
              <span>Normalized 3NF SQL schema · Foreign-key integrity enforced</span>
              <span style={{ color: 'var(--color-blue)' }}>
                Python API + React Ledger
              </span>
            </div>
          )}
        </div>
      ) : (
        <div className="p-5 md:p-7 flex-1 flex flex-col gap-4">
          <div className="flex flex-wrap gap-2">
            {(['All', 'Occupied', 'Renewal Due', 'Vacant'] as const).map(
              (status) => (
                <button
                  key={status}
                  type="button"
                  onClick={() => setFilter(status)}
                  className="px-2.5 py-1 rounded-[2px] border font-mono-label text-[0.68rem] cursor-pointer transition-colors"
                  style={{
                    borderColor:
                      filter === status
                        ? 'var(--color-blue)'
                        : 'var(--color-rule)',
                    backgroundColor:
                      filter === status
                        ? 'var(--color-blue-soft)'
                        : 'var(--color-bg)',
                    color:
                      filter === status
                        ? 'var(--color-blue)'
                        : 'var(--color-muted)',
                  }}
                >
                  {status}
                </button>
              )
            )}
          </div>

          <div
            className="rounded-[2px] border overflow-hidden divide-y"
            style={{
              borderColor: 'var(--color-rule)',
              backgroundColor: 'var(--color-bg)',
            }}
          >
            {filteredUnits.map((row) => (
              <div
                key={row.unit}
                className="grid grid-cols-4 gap-2 px-3.5 py-2.5 text-[0.8rem] items-center"
                style={{ borderColor: 'var(--color-rule)' }}
              >
                <span
                  className="font-mono text-[0.74rem]"
                  style={{ color: 'var(--color-text)' }}
                >
                  {row.unit}
                </span>
                <span style={{ color: 'var(--color-muted)' }}>
                  {row.tenant}
                </span>
                <span
                  className="font-mono text-[0.68rem]"
                  style={{
                    color:
                      row.status === 'Occupied'
                        ? 'var(--color-green)'
                        : row.status === 'Renewal Due'
                        ? 'var(--color-blue)'
                        : 'var(--color-muted)',
                  }}
                >
                  {row.status}
                </span>
                <span
                  className="text-right font-mono text-[0.72rem] tabular-nums"
                  style={{ color: 'var(--color-subtle)' }}
                >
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
   SMART WRAPPER: SHOWS REAL SCREENSHOT IF PRESENT, OTHERWISE INTERACTIVE VISUAL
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
  const [imageLoaded, setImageLoaded] = useState(false);

  useEffect(() => {
    setImageLoaded(false);
    if (!imageSrc) return;
    let active = true;
    const probe = new Image();
    probe.onload = () => {
      if (active && probe.naturalWidth > 0) {
        setImageLoaded(true);
      }
    };
    probe.src = imageSrc;
    return () => {
      active = false;
    };
  }, [imageSrc]);

  if (imageLoaded && imageSrc) {
    return (
      <div
        className="w-full h-full rounded-[2px] border overflow-hidden"
        style={{
          borderColor: 'var(--color-rule)',
          backgroundColor: 'var(--color-bg-soft)',
        }}
      >
        <img
          src={imageSrc}
          alt={imageAlt || ''}
          className="w-full h-full object-cover block"
          loading={compact ? 'lazy' : 'eager'}
        />
      </div>
    );
  }

  switch (projectId) {
    case 'eon-next':
      return <EonNextVisual compact={compact} />;
    case 'sudd-studio':
      return <SuddStudioVisual compact={compact} />;
    case 'property-radar':
      return <PropertyRadarVisual compact={compact} />;
  }
}
