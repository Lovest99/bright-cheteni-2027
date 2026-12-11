import { ArrowRight, ArrowUpRight, Command } from 'lucide-react';
import { PROFILE } from '../data/portfolio';

interface FooterProps {
  onNavigate: (to: string) => void;
  onOpenCV: () => void;
  onOpenSearch: () => void;
}

export function Footer({ onNavigate, onOpenCV, onOpenSearch }: FooterProps) {
  const handleLink = (e: React.MouseEvent<HTMLAnchorElement>, to: string) => {
    e.preventDefault();
    onNavigate(to);
  };

  return (
    <footer className="relative z-10 no-print border-t border-slate-200 dark:border-slate-800 bg-white/85 dark:bg-[#090C11]/90 backdrop-blur-md text-slate-600 dark:text-slate-300 transition-colors duration-200">
      {/* Intro CTA Band */}
      <div className="border-b border-slate-200/80 dark:border-slate-800/80 py-10 sm:py-11">
        <div className="max-w-[1200px] mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-7 space-y-3">
            <p className="text-xs font-mono text-[#2563EB] dark:text-[#38BDF8] font-semibold">
              BRIGHT CHETENI / THE NEXT CONVERSATION
            </p>
            <a
              href="/contact"
              onClick={(e) => handleLink(e, '/contact')}
              className="group inline-flex items-end gap-3 font-display text-3xl sm:text-5xl font-bold tracking-tight transition-colors"
            >
              <span>
                <span className="heading-gradient-primary">Let’s make it </span>
                <span className="font-serif italic font-normal heading-gradient-accent">
                  work.
                </span>
              </span>
              <ArrowUpRight
                className="w-7 h-7 mb-1 text-slate-400 group-hover:text-[#2563EB] dark:group-hover:text-[#38BDF8] transition-colors"
                aria-hidden="true"
              />
            </a>
          </div>

          <div className="lg:col-span-5 space-y-4">
            <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
              Building a product or hiring someone to own the engineering? Tell
              me what needs to work.
            </p>
            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => onNavigate('/contact')}
                className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold text-white bg-[#2563EB] hover:bg-[#3B82F6] rounded-lg transition-colors whitespace-nowrap shrink-0 min-h-[42px] cursor-pointer"
              >
                <span>Start a conversation</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
              <a
                href={PROFILE.cvPdfUrl}
                target="_blank"
                rel="noreferrer"
                type="application/pdf"
                className="inline-flex items-center gap-1.5 px-4 py-2.5 text-xs font-semibold text-[#090C11] dark:text-slate-200 bg-slate-100 dark:bg-[#111620] border border-slate-200 dark:border-slate-700 hover:border-slate-400 dark:hover:border-slate-500 rounded-lg transition-colors whitespace-nowrap shrink-0 min-h-[42px]"
              >
                <span>Download Public CV</span>
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer Grid */}
      <div className="max-w-[1200px] mx-auto px-6 py-9 space-y-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-8 border-b border-slate-200/80 dark:border-slate-800/80">
          <div className="md:col-span-5 space-y-3">
            <a
              href="/"
              onClick={(e) => handleLink(e, '/')}
              className="font-display text-2xl font-bold text-[#090C11] dark:text-white inline-block"
            >
              BC<span className="text-[#2563EB] dark:text-[#38BDF8]">.</span>
            </a>
            <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed max-w-sm">
              AI systems engineer &amp; full-stack product developer. Based in
              Zimbabwe, working globally.
            </p>
            <button
              type="button"
              onClick={onOpenSearch}
              className="inline-flex items-center gap-1.5 text-xs font-mono text-slate-500 dark:text-slate-400 hover:text-[#090C11] dark:hover:text-white transition-colors cursor-pointer pt-1"
            >
              <Command
                className="w-3.5 h-3.5 text-[#2563EB] dark:text-[#38BDF8]"
                aria-hidden="true"
              />
              <span>Quick jump search (⌘K)</span>
            </button>
          </div>

          <div className="md:col-span-3 space-y-2.5 text-xs">
            <div className="font-mono text-slate-400 dark:text-slate-500">
              EXPLORE
            </div>
            <nav aria-label="Footer navigation" className="flex flex-col space-y-2">
              <a
                href="/work"
                onClick={(e) => handleLink(e, '/work')}
                className="hover:text-[#090C11] dark:hover:text-white transition-colors"
              >
                Selected work
              </a>
              <a
                href="/lab/analytico"
                onClick={(e) => handleLink(e, '/lab/analytico')}
                className="hover:text-[#090C11] dark:hover:text-white transition-colors"
              >
                Product Lab
              </a>
              <a
                href="/capabilities"
                onClick={(e) => handleLink(e, '/capabilities')}
                className="hover:text-[#090C11] dark:hover:text-white transition-colors"
              >
                Capabilities
              </a>
              <a
                href="/engineering"
                onClick={(e) => handleLink(e, '/engineering')}
                className="hover:text-[#090C11] dark:hover:text-white transition-colors"
              >
                Engineering
              </a>
              <a
                href="/capabilities#stack"
                onClick={(e) => handleLink(e, '/capabilities#stack')}
                className="hover:text-[#090C11] dark:hover:text-white transition-colors"
              >
                Tech stack
              </a>
              <a
                href="/about"
                onClick={(e) => handleLink(e, '/about')}
                className="hover:text-[#090C11] dark:hover:text-white transition-colors"
              >
                About
              </a>
              <a
                href="/testimonials"
                onClick={(e) => handleLink(e, '/testimonials')}
                className="hover:text-[#090C11] dark:hover:text-white transition-colors"
              >
                Testimonials &amp; References
              </a>
              <a
                href="/notes"
                onClick={(e) => handleLink(e, '/notes')}
                className="hover:text-[#090C11] dark:hover:text-white transition-colors"
              >
                Field notes
              </a>
            </nav>
          </div>

          <div className="md:col-span-4 space-y-2.5 text-xs">
            <div className="font-mono text-slate-400 dark:text-slate-500">
              CONNECT
            </div>
            <div className="flex flex-col space-y-2">
              <a
                href={`mailto:${PROFILE.email}`}
                className="inline-flex items-center gap-1 hover:text-[#090C11] dark:hover:text-white transition-colors"
              >
                <span>Email Bright ({PROFILE.email})</span>
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
              <a
                href={PROFILE.whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 hover:text-[#090C11] dark:hover:text-white transition-colors"
              >
                <span>WhatsApp ({PROFILE.whatsappNumber})</span>
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 hover:text-[#090C11] dark:hover:text-white transition-colors"
              >
                <span>LinkedIn</span>
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
              <a
                href={PROFILE.cvPdfUrl}
                target="_blank"
                rel="noreferrer"
                type="application/pdf"
                className="inline-flex items-center gap-1 hover:text-[#090C11] dark:hover:text-white transition-colors"
              >
                <span>Public CV (PDF)</span>
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
              <button
                type="button"
                onClick={onOpenCV}
                className="text-left hover:text-[#090C11] dark:hover:text-white transition-colors cursor-pointer"
              >
                Inspect CV in Browser
              </button>
            </div>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500 dark:text-slate-400">
          <div>© 2026–2027 {PROFILE.name}</div>
          <div>Zimbabwe · Open to global collaboration</div>
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="hover:text-[#090C11] dark:hover:text-white transition-colors cursor-pointer"
          >
            Back to top ↑
          </button>
        </div>
      </div>
    </footer>
  );
}
