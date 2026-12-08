import { ProjectEntry } from '../data/portfolio';

interface ProjectCardVisualProps {
  project: ProjectEntry;
}

export function ProjectCardVisual({ project }: ProjectCardVisualProps) {
  if (project.id === 'analytico') {
    return (
      <div className="w-full h-full bg-[#0D1117] text-slate-100 p-6 flex flex-col justify-between select-none">
        <div className="flex items-center justify-between text-[11px] font-mono text-slate-400">
          <span>ANALYTICO / SAMPLE RUN</span>
          <span className="text-[#38BDF8]">LOCAL · NO AI API</span>
        </div>

        <div className="my-auto py-3 space-y-3">
          <div className="flex items-baseline justify-between">
            <span className="font-display text-3xl font-bold text-white tabular-nums">
              $41,200
            </span>
            <span className="font-mono text-xs text-slate-400 tabular-nums">
              Month 12 · 12 rows / 3 cols
            </span>
          </div>

          <svg
            viewBox="0 0 240 48"
            className="w-full h-11"
            role="img"
            aria-label="12-month sample dataset sparkline"
          >
            {[22, 24, 25, 24.9, 27.3, 29.1, 30.4, 31.2, 54.9, 33.8, 36.4, 41.2].map(
              (val, idx) => {
                const h = Math.round((val / 56) * 40);
                const isOutlier = idx === 8;
                return (
                  <rect
                    key={idx}
                    x={idx * 20}
                    y={44 - h}
                    width="13"
                    height={h}
                    rx="2"
                    fill={
                      isOutlier ? '#F59E0B' : idx === 11 ? '#34D399' : '#1E293B'
                    }
                  />
                );
              }
            )}
          </svg>
        </div>

        <div className="flex items-center justify-between text-[11px] font-mono text-slate-400">
          <span>01 INPUT → 02 RULE → 03 RESULT</span>
          <span className="text-amber-300">±2σ OUTLIER RULES</span>
        </div>
      </div>
    );
  }

  const isDark =
    project.id === 'killzone-ai' ||
    project.id === 'towmate' ||
    project.id === 'relay-ai';

  return (
    <div
      className={`w-full h-full p-6 flex flex-col justify-between select-none ${
        isDark
          ? 'bg-[#0D1117] text-slate-100'
          : 'bg-gradient-to-br from-[#F8FAFC] to-[#E2E8F0] text-[#090C11]'
      }`}
    >
      <div
        className={`flex items-center justify-between text-[11px] font-mono ${
          isDark ? 'text-slate-400' : 'text-slate-500'
        }`}
      >
        <span>{project.domain}</span>
        <span className={isDark ? 'text-[#34D399]' : 'text-[#2563EB] font-medium'}>
          {project.stage}
        </span>
      </div>

      <div className="my-auto py-4 flex items-center justify-between gap-4">
        <div className="font-display text-4xl font-bold tracking-tight">
          {project.monogram}
        </div>
        <div
          className={`h-px flex-1 ${
            isDark ? 'bg-slate-800' : 'bg-slate-300'
          }`}
        />
        <span
          className={`font-mono text-xs tabular-nums ${
            isDark ? 'text-[#38BDF8]' : 'text-[#2563EB]'
          }`}
        >
          {project.index} / {project.year}
        </span>
      </div>

      <div
        className={`text-xs font-mono truncate ${
          isDark ? 'text-slate-400' : 'text-slate-600'
        }`}
      >
        {project.caseStudy.publicEvidenceLabel}
      </div>
    </div>
  );
}
