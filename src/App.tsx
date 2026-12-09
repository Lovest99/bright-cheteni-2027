import { useEffect, useState } from 'react';
import { useRouter } from './hooks/useRouter';
import { useTheme } from './hooks/useTheme';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { PublicCVModal } from './components/PublicCVModal';
import { CommandSearchModal } from './components/CommandSearchModal';
import { ScrollPerspectiveBackdrop } from './components/ScrollPerspectiveBackdrop';
import { HomePage } from './pages/HomePage';
import { WorkPage } from './pages/WorkPage';
import { CaseStudyPage } from './pages/CaseStudyPage';
import { LabAnalyticoPage } from './pages/LabAnalyticoPage';
import { CapabilitiesPage } from './pages/CapabilitiesPage';
import { EngineeringPage } from './pages/EngineeringPage';
import { AboutPage } from './pages/AboutPage';
import { NotesPage } from './pages/NotesPage';
import { ContactPage } from './pages/ContactPage';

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
      className="relative min-h-screen flex flex-col bg-[#F8FAFC] dark:bg-[#07090D] text-[#090C11] dark:text-slate-100 transition-colors duration-200"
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
          {renderPage()}
        </div>
      </main>

      <Footer
        onNavigate={navigate}
        onOpenCV={() => setCvOpen(true)}
        onOpenSearch={() => setSearchOpen(true)}
      />

      <PublicCVModal open={cvOpen} onClose={() => setCvOpen(false)} />
      <CommandSearchModal
        open={searchOpen}
        onClose={() => setSearchOpen(false)}
        onNavigate={navigate}
        onOpenCV={() => setCvOpen(true)}
      />
    </div>
  );
}
