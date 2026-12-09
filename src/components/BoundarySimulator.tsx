import { useState } from 'react';
import { AlertTriangle, CheckCircle2 } from 'lucide-react';

type ScenarioId = 'valid' | 'oversized' | 'malformed';

interface BoundaryScenario {
  id: ScenarioId;
  label: string;
  inputSummary: string;
  status: 'accepted' | 'rejected';
  stoppedAtStep: number;
  outcomeTitle: string;
  outcomeDetail: string;
  steps: {
    step: string;
    state: 'pass' | 'fail' | 'skipped';
    note: string;
  }[];
}

const SCENARIOS: BoundaryScenario[] = [
  {
    id: 'valid',
    label: 'Valid 12-Row CSV (1.8 KB)',
    inputSummary: 'sample_monthly_revenue.csv · 12 rows · 4 columns',
    status: 'accepted',
    stoppedAtStep: 4,
    outcomeTitle: 'Accepted · Deterministic Trend & ±2σ Outliers Computed',
    outcomeDetail:
      'Parsed off-thread inside Web Worker in < 4ms. Trend (+80.7%) and Month 09 (+2.49σ) anomaly render beside raw rows.',
    steps: [
      {
        step: '01. Input Gate',
        state: 'pass',
        note: '1.8 KB passes ≤ 5 MB ceiling.',
      },
      {
        step: '02. Web Worker',
        state: 'pass',
        note: '12 rows pass ≤ 20,000-row limit.',
      },
      {
        step: '03. Rule Engine',
        state: 'pass',
        note: 'Detects 3 numeric columns; computes μ, σ, trend.',
      },
      {
        step: '04. UI Render',
        state: 'pass',
        note: 'Plots SVG points + inspectable raw table.',
      },
    ],
  },
  {
    id: 'oversized',
    label: 'Oversized Export (6.4 MB)',
    inputSummary: 'annual_ledger_export.csv · 6.4 MB',
    status: 'rejected',
    stoppedAtStep: 1,
    outcomeTitle: 'Rejected at Stage 01 · Explicit Error Returned',
    outcomeDetail:
      'File exceeds the 5 MB browser memory ceiling. Rejected immediately before FileReader allocation—never silently reverts to sample data.',
    steps: [
      {
        step: '01. Input Gate',
        state: 'fail',
        note: '6.4 MB > 5.0 MB cap -> throws explicit validation error.',
      },
      {
        step: '02. Web Worker',
        state: 'skipped',
        note: 'Not spawned; browser memory protected.',
      },
      {
        step: '03. Rule Engine',
        state: 'skipped',
        note: 'Skipped cleanly.',
      },
      {
        step: '04. UI Render',
        state: 'fail',
        note: 'Displays role="alert" rejection banner.',
      },
    ],
  },
  {
    id: 'malformed',
    label: 'Text-Only / No Numeric Cols',
    inputSummary: 'notes_dump.csv · 420 rows · 0 numeric columns',
    status: 'rejected',
    stoppedAtStep: 3,
    outcomeTitle: 'Rejected at Stage 03 · No Numeric Columns Found',
    outcomeDetail:
      'Worker parses text cleanly without crashing the UI thread, detects zero columns with ≥ 60% numeric values, and surfaces actionable guidance.',
    steps: [
      {
        step: '01. Input Gate',
        state: 'pass',
        note: '48 KB passes ≤ 5 MB ceiling.',
      },
      {
        step: '02. Web Worker',
        state: 'pass',
        note: '420 rows tokenized safely off-thread.',
      },
      {
        step: '03. Rule Engine',
        state: 'fail',
        note: '0 numeric columns inferred -> rejects analysis.',
      },
      {
        step: '04. UI Render',
        state: 'fail',
        note: 'Prompts user to provide at least one numeric column.',
      },
    ],
  },
];

export function BoundarySimulator() {
  const [selectedId, setSelectedId] = useState<ScenarioId>('valid');
  const scenario = SCENARIOS.find((s) => s.id === selectedId) || SCENARIOS[0];

  return (
    <div className="rounded-2xl bg-white/95 dark:bg-[#0D1117]/95 border border-slate-200 dark:border-slate-800 p-6 sm:p-8 space-y-6 text-[#090C11] dark:text-slate-100 backdrop-blur-xs shadow-xs">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-5">
        <div className="space-y-1">
          <div className="text-xs font-mono text-[#2563EB] dark:text-[#38BDF8] font-semibold">
            INTERACTIVE TRUST BOUNDARY SIMULATOR
          </div>
          <h2 className="font-display text-xl font-bold text-[#090C11] dark:text-white">
            Test how the pipeline handles valid vs. bad inputs
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-1.5 p-1 bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg w-fit">
          {SCENARIOS.map((item) => {
            const active = item.id === selectedId;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setSelectedId(item.id)}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 min-h-[36px] cursor-pointer ${
                  active
                    ? 'bg-[#2563EB] text-white'
                    : 'text-slate-600 dark:text-slate-400 hover:text-[#090C11] dark:hover:text-white'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* 4 Stage Stepper */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {scenario.steps.map((s) => {
          const borderClass =
            s.state === 'pass'
              ? 'border-emerald-200 dark:border-emerald-500/40 bg-emerald-50/70 dark:bg-emerald-950/20'
              : s.state === 'fail'
              ? 'border-rose-200 dark:border-rose-500/40 bg-rose-50/70 dark:bg-rose-950/25'
              : 'border-slate-200 dark:border-slate-800 bg-slate-100/70 dark:bg-slate-900/60 opacity-70';

          const stateLabelColor =
            s.state === 'pass'
              ? 'text-emerald-700 dark:text-emerald-400'
              : s.state === 'fail'
              ? 'text-rose-700 dark:text-rose-400'
              : 'text-slate-500';

          return (
            <div
              key={s.step}
              className={`p-4 rounded-xl border transition-all duration-150 space-y-2 ${borderClass}`}
            >
              <div className="flex items-center justify-between text-xs font-mono">
                <span className="text-[#090C11] dark:text-white font-semibold">
                  {s.step}
                </span>
                <span className={`uppercase font-semibold ${stateLabelColor}`}>
                  {s.state}
                </span>
              </div>
              <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed">
                {s.note}
              </p>
            </div>
          );
        })}
      </div>

      {/* Outcome Readout */}
      <div
        className={`p-4 rounded-xl border flex items-start gap-3 ${
          scenario.status === 'accepted'
            ? 'bg-emerald-50/80 dark:bg-emerald-950/20 border-emerald-200 dark:border-emerald-500/30'
            : 'bg-rose-50/80 dark:bg-rose-950/25 border-rose-200 dark:border-rose-500/35'
        }`}
      >
        {scenario.status === 'accepted' ? (
          <CheckCircle2
            className="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5"
            aria-hidden="true"
          />
        ) : (
          <AlertTriangle
            className="w-5 h-5 text-rose-600 dark:text-rose-400 shrink-0 mt-0.5"
            aria-hidden="true"
          />
        )}
        <div className="space-y-1">
          <div className="text-xs font-mono text-slate-500 dark:text-slate-400">
            Input: {scenario.inputSummary}
          </div>
          <div className="text-sm font-bold text-[#090C11] dark:text-white">
            {scenario.outcomeTitle}
          </div>
          <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed">
            {scenario.outcomeDetail}
          </p>
        </div>
      </div>
    </div>
  );
}
