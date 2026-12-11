import { Suspense, lazy, useEffect, useState } from 'react';
import { useRouter } from './hooks/useRouter';
import { useTheme } from './hooks/useTheme';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { ScrollPerspectiveBackdrop } from './components/ScrollPerspectiveBackdrop';
import { HomePage } from './pages/HomePage';

const WorkPage = lazy(() =>
  import('./pages/WorkPage').then((m) => ({ default: m.WorkPage }))
);
const CaseStudyPage = lazy(() =>
  import('./pages/CaseStudyPage').then((m) => ({ default: m.CaseStudyPage }))
);
const LabAnalyticoPage = lazy(() =>
  import('./pages/LabAnalyticoPage').then((m) => ({
    default: m.LabAnalyticoPage,
  }))
);
const CapabilitiesPage = lazy(() =>
  import('./pages/CapabilitiesPage').then((m) => ({
    default: m.CapabilitiesPage,
  }))
);
const EngineeringPage = lazy(() =>
  import('./pages/EngineeringPage').then((m) => ({ default: m.EngineeringPage }))
);
const AboutPage = lazy(() =>
  import('./pages/AboutPage').then((m) => ({ default: m.AboutPage }))
);
const NotesPage = lazy(() =>
  import('./pages/NotesPage').then((m) => ({ default: m.NotesPage }))
);
const TestimonialsPage = lazy(() =>
  import('./pages/TestimonialsPage').then((m) => ({
    default: m.TestimonialsPage,
  }))
);
const ContactPage = lazy(() =>
  import('./pages/ContactPage').then((m) => ({ default: m.ContactPage }))
);
const PublicCVModal = lazy(() =>
  import('./components/PublicCVModal').then((m) => ({
    default: m.PublicCVModal,
  }))
);
const CommandSearchModal = lazy(() =>
  import('./components/CommandSearchModal').then((m) => ({
    default: m.CommandSearchModal,
  }))
);

function RouteLoadingFallback() {
  return (
    <div
      className="max-w-[1200px] mx-auto px-6 py-20 text-xs font-mono text-slate-500 dark:text-slate-400"
      aria-live="polite"
    >
      Loading view...
    </div>
  );
}

export default function App() {
  const { pathname, navigate } = useRouter();
  const { theme, toggleTheme } = useTheme();
  const [cvOpen, setCvOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        setSearchOpen((prev) => !prev);
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, []);

  const renderPage = () => {
    if (pathname === '/' || pathname === '') {
      return (
        <HomePage
          onNavigate={navigate}
          onOpenCV={() => setCvOpen(true)}
          onOpenSearch={() => setSearchOpen(true)}
        />
      );
    }
    if (pathname === '/work') {
      return <WorkPage onNavigate={navigate} />;
    }
    if (pathname.startsWith('/work/')) {
      const slug = pathname.replace('/work/', '').replace(/\/+$/, '');
      return <CaseStudyPage slug={slug} onNavigate={navigate} />;
    }
    if (pathname === '/lab/analytico') {
      return <LabAnalyticoPage onNavigate={navigate} />;
    }
    if (pathname === '/capabilities') {
      return <CapabilitiesPage onNavigate={navigate} />;
    }
    if (pathname === '/engineering') {
      return <EngineeringPage onNavigate={navigate} />;
    }
    if (pathname === '/about') {
      return (
        <AboutPage onNavigate={navigate} onOpenCV={() => setCvOpen(true)} />
      );
    }
    if (pathname === '/notes') {
      return <NotesPage onNavigate={navigate} />;
    }
    if (pathname === '/testimonials') {
      return <TestimonialsPage onNavigate={navigate} />;
    }
    if (pathname === '/contact') {
      return <ContactPage onOpenCV={() => setCvOpen(true)} />;
    }
    return (
      <HomePage
        onNavigate={navigate}
        onOpenCV={() => setCvOpen(true)}
        onOpenSearch={() => setSearchOpen(true)}
      />
    );
  };

  return (
    <div
      id="top"
      className="relative min-h-screen flex flex-col overflow-x-clip bg-[#F8FAFC] dark:bg-[#07090D] text-[#090C11] dark:text-slate-100 transition-colors duration-200"
    >
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2 focus:text-xs focus:font-semibold focus:text-white focus:bg-[#2563EB] focus:rounded-lg focus:shadow-lg"
      >
        Skip to main content
      </a>

      <ScrollPerspectiveBackdrop pathname={pathname} />

      <Header
        pathname={pathname}
        onNavigate={navigate}
        onOpenSearch={() => setSearchOpen(true)}
        theme={theme}
        onToggleTheme={toggleTheme}
      />

      <main id="main-content" className="relative z-10 flex-1 no-print">
        <div key={pathname} className="animate-page-enter">
          <Suspense fallback={<RouteLoadingFallback />}>{renderPage()}</Suspense>
        </div>
      </main>

      <Footer
        onNavigate={navigate}
        onOpenCV={() => setCvOpen(true)}
        onOpenSearch={() => setSearchOpen(true)}
      />

      {cvOpen && (
        <Suspense fallback={null}>
          <PublicCVModal open={cvOpen} onClose={() => setCvOpen(false)} />
        </Suspense>
      )}
      {searchOpen && (
        <Suspense fallback={null}>
          <CommandSearchModal
            open={searchOpen}
            onClose={() => setSearchOpen(false)}
            onNavigate={navigate}
            onOpenCV={() => setCvOpen(true)}
          />
        </Suspense>
      )}
    </div>
  );
}
