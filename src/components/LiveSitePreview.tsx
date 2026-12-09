import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Globe, Monitor, Smartphone } from 'lucide-react';
import { ProjectEntry } from '../data/portfolio';

interface LiveSitePreviewProps {
  project: ProjectEntry;
  url: string;
  mode?: 'thumbnail' | 'interactive';
}

function formatHostname(url: string): string {
  try {
    return new URL(url).hostname.replace(/^www\./, '');
  } catch {
    return url;
  }
}

export function LiveSitePreview({
  project,
  url,
  mode = 'thumbnail',
}: LiveSitePreviewProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [containerWidth, setContainerWidth] = useState(0);
  const [inView, setInView] = useState(mode === 'interactive');
  const [loaded, setLoaded] = useState(false);
  const [viewportMode, setViewportMode] = useState<'desktop' | 'mobile'>('desktop');

  const hostname = formatHostname(url);

  useEffect(() => {
    setLoaded(false);
  }, [url, viewportMode]);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const updateSize = () => {
      setContainerWidth(el.clientWidth);
    };
    updateSize();

    const ro = new ResizeObserver(updateSize);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  useEffect(() => {
    if (mode === 'interactive' || inView) return;
    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setInView(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setInView(true);
          observer.disconnect();
        }
      },
      { rootMargin: '220px' }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [mode, inView]);

  const targetViewportWidth =
    mode === 'interactive' && viewportMode === 'mobile' ? 390 : 1280;
  const scale =
    containerWidth > 0
      ? Math.min(1, containerWidth / targetViewportWidth)
      : 0.3;
  const targetViewportHeight =
    mode === 'interactive'
      ? Math.round(520 / Math.max(scale, 0.25))
      : Math.round((containerWidth * 0.625) / Math.max(scale, 0.15)) || 800;

  return (
    <div className="w-full h-full flex flex-col bg-[#0D1117] text-slate-100 overflow-hidden select-none">
      {/* Crisp Browser Chrome Bar */}
      <div className="relative z-20 px-3 py-2 bg-[#090C11] border-b border-slate-800 flex items-center justify-between gap-2 shrink-0">
        <div className="flex items-center gap-2 min-w-0">
          <Globe className="w-3.5 h-3.5 text-[#38BDF8] shrink-0" aria-hidden="true" />
          <span className="text-[11px] font-mono text-slate-300 truncate">
            {hostname}
          </span>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          {mode === 'interactive' && (
            <div className="flex items-center gap-0.5 p-0.5 bg-slate-900 border border-slate-800 rounded-md">
              <button
                type="button"
                onClick={() => setViewportMode('desktop')}
                aria-label="Desktop preview width"
                className={`p-1 rounded transition-colors cursor-pointer ${
                  viewportMode === 'desktop'
                    ? 'bg-[#2563EB] text-white'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                <Monitor className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => setViewportMode('mobile')}
                aria-label="Mobile preview width"
                className={`p-1 rounded transition-colors cursor-pointer ${
                  viewportMode === 'mobile'
                    ? 'bg-[#2563EB] text-white'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                <Smartphone className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </div>
          )}

          <a
            href={url}
            target="_blank"
            rel="noreferrer"
            onClick={(e) => e.stopPropagation()}
            aria-label={`Open ${project.title} live website`}
            className="inline-flex items-center gap-1 text-[11px] font-mono text-[#38BDF8] hover:text-white transition-colors"
          >
            <span>Live</span>
            <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
          </a>
        </div>
      </div>

      {/* Scaled Live Viewport */}
      <div
        ref={containerRef}
        className={`relative flex-1 min-h-0 w-full overflow-hidden bg-slate-950 ${
          mode === 'interactive' && viewportMode === 'mobile'
            ? 'flex justify-center py-3 bg-[#07090D]'
            : ''
        }`}
      >
        {/* Architectural Fallback Underneath While Loading */}
        <div
          className={`absolute inset-0 p-5 flex flex-col justify-between bg-gradient-to-br from-[#0D1117] via-[#111827] to-[#090C11] transition-opacity duration-300 ${
            loaded ? 'opacity-0 pointer-events-none' : 'opacity-100'
          }`}
        >
          <div className="flex items-center justify-between text-[11px] font-mono text-slate-400">
            <span>{project.domain}</span>
            <span className="text-[#34D399]">Loading live preview...</span>
          </div>

          <div className="space-y-1.5 my-auto">
            <div className="font-display text-2xl font-bold text-white tracking-tight">
              {project.title}
            </div>
            <p className="text-xs text-slate-400 line-clamp-2 max-w-md">
              {project.tagline}
            </p>
          </div>

          <div className="text-[11px] font-mono text-[#38BDF8] truncate">
            {url}
          </div>
        </div>

        {/* Real Deployed Landing Page Iframe */}
        {inView && containerWidth > 0 && (
          <div
            className={
              mode === 'interactive' && viewportMode === 'mobile'
                ? 'w-[390px] max-w-full h-full rounded-xl overflow-hidden border border-slate-700 shadow-2xl bg-white'
                : 'w-full h-full relative overflow-hidden'
            }
          >
            <iframe
              src={url}
              title={`${project.title} live landing page preview`}
              loading="lazy"
              onLoad={() => setLoaded(true)}
              style={
                mode === 'interactive' && viewportMode === 'mobile'
                  ? { width: '100%', height: '100%', border: '0' }
                  : {
                      width: `${targetViewportWidth}px`,
                      height: `${Math.max(targetViewportHeight, 760)}px`,
                      transform: `scale(${scale})`,
                      transformOrigin: 'top left',
                      border: '0',
                    }
              }
              className={`bg-white transition-opacity duration-300 ${
                mode === 'thumbnail' ? 'pointer-events-none' : ''
              } ${loaded ? 'opacity-100' : 'opacity-0'}`}
            />
          </div>
        )}
      </div>
    </div>
  );
}
