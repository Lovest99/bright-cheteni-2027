import { ArrowRight, ArrowUpRight, FileText } from 'lucide-react';
import { EXPERIENCE_ROLES, PROFILE } from '../data/portfolio';
import { ResilientImage } from '../components/ResilientImage';
import { TypewriterText } from '../components/TypewriterText';

interface AboutPageProps {
  onNavigate: (to: string) => void;
  onOpenCV: () => void;
}

const ABOUT_TYPING = ['instinct.', 'discipline.', 'ownership.'];

export function AboutPage({ onNavigate, onOpenCV }: AboutPageProps) {
  return (
    <div>
      {/* Bio Hero + Crisp Portrait Studio Plinth */}
      <section className="py-10 sm:py-12 border-b border-slate-200/80 dark:border-slate-800/80">
        <div className="max-w-[1200px] mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
            <div className="lg:col-span-7 flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                <p className="text-xs font-mono text-[#2563EB] dark:text-[#38BDF8] font-semibold">
                  ABOUT / BRIGHT CHETENI · {PROFILE.location}
                </p>
                <h1 className="font-display text-4xl sm:text-5xl font-bold tracking-tight [text-wrap:balance]">
                  <span className="heading-gradient-primary">Builder by </span>
                  <span className="font-serif italic font-normal">
                    <TypewriterText
                      phrases={ABOUT_TYPING}
                      className="heading-gradient-accent"
                    />
                  </span>
                </h1>
                <p className="text-lg text-[#090C11] dark:text-slate-200 leading-relaxed">
                  I like the difficult middle between a promising idea and a
                  product someone can depend on.
                </p>
                <p className="text-[15px] text-slate-600 dark:text-slate-300 leading-relaxed">
                  I’m a software engineer and product builder based in Zimbabwe.
                  My work connects product direction, interface design,
                  full-stack delivery, and practical AI systems. I serve as Lead
                  Software Engineer at Sichel Technologies (internal work kept
                  private) and build public client work and independent products
                  through Webspect AI &amp; Dev.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <a
                  href={PROFILE.cvPdfUrl}
                  target="_blank"
                  rel="noreferrer"
                  type="application/pdf"
                  className="inline-flex items-center gap-2 px-5 py-3 text-xs font-semibold text-white bg-[#090C11] hover:bg-[#2563EB] dark:bg-[#2563EB] dark:hover:bg-[#3B82F6] rounded-lg transition-colors whitespace-nowrap shrink-0 min-h-[42px]"
                >
                  <FileText className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Download Public CV (PDF)</span>
                </a>

                <button
                  type="button"
                  onClick={onOpenCV}
                  className="inline-flex items-center gap-1.5 px-4 py-3 text-xs font-semibold text-[#090C11] dark:text-white bg-white/95 dark:bg-[#0D1117] border border-slate-200 dark:border-slate-700 hover:border-[#090C11] dark:hover:border-slate-500 rounded-lg transition-colors whitespace-nowrap shrink-0 min-h-[42px] cursor-pointer"
                >
                  <span>Read CV in browser</span>
                </button>

                <button
                  type="button"
                  onClick={() => onNavigate('/contact')}
                  className="inline-flex items-center gap-1.5 px-3 py-3 text-xs font-semibold text-[#2563EB] dark:text-[#38BDF8] hover:underline underline-offset-4 cursor-pointer"
                >
                  <span>Work with Bright</span>
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="h-72 sm:h-80 lg:h-full max-h-[340px] rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-700/80 bg-[radial-gradient(#CBD5E1_1px,transparent_1px)] [background-size:18px_18px] bg-[#F8FAFC] flex items-end justify-center px-4 pt-4 shadow-lg dark:shadow-2xl">
                <ResilientImage
                  src={PROFILE.portraitImage}
                  alt={PROFILE.portraitAlt}
                  title={PROFILE.name}
                  className="w-full h-full max-h-[310px] object-contain object-bottom"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Career Timeline & Education */}
      <section className="py-12 sm:py-14 bg-white/75 dark:bg-[#0D1117]/75 backdrop-blur-xs">
        <div className="max-w-[1200px] mx-auto px-6 space-y-10">
          {/* 3 Working Principles */}
          <section className="grid grid-cols-1 md:grid-cols-3 border border-slate-200 dark:border-slate-800 rounded-2xl divide-y md:divide-y-0 md:divide-x divide-slate-200 dark:divide-slate-800 bg-white/95 dark:bg-[#090C11]/90">
            <div className="p-6 space-y-1.5">
              <div className="text-xs font-mono text-[#2563EB] dark:text-[#38BDF8] font-semibold">
                01. PRODUCT DIRECTION
              </div>
              <div className="font-display text-lg font-bold text-[#090C11] dark:text-white">
                Find the useful first version.
              </div>
            </div>
            <div className="p-6 space-y-1.5">
              <div className="text-xs font-mono text-[#2563EB] dark:text-[#38BDF8] font-semibold">
                02. ENGINEERING
              </div>
              <div className="font-display text-lg font-bold text-[#090C11] dark:text-white">
                Build the path from interface to system.
              </div>
            </div>
            <div className="p-6 space-y-1.5">
              <div className="text-xs font-mono text-[#2563EB] dark:text-[#38BDF8] font-semibold">
                03. AI WITH BOUNDARIES
              </div>
              <div className="font-display text-lg font-bold text-[#090C11] dark:text-white">
                Give models a specific, testable role.
              </div>
            </div>
          </section>

          {/* Complete 4-Role Career Record */}
          <section className="space-y-8">
            <div className="space-y-2 max-w-2xl">
              <p className="text-xs font-mono text-[#2563EB] dark:text-[#38BDF8] font-semibold">
                CAREER TIMELINE · 2022 → PRESENT
              </p>
              <h2 className="font-display text-3xl font-bold heading-gradient-primary">
                Experience across leadership, client delivery, and product
                builds.
              </h2>
            </div>

            <div className="divide-y divide-slate-200 dark:divide-slate-800 border border-slate-200 dark:border-slate-800 bg-white/95 dark:bg-[#090C11]/90 rounded-2xl px-6 sm:px-8">
              {EXPERIENCE_ROLES.map((item) => (
                <article
                  key={item.organization}
                  className="py-5 grid grid-cols-1 lg:grid-cols-12 gap-5 items-start"
                >
                  <div className="lg:col-span-4 space-y-1">
                    <div className="font-mono text-xs text-[#2563EB] dark:text-[#38BDF8] font-semibold tabular-nums">
                      {item.period}
                    </div>
                    <h3 className="font-display text-xl font-bold text-[#090C11] dark:text-white">
                      {item.role}
                    </h3>
                    <div className="text-sm font-semibold text-slate-700 dark:text-slate-300">
                      {item.organization}
                    </div>
                    <div className="text-xs text-slate-500 dark:text-slate-400">
                      {item.locationOrScope}
                    </div>
                  </div>

                  <div className="lg:col-span-8 space-y-3">
                    <p className="text-sm text-slate-700 dark:text-slate-200 leading-relaxed">
                      {item.summary}
                    </p>
                    <ul className="space-y-1.5 text-sm text-slate-600 dark:text-slate-400">
                      {item.highlights.map((h) => (
                        <li key={h} className="flex items-start gap-2">
                          <span className="text-[#2563EB] dark:text-[#38BDF8] font-mono">
                            •
                          </span>
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              ))}
            </div>
          </section>

          {/* Education */}
          <section className="p-7 sm:p-8 rounded-2xl bg-[#090C11] text-slate-100 border border-slate-800 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center shadow-md">
            <div className="lg:col-span-8 space-y-2">
              <div className="text-xs font-mono text-[#38BDF8]">
                FOUNDATION · {PROFILE.education.period}
              </div>
              <h2 className="font-display text-2xl font-bold heading-gradient-dark">
                {PROFILE.education.degree} — {PROFILE.education.institution}
              </h2>
              <p className="text-sm text-slate-300 leading-relaxed">
                The lasting lesson was thinking in systems: inputs, constraints,
                people, and the decisions software makes possible. Dissertation:{' '}
                <span className="font-semibold text-white">
                  {PROFILE.education.dissertationTitle}
                </span>{' '}
                ({PROFILE.education.dissertationDetail})
              </p>
            </div>
            <div className="lg:col-span-4 flex lg:justify-end">
              <button
                type="button"
                onClick={() => onNavigate('/contact')}
                className="inline-flex items-center gap-2 px-5 py-3 text-xs font-semibold text-white bg-[#2563EB] hover:bg-[#3B82F6] rounded-lg transition-colors whitespace-nowrap shrink-0 min-h-[42px] cursor-pointer"
              >
                <span>Start a conversation</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </div>
          </section>
        </div>
      </section>
    </div>
  );
}
