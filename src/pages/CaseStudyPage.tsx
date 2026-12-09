import { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Lock,
} from 'lucide-react';
import { PROJECTS, ProjectEntry } from '../data/portfolio';
import { ResilientImage } from '../components/ResilientImage';
import { ProjectCardVisual } from '../components/ProjectCardVisual';
import { LiveSitePreview } from '../components/LiveSitePreview';
import { ArchitectureDiagram } from '../components/ArchitectureDiagram';

interface CaseStudyPageProps {
  slug: string;
  onNavigate: (to: string) => void;
}

function getHostname(url: string): string {
  try {
    return new URL(url).hostname.replace(/^www\./, '');
  } catch {
    return url;
  }
}

const MIST_JOURNEYS = [
  {
    id: 'services',
    label: '01. Service Discovery',
    heading: 'Structured by client question, not internal department',
    detail:
      'Company registration, tax compliance, licensing, and corporate advisory are grouped so founders immediately identify the exact compliance track they need.',
    outcome: 'Visitors scan offerings without guessing terminology.',
  },
  {
    id: 'packages',
    label: '02. Package Clarity',
    heading: 'Side-by-side scopes tailored for SMEs and growing teams',
    detail:
      'Clear inclusions help prospective corporate clients compare registration bundles and recurring compliance support before opening an enquiry.',
    outcome: 'Reduces ambiguous back-and-forth during initial intake.',
  },
  {
    id: 'enquiry',
    label: '03. Direct Enquiry Path',
    heading: 'Persistent mobile and desktop action routing',
    detail:
      'Every service section funnels to an unobstructed consultation touchpoint calibrated for business decision-makers browsing on mobile devices.',
    outcome: 'Live public flow at mist.co.zw.',
  },
];

export function CaseStudyPage({ slug, onNavigate }: CaseStudyPageProps) {
  const index = PROJECTS.findIndex((p) => p.slug === slug);
  const project: ProjectEntry = index >= 0 ? PROJECTS[index] : PROJECTS[0];
  const nextProject = PROJECTS[(index >= 0 ? index + 1 : 1) % PROJECTS.length];
  const [activeJourney, setActiveJourney] = useState(MIST_JOURNEYS[0].id);

  const selectedJourney =
    MIST_JOURNEYS.find((j) => j.id === activeJourney) || MIST_JOURNEYS[0];

  return (
    <div>
      {/* Case Study Hero + Short Version Proof Sidebar */}
      <section className="py-9 sm:py-11 border-b border-slate-200/80 dark:border-slate-800/80">
        <div className="max-w-[1200px] mx-auto px-6 space-y-7">
          <div>
            <button
              type="button"
              onClick={() => onNavigate('/work')}
              className="inline-flex items-center gap-2 text-xs font-semibold text-slate-600 dark:text-slate-400 hover:text-[#090C11] dark:hover:text-white transition-colors cursor-pointer py-1"
            >
              <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
              <span>All work</span>
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-7 space-y-4">
              <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-slate-500 dark:text-slate-400 tabular-nums">
                <span className="text-[#2563EB] dark:text-[#38BDF8] font-semibold">
                  {project.category}
                </span>
                <span aria-hidden="true">·</span>
                <span>{project.domain}</span>
                <span aria-hidden="true">·</span>
                <span className="text-[#0D9488] dark:text-[#34D399] font-semibold">
                  {project.stage}
                </span>
                <span aria-hidden="true">·</span>
                <span>{project.year}</span>
              </div>

              <h1 className="font-display text-4xl sm:text-5xl font-bold tracking-tight heading-gradient-primary [text-wrap:balance]">
                {project.title}
                <span className="text-[#2563EB] dark:text-[#38BDF8]">.</span>
              </h1>

              <p className="font-serif italic text-xl sm:text-2xl text-slate-700 dark:text-slate-300">
                {project.tagline}
              </p>

              <p className="text-base text-slate-600 dark:text-slate-300 leading-relaxed max-w-2xl">
                {project.summary}
              </p>

              <div className="pt-2 flex flex-wrap items-center gap-3">
                {project.caseStudy.demoRoute && (
                  <button
                    type="button"
                    onClick={() => onNavigate(project.caseStudy.demoRoute!)}
                    className="inline-flex items-center gap-2 px-5 py-3 text-xs font-semibold text-white bg-[#2563EB] hover:bg-[#3B82F6] rounded-lg transition-colors min-h-[42px] cursor-pointer"
                  >
                    <span>Try the live local demo</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                )}

                {project.caseStudy.liveUrl && (
                  <a
                    href={project.caseStudy.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-3 text-xs font-semibold text-white bg-[#090C11] hover:bg-[#2563EB] dark:bg-[#2563EB] dark:hover:bg-[#3B82F6] rounded-lg transition-colors min-h-[42px]"
                  >
                    <span>
                      Visit live deployment ({getHostname(project.caseStudy.liveUrl)})
                    </span>
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                )}
              </div>
            </div>

            {/* Executive Summary Sidebar */}
            <aside className="lg:col-span-5 bg-white/95 dark:bg-[#0D1117]/95 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 space-y-4 shadow-xs">
              <div className="text-xs font-mono text-[#2563EB] dark:text-[#38BDF8] font-semibold">
                RECRUITER QUICK BRIEF
              </div>

              <dl className="space-y-3.5 text-sm">
                <div className="pb-3 border-b border-slate-100 dark:border-slate-800">
                  <dt className="text-xs font-mono text-slate-500 dark:text-slate-400">
                    OWNERSHIP CLASSIFICATION
                  </dt>
                  <dd className="font-semibold text-[#090C11] dark:text-white mt-0.5">
                    {project.category} · {project.stage}
                  </dd>
                </div>
                <div className="pb-3 border-b border-slate-100 dark:border-slate-800">
                  <dt className="text-xs font-mono text-slate-500 dark:text-slate-400">
                    PUBLIC EVIDENCE
                  </dt>
                  <dd className="font-semibold text-[#0D9488] dark:text-[#34D399] mt-0.5">
                    {project.caseStudy.publicEvidenceLabel}
                  </dd>
                </div>
                <div className="pb-3 border-b border-slate-100 dark:border-slate-800">
                  <dt className="text-xs font-mono text-slate-500 dark:text-slate-400">
                    ENGINEERING ROLE
                  </dt>
                  <dd className="text-slate-700 dark:text-slate-300 mt-0.5 text-xs leading-relaxed">
                    {project.caseStudy.roleSummary}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs font-mono text-slate-500 dark:text-slate-400">
                    CORE STACK
                  </dt>
                  <dd className="font-mono text-xs text-[#090C11] dark:text-slate-200 mt-1">
                    {project.caseStudy.stack.join(' · ')}
                  </dd>
                </div>
              </dl>
            </aside>
          </div>
        </div>
      </section>

      {/* Visual Product Proof + Consistent 9-Part Technical Structure */}
      <section className="py-10 sm:py-12 bg-white/75 dark:bg-[#0D1117]/75 backdrop-blur-xs">
        <div className="max-w-[1200px] mx-auto px-6 space-y-8">
          {/* Live Interactive Product Preview or Screenshot */}
          <div
            className={`w-full rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#090C11] shadow-xs ${
              project.caseStudy.liveUrl && !project.image
                ? 'h-[460px] sm:h-[540px]'
                : 'aspect-[16/9] max-h-[380px]'
            }`}
          >
            {project.image ? (
              <ResilientImage
                src={project.image}
                alt={project.imageAlt || project.title}
                className="w-full h-full object-cover"
              />
            ) : project.caseStudy.liveUrl ? (
              <LiveSitePreview
                project={project}
                url={project.caseStudy.liveUrl}
                mode="interactive"
              />
            ) : (
              <ProjectCardVisual project={project} />
            )}
          </div>

          {/* 01. Problem & 02. Context */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <article className="p-6 sm:p-7 rounded-2xl bg-white/95 dark:bg-[#090C11]/90 border border-slate-200 dark:border-slate-800 space-y-2.5">
              <div className="text-xs font-mono text-[#2563EB] dark:text-[#38BDF8] font-semibold">
                01. PROBLEM
              </div>
              <h2 className="font-display text-lg font-bold text-[#090C11] dark:text-white">
                What operational bottleneck existed
              </h2>
              <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                {project.caseStudy.problem}
              </p>
            </article>

            <article className="p-6 sm:p-7 rounded-2xl bg-white/95 dark:bg-[#090C11]/90 border border-slate-200 dark:border-slate-800 space-y-2.5">
              <div className="text-xs font-mono text-[#2563EB] dark:text-[#38BDF8] font-semibold">
                02. CONTEXT
              </div>
              <h2 className="font-display text-lg font-bold text-[#090C11] dark:text-white">
                Users, constraints &amp; environment
              </h2>
              <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                {project.caseStudy.context}
              </p>
            </article>
          </div>

          {/* 03. Engineering Contribution */}
          <article className="p-6 sm:p-7 rounded-2xl bg-white/95 dark:bg-[#090C11]/90 border border-slate-200 dark:border-slate-800 space-y-2.5">
            <div className="text-xs font-mono text-[#2563EB] dark:text-[#38BDF8] font-semibold">
              03. ENGINEERING CONTRIBUTION
            </div>
            <h2 className="font-display text-lg font-bold text-[#090C11] dark:text-white">
              What I designed and implemented
            </h2>
            <p className="text-sm sm:text-[15px] text-slate-700 dark:text-slate-300 leading-relaxed max-w-4xl">
              {project.caseStudy.contribution}
            </p>
          </article>

          {/* 04. Architecture + Interactive SVG Diagram */}
          <div className="space-y-5">
            <div className="p-6 sm:p-7 rounded-2xl bg-white/95 dark:bg-[#090C11]/90 border border-slate-200 dark:border-slate-800 space-y-4">
              <h2 className="text-xs font-mono text-[#2563EB] dark:text-[#38BDF8] font-semibold">
                04. ARCHITECTURE &amp; KEY DESIGN DECISIONS
              </h2>
              <p className="text-sm sm:text-[15px] text-slate-700 dark:text-slate-300 leading-relaxed">
                {project.caseStudy.architectureSummary}
              </p>
              <ul className="grid grid-cols-1 md:grid-cols-3 gap-3 pt-2 border-t border-slate-100 dark:border-slate-800">
                {project.caseStudy.decisions.map((decision, idx) => (
                  <li
                    key={decision}
                    className="p-3.5 rounded-xl bg-slate-50 dark:bg-[#0D1117] border border-slate-200 dark:border-slate-800 text-xs text-slate-700 dark:text-slate-300 space-y-1"
                  >
                    <div className="font-mono text-[#2563EB] dark:text-[#38BDF8] font-semibold">
                      Decision 0{idx + 1}
                    </div>
                    <p className="leading-relaxed">{decision}</p>
                  </li>
                ))}
              </ul>
            </div>

            <ArchitectureDiagram project={project} />
          </div>

          {/* Interactive Architecture Tour preserved for Mist Corporate Services */}
          {project.id === 'mist-corporate' && (
            <div className="rounded-2xl bg-[#090C11] text-slate-100 border border-slate-800 p-6 sm:p-8 space-y-5 shadow-md">
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-slate-800 pb-4">
                <div className="space-y-1">
                  <div className="text-xs font-mono text-[#38BDF8]">
                    CLIENT INFORMATION ARCHITECTURE TOUR
                  </div>
                  <h2 className="font-display text-xl font-bold text-white">
                    Inspect the public client journey at mist.co.zw
                  </h2>
                </div>
                <div className="flex flex-wrap items-center gap-1.5 p-1 bg-slate-900 border border-slate-800 rounded-lg w-fit">
                  {MIST_JOURNEYS.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setActiveJourney(item.id)}
                      className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 min-h-[36px] cursor-pointer ${
                        activeJourney === item.id
                          ? 'bg-[#2563EB] text-white'
                          : 'text-slate-400 hover:text-white'
                      }`}
                    >
                      {item.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
                <div className="lg:col-span-8 space-y-2">
                  <h3 className="font-display text-lg font-bold text-white">
                    {selectedJourney.heading}
                  </h3>
                  <p className="text-sm text-slate-300 leading-relaxed">
                    {selectedJourney.detail}
                  </p>
                </div>
                <div className="lg:col-span-4 p-4 rounded-xl bg-[#0D1117] border border-slate-800 space-y-1">
                  <div className="text-xs font-mono text-[#34D399]">
                    DELIVERY OUTCOME
                  </div>
                  <div className="text-xs text-slate-200 leading-relaxed">
                    {selectedJourney.outcome}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* 05. Technologies & 06. Challenges */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
            <article className="lg:col-span-6 p-6 sm:p-7 rounded-2xl bg-white/95 dark:bg-[#090C11]/90 border border-slate-200 dark:border-slate-800 space-y-4">
              <h2 className="text-xs font-mono text-[#2563EB] dark:text-[#38BDF8] font-semibold">
                05. TECHNOLOGIES USED &amp; ROLE IN SYSTEM
              </h2>
              <dl className="divide-y divide-slate-100 dark:divide-slate-800">
                {project.caseStudy.technologies.map((tech) => (
                  <div
                    key={tech.name}
                    className="py-2.5 first:pt-0 last:pb-0 space-y-0.5"
                  >
                    <dt className="font-mono text-xs font-semibold text-[#090C11] dark:text-white">
                      {tech.name}
                    </dt>
                    <dd className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                      {tech.role}
                    </dd>
                  </div>
                ))}
              </dl>
            </article>

            <article className="lg:col-span-6 p-6 sm:p-7 rounded-2xl bg-[#090C11] text-slate-100 border border-slate-800 space-y-3 shadow-md">
              <div className="text-xs font-mono text-[#38BDF8] font-semibold">
                06. TECHNICAL CHALLENGES &amp; TRADEOFFS
              </div>
              <h2 className="font-display text-lg font-bold text-white">
                Hard edge case solved in engineering
              </h2>
              <p className="text-sm text-slate-300 leading-relaxed">
                {project.caseStudy.technicalChallenge}
              </p>
            </article>
          </div>

          {/* 07. Solution & 08. Evidence */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <article className="p-6 sm:p-7 rounded-2xl bg-white/95 dark:bg-[#090C11]/90 border border-slate-200 dark:border-slate-800 space-y-4">
              <h2 className="text-xs font-mono text-[#2563EB] dark:text-[#38BDF8] font-semibold">
                07. SOLUTION &amp; DELIVERED SYSTEM
              </h2>
              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                {project.caseStudy.systemSummary}
              </p>
              <ul className="space-y-2">
                {project.caseStudy.systemPoints.map((pt) => (
                  <li
                    key={pt}
                    className="flex items-start gap-2 text-sm text-[#090C11] dark:text-slate-200"
                  >
                    <CheckCircle2
                      className="w-4 h-4 text-[#2563EB] dark:text-[#38BDF8] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </article>

            <article className="p-6 sm:p-7 rounded-2xl bg-slate-100/90 dark:bg-slate-900/70 border border-slate-200 dark:border-slate-800 space-y-3">
              <h2 className="text-xs font-mono text-[#0D9488] dark:text-[#34D399] font-semibold">
                08. EVIDENCE &amp; VERIFIED BOUNDARIES
              </h2>
              <p className="text-sm font-medium text-[#090C11] dark:text-slate-100 leading-relaxed">
                {project.caseStudy.outcome}
              </p>
              <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed pt-2 border-t border-slate-200 dark:border-slate-800">
                {project.caseStudy.truthAndBoundaries}
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                <span className="font-mono font-semibold">Next iteration: </span>
                {project.caseStudy.nextIteration}
              </p>
            </article>
          </div>

          {/* 09. Project Links & Code Access */}
          <article className="p-6 sm:p-7 rounded-2xl bg-white/95 dark:bg-[#090C11]/95 border border-slate-200 dark:border-slate-800 flex flex-col lg:flex-row lg:items-center justify-between gap-5">
            <div className="space-y-1.5 max-w-2xl">
              <h2 className="text-xs font-mono text-[#2563EB] dark:text-[#38BDF8] font-semibold">
                09. PROJECT LINKS &amp; SOURCE AVAILABILITY
              </h2>
              <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed flex items-start gap-2">
                <Lock className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" aria-hidden="true" />
                <span>{project.caseStudy.sourceStatus}</span>
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              {project.caseStudy.liveUrl && (
                <a
                  href={project.caseStudy.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold text-white bg-[#090C11] hover:bg-[#2563EB] dark:bg-[#2563EB] dark:hover:bg-[#3B82F6] rounded-lg transition-colors whitespace-nowrap shrink-0 min-h-[42px]"
                >
                  <span>Live deployment</span>
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              )}

              {project.caseStudy.demoRoute && (
                <button
                  type="button"
                  onClick={() => onNavigate(project.caseStudy.demoRoute!)}
                  className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold text-[#090C11] dark:text-white bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 rounded-lg transition-colors whitespace-nowrap shrink-0 min-h-[42px] cursor-pointer"
                >
                  <span>Interactive lab demo</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              )}

              <button
                type="button"
                onClick={() => onNavigate('/contact')}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 text-xs font-semibold text-[#2563EB] dark:text-[#38BDF8] border border-slate-200 dark:border-slate-700 hover:border-[#2563EB] rounded-lg transition-colors whitespace-nowrap shrink-0 min-h-[42px] cursor-pointer"
              >
                <span>Request code walkthrough</span>
              </button>
            </div>
          </article>

          {/* Continue Exploring */}
          <div className="pt-8 border-t border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <button
              type="button"
              onClick={() => onNavigate('/work')}
              className="inline-flex items-center gap-2 text-sm font-semibold text-slate-600 dark:text-slate-400 hover:text-[#090C11] dark:hover:text-white cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              <span>Return to project index</span>
            </button>

            <button
              type="button"
              onClick={() => onNavigate(`/work/${nextProject.slug}`)}
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#2563EB] dark:text-[#38BDF8] hover:underline underline-offset-4 cursor-pointer"
            >
              <span>
                Next case study: {nextProject.index}. {nextProject.title}
              </span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
