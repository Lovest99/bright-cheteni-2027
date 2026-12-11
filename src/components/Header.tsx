import { useEffect, useRef, useState } from 'react';
import { Menu, Moon, Search, Sun, X } from 'lucide-react';
import { ThemeMode } from '../hooks/useTheme';

interface HeaderProps {
  pathname: string;
  onNavigate: (to: string) => void;
  onOpenSearch: () => void;
  theme: ThemeMode;
  onToggleTheme: () => void;
}

const NAV_LINKS = [
  { label: 'Work', path: '/work' },
  { label: 'Product Lab', path: '/lab/analytico' },
  { label: 'Capabilities', path: '/capabilities' },
  { label: 'Engineering', path: '/engineering' },
  { label: 'Testimonials', path: '/testimonials' },
  { label: 'About', path: '/about' },
];

export function Header({
  pathname,
  onNavigate,
  onOpenSearch,
  theme,
  onToggleTheme,
}: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const progressBarRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const bar = progressBarRef.current;
    if (!bar) return;

    const reducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (reducedMotion) {
      bar.style.transform = 'scaleX(0)';
      return;
    }

    let rafId = 0;
    const updateProgress = () => {
      rafId = 0;
      const maxScroll =
        document.documentElement.scrollHeight - window.innerHeight;
      const ratio =
        maxScroll > 0 ? Math.min(Math.max(window.scrollY / maxScroll, 0), 1) : 0;
      bar.style.transform = `scaleX(${ratio.toFixed(4)})`;
    };

    updateProgress();
    const onScroll = () => {
      if (!rafId) rafId = window.requestAnimationFrame(updateProgress);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [pathname]);

  const isRouteActive = (path: string) => {
    if (path === '/work') return pathname.startsWith('/work');
    return pathname === path;
  };

  return (
    <header className="sticky top-0 z-40 no-print bg-white/82 dark:bg-[#090C11]/85 backdrop-blur-md border-b border-slate-200/80 dark:border-slate-800/80 transition-colors duration-200">
      <div
        ref={progressBarRef}
        aria-hidden="true"
        className="absolute bottom-0 left-0 right-0 h-[1.5px] origin-left bg-gradient-to-r from-[#2563EB] via-[#0D9488] to-[#38BDF8] dark:from-[#38BDF8] dark:via-[#34D399] dark:to-[#60A5FA] pointer-events-none will-change-transform"
        style={{ transform: 'scaleX(0)' }}
      />
      <div className="max-w-[1200px] mx-auto px-6 h-16 flex items-center justify-between gap-4 lg:gap-8">
        {/* Zone 1: Single text element wordmark */}
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            setMobileOpen(false);
            onNavigate('/');
          }}
          className="font-display text-lg font-bold tracking-tight text-[#090C11] dark:text-white whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2563EB] dark:focus-visible:outline-[#38BDF8] rounded-sm"
        >
          Bright Cheteni
        </a>

        {/* Zone 2: Concise single-line text nav links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-3.5 lg:gap-6 text-sm font-medium text-slate-600 dark:text-slate-400"
        >
          {NAV_LINKS.map((link) => {
            const active = isRouteActive(link.path);
            return (
              <a
                key={link.path}
                href={link.path}
                aria-current={active ? 'page' : undefined}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(link.path);
                }}
                className={`transition-colors whitespace-nowrap shrink-0 py-2 underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2563EB] dark:focus-visible:outline-[#38BDF8] rounded-sm ${
                  active
                    ? 'text-[#090C11] dark:text-white font-semibold underline decoration-[#2563EB] dark:decoration-[#38BDF8] decoration-2'
                    : 'hover:text-[#090C11] dark:hover:text-white hover:underline decoration-slate-400 dark:decoration-slate-600'
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: 2027 Search icon, Light/Dark theme icon & Primary CTA */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onOpenSearch}
            title="Quick search (⌘K)"
            aria-label="Open quick search"
            className="inline-flex items-center justify-center w-10 h-10 rounded-lg border border-slate-200 dark:border-slate-700 bg-white/80 dark:bg-[#111620] text-slate-700 dark:text-slate-300 hover:text-[#2563EB] dark:hover:text-[#38BDF8] hover:border-slate-300 dark:hover:border-slate-500 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
          >
            <Search className="w-4 h-4" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={onToggleTheme}
            title={
              theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'
            }
            aria-label={
              theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'
            }
            className="inline-flex items-center justify-center w-10 h-10 rounded-lg border border-slate-200 dark:border-slate-700 bg-white/80 dark:bg-[#111620] text-slate-700 dark:text-slate-300 hover:text-[#2563EB] dark:hover:text-[#38BDF8] hover:border-slate-300 dark:hover:border-slate-500 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
          >
            {theme === 'dark' ? (
              <Sun className="w-4 h-4" aria-hidden="true" />
            ) : (
              <Moon className="w-4 h-4" aria-hidden="true" />
            )}
          </button>

          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onNavigate('/contact');
            }}
            className={`hidden sm:inline-flex items-center justify-center px-4 py-2 text-xs font-semibold rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 min-h-[40px] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB] ${
              pathname === '/contact'
                ? 'bg-[#2563EB] text-white dark:bg-[#38BDF8] dark:text-[#090C11]'
                : 'bg-[#090C11] hover:bg-[#2563EB] text-white dark:bg-[#2563EB] dark:hover:bg-[#3B82F6]'
            }`}
          >
            Let’s talk
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 text-[#090C11] dark:text-white rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#111620] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
          >
            {mobileOpen ? (
              <X className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="md:hidden border-t border-slate-200 dark:border-slate-800 bg-white/95 dark:bg-[#0D1117]/95 backdrop-blur-md px-6 py-4 space-y-2">
          <nav aria-label="Mobile navigation" className="flex flex-col space-y-1">
            {NAV_LINKS.map((link) => {
              const active = isRouteActive(link.path);
              return (
                <a
                  key={link.path}
                  href={link.path}
                  onClick={(e) => {
                    e.preventDefault();
                    setMobileOpen(false);
                    onNavigate(link.path);
                  }}
                  className={`py-2.5 text-sm border-b border-slate-100 dark:border-slate-800/80 last:border-b-0 ${
                    active
                      ? 'font-semibold text-[#2563EB] dark:text-[#38BDF8]'
                      : 'font-medium text-slate-700 dark:text-slate-300 hover:text-[#090C11] dark:hover:text-white'
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
            <a
              href="/notes"
              onClick={(e) => {
                e.preventDefault();
                setMobileOpen(false);
                onNavigate('/notes');
              }}
              className="py-2.5 text-sm font-medium text-slate-700 dark:text-slate-300 hover:text-[#090C11] dark:hover:text-white"
            >
              Field Notes
            </a>
          </nav>
          <div className="pt-2">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onNavigate('/contact');
              }}
              className="w-full py-2.5 px-4 text-sm font-semibold text-white bg-[#090C11] dark:bg-[#2563EB] hover:bg-[#2563EB] dark:hover:bg-[#3B82F6] rounded-lg transition-colors min-h-[44px] cursor-pointer"
            >
              Let’s talk
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
