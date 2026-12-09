import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { CAPABILITIES, FULL_SKILLS_MATRIX } from '../data/portfolio';
import { TypewriterText } from '../components/TypewriterText';
import { InteractiveToolkit } from '../components/InteractiveToolkit';
import { SixCapabilitiesGrid } from '../components/SixCapabilitiesGrid';

interface CapabilitiesPageProps {
  onNavigate: (to: string) => void;
}

const CAPABILITIES_TYPING = ['same job.', 'same system.', 'same standard.'];

const HIRING_EVALUATION = [
  {
    index: '01',
    title: 'End-to-End Ownership',
    detail:
      'Leads requirements, architecture, frontend, backend, database design, and release review at Sichel Technologies.',
  },
  {
    index: '02',
    title: 'Team Mentorship & Quality',
    detail:
      'Mentors two junior engineers, conducts code reviews, and strengthens automated testing and CI/CD consistency.',
  },
  {
    index: '03',
    title: 'Pragmatic Stack Range',
    detail:
      'Ships production features across TypeScript, React, Next.js, PHP/Laravel, Python, MySQL, PostgreSQL, and Redis.',
  },
  {
    index: '04',
    title: 'Bounded Applied AI',
    detail:
      'Integrates OpenAI, Gemini, n8n, and TensorFlow workflows with deterministic rules and human review checkpoints.',
  },
];

export function CapabilitiesPage({ onNavigate }: CapabilitiesPageProps) {
  return (
    <div>
      {/* Header + Hiring Manager Evaluation Strip */}
      <section className="py-10 sm:py-12 border-b border-slate-200/80 dark:border-slate-800/80">
        <div className="max-w-[1200px] mx-auto px-6 space-y-8">
          <header className="space-y-4 max-w-2xl">
            <p className="text-xs font-mono text-[#2563EB] dark:text-[#38BDF8] font-semibold">
              CAPABILITIES / BRIGHT CHETENI · FULL-STACK &amp; APPLIED AI
            </p>
            <h1 className="font-display text-4xl sm:text-5xl font-bold tracking-tight [text-wrap:balance]">
              <span className="heading-gradient-primary">
                Three parts of the{' '}
              </span>
              <span className="font-serif italic font-normal">
                <TypewriterText
                  phrases={CAPABILITIES_TYPING}
                  className="heading-gradient-accent"
                />
              </span>
            </h1>
            <p className="text-base text-slate-600 dark:text-slate-300 leading-relaxed">
              Frontend, backend, relational databases, AI systems, agentic
              workflows, and production deployment—executed coherently across
              team leadership and independent SaaS builds.
            </p>
          </header>

          {/* Hiring Manager Evaluation Strip */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border border-slate-200 dark:border-slate-800 rounded-2xl divide-y sm:divide-y-0 sm:divide-x divide-slate-200 dark:divide-slate-800 bg-white/95 dark:bg-[#0D1117]/95 backdrop-blur-xs">
            {HIRING_EVALUATION.map((item) => (
              <div key={item.index} className="p-5 space-y-1.5">
                <div className="text-xs font-mono text-[#2563EB] dark:text-[#38BDF8] font-semibold">
                  {item.index}. TEAM FIT
                </div>
                <h2 className="font-display text-base font-bold text-[#090C11] dark:text-white">
                  {item.title}
                </h2>
                <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6 Core Domains + 3 Pillars + Interactive Stack */}
      <section className="py-12 sm:py-14 bg-white/75 dark:bg-[#0D1117]/75 backdrop-blur-xs">
        <div className="max-w-[1200px] mx-auto px-6 space-y-12">
          {/* 6 Engineering Capability Domains */}
          <div className="space-y-5">
            <div className="space-y-1 max-w-2xl">
              <p className="text-xs font-mono text-[#2563EB] dark:text-[#38BDF8] font-semibold">
                SIX CORE ENGINEERING DOMAINS
              </p>
              <h2 className="font-display text-3xl font-bold heading-gradient-primary">
                Frontend, backend, databases, AI systems, agentic workflows &amp; deployment.
              </h2>
            </div>
            <SixCapabilitiesGrid onNavigate={onNavigate} />
          </div>

          {/* 3 Core Capability Pillars */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 pt-6 border-t border-slate-200 dark:border-slate-800">
            {CAPABILITIES.map((cap) => (
              <article
                key={cap.index}
                className="p-7 rounded-2xl bg-white/95 dark:bg-[#090C11]/90 border border-slate-200 dark:border-slate-800 flex flex-col justify-between gap-6"
              >
                <div className="space-y-4">
                  <div className="text-xs font-mono text-[#2563EB] dark:text-[#38BDF8] font-semibold">
                    {cap.index} CAPABILITY · {cap.kicker}
                  </div>
                  <h2 className="font-display text-2xl font-bold text-[#090C11] dark:text-white">
                    {cap.title}
                  </h2>
                  <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    {cap.summary}
                  </p>
                  <ul className="space-y-2.5 pt-3 border-t border-slate-100 dark:border-slate-800">
                    {cap.bullets.map((b) => (
                      <li
                        key={b}
                        className="flex items-start gap-2.5 text-xs text-slate-700 dark:text-slate-300 leading-relaxed"
                      >
                        <CheckCircle2
                          className="w-4 h-4 text-[#2563EB] dark:text-[#38BDF8] shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={() => onNavigate(cap.ctaRoute)}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#2563EB] dark:text-[#38BDF8] hover:underline underline-offset-4 cursor-pointer w-fit py-1"
                >
                  <span>{cap.ctaLabel}</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </article>
            ))}
          </div>

          {/* Interactive 14-Icon Stack Proof Modal Explorer */}
          <section
            id="stack"
            className="space-y-8 pt-6 border-t border-slate-200 dark:border-slate-800"
          >
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div className="space-y-2 max-w-xl">
                <p className="text-xs font-mono text-[#2563EB] dark:text-[#38BDF8] font-semibold">
                  THE TOOLKIT &amp; TECHNICAL SKILLS
                </p>
                <h2 className="font-display text-3xl font-bold heading-gradient-primary">
                  A stack for the whole job.
                </h2>
                <p className="text-sm text-slate-600 dark:text-slate-400">
                  Select any technology to open its modal and inspect how Bright
                  applies it across production leadership roles and shipped
                  products.
                </p>
              </div>
            </div>

            <InteractiveToolkit onNavigate={onNavigate} />

            {/* Complete CV Skills Matrix */}
            <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white/95 dark:bg-[#090C11]/90 divide-y divide-slate-200 dark:divide-slate-800">
              {FULL_SKILLS_MATRIX.map((row) => (
                <div
                  key={row.category}
                  className="p-5 grid grid-cols-1 md:grid-cols-12 gap-2 items-center"
                >
                  <div className="md:col-span-3 text-xs font-mono font-semibold text-[#090C11] dark:text-white">
                    {row.category}
                  </div>
                  <div className="md:col-span-9 text-sm text-slate-600 dark:text-slate-300">
                    {row.items}
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Working Together CTA */}
          <section className="rounded-2xl bg-[#090C11] text-white p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6 border border-slate-800 shadow-md">
            <div className="space-y-2 max-w-2xl">
              <div className="text-xs font-mono text-[#38BDF8]">
                WORKING TOGETHER
              </div>
              <h2 className="font-display text-2xl sm:text-3xl font-bold heading-gradient-dark">
                Start with the decision that matters.
              </h2>
              <p className="text-sm text-slate-300 leading-relaxed">
                For a role, share the team’s ownership area and engineering
                challenges. For a product, share the user, workflow, and current
                stage. We can define a sensible first slice from there.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('/contact')}
              className="inline-flex items-center gap-2 px-5 py-3 text-xs font-semibold text-white bg-[#2563EB] hover:bg-[#3B82F6] rounded-lg transition-colors whitespace-nowrap shrink-0 min-h-[42px] cursor-pointer"
            >
              <span>Discuss the work</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          </section>
        </div>
      </section>
    </div>
  );
}
