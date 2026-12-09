import { ArrowRight } from 'lucide-react';
import { ENGINEERING_CAPABILITIES_6 } from '../data/portfolio';

interface SixCapabilitiesGridProps {
  onNavigate: (to: string) => void;
}

export function SixCapabilitiesGrid({ onNavigate }: SixCapabilitiesGridProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
      {ENGINEERING_CAPABILITIES_6.map((cap) => (
        <article
          key={cap.index}
          className="surface-inner-rim p-6 rounded-2xl bg-white/95 dark:bg-[#090C11]/90 border border-slate-200 dark:border-slate-800 hover:border-[#2563EB] dark:hover:border-[#38BDF8]/70 transition-colors flex flex-col justify-between gap-4 shadow-xs"
        >
          <div className="space-y-2.5">
            <div className="flex items-center justify-between text-xs font-mono">
              <span className="text-[#2563EB] dark:text-[#38BDF8] font-semibold">
                {cap.index}. {cap.domain}
              </span>
              <span className="text-slate-500 dark:text-slate-400">
                Production
              </span>
            </div>

            <h3 className="font-display text-lg font-bold text-[#090C11] dark:text-white leading-snug">
              {cap.headline}
            </h3>

            <p className="text-xs sm:text-[13px] text-slate-600 dark:text-slate-300 leading-relaxed">
              {cap.summary}
            </p>
          </div>

          <div className="space-y-3 pt-3 border-t border-slate-100 dark:border-slate-800">
            <div className="text-[11px] font-mono text-slate-500 dark:text-slate-400 leading-relaxed">
              {cap.stack.join(' · ')}
            </div>

            <div className="flex items-center justify-between gap-2 text-xs">
              <span className="text-[11px] text-slate-500 dark:text-slate-400 truncate">
                {cap.proofReference}
              </span>
              <button
                type="button"
                onClick={() => onNavigate(cap.route)}
                className="inline-flex items-center gap-1 font-semibold text-[#2563EB] dark:text-[#38BDF8] hover:underline underline-offset-4 cursor-pointer whitespace-nowrap shrink-0"
              >
                <span>Inspect</span>
                <ArrowRight className="w-3 h-3" aria-hidden="true" />
              </button>
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}
