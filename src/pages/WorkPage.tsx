import { useMemo, useState } from 'react';
import { ArrowRight, ArrowUpRight, Lock, Maximize2 } from 'lucide-react';
import {
  COLLABORATIVE_TRACKS,
  PROJECTS,
  ProjectCategory,
  ProjectEntry,
  ProjectStage,
} from '../data/portfolio';
import { ResilientImage } from '../components/ResilientImage';
import { ProjectCardVisual } from '../components/ProjectCardVisual';
import { LiveSitePreview } from '../components/LiveSitePreview';
import { LivePreviewModal } from '../components/LivePreviewModal';
import { TypewriterText } from '../components/TypewriterText';

interface WorkPageProps {
  onNavigate: (to: string) => void;
}

type CategoryFilter = 'All' | ProjectCategory;

const CATEGORIES: CategoryFilter[] = [
  'All',
  'Personal Product',
  'Client Engagement',
  'Collaborative Work',
  'Experimental Build',
];

const STAGES: ProjectStage[] = [
  'All',
  'Live',
  'Complete',
  'Preview',
  'In progress',
];

const WORK_TYPING_PHRASES = [
  'Deployed live.',
  'Architected cleanly.',
  'Built to be inspected.',
];

export function WorkPage({ onNavigate }: WorkPageProps) {
  const [selectedCategory, setSelectedCategory] =
    useState<CategoryFilter>('All');
  const [selectedStage, setSelectedStage] = useState<ProjectStage>('All');
  const [previewProject, setPreviewProject] = useState<ProjectEntry | null>(
    null
  );

  const stageCounts = useMemo(() => {
    const map: Record<ProjectStage, number> = {
      All: PROJECTS.length,
      Live: 0,
      Complete: 0,
      'In progress': 0,
      Preview: 0,
    };
    for (const p of PROJECTS) {
      map[p.stage]++;
    }
    return map;
  }, []);

  const categoryCounts = useMemo(() => {
    const map: Record<CategoryFilter, number> = {
      All: PROJECTS.length + COLLABORATIVE_TRACKS.length,
      'Personal Product': 0,
      'Client Engagement': 0,
      'Collaborative Work': COLLABORATIVE_TRACKS.length,
      'Experimental Build': 0,
    };
    for (const p of PROJECTS) {
      map[p.category]++;
    }
    return map;
  }, []);

  const filtered = useMemo(() => {
    if (selectedCategory === 'Collaborative Work') return [];
    return PROJECTS.filter((p) => {
      const catOk =
        selectedCategory === 'All' || p.category === selectedCategory;
      const stageOk = selectedStage === 'All' || p.stage === selectedStage;
      return catOk && stageOk;
    });
  }, [selectedCategory, selectedStage]);

  const showCollaborativeSection =
    selectedCategory === 'All' || selectedCategory === 'Collaborative Work';

  return (
    <div>
      {/* Page Header + Featured Analytico Callout */}
      <section className="py-10 sm:py-12 border-b border-slate-200/80 dark:border-slate-800/80">
        <div className="max-w-[1200px] mx-auto px-6 space-y-7">
          <header className="space-y-4 max-w-2xl">
            <p className="text-xs font-mono text-[#2563EB] dark:text-[#38BDF8] font-semibold">
              Selected Work · Personal Products, Client Platforms, Team Work &amp; R&amp;D
            </p>
            <h1 className="font-display text-4xl sm:text-5xl font-bold tracking-tight [text-wrap:balance]">
              <span className="heading-gradient-primary block">
                Built for production.
              </span>
              <span className="font-serif italic font-normal block min-h-[1.18em]">
                <TypewriterText
                  phrases={WORK_TYPING_PHRASES}
                  className="heading-gradient-accent"
                />
              </span>
            </h1>
            <p className="text-base text-slate-600 dark:text-slate-300 leading-relaxed">
              Every project is classified honestly across personal products,
              commercial client engagements, team/academic collaboration, and
              experimental builds—with live Vercel deployments inspectable in-page.
            </p>
          </header>

          {/* Featured Analytico Banner */}
          <div className="rounded-2xl bg-[#090C11] text-white p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6 border border-slate-800 shadow-lg">
            <div className="space-y-2 max-w-2xl">
              <div className="text-xs font-mono text-[#38BDF8]">
                FLAGSHIP #01 · PERSONAL PRODUCT · ANALYTICO 2.0
              </div>
              <h2 className="font-display text-2xl sm:text-3xl font-bold heading-gradient-dark">
                From raw data to decision intelligence.
              </h2>
              <p className="text-sm text-slate-300 leading-relaxed">
                Explore the live executive BI deployment at analytico-20.vercel.app
                or inspect the off-main-thread Web Worker CSV sandbox inside Product Lab.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={() => onNavigate('/lab/analytico')}
                className="inline-flex items-center gap-2 px-5 py-3 text-xs font-semibold text-white bg-[#2563EB] hover:bg-[#3B82F6] rounded-lg transition-colors whitespace-nowrap shrink-0 min-h-[42px] cursor-pointer"
              >
                <span>Try CSV Lab now</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
              <a
                href="https://analytico-20.vercel.app/"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-3 text-xs font-semibold text-slate-200 border border-slate-700 hover:border-slate-500 rounded-lg transition-colors whitespace-nowrap shrink-0 min-h-[42px]"
              >
                <span>Open Analytico 2.0</span>
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Project Index */}
      <section className="py-12 sm:py-14 bg-white/75 dark:bg-[#0D1117]/75 backdrop-blur-xs">
        <div className="max-w-[1200px] mx-auto px-6 space-y-8">
          {/* Category + Stage Filters */}
          <div className="space-y-4">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
              <div className="space-y-1">
                <h2 className="font-display text-2xl font-bold heading-gradient-primary">
                  01. Complete Portfolio Index
                </h2>
                <p className="text-sm text-slate-600 dark:text-slate-400">
                  Filter by work category or delivery status. Open any case study
                  for its 9-part architecture breakdown and system diagram.
                </p>
              </div>

              {selectedCategory !== 'Collaborative Work' && (
                <div
                  role="tablist"
                  aria-label="Filter projects by delivery stage"
                  className="flex flex-wrap items-center gap-1 p-1 bg-slate-200/80 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg w-fit"
                >
                  {STAGES.map((stage) => {
                    const active = selectedStage === stage;
                    return (
                      <button
                        key={stage}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        onClick={() => setSelectedStage(stage)}
                        className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 min-h-[34px] cursor-pointer tabular-nums ${
                          active
                            ? 'bg-[#090C11] text-white dark:bg-[#2563EB] shadow-xs'
                            : 'text-slate-600 dark:text-slate-400 hover:text-[#090C11] dark:hover:text-white'
                        }`}
                      >
                        {stage} ({stageCounts[stage]})
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Category Distinction Bar */}
            <div
              role="tablist"
              aria-label="Filter work by ownership category"
              className="flex flex-wrap items-center gap-1.5 p-1 bg-white dark:bg-[#090C11] border border-slate-200 dark:border-slate-800 rounded-xl w-fit"
            >
              {CATEGORIES.map((category) => {
                const active = selectedCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setSelectedCategory(category)}
                    className={`px-3.5 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 min-h-[36px] cursor-pointer tabular-nums ${
                      active
                        ? 'bg-[#2563EB] text-white shadow-xs'
                        : 'text-slate-600 dark:text-slate-400 hover:text-[#090C11] dark:hover:text-white'
                    }`}
                  >
                    {category} ({categoryCounts[category]})
                  </button>
                );
              })}
            </div>
          </div>

          {/* Interactive Case Study Cards */}
          {filtered.length > 0 && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filtered.map((project) => (
                <article
                  key={project.id}
                  className="surface-inner-rim group bg-white/95 dark:bg-[#0D1117]/95 border border-slate-200 dark:border-slate-800 hover:border-[#2563EB] dark:hover:border-[#38BDF8] rounded-2xl overflow-hidden flex flex-col transition-all duration-150 hover:-translate-y-0.5 shadow-xs"
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-950 border-b border-slate-200 dark:border-slate-800">
                    {project.image ? (
                      <ResilientImage
                        src={project.image}
                        alt={project.imageAlt || project.title}
                        loading="lazy"
                        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                      />
                    ) : project.caseStudy.liveUrl ? (
                      <LiveSitePreview
                        project={project}
                        url={project.caseStudy.liveUrl}
                      />
                    ) : (
                      <ProjectCardVisual project={project} />
                    )}
                    <button
                      type="button"
                      onClick={() =>
                        project.caseStudy.liveUrl
                          ? setPreviewProject(project)
                          : onNavigate(`/work/${project.slug}`)
                      }
                      aria-label={
                        project.caseStudy.liveUrl
                          ? `Open interactive preview for ${project.title}`
                          : `Open ${project.title} case study`
                      }
                      className="absolute inset-0 z-10 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#2563EB]"
                    />
                  </div>

                  <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                    <div className="space-y-1.5">
                      <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-slate-500 dark:text-slate-400 tabular-nums">
                        <span>{project.index}</span>
                        <span aria-hidden="true">·</span>
                        <span className="text-[#2563EB] dark:text-[#38BDF8] font-medium">
                          {project.category}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span className="text-[#0D9488] dark:text-[#34D399] font-semibold">
                          {project.stage}
                        </span>
                      </div>

                      <h3 className="font-display text-lg font-bold text-[#090C11] dark:text-white group-hover:text-[#2563EB] dark:group-hover:text-[#38BDF8] transition-colors">
                        <button
                          type="button"
                          onClick={() => onNavigate(`/work/${project.slug}`)}
                          className="text-left cursor-pointer hover:underline underline-offset-4"
                        >
                          {project.title}
                        </button>
                      </h3>
                      <p className="text-xs font-serif italic text-slate-600 dark:text-slate-400">
                        {project.tagline}
                      </p>
                      <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed line-clamp-3">
                        {project.summary}
                      </p>
                    </div>

                    <div className="pt-3 border-t border-slate-100 dark:border-slate-800 space-y-2.5">
                      <div className="text-[11px] font-mono text-slate-500 dark:text-slate-400 truncate">
                        {project.caseStudy.stack.slice(0, 3).join(' · ')}
                      </div>

                      <div className="flex items-center justify-between gap-2 text-xs font-semibold">
                        <button
                          type="button"
                          onClick={() => onNavigate(`/work/${project.slug}`)}
                          className="inline-flex items-center gap-1 text-[#2563EB] dark:text-[#38BDF8] hover:underline underline-offset-4 cursor-pointer"
                        >
                          <span>
                            {project.caseStudy.priorityFive
                              ? 'Flagship case study'
                              : 'Architecture & case study'}
                          </span>
                          <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                        </button>

                        {project.caseStudy.liveUrl && (
                          <div className="flex items-center gap-3">
                            <button
                              type="button"
                              onClick={() => setPreviewProject(project)}
                              className="inline-flex items-center gap-1 text-slate-600 dark:text-slate-300 hover:text-[#090C11] dark:hover:text-white cursor-pointer"
                            >
                              <Maximize2
                                className="w-3 h-3"
                                aria-hidden="true"
                              />
                              <span>Preview</span>
                            </button>
                            <a
                              href={project.caseStudy.liveUrl}
                              target="_blank"
                              rel="noreferrer"
                              className="inline-flex items-center gap-0.5 text-[#090C11] dark:text-slate-200 hover:text-[#2563EB] dark:hover:text-[#38BDF8]"
                            >
                              <span>Live</span>
                              <ArrowUpRight
                                className="w-3.5 h-3.5"
                                aria-hidden="true"
                              />
                            </a>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}

          {filtered.length === 0 &&
            selectedCategory !== 'Collaborative Work' && (
              <div className="p-8 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#090C11] text-center space-y-2">
                <p className="text-sm font-medium text-[#090C11] dark:text-white">
                  No projects match both {selectedCategory} and {selectedStage}.
                </p>
                <button
                  type="button"
                  onClick={() => setSelectedStage('All')}
                  className="text-xs font-semibold text-[#2563EB] dark:text-[#38BDF8] hover:underline cursor-pointer"
                >
                  Reset delivery stage filter →
                </button>
              </div>
            )}

          {/* Collaborative & Team Engineering Track (Confidentiality-Safe) */}
          {showCollaborativeSection && (
            <div className="pt-8 border-t border-slate-200 dark:border-slate-800 space-y-5">
              <div className="space-y-1.5 max-w-3xl">
                <p className="text-xs font-mono text-[#2563EB] dark:text-[#38BDF8] font-semibold">
                  02. Collaborative Team Engineering &amp; Research (Non-Confidential Summary)
                </p>
                <h2 className="font-display text-2xl font-bold heading-gradient-primary">
                  Team engineering, PR governance, and academic R&amp;D.
                </h2>
                <p className="text-sm text-slate-600 dark:text-slate-400">
                  Employer systems and proprietary client codebases remain protected
                  under NDA; below is the verified engineering scope and
                  ownership conducted across team environments.
                </p>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
                {COLLABORATIVE_TRACKS.map((track) => (
                  <article
                    key={track.organization}
                    className="surface-inner-rim p-6 rounded-2xl bg-white/95 dark:bg-[#090C11]/95 border border-slate-200 dark:border-slate-800 flex flex-col justify-between gap-4 shadow-xs"
                  >
                    <div className="space-y-3">
                      <div className="flex items-center justify-between gap-2 text-xs font-mono text-slate-500 dark:text-slate-400 tabular-nums">
                        <span className="text-[#2563EB] dark:text-[#38BDF8] font-semibold">
                          {track.index}. Collaborative Work
                        </span>
                        <span>{track.period}</span>
                      </div>

                      <div>
                        <h3 className="font-display text-lg font-bold text-[#090C11] dark:text-white">
                          {track.organization}
                        </h3>
                        <p className="text-xs font-medium text-slate-600 dark:text-slate-300 mt-0.5">
                          {track.role}
                        </p>
                      </div>

                      <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                        {track.scope}
                      </p>

                      <ul className="space-y-1.5 text-xs text-slate-600 dark:text-slate-400 pt-2 border-t border-slate-100 dark:border-slate-800">
                        {track.architectureOwnership.map((item) => (
                          <li key={item} className="flex items-start gap-2">
                            <span className="text-[#2563EB] dark:text-[#38BDF8] font-mono">
                              •
                            </span>
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="space-y-2 pt-3 border-t border-slate-100 dark:border-slate-800">
                      <div className="text-[11px] font-mono text-slate-500 dark:text-slate-400">
                        {track.stack.join(' · ')}
                      </div>
                      <div className="flex items-center gap-1.5 text-[11px] text-slate-500 dark:text-slate-400">
                        <Lock className="w-3 h-3 shrink-0" aria-hidden="true" />
                        <span>{track.confidentialityNote}</span>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      <LivePreviewModal
        project={previewProject}
        onClose={() => setPreviewProject(null)}
        onOpenCaseStudy={(slug) => onNavigate(`/work/${slug}`)}
      />
    </div>
  );
}
