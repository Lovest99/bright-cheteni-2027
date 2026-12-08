import { ArrowRight } from 'lucide-react';
import { ENGINEERING_DATA_PATH, PROFILE } from '../data/portfolio';
import { TypewriterText } from '../components/TypewriterText';
import { BoundarySimulator } from '../components/BoundarySimulator';

interface EngineeringPageProps {
  onNavigate: (to: string) => void;
}

const ENGINEERING_TYPING = ['working parts.', 'trust boundaries.', 'real limits.'];

export function EngineeringPage({ onNavigate }: EngineeringPageProps) {
  return (
    <div>
      {/* Header + Boundary Architecture Map + Interactive Boundary Simulator */}
      <section className="py-10 sm:py-12 border-b border-slate-200/80 dark:border-slate-800/80">
        <div className="max-w-[1200px] mx-auto px-6 space-y-8">
          <header className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="space-y-4 max-w-2xl">
              <p className="text-xs font-mono text-[#2563EB] dark:text-[#38BDF8] font-semibold">
                ENGINEERING / PUBLIC IMPLEMENTATION
              </p>
              <h1 className="font-display text-4xl sm:text-5xl font-bold tracking-tight [text-wrap:balance]">
                <span className="heading-gradient-primary">Show the </span>
                <span className="font-serif italic font-normal">
                  <TypewriterText
                    phrases={ENGINEERING_TYPING}
                    className="heading-gradient-accent"
                  />
                </span>
              </h1>
              <p className="text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                Analytico is a bounded public demonstration: data enters, a
                dedicated Web Worker calculates, and the interface returns a
                result with the evidence directly beside it.
              </p>
            </div>

            <button
              type="button"
              onClick={() => onNavigate('/lab/analytico')}
              className="inline-flex items-center gap-2 px-5 py-3 text-xs font-semibold text-white bg-[#090C11] hover:bg-[#2563EB] dark:bg-[#2563EB] dark:hover:bg-[#3B82F6] rounded-lg transition-colors whitespace-nowrap shrink-0 min-h-[42px] cursor-pointer"
            >
              <span>Open the working demo</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          </header>

          {/* 4-Step Pipeline Architecture Map */}
          <div className="rounded-2xl bg-white/95 dark:bg-[#0D1117]/95 text-[#090C11] dark:text-slate-100 p-6 sm:p-8 space-y-6 border border-slate-200 dark:border-slate-800 shadow-xs">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-4">
              <div className="space-y-1">
                <div className="text-xs font-mono text-[#2563EB] dark:text-[#38BDF8] font-semibold">
                  ANALYTICO / BOUNDARY MAP · LOCAL MODE
                </div>
                <div className="text-sm text-slate-600 dark:text-slate-300">
                  File stays on your device · No upload endpoint · No model call
                </div>
              </div>
              <div className="flex flex-wrap items-center gap-4 text-xs font-mono text-slate-500 dark:text-slate-400 tabular-nums">
                <span>5 MB FILE CAP</span>
                <span aria-hidden="true">·</span>
                <span>20,000 ROW CAP</span>
                <span aria-hidden="true">·</span>
                <span>200-PT CHART SAMPLING</span>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              {ENGINEERING_DATA_PATH.map((step) => (
                <div
                  key={step.index}
                  className="p-4 rounded-xl bg-slate-50 dark:bg-[#090C11] border border-slate-200 dark:border-slate-800 space-y-2"
                >
                  <div className="flex items-center justify-between text-xs font-mono">
                    <span className="text-[#2563EB] dark:text-[#38BDF8] font-semibold">
                      {step.index}. {step.tier}
                    </span>
                    <span className="text-slate-500 dark:text-slate-400">
                      {step.rule}
                    </span>
                  </div>
                  <div className="text-sm font-bold text-[#090C11] dark:text-white">
                    {step.component}
                  </div>
                  <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                    {step.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Interactive Trust Boundary Simulator */}
          <BoundarySimulator />
        </div>
      </section>

      {/* Technical Breakdown + NUST Dissertation */}
      <section className="py-12 sm:py-14 bg-white/75 dark:bg-[#0D1117]/75 backdrop-blur-xs">
        <div className="max-w-[1200px] mx-auto px-6 space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <article className="p-7 rounded-2xl bg-white/95 dark:bg-[#090C11]/90 border border-slate-200 dark:border-slate-800 space-y-3">
              <div className="text-xs font-mono text-[#2563EB] dark:text-[#38BDF8] font-semibold">
                02. TRUST BOUNDARY
              </div>
              <h2 className="font-display text-xl font-bold text-[#090C11] dark:text-white">
                Your file stays in this browser.
              </h2>
              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                The public demo has no upload endpoint or model call. It rejects
                files over 5 MB and limits accepted data to 20,000 rows. Bad
                input returns an explicit error; the interface never quietly
                switches to sample results.
              </p>
            </article>

            <article className="p-7 rounded-2xl bg-white/95 dark:bg-[#090C11]/90 border border-slate-200 dark:border-slate-800 space-y-3">
              <div className="text-xs font-mono text-[#2563EB] dark:text-[#38BDF8] font-semibold">
                03. METHOD
              </div>
              <h2 className="font-display text-xl font-bold text-[#090C11] dark:text-white">
                The insight has an explicit rule.
              </h2>
              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                Trend compares the first and last numeric values in file order.
                An outlier is flagged beyond two standard deviations (2σ) from
                the mean. Those simple rules are exposed directly beside the raw
                table—without claiming causation or making forecasts.
              </p>
            </article>

            <article className="p-7 rounded-2xl bg-white/95 dark:bg-[#090C11]/90 border border-slate-200 dark:border-slate-800 space-y-3">
              <div className="text-xs font-mono text-[#2563EB] dark:text-[#38BDF8] font-semibold">
                04. PERFORMANCE CHOICE
              </div>
              <h2 className="font-display text-xl font-bold text-[#090C11] dark:text-white">
                Bound the rendering work.
              </h2>
              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                Analysis runs on the selected numeric column; the SVG chart
                samples display points above 200 so it never tries to draw
                thousands of marks. CSV parsing runs inside a dedicated Web
                Worker to keep the main thread responsive.
              </p>
            </article>

            <article className="p-7 rounded-2xl bg-white/95 dark:bg-[#090C11]/90 border border-slate-200 dark:border-slate-800 space-y-3">
              <div className="text-xs font-mono text-[#2563EB] dark:text-[#38BDF8] font-semibold">
                05. WHAT I WOULD TEST NEXT
              </div>
              <h2 className="font-display text-xl font-bold text-[#090C11] dark:text-white">
                Measure before claiming speed.
              </h2>
              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                Public field telemetry is not published yet. The next
                verification pass records repeatable benchmarks across device
                classes and network conditions alongside accessibility audits and
                malformed-CSV fuzz tests.
              </p>
            </article>
          </div>

          {/* Applied ML Research (NUST Dissertation) */}
          <section className="p-7 sm:p-8 rounded-2xl bg-[#090C11] text-slate-100 border border-slate-800 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center shadow-md">
            <div className="lg:col-span-8 space-y-2">
              <div className="text-xs font-mono text-[#38BDF8]">
                ACADEMIC FOUNDATION · {PROFILE.education.institution} (
                {PROFILE.education.period})
              </div>
              <h2 className="font-display text-2xl font-bold heading-gradient-dark">
                {PROFILE.education.dissertationTitle}
              </h2>
              <p className="text-sm text-slate-300 leading-relaxed">
                {PROFILE.education.dissertationDetail} Built to study model
                evaluation boundaries and expose predictions through a simple
                web interface for human review.
              </p>
            </div>
            <div className="lg:col-span-4 flex lg:justify-end">
              <button
                type="button"
                onClick={() => onNavigate('/lab/analytico')}
                className="inline-flex items-center gap-2 px-5 py-3 text-xs font-semibold text-white bg-[#2563EB] hover:bg-[#3B82F6] rounded-lg transition-colors whitespace-nowrap shrink-0 min-h-[42px] cursor-pointer"
              >
                <span>Inspect Analytico Lab</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </div>
          </section>
        </div>
      </section>
    </div>
  );
}
