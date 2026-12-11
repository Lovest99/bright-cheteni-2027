import { useMemo, useRef, useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  ChevronDown,
  ChevronUp,
  Globe,
  Mail,
  Star,
} from 'lucide-react';
import { TestimonialGlobe } from '../components/TestimonialGlobe';
import { TypewriterText } from '../components/TypewriterText';
import { PROFILE } from '../data/portfolio';
import {
  PORTFOLIO_TESTIMONIALS,
  REFERENCE_GUARANTEES,
} from '../data/testimonials';

interface TestimonialsPageProps {
  onNavigate: (to: string) => void;
}

type CategoryTab =
  | 'All'
  | 'Client Review'
  | 'Leadership & Peers'
  | 'Product Collaboration';

const TABS: CategoryTab[] = [
  'All',
  'Client Review',
  'Leadership & Peers',
  'Product Collaboration',
];

const TESTIMONIAL_TYPING = [
  'Google Reviews.',
  'client trust.',
  'engineering peers.',
];

function GoogleGIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={className}>
      <path
        fill="#4285F4"
        d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17Z"
      />
      <path
        fill="#34A853"
        d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24Z"
      />
      <path
        fill="#FBBC05"
        d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14Z"
      />
      <path
        fill="#EA4335"
        d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96Z"
      />
    </svg>
  );
}

export function TestimonialsPage({ onNavigate }: TestimonialsPageProps) {
  const [selectedCategory, setSelectedCategory] = useState<CategoryTab>('All');
  const [showAllReviews, setShowAllReviews] = useState(false);
  const [activePin, setActivePin] = useState<number | null>(0);
  const globeSectionRef = useRef<HTMLDivElement>(null);

  const counts = useMemo(() => {
    const map: Record<CategoryTab, number> = {
      All: PORTFOLIO_TESTIMONIALS.length,
      'Client Review': 0,
      'Leadership & Peers': 0,
      'Product Collaboration': 0,
    };
    for (const item of PORTFOLIO_TESTIMONIALS) {
      if (item.category) map[item.category]++;
    }
    return map;
  }, []);

  const averageRating = useMemo(() => {
    const rated = PORTFOLIO_TESTIMONIALS.filter(
      (i) => typeof i.rating === 'number'
    );
    if (!rated.length) return '4.9';
    return (
      rated.reduce((sum, i) => sum + (i.rating ?? 5), 0) / rated.length
    ).toFixed(1);
  }, []);

  const countryCount = useMemo(
    () =>
      new Set(PORTFOLIO_TESTIMONIALS.map((i) => i.country ?? i.city)).size,
    []
  );

  const filtered = useMemo(() => {
    if (selectedCategory === 'All') return PORTFOLIO_TESTIMONIALS;
    return PORTFOLIO_TESTIMONIALS.filter(
      (item) => item.category === selectedCategory
    );
  }, [selectedCategory]);

  const visibleReviews =
    selectedCategory === 'All' && !showAllReviews
      ? filtered.slice(0, 9)
      : filtered;

  const handleInspectOnGlobe = (id: string) => {
    const idx = PORTFOLIO_TESTIMONIALS.findIndex((item) => item.id === id);
    if (idx >= 0) {
      setActivePin(idx);
      globeSectionRef.current?.scrollIntoView({
        behavior: 'smooth',
        block: 'center',
      });
    }
  };

  return (
    <div>
      {/* Compact Editorial Header + Google Reviews Rating Bar */}
      <section className="py-8 sm:py-10 border-b border-slate-200/80 dark:border-slate-800/80">
        <div className="max-w-[1200px] mx-auto px-6 space-y-5">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <header className="space-y-3 max-w-2xl">
              <p className="text-xs font-mono text-[#2563EB] dark:text-[#38BDF8] font-semibold">
                {PORTFOLIO_TESTIMONIALS.length} VERIFIED GOOGLE REVIEWS ·{' '}
                {countryCount} COUNTRIES
              </p>
              <h1 className="font-display text-3xl sm:text-5xl font-bold tracking-tight [text-wrap:balance]">
                <span className="heading-gradient-primary">Backed by </span>
                <span className="font-serif italic font-normal">
                  <TypewriterText
                    phrases={TESTIMONIAL_TYPING}
                    className="heading-gradient-accent"
                  />
                </span>
              </h1>
              <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                Verified feedback from clients, founders, and engineering
                directors across {countryCount} countries. Spin the compact 3D
                globe or browse reviews below.
              </p>
            </header>

            <div className="p-4 rounded-2xl bg-white/95 dark:bg-[#0D1117]/95 border border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row sm:items-center gap-4 shadow-xs shrink-0">
              <div className="flex items-center gap-3">
                <span className="w-10 h-10 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex items-center justify-center shrink-0">
                  <GoogleGIcon className="w-5 h-5" />
                </span>
                <div>
                  <div className="flex items-center gap-1.5">
                    <span className="font-display text-lg font-bold tabular-nums text-[#090C11] dark:text-white">
                      {averageRating}
                    </span>
                    <div
                      className="flex items-center gap-0.5 text-amber-500"
                      aria-label={`Rated ${averageRating} out of 5`}
                    >
                      {[0, 1, 2, 3, 4].map((k) => (
                        <Star
                          key={k}
                          className="w-3.5 h-3.5 fill-amber-400 text-amber-400"
                          aria-hidden="true"
                        />
                      ))}
                    </div>
                  </div>
                  <div className="text-xs text-slate-600 dark:text-slate-400 tabular-nums whitespace-nowrap">
                    {PORTFOLIO_TESTIMONIALS.length} Verified Google Reviews
                  </div>
                </div>
              </div>

              <a
                href={`mailto:${PROFILE.email}?subject=${encodeURIComponent(
                  'Reference Check Request — Bright Cheteni'
                )}`}
                className="inline-flex items-center justify-center gap-2 px-4 py-2 text-xs font-semibold text-white bg-[#090C11] hover:bg-[#2563EB] dark:bg-[#2563EB] dark:hover:bg-[#3B82F6] rounded-lg transition-colors whitespace-nowrap shrink-0 min-h-[38px]"
              >
                <Mail className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Request reference</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Compact Interactive 3D Globe Container */}
      <section
        ref={globeSectionRef}
        className="py-7 sm:py-9 border-b border-slate-200/80 dark:border-slate-800/80 bg-white/40 dark:bg-[#090C11]/45 backdrop-blur-xs"
      >
        <div className="max-w-[1140px] mx-auto px-4 sm:px-6">
          <div className="p-4 sm:p-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white/95 dark:bg-[#0D1117]/95 shadow-xs">
            <TestimonialGlobe
              items={PORTFOLIO_TESTIMONIALS}
              eyebrow="29 VERIFIED GOOGLE REVIEWS"
              heading="Voices from engineering leaders, founders, and clients."
              caption="Drag the 3D globe or pick any portrait below to inspect verified feedback across 21 countries."
              autoplay={true}
              interval={4200}
              active={activePin}
              onActiveChange={setActivePin}
              onOpenRoute={onNavigate}
              size={370}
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
                  onClick={() => onNavigate('/contact')}
                  className="inline-flex h-8 items-center gap-1.5 rounded-lg bg-[#090C11] dark:bg-[#2563EB] px-3.5 text-xs font-semibold text-white transition-colors hover:bg-[#2563EB] dark:hover:bg-[#3B82F6] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
                >
                  <span>Book interview</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              }
            />
          </div>
        </div>
      </section>

      {/* Compact 3-Column Google Reviews Ledger */}
      <section className="py-10 sm:py-12 bg-white/75 dark:bg-[#0D1117]/75 backdrop-blur-xs">
        <div className="max-w-[1200px] mx-auto px-6 space-y-6">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
            <div className="space-y-1 max-w-2xl">
              <p className="text-xs font-mono text-[#2563EB] dark:text-[#38BDF8] font-semibold">
                01. {PORTFOLIO_TESTIMONIALS.length} VERIFIED GOOGLE REVIEWS
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold heading-gradient-primary">
                All client, founder, and engineering peer reviews.
              </h2>
            </div>

            <div
              role="tablist"
              aria-label="Filter testimonials by collaboration type"
              className="flex flex-wrap items-center gap-1 p-1 bg-slate-200/80 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg w-fit"
            >
              {TABS.map((tab) => {
                const active = selectedCategory === tab;
                return (
                  <button
                    key={tab}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setSelectedCategory(tab)}
                    className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 min-h-[34px] cursor-pointer tabular-nums ${
                      active
                        ? 'bg-[#090C11] text-white dark:bg-[#2563EB] shadow-xs'
                        : 'text-slate-600 dark:text-slate-400 hover:text-[#090C11] dark:hover:text-white'
                    }`}
                  >
                    {tab} ({counts[tab]})
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {visibleReviews.map((item) => {
              const routeTarget =
                item.route ||
                (item.projectSlug ? `/work/${item.projectSlug}` : undefined);
              const stars = Math.max(0, Math.min(5, item.rating ?? 5));
              return (
                <article
                  key={item.id}
                  className="surface-inner-rim p-5 rounded-2xl bg-white/95 dark:bg-[#090C11]/95 border border-slate-200 dark:border-slate-800 hover:border-[#2563EB] dark:hover:border-[#38BDF8] flex flex-col justify-between gap-3.5 transition-colors shadow-xs"
                >
                  <div className="space-y-2.5">
                    <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono">
                      <div className="flex items-center gap-1.5">
                        <div
                          className="flex items-center gap-0.5 text-amber-500"
                          aria-label={`Rated ${stars} out of 5`}
                        >
                          {[0, 1, 2, 3, 4].map((starIdx) => (
                            <Star
                              key={starIdx}
                              className={`w-3 h-3 ${
                                starIdx < stars
                                  ? 'fill-amber-400 text-amber-400'
                                  : 'text-slate-300 dark:text-slate-700'
                              }`}
                              aria-hidden="true"
                            />
                          ))}
                        </div>
                        <span className="inline-flex items-center gap-1 text-slate-500 dark:text-slate-400">
                          <GoogleGIcon className="w-3 h-3 shrink-0" />
                          <span>{item.verifiedDate || 'Google Review'}</span>
                        </span>
                      </div>
                      <span className="text-[#2563EB] dark:text-[#38BDF8] font-semibold">
                        {item.city}
                        {item.country ? `, ${item.country}` : ''}
                      </span>
                    </div>

                    <blockquote className="text-xs sm:text-[13.5px] text-[#090C11] dark:text-slate-100 leading-relaxed line-clamp-4">
                      “{item.quote}”
                    </blockquote>

                    <div className="flex items-center gap-3 pt-1">
                      <img
                        src={item.image}
                        alt={item.name}
                        loading="lazy"
                        referrerPolicy="no-referrer"
                        className="w-10 h-10 rounded-full object-cover object-top ring-2 ring-[#2563EB]/25 dark:ring-[#38BDF8]/30 shrink-0 bg-slate-100 dark:bg-slate-800"
                      />
                      <div className="min-w-0">
                        <h3 className="font-display text-sm font-bold text-[#090C11] dark:text-white truncate">
                          {item.name}
                        </h3>
                        <p className="text-[11.5px] text-slate-600 dark:text-slate-400 truncate">
                          {[item.role, item.company].filter(Boolean).join(' · ')}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="pt-2.5 border-t border-slate-100 dark:border-slate-800 flex flex-wrap items-center justify-between gap-2 text-[11.5px] font-semibold">
                    <div className="flex flex-wrap items-center gap-3">
                      {routeTarget && (
                        <button
                          type="button"
                          onClick={() => onNavigate(routeTarget)}
                          className="inline-flex items-center gap-1 text-[#2563EB] dark:text-[#38BDF8] hover:underline underline-offset-4 cursor-pointer"
                        >
                          <span>Work</span>
                          <ArrowRight className="w-3 h-3" aria-hidden="true" />
                        </button>
                      )}
                      {item.liveUrl && (
                        <a
                          href={item.liveUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-0.5 text-[#090C11] dark:text-slate-200 hover:text-[#2563EB] dark:hover:text-[#38BDF8]"
                        >
                          <span>Live</span>
                          <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
                        </a>
                      )}
                    </div>

                    <button
                      type="button"
                      onClick={() => handleInspectOnGlobe(item.id)}
                      className="inline-flex items-center gap-1 font-mono text-[11px] text-slate-500 dark:text-slate-400 hover:text-[#2563EB] dark:hover:text-[#38BDF8] cursor-pointer"
                    >
                      <Globe className="w-3 h-3" aria-hidden="true" />
                      <span>Focus</span>
                    </button>
                  </div>
                </article>
              );
            })}
          </div>

          {selectedCategory === 'All' && filtered.length > 9 && (
            <div className="flex justify-center pt-2">
              <button
                type="button"
                onClick={() => setShowAllReviews((prev) => !prev)}
                className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#090C11] text-[#090C11] dark:text-white hover:border-[#2563EB] dark:hover:border-[#38BDF8] transition-colors cursor-pointer min-h-[40px]"
              >
                {showAllReviews ? (
                  <>
                    <ChevronUp className="w-4 h-4" aria-hidden="true" />
                    <span>Show compact top 9 reviews</span>
                  </>
                ) : (
                  <>
                    <ChevronDown className="w-4 h-4" aria-hidden="true" />
                    <span>
                      Expand all {filtered.length} verified Google Reviews (
                      {filtered.length - 9} more)
                    </span>
                  </>
                )}
              </button>
            </div>
          )}

          {/* 02. Hiring Manager Verification Guarantees */}
          <div className="pt-8 border-t border-slate-200 dark:border-slate-800 space-y-5">
            <div className="space-y-1 max-w-2xl">
              <p className="text-xs font-mono text-[#2563EB] dark:text-[#38BDF8] font-semibold">
                02. FORMAL INTERVIEW REFERENCES
              </p>
              <h2 className="font-display text-2xl font-bold heading-gradient-primary">
                Three verified channels available during hiring diligence.
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {REFERENCE_GUARANTEES.map((refItem) => (
                <article
                  key={refItem.index}
                  className="p-5 rounded-2xl bg-white/95 dark:bg-[#090C11]/95 border border-slate-200 dark:border-slate-800 space-y-2"
                >
                  <div className="text-xs font-mono text-[#2563EB] dark:text-[#38BDF8] font-semibold">
                    {refItem.index}. VERIFICATION TRACK
                  </div>
                  <h3 className="font-display text-base font-bold text-[#090C11] dark:text-white">
                    {refItem.title}
                  </h3>
                  <div className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                    {refItem.organization}
                  </div>
                  <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                    {refItem.scope}
                  </p>
                  <p className="text-xs text-[#0D9488] dark:text-[#34D399] font-medium pt-2 border-t border-slate-100 dark:border-slate-800">
                    {refItem.verification}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
