import { ArrowRight } from 'lucide-react';
import { FIELD_NOTES } from '../data/portfolio';
import { TypewriterText } from '../components/TypewriterText';

interface NotesPageProps {
  onNavigate: (to: string) => void;
}

const NOTES_TYPING = ['pixels.', 'decisions.', 'boundaries.'];

export function NotesPage({ onNavigate }: NotesPageProps) {
  return (
    <div>
      {/* Header */}
      <section className="py-10 sm:py-12 border-b border-slate-200/80 dark:border-slate-800/80">
        <div className="max-w-[1200px] mx-auto px-6">
          <header className="space-y-4 max-w-2xl">
            <p className="text-xs font-mono text-[#2563EB] dark:text-[#38BDF8] font-semibold">
              FIELD NOTES / PUBLIC DECISIONS · {FIELD_NOTES.length} NOTES
            </p>
            <h1 className="font-display text-4xl sm:text-5xl font-bold tracking-tight [text-wrap:balance]">
              <span className="heading-gradient-primary">
                The decisions behind the{' '}
              </span>
              <span className="font-serif italic font-normal">
                <TypewriterText
                  phrases={NOTES_TYPING}
                  className="heading-gradient-accent"
                />
              </span>
            </h1>
            <p className="text-base text-slate-600 dark:text-slate-300 leading-relaxed">
              Short notes from work I can discuss publicly. Specific product and
              architecture choices, visible boundaries, and the live work beside
              each explanation.
            </p>
          </header>
        </div>
      </section>

      {/* Field Notes */}
      <section className="py-12 sm:py-14 bg-white/75 dark:bg-[#0D1117]/75 backdrop-blur-xs">
        <div className="max-w-[1200px] mx-auto px-6 space-y-8">
          <div className="space-y-6">
            {FIELD_NOTES.map((note) => (
              <article
                key={note.id}
                id={note.id}
                className="p-5 sm:p-6 rounded-2xl bg-white/95 dark:bg-[#090C11]/90 border border-slate-200 dark:border-slate-800 space-y-4"
              >
                <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 dark:border-slate-800 pb-5">
                  <div className="space-y-2 max-w-2xl">
                    <div className="flex items-center gap-2 text-xs font-mono text-slate-500 dark:text-slate-400">
                      <span className="text-[#2563EB] dark:text-[#38BDF8] font-semibold">
                        {note.index}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{note.category}</span>
                      <span aria-hidden="true">·</span>
                      <span>{note.year}</span>
                      <span aria-hidden="true">·</span>
                      <span>{note.readTime}</span>
                    </div>
                    <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#090C11] dark:text-white">
                      {note.title}
                    </h2>
                    <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                      {note.summary}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => onNavigate(note.actionRoute)}
                    className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold text-white bg-[#090C11] hover:bg-[#2563EB] dark:bg-[#2563EB] dark:hover:bg-[#3B82F6] rounded-lg transition-colors whitespace-nowrap shrink-0 min-h-[40px] cursor-pointer"
                  >
                    <span>{note.actionLabel}</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {note.sections.map((section) => (
                    <div key={section.heading} className="space-y-2">
                      <h3 className="font-display text-base font-bold text-[#090C11] dark:text-white">
                        {section.heading}
                      </h3>
                      <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                        {section.body}
                      </p>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>

          <div className="pt-6 border-t border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <p className="text-sm text-slate-600 dark:text-slate-400">
              Further technical writing will follow when public code and
              repeatable measurements can support it.
            </p>
            <button
              type="button"
              onClick={() => onNavigate('/contact')}
              className="text-xs font-semibold text-[#2563EB] dark:text-[#38BDF8] hover:underline underline-offset-4 cursor-pointer whitespace-nowrap shrink-0"
            >
              Talk through a problem →
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
