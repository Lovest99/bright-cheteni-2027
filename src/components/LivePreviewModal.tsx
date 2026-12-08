import { useEffect } from 'react';
import { ArrowRight, ArrowUpRight, X } from 'lucide-react';
import { ProjectEntry } from '../data/portfolio';
import { LiveSitePreview } from './LiveSitePreview';

interface LivePreviewModalProps {
  project: ProjectEntry | null;
  onClose: () => void;
  onOpenCaseStudy: (slug: string) => void;
}

export function LivePreviewModal({
  project,
  onClose,
  onOpenCaseStudy,
}: LivePreviewModalProps) {
  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [project, onClose]);

  if (!project || !project.caseStudy.liveUrl) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-slate-950/75 dark:bg-[#05070A]/85 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="live-preview-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-6xl h-[86vh] flex flex-col bg-white dark:bg-[#0D1117] border border-slate-200 dark:border-slate-700 rounded-2xl shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Modal Header */}
        <div className="px-4 sm:px-6 py-3.5 bg-[#090C11] text-white border-b border-slate-800 flex flex-wrap items-center justify-between gap-3 shrink-0">
          <div className="min-w-0">
            <div className="flex items-center gap-2 text-[11px] font-mono text-slate-400">
              <span className="text-[#38BDF8]">{project.domain}</span>
              <span aria-hidden="true">·</span>
              <span className="text-[#34D399]">{project.stage}</span>
            </div>
            <h2
              id="live-preview-modal-title"
              className="font-display text-base sm:text-lg font-bold text-white truncate"
            >
              {project.title} — {project.tagline}
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => {
                onClose();
                onOpenCaseStudy(project.slug);
              }}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-slate-200 bg-slate-900 border border-slate-700 hover:border-slate-500 rounded-lg transition-colors cursor-pointer min-h-[38px]"
            >
              <span>Architecture case study</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </button>

            <a
              href={project.caseStudy.liveUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-white bg-[#2563EB] hover:bg-[#3B82F6] rounded-lg transition-colors min-h-[38px]"
            >
              <span>Open in new tab</span>
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </a>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close live preview"
              className="inline-flex items-center justify-center w-9 h-9 rounded-lg border border-slate-700 text-slate-300 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Full Interactive Browser Frame */}
        <div className="flex-1 min-h-0">
          <LiveSitePreview
            project={project}
            url={project.caseStudy.liveUrl}
            mode="interactive"
          />
        </div>
      </div>
    </div>
  );
}
