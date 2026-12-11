import { type PointerEvent as ReactPointerEvent, useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Command,
  Download,
  GraduationCap,
  Linkedin,
  Mail,
  Maximize2,
  MessageSquare,
} from 'lucide-react';
import {
  EXPERIENCE_ROLES,
  FIELD_NOTES,
  HIRING_SNAPSHOT,
  PROFILE,
  PROJECTS,
  ProjectEntry,
} from '../data/portfolio';
import { ResilientImage } from '../components/ResilientImage';
import { ProjectCardVisual } from '../components/ProjectCardVisual';
import { LiveSitePreview } from '../components/LiveSitePreview';
import { LivePreviewModal } from '../components/LivePreviewModal';
import { SpatialPortraitStage } from '../components/SpatialPortraitStage';
import { TypewriterText } from '../components/TypewriterText';
import { InteractiveToolkit } from '../components/InteractiveToolkit';
import { SixCapabilitiesGrid } from '../components/SixCapabilitiesGrid';
import { TestimonialGlobe } from '../components/TestimonialGlobe';
import { PORTFOLIO_TESTIMONIALS } from '../data/testimonials';

interface HomePageProps {
  onNavigate: (to: string) => void;
  onOpenCV: () => void;
  onOpenSearch: () => void;
}

const HERO_TYPING_PHRASES = [
  'Applied AI & Automation.',
  'shipped cleanly to production.',
  'built for remote engineering teams.',
];

const SNAPSHOT_ROUTES: Record<string, string> = {
  '01': '/about',
  '02': '/work',
  '03': '/engineering',
  '04': '/lab/analytico',
};

const MARQUEE_PHRASES = [
  'Full-Stack Software Engineer | Applied AI & Automation',
  'Zimbabwe · Available for remote opportunities',
  '10 Live Production Deployments',
  'TypeScript · React · Next.js · PHP/Laravel · PostgreSQL · Applied AI',
  'Lead Software Engineer · BSc CS (NUST)',
];

const handleCardSpotlight = (e: ReactPointerEvent<HTMLElement>) => {
  if (e.pointerType === 'touch') return;
  const rect = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty('--spot-x', `${e.clientX - rect.left}px`);
  e.currentTarget.style.setProperty('--spot-y', `${e.clientY - rect.top}px`);
};

export function HomePage({ onNavigate, onOpenCV, onOpenSearch }: HomePageProps) {
  const [previewProject, setPreviewProject] = useState<ProjectEntry | null>(
    null
  );
  const [showcaseFilter, setShowcaseFilter] = useState<'priority' | 'all'>(
    'priority'
  );

  // Priority 5 evidence-backed case studies: 01 Analytico 2.0 + 02 CoverPulse, 03 Quotivo, 04 Outstanding, 05 Mist Corporate Services
  const analytico = PROJECTS[0];
  const priorityNextFour = PROJECTS.slice(1, 5);
  const allLiveOtherNine = PROJECTS.slice(1, 10);
  const moreLiveFive = PROJECTS.slice(5, 10);
  const visibleCards =
    showcaseFilter === 'priority' ? priorityNextFour : allLiveOtherNine;
  const journeyPreview = EXPERIENCE_ROLES.slice(0, 2);

  return (
    <div>
      {/* 1. Concrete Split Hero + Remote Hiring Intent + Above-the-Fold CTAs */}
      <section className="pt-7 pb-10 sm:pt-9 sm:pb-12">
        <div className="max-w-[1200px] mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
            {/* Left Column */}
            <div className="lg:col-span-6 flex flex-col justify-between py-1 space-y-5 min-w-0">
              <div className="space-y-4">
                <p className="text-xs font-mono text-slate-500 dark:text-slate-400 flex flex-wrap items-center gap-2">
                  <span className="text-[#0D9488] dark:text-[#34D399] font-semibold">
                    {PROFILE.availability}
                  </span>
                  <span
                    className="text-slate-300 dark:text-slate-600"
                    aria-hidden="true"
                  >
                    ·
                  </span>
                  <span>{PROFILE.location}</span>
                </p>

                <h1 className="font-display text-[clamp(2rem,3.6vw,3.1rem)] font-bold leading-[1.08] tracking-tight [text-wrap:balance]">
                  <span className="heading-gradient-primary block">
                    {PROFILE.heroHeadline}
                  </span>
                  <span className="font-serif italic font-normal block min-h-[1.2em]">
                    <TypewriterText
                      phrases={HERO_TYPING_PHRASES}
                      className="heading-gradient-accent"
                    />
                  </span>
                </h1>

                <p className="text-[15px] sm:text-base text-slate-600 dark:text-slate-300 leading-[1.7] max-w-xl">
                  {PROFILE.heroLead}
                </p>

                <p className="text-xs font-mono text-slate-500 dark:text-slate-400 flex flex-wrap items-center gap-2">
                  <span>TypeScript &amp; React / Next.js</span>
                  <span
                    className="text-slate-300 dark:text-slate-600"
                    aria-hidden="true"
                  >
                    ·
                  </span>
                  <span>PHP / Laravel &amp; PostgreSQL</span>
                  <span
                    className="text-slate-300 dark:text-slate-600"
                    aria-hidden="true"
                  >
                    ·
                  </span>
                  <span>Bounded AI &amp; Agentic Workflows</span>
                </p>
              </div>

              <div className="space-y-4 pt-2">
                {/* Clear Primary CTAs Above the Fold */}
                <div className="flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => onNavigate('/work')}
                    className="group inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#090C11] hover:bg-[#2563EB] dark:bg-[#2563EB] dark:hover:bg-[#3B82F6] rounded-lg transition-all duration-150 active:scale-[0.985] shadow-xs whitespace-nowrap shrink-0 min-h-[44px] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
                  >
                    <span>View Selected Work</span>
                    <ArrowRight
                      className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </button>

                  <a
                    href={PROFILE.cvPdfUrl}
                    target="_blank"
                    rel="noreferrer"
                    type="application/pdf"
                    className="group inline-flex items-center gap-2 px-4 py-3 text-sm font-semibold text-[#090C11] dark:text-white bg-white/95 dark:bg-[#0D1117]/95 border border-slate-200 dark:border-slate-700 hover:border-[#2563EB] dark:hover:border-[#38BDF8] rounded-lg transition-all duration-150 active:scale-[0.985] whitespace-nowrap shrink-0 min-h-[44px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
                  >
                    <Download
                      className="w-4 h-4 text-[#2563EB] dark:text-[#38BDF8] transition-transform duration-150 group-hover:translate-y-0.5"
                      aria-hidden="true"
                    />
                    <span>Download CV</span>
                  </a>

                  <button
                    type="button"
                    onClick={() => onNavigate('/contact')}
                    className="inline-flex items-center gap-1.5 px-4 py-3 text-sm font-semibold text-[#2563EB] dark:text-[#38BDF8] hover:bg-blue-50/70 dark:hover:bg-sky-950/30 rounded-lg transition-colors whitespace-nowrap shrink-0 min-h-[44px] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
                  >
                    <span>Interview Bright →</span>
                  </button>
                </div>

                {/* Recruiter Direct Channels & Quick Inspection Row */}
                <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs font-medium text-slate-600 dark:text-slate-400">
                  <button
                    type="button"
                    onClick={onOpenCV}
                    className="hover:text-[#090C11] dark:hover:text-white transition-colors cursor-pointer py-1.5 rounded-sm"
                  >
                    Inspect CV
                  </button>
                  <span className="text-slate-300 dark:text-slate-700" aria-hidden="true">
                    ·
                  </span>
                  <a
                    href={PROFILE.hiringMailto}
                    className="inline-flex items-center gap-1 hover:text-[#2563EB] dark:hover:text-[#38BDF8] transition-colors py-1.5"
                  >
                    <Mail className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Email</span>
                  </a>
                  <span className="text-slate-300 dark:text-slate-700" aria-hidden="true">
                    ·
                  </span>
                  <a
                    href={PROFILE.linkedinUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 hover:text-[#2563EB] dark:hover:text-[#38BDF8] transition-colors py-1.5"
                  >
                    <Linkedin className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>LinkedIn</span>
                  </a>
                  <span className="text-slate-300 dark:text-slate-700" aria-hidden="true">
                    ·
                  </span>
                  <a
                    href={PROFILE.whatsappUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 hover:text-[#0D9488] dark:hover:text-[#34D399] transition-colors py-1.5"
                  >
                    <MessageSquare className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>WhatsApp</span>
                  </a>
                  <span className="text-slate-300 dark:text-slate-700" aria-hidden="true">
                    ·
                  </span>
                  <button
                    type="button"
                    onClick={onOpenSearch}
                    className="inline-flex items-center gap-1 hover:text-[#090C11] dark:hover:text-white transition-colors cursor-pointer py-1.5"
                  >
                    <Command className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>⌘K</span>
                  </button>
                </div>
              </div>
            </div>

            {/* Right Column: Mature 3D Parallax Cutout Portrait Stage */}
            <div className="lg:col-span-6">
              <SpatialPortraitStage
                src={PROFILE.heroPortraitImage}
                alt={PROFILE.heroPortraitAlt}
                name={PROFILE.name}
                role={PROFILE.shortRole}
                onActionClick={() => onNavigate('/about')}
                actionLabel="Experience & CV →"
              />
            </div>
          </div>

          {/* 4-Column Interactive Hiring Manager Snapshot Strip */}
          <div className="mt-7 pt-6 border-t border-slate-200/80 dark:border-slate-800 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
            {HIRING_SNAPSHOT.map((item) => {
              const target = SNAPSHOT_ROUTES[item.index] || '/about';
              return (
                <button
                  key={item.index}
                  type="button"
                  onClick={() => onNavigate(target)}
                  onPointerMove={handleCardSpotlight}
                  className="card-spotlight surface-inner-rim group text-left p-4 rounded-xl bg-white/90 dark:bg-[#0D1117]/90 border border-slate-200 dark:border-slate-800 hover:border-[#2563EB] dark:hover:border-[#38BDF8]/60 hover:bg-white dark:hover:bg-[#111827] backdrop-blur-xs transition-all duration-150 active:scale-[0.99] space-y-1 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
                >
                  <div className="flex items-center justify-between text-xs font-mono text-slate-500 dark:text-slate-400">
                    <span className="text-[#2563EB] dark:text-[#38BDF8] font-semibold">
                      {item.index}. {item.label}
                    </span>
                    <ArrowUpRight
                      className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 text-[#2563EB] dark:text-[#38BDF8] transition-all duration-150"
                      aria-hidden="true"
                    />
                  </div>
                  <div className="font-display text-base font-bold text-[#090C11] dark:text-white group-hover:text-[#2563EB] dark:group-hover:text-[#93C5FD] transition-colors">
                    {item.value}
                  </div>
                  <div className="text-xs text-slate-600 dark:text-slate-400 leading-snug">
                    {item.detail}
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Editorial Marquee Ribbon */}
      <div
        aria-hidden="true"
        className="border-y border-slate-200 dark:border-slate-800 bg-white/80 dark:bg-[#0D1117]/85 backdrop-blur-xs py-2.5 overflow-hidden select-none"
      >
        <div className="flex whitespace-nowrap w-max animate-marquee text-xs font-mono text-slate-500 dark:text-slate-400">
          {[0, 1].map((dup) => (
            <div key={dup} className="flex items-center gap-8 pr-8">
              {MARQUEE_PHRASES.map((phrase) => (
                <span
                  key={`${dup}-${phrase}`}
                  className="inline-flex items-center gap-8"
                >
                  <span>{phrase}</span>
                  <span className="text-[#2563EB] dark:text-[#38BDF8]">·</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* 01. Prioritized 5 Evidence-Backed Case Studies + 1-Click Live Deployment Index */}
      <section className="py-12 sm:py-14">
        <div className="max-w-[1200px] mx-auto px-6 space-y-7">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="space-y-2 max-w-2xl">
              <p className="text-xs font-mono text-[#2563EB] dark:text-[#38BDF8] font-semibold">
                01. Selected Case Studies · Evidence-Backed Engineering
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight heading-gradient-primary [text-wrap:balance]">
                Five flagship architectures, live deployments, and product proof.
              </h2>
              <p className="text-[15px] text-slate-600 dark:text-slate-300 leading-relaxed">
                Every flagship study documents the problem, context, engineering
                contribution, system architecture diagram, challenges, solution,
                and verifiable evidence across Personal Products and Client Engagements.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <div
                role="tablist"
                aria-label="Home project showcase scope"
                className="flex items-center gap-1 p-1 bg-slate-200/80 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={showcaseFilter === 'priority'}
                  onClick={() => setShowcaseFilter('priority')}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 min-h-[34px] cursor-pointer ${
                    showcaseFilter === 'priority'
                      ? 'bg-[#090C11] text-white dark:bg-[#2563EB] shadow-xs'
                      : 'text-slate-600 dark:text-slate-400 hover:text-[#090C11] dark:hover:text-white'
                  }`}
                >
                  Flagship (5)
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={showcaseFilter === 'all'}
                  onClick={() => setShowcaseFilter('all')}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 min-h-[34px] cursor-pointer ${
                    showcaseFilter === 'all'
                      ? 'bg-[#090C11] text-white dark:bg-[#2563EB] shadow-xs'
                      : 'text-slate-600 dark:text-slate-400 hover:text-[#090C11] dark:hover:text-white'
                  }`}
                >
                  All Live (10)
                </button>
              </div>

              <button
                type="button"
                onClick={() => onNavigate('/work')}
                className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold text-white bg-[#090C11] hover:bg-[#2563EB] dark:bg-[#2563EB] dark:hover:bg-[#3B82F6] rounded-lg transition-colors whitespace-nowrap shrink-0 min-h-[42px] cursor-pointer"
              >
                <span>Full index ({PROJECTS.length})</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Spotlight Flagship #1: Analytico 2.0 + Technical Challenge & Architecture */}
          <div className="rounded-2xl bg-[#090C11] text-slate-100 border border-slate-800 overflow-hidden grid grid-cols-1 lg:grid-cols-12 shadow-lg">
            <div className="lg:col-span-6 p-6 sm:p-8 flex flex-col justify-between gap-5">
              <div className="space-y-3">
                <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-slate-400 tabular-nums">
                  <span className="text-[#38BDF8] font-semibold">
                    {analytico.index} · {analytico.category}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{analytico.domain}</span>
                  <span aria-hidden="true">·</span>
                  <span className="text-[#34D399]">{analytico.stage}</span>
                </div>

                <h3 className="font-display text-2xl sm:text-3xl font-bold heading-gradient-dark">
                  {analytico.title} — {analytico.tagline}
                </h3>

                <p className="text-sm text-slate-300 leading-relaxed">
                  {analytico.summary}
                </p>

                <div className="p-3.5 rounded-xl bg-[#0D1117] border border-slate-800 space-y-1 text-xs">
                  <div className="font-mono text-[#38BDF8] font-semibold">
                    CHALLENGE &amp; ARCHITECTURAL OUTCOME
                  </div>
                  <p className="text-slate-300 leading-relaxed">
                    {analytico.caseStudy.outcome}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => onNavigate('/lab/analytico')}
                  className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold text-white bg-[#2563EB] hover:bg-[#3B82F6] rounded-lg transition-colors whitespace-nowrap shrink-0 min-h-[40px] cursor-pointer"
                >
                  <span>Launch Worker CSV Lab</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => setPreviewProject(analytico)}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2.5 text-xs font-semibold text-slate-200 border border-slate-700 hover:border-slate-500 rounded-lg transition-colors whitespace-nowrap shrink-0 min-h-[40px] cursor-pointer"
                >
                  <Maximize2 className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Preview live site</span>
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate(`/work/${analytico.slug}`)}
                  className="inline-flex items-center gap-1 px-3 py-2 text-xs font-mono text-[#38BDF8] hover:underline underline-offset-4 cursor-pointer"
                >
                  <span>9-part case study →</span>
                </button>
              </div>
            </div>

            <div className="lg:col-span-6 border-t lg:border-t-0 lg:border-l border-slate-800 aspect-[16/10] lg:aspect-auto lg:min-h-[320px]">
              {analytico.caseStudy.liveUrl ? (
                <LiveSitePreview
                  project={analytico}
                  url={analytico.caseStudy.liveUrl}
                />
              ) : (
                <ProjectCardVisual project={analytico} />
              )}
            </div>
          </div>

          {/* Remaining 4 Priority Case Studies (or All 9 Live Systems) */}
          <div
            className={`grid grid-cols-1 md:grid-cols-2 ${
              showcaseFilter === 'all' ? 'lg:grid-cols-3' : 'lg:grid-cols-2'
            } gap-5`}
          >
            {visibleCards.map((project) => (
              <article
                key={project.id}
                onPointerMove={handleCardSpotlight}
                className="card-spotlight surface-inner-rim group bg-white/95 dark:bg-[#0D1117]/95 border border-slate-200 dark:border-slate-800 hover:border-[#2563EB] dark:hover:border-[#38BDF8] rounded-2xl overflow-hidden flex flex-col transition-all duration-150 hover:-translate-y-0.5 shadow-xs"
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

                    <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                      <span className="font-semibold text-[#090C11] dark:text-slate-100">
                        Evidence:{' '}
                      </span>
                      {project.caseStudy.outcome}
                    </p>
                  </div>

                  <div className="space-y-3 pt-3 border-t border-slate-100 dark:border-slate-800">
                    <div className="text-[11px] font-mono text-slate-500 dark:text-slate-400 truncate">
                      {project.caseStudy.stack.slice(0, 4).join(' · ')}
                    </div>

                    <div className="flex items-center justify-between gap-2 text-xs font-semibold">
                      <button
                        type="button"
                        onClick={() => onNavigate(`/work/${project.slug}`)}
                        className="inline-flex items-center gap-1 text-[#2563EB] dark:text-[#38BDF8] hover:underline underline-offset-4 cursor-pointer"
                      >
                        <span>Case study &amp; architecture</span>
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

          {/* Compact Additional Live Deployments Strip */}
          {showcaseFilter === 'priority' && (
            <div className="p-4 sm:p-5 rounded-2xl bg-white/90 dark:bg-[#0D1117]/90 border border-slate-200 dark:border-slate-800 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
              <div className="text-xs font-mono text-slate-500 dark:text-slate-400">
                5 MORE LIVE PRODUCTION PLATFORMS:
              </div>
              <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs font-semibold">
                {moreLiveFive.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setPreviewProject(item)}
                    className="inline-flex items-center gap-1 text-[#090C11] dark:text-slate-200 hover:text-[#2563EB] dark:hover:text-[#38BDF8] transition-colors cursor-pointer py-1"
                  >
                    <span>{item.title}</span>
                    <ArrowUpRight
                      className="w-3 h-3 opacity-60"
                      aria-hidden="true"
                    />
                  </button>
                ))}
                <button
                  type="button"
                  onClick={() => setShowcaseFilter('all')}
                  className="font-mono text-[#2563EB] dark:text-[#38BDF8] hover:underline underline-offset-4 cursor-pointer py-1"
                >
                  Expand all 10 live →
                </button>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* 02. Engineering Capabilities Across 6 Domains + Interactive 14-Icon Stack Proof */}
      <section className="py-12 sm:py-14 bg-white/75 dark:bg-[#0D1117]/75 backdrop-blur-xs border-y border-slate-200/80 dark:border-slate-800/80">
        <div className="max-w-[1200px] mx-auto px-6 space-y-10">
          <div className="space-y-6">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div className="max-w-2xl space-y-1.5">
                <p className="text-xs font-mono text-[#2563EB] dark:text-[#38BDF8] font-semibold">
                  02. Engineering Capabilities · 6 Core Domains
                </p>
                <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight heading-gradient-primary [text-wrap:balance]">
                  Frontend, backend, databases, AI systems, agentic workflows, and deployment.
                </h2>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('/capabilities')}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#2563EB] dark:text-[#38BDF8] hover:underline underline-offset-4 cursor-pointer whitespace-nowrap shrink-0 py-1"
              >
                <span>Explore full matrix &amp; team fit</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </div>

            <SixCapabilitiesGrid onNavigate={onNavigate} />
          </div>

          {/* Interactive 14-Icon Stack Modal Explorer */}
          <div className="space-y-5 pt-4 border-t border-slate-200/70 dark:border-slate-800/70">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div className="space-y-1">
                <h3 className="font-display text-xl sm:text-2xl font-bold text-[#090C11] dark:text-white">
                  Interactive stack proof — click any tool to inspect details.
                </h3>
                <p className="text-sm text-slate-600 dark:text-slate-400">
                  Select a technology to inspect where Bright applies it in
                  production.
                </p>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('/engineering')}
                className="text-xs font-semibold text-[#2563EB] dark:text-[#38BDF8] hover:underline underline-offset-4 cursor-pointer py-1"
              >
                Inspect engineering boundaries →
              </button>
            </div>

            <InteractiveToolkit onNavigate={onNavigate} />
          </div>
        </div>
      </section>

      {/* 03. Career Track, Technical Ownership & NUST Computer Science Dissertation */}
      <section className="py-12 sm:py-14">
        <div className="max-w-[1200px] mx-auto px-6 space-y-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-5 space-y-4">
              <p className="text-xs font-mono text-[#2563EB] dark:text-[#38BDF8] font-semibold">
                03. Experience &amp; Academic Foundation · 2020 → Now
              </p>
              <h2 className="font-display text-3xl font-bold tracking-tight heading-gradient-primary [text-wrap:balance]">
                Technical ownership backed by computer science fundamentals.
              </h2>
              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                Leading engineering at Sichel Technologies strengthened system
                specs, authorization hygiene, and mentoring. Shipping SaaS and
                client platforms under Webspect AI &amp; Dev honed rapid product
                execution, grounded in a BSc Computer Science honours foundation
                from NUST.
              </p>

              {/* Visible NUST Education & Pneumonia CNN Dissertation Card on Homepage */}
              <div className="p-5 rounded-2xl bg-[#090C11] text-slate-100 border border-slate-800 space-y-2 shadow-sm">
                <div className="flex items-center gap-2 text-xs font-mono text-[#38BDF8]">
                  <GraduationCap className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>
                    {PROFILE.education.degree} · NUST ({PROFILE.education.period})
                  </span>
                </div>
                <div className="font-display text-sm font-bold text-white">
                  Dissertation: {PROFILE.education.dissertationTitle}
                </div>
                <p className="text-xs text-slate-300 leading-relaxed">
                  {PROFILE.education.dissertationDetail}
                </p>
              </div>

              <button
                type="button"
                onClick={() => onNavigate('/about')}
                className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold text-white bg-[#090C11] hover:bg-[#2563EB] dark:bg-[#2563EB] dark:hover:bg-[#3B82F6] rounded-lg transition-colors cursor-pointer min-h-[42px]"
              >
                <span>Read full career timeline &amp; 4 roles</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </div>

            <div className="lg:col-span-7 space-y-4">
              {journeyPreview.map((role) => (
                <div
                  key={role.organization}
                  className="p-6 rounded-2xl bg-white/95 dark:bg-[#0D1117]/95 border border-slate-200 dark:border-slate-800 space-y-3"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono text-slate-500 dark:text-slate-400 tabular-nums">
                    <span className="text-[#2563EB] dark:text-[#38BDF8] font-semibold">
                      {role.stage} · {role.locationOrScope}
                    </span>
                    <span>{role.period}</span>
                  </div>
                  <h3 className="font-display text-lg font-bold text-[#090C11] dark:text-white">
                    {role.role} · {role.organization}
                  </h3>
                  <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    {role.summary}
                  </p>
                  <ul className="space-y-1.5 pt-2 border-t border-slate-100 dark:border-slate-800 text-xs text-slate-600 dark:text-slate-400">
                    {role.highlights.slice(0, 2).map((bullet) => (
                      <li key={bullet} className="flex items-start gap-2">
                        <span className="text-[#2563EB] dark:text-[#38BDF8] font-mono">
                          •
                        </span>
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* 04. Compact 29 Verified Google Reviews Interactive 3D Globe */}
          <div className="pt-8 border-t border-slate-200/80 dark:border-slate-800">
            <div className="p-4 sm:p-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white/90 dark:bg-[#0D1117]/90 backdrop-blur-md shadow-xs">
              <TestimonialGlobe
                items={PORTFOLIO_TESTIMONIALS}
                eyebrow="04. 29 VERIFIED GOOGLE REVIEWS"
                heading="What clients & engineering leaders say."
                caption="Spin the globe, click any portrait pin, or browse reviewers below to read verified Google Reviews across 21 countries."
                autoplay={true}
                interval={4200}
                size={360}
                onOpenRoute={onNavigate}
                labels={{
                  previous: 'Previous testimonial',
                  next: 'Next testimonial',
                  pin: 'Read testimonial from',
                  countSingular: 'review',
                  countPlural: 'reviews',
                }}
                action={
                  <button
                    type="button"
                    onClick={() => onNavigate('/testimonials')}
                    className="inline-flex h-8 items-center gap-1.5 rounded-lg bg-[#090C11] dark:bg-[#2563EB] px-3.5 text-xs font-semibold text-white transition-colors hover:bg-[#2563EB] dark:hover:bg-[#3B82F6] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
                  >
                    <span>All 29 Google Reviews</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                }
              />
            </div>
          </div>

          {/* Field Notes Teaser */}
          <div className="pt-12 border-t border-slate-200/80 dark:border-slate-800 space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div className="space-y-1">
                <p className="text-xs font-mono text-[#2563EB] dark:text-[#38BDF8] font-semibold">
                  05. Engineering Notes
                </p>
                <h2 className="font-display text-2xl sm:text-3xl font-bold heading-gradient-primary">
                  How I reason about software boundaries.
                </h2>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('/notes')}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#2563EB] dark:text-[#38BDF8] hover:underline underline-offset-4 cursor-pointer py-1"
              >
                <span>Read all field notes</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {FIELD_NOTES.map((note) => (
                <button
                  key={note.id}
                  type="button"
                  onClick={() => onNavigate(`/notes#${note.id}`)}
                  onPointerMove={handleCardSpotlight}
                  className="card-spotlight surface-inner-rim group text-left p-6 rounded-2xl bg-white/95 dark:bg-[#0D1117]/95 border border-slate-200 dark:border-slate-800 hover:border-[#2563EB] dark:hover:border-[#38BDF8] flex flex-col justify-between gap-4 transition-all duration-150 hover:-translate-y-0.5 active:scale-[0.99] cursor-pointer"
                >
                  <div className="space-y-2">
                    <div className="text-xs font-mono text-slate-500 dark:text-slate-400">
                      {note.index} · {note.category}
                    </div>
                    <h3 className="font-display text-base font-bold text-[#090C11] dark:text-white group-hover:text-[#2563EB] dark:group-hover:text-[#38BDF8] transition-colors">
                      {note.title}
                    </h3>
                    <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                      {note.summary}
                    </p>
                  </div>
                  <span className="text-xs font-semibold text-[#2563EB] dark:text-[#38BDF8]">
                    Read note →
                  </span>
                </button>
              ))}
            </div>
          </div>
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
