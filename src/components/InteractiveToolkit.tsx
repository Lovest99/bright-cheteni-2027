import { useEffect, useMemo, useState } from 'react';
import { ArrowLeft, ArrowRight, X } from 'lucide-react';
import { TECH_PROOF_MAP, TOOLKIT } from '../data/portfolio';

interface InteractiveToolkitProps {
  onNavigate: (to: string) => void;
}

export function InteractiveToolkit({ onNavigate }: InteractiveToolkitProps) {
  const allTools = useMemo(
    () => TOOLKIT.flatMap((group) => group.tools),
    []
  );

  const [selectedTool, setSelectedTool] = useState<string>('TypeScript');
  const [modalOpen, setModalOpen] = useState<boolean>(false);

  const activeProof = TECH_PROOF_MAP[selectedTool] || TECH_PROOF_MAP.TypeScript;
  const activeToolObj =
    allTools.find((t) => t.name === selectedTool) || allTools[0];
  const currentIdx = allTools.findIndex((t) => t.name === selectedTool);

  const handleSelectTool = (toolName: string) => {
    setSelectedTool(toolName);
    setModalOpen(true);
  };

  const handleStep = (delta: number) => {
    const idx = currentIdx >= 0 ? currentIdx : 0;
    const nextIdx = (idx + delta + allTools.length) % allTools.length;
    setSelectedTool(allTools[nextIdx].name);
  };

  useEffect(() => {
    if (!modalOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setModalOpen(false);
      } else if (event.key === 'ArrowRight') {
        event.preventDefault();
        const idx = allTools.findIndex((t) => t.name === selectedTool);
        const next = allTools[((idx >= 0 ? idx : 0) + 1) % allTools.length];
        setSelectedTool(next.name);
      } else if (event.key === 'ArrowLeft') {
        event.preventDefault();
        const idx = allTools.findIndex((t) => t.name === selectedTool);
        const prev =
          allTools[
            ((idx >= 0 ? idx : 0) - 1 + allTools.length) % allTools.length
          ];
        setSelectedTool(prev.name);
      }
    };

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = originalOverflow;
    };
  }, [modalOpen, selectedTool, allTools]);

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {TOOLKIT.map((group) => (
          <div
            key={group.index}
            className="p-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white/90 dark:bg-[#0D1117]/90 backdrop-blur-xs space-y-5 transition-colors"
          >
            <div className="space-y-1">
              <h3 className="font-display text-base font-bold text-[#090C11] dark:text-white">
                {group.index} {group.title}
              </h3>
              <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                {group.principle}
              </p>
            </div>

            <div className="grid grid-cols-2 gap-2 pt-3 border-t border-slate-100 dark:border-slate-800">
              {group.tools.map((tool) => {
                const isSelected = selectedTool === tool.name;
                return (
                  <button
                    key={tool.name}
                    type="button"
                    onClick={() => handleSelectTool(tool.name)}
                    aria-pressed={isSelected}
                    className={`flex items-center gap-2.5 px-2.5 py-2 rounded-lg text-xs font-medium transition-all duration-150 cursor-pointer text-left min-h-[40px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB] ${
                      isSelected
                        ? 'bg-[#090C11] text-white dark:bg-[#2563EB] dark:text-white shadow-xs'
                        : 'bg-slate-50 dark:bg-slate-900/70 text-slate-800 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 border border-slate-200/80 dark:border-slate-800'
                    }`}
                  >
                    <span className="w-6 h-6 rounded bg-white flex items-center justify-center shrink-0 p-0.5">
                      <img
                        src={tool.icon}
                        alt=""
                        width={18}
                        height={18}
                        className="w-4 h-4 object-contain"
                      />
                    </span>
                    <span className="truncate">{tool.name}</span>
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      {/* Inline Proof Bar (Dual-Theme Adaptive) */}
      <div className="rounded-2xl bg-white/95 dark:bg-[#0D1117]/95 text-[#090C11] dark:text-slate-100 border border-slate-200 dark:border-slate-800 p-6 sm:p-7 flex flex-col lg:flex-row lg:items-center justify-between gap-6 transition-colors">
        <div className="space-y-2 max-w-2xl">
          <div className="flex flex-wrap items-center gap-2 text-xs font-mono">
            <span className="text-[#2563EB] dark:text-[#38BDF8] font-semibold">
              SELECTED STACK PROOF · {activeProof.name}
            </span>
            <span className="text-slate-400 dark:text-slate-600" aria-hidden="true">
              ·
            </span>
            <span className="text-slate-500 dark:text-slate-400">
              {activeProof.group}
            </span>
          </div>
          <p className="text-sm text-slate-700 dark:text-slate-200 leading-relaxed">
            {activeProof.experience}
          </p>
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-mono text-slate-500 dark:text-slate-400 pt-1">
            <span className="text-[#090C11] dark:text-slate-300 font-semibold">
              Applied in:
            </span>
            {activeProof.usedIn.map((item, idx) => (
              <span key={item} className="inline-flex items-center gap-2">
                <span>{item}</span>
                {idx < activeProof.usedIn.length - 1 && (
                  <span className="text-slate-300 dark:text-slate-700" aria-hidden="true">
                    /
                  </span>
                )}
              </span>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={() => setModalOpen(true)}
            className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold text-[#090C11] dark:text-white bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 rounded-lg transition-colors whitespace-nowrap shrink-0 min-h-[42px] cursor-pointer"
          >
            <span>Open detail modal</span>
          </button>
          {activeProof.projectSlug ? (
            <button
              type="button"
              onClick={() => onNavigate(`/work/${activeProof.projectSlug}`)}
              className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold text-white bg-[#2563EB] hover:bg-[#3B82F6] rounded-lg transition-colors whitespace-nowrap shrink-0 min-h-[42px] cursor-pointer"
            >
              <span>Inspect case study</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          ) : (
            <button
              type="button"
              onClick={() => onNavigate('/about')}
              className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold text-white bg-[#090C11] dark:bg-[#2563EB] hover:bg-[#2563EB] rounded-lg transition-colors whitespace-nowrap shrink-0 min-h-[42px] cursor-pointer"
            >
              <span>View experience</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          )}
        </div>
      </div>

      {/* Interactive Tech Stack Proof Modal */}
      {modalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-slate-950/65 dark:bg-[#05070A]/80 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="tech-modal-title"
          onClick={() => setModalOpen(false)}
        >
          <div
            className="relative w-full max-w-lg rounded-2xl bg-white dark:bg-[#0D1117] border border-slate-200 dark:border-slate-700 shadow-2xl overflow-hidden text-[#090C11] dark:text-slate-100"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="flex items-center justify-between gap-4 px-6 py-4 border-b border-slate-200 dark:border-slate-800 bg-slate-50/80 dark:bg-[#090C11]">
              <div className="flex items-center gap-3 min-w-0">
                <span className="w-10 h-10 rounded-xl bg-white border border-slate-200 dark:border-slate-700 flex items-center justify-center shrink-0 p-1.5 shadow-xs">
                  <img
                    src={activeToolObj.icon}
                    alt=""
                    width={24}
                    height={24}
                    className="w-6 h-6 object-contain"
                  />
                </span>
                <div className="min-w-0">
                  <div className="text-[11px] font-mono text-[#2563EB] dark:text-[#38BDF8] font-semibold">
                    STACK PROOF · {activeProof.group}
                  </div>
                  <h4
                    id="tech-modal-title"
                    className="font-display text-lg font-bold truncate"
                  >
                    {activeProof.name}
                  </h4>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setModalOpen(false)}
                aria-label="Close technology details"
                className="inline-flex items-center justify-center w-10 h-10 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-500 dark:text-slate-400 hover:text-[#090C11] dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer shrink-0"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-6 space-y-5">
              <div className="space-y-1.5">
                <div className="text-xs font-mono text-slate-500 dark:text-slate-400">
                  PRODUCTION APPLICATION
                </div>
                <p className="text-sm text-slate-700 dark:text-slate-200 leading-relaxed">
                  {activeProof.experience}
                </p>
              </div>

              <div className="p-4 rounded-xl bg-slate-50 dark:bg-[#090C11] border border-slate-200 dark:border-slate-800 space-y-2">
                <div className="text-xs font-mono text-slate-500 dark:text-slate-400">
                  VERIFIED IN PROJECTS &amp; ROLES
                </div>
                <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-mono font-medium text-[#090C11] dark:text-slate-200">
                  {activeProof.usedIn.map((item, idx) => (
                    <span key={item} className="inline-flex items-center gap-2.5">
                      <span>{item}</span>
                      {idx < activeProof.usedIn.length - 1 && (
                        <span
                          className="text-slate-300 dark:text-slate-700"
                          aria-hidden="true"
                        >
                          ·
                        </span>
                      )}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Modal Footer with Prev/Next & Direct Case Study Route */}
            <div className="px-6 py-4 bg-slate-50/80 dark:bg-[#090C11] border-t border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => handleStep(-1)}
                  aria-label="Previous technology"
                  className="inline-flex items-center justify-center w-9 h-9 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#111620] text-slate-700 dark:text-slate-200 hover:border-slate-400 dark:hover:border-slate-500 transition-colors cursor-pointer"
                >
                  <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
                <span className="text-xs font-mono text-slate-500 dark:text-slate-400 tabular-nums px-1">
                  {String((currentIdx >= 0 ? currentIdx : 0) + 1).padStart(2, '0')} /{' '}
                  {String(allTools.length).padStart(2, '0')}
                </span>
                <button
                  type="button"
                  onClick={() => handleStep(1)}
                  aria-label="Next technology"
                  className="inline-flex items-center justify-center w-9 h-9 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#111620] text-slate-700 dark:text-slate-200 hover:border-slate-400 dark:hover:border-slate-500 transition-colors cursor-pointer"
                >
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </div>

              {activeProof.projectSlug ? (
                <button
                  type="button"
                  onClick={() => {
                    setModalOpen(false);
                    onNavigate(`/work/${activeProof.projectSlug}`);
                  }}
                  className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-white bg-[#2563EB] hover:bg-[#3B82F6] rounded-lg transition-colors whitespace-nowrap shrink-0 min-h-[38px] cursor-pointer"
                >
                  <span>Inspect related case study</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => {
                    setModalOpen(false);
                    onNavigate('/about');
                  }}
                  className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-white bg-[#090C11] dark:bg-[#2563EB] hover:bg-[#2563EB] rounded-lg transition-colors whitespace-nowrap shrink-0 min-h-[38px] cursor-pointer"
                >
                  <span>View production experience</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
