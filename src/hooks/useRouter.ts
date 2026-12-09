import { useCallback, useEffect, useState } from 'react';
import { PROJECTS } from '../data/portfolio';

function getTitleForPath(pathname: string): string {
  if (pathname === '/' || pathname === '') {
    return 'Bright Cheteni — Full-Stack Software Engineer (AI & Systems)';
  }
  if (pathname === '/work') {
    return 'Selected Work & Live Systems | Bright Cheteni';
  }
  if (pathname.startsWith('/work/')) {
    const slug = pathname.replace('/work/', '').replace(/\/+$/, '');
    const match = PROJECTS.find((p) => p.slug === slug);
    return match ? `${match.title} | Bright Cheteni` : 'Case Study | Bright Cheteni';
  }
  if (pathname === '/lab/analytico') {
    return 'Analytico Product Lab | Bright Cheteni';
  }
  if (pathname === '/capabilities') {
    return 'Capabilities & Stack | Bright Cheteni';
  }
  if (pathname === '/engineering') {
    return 'Engineering Boundary | Bright Cheteni';
  }
  if (pathname === '/about') {
    return 'About Bright Cheteni | Experience & Education';
  }
  if (pathname === '/notes') {
    return 'Field Notes | Bright Cheteni';
  }
  if (pathname === '/contact') {
    return 'Contact & Hiring | Bright Cheteni';
  }
  return 'Bright Cheteni — Full-Stack Software Engineer (AI & Systems)';
}

function normalizePath(path: string): string {
  if (!path || path === '/') return '/';
  const trimmed = path.replace(/\/+$/, '');
  return trimmed || '/';
}

export function useRouter() {
  const [pathname, setPathname] = useState<string>(() => {
    if (typeof window === 'undefined') return '/';
    return normalizePath(window.location.pathname);
  });

  useEffect(() => {
    const title = getTitleForPath(pathname);
    document.title = title;

    const fullUrl = `${window.location.origin}${pathname === '/' ? '/' : pathname}`;
    let canonical = document.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      document.head.appendChild(canonical);
    }
    canonical.setAttribute('href', fullUrl);

    let ogUrl = document.querySelector('meta[property="og:url"]');
    if (!ogUrl) {
      ogUrl = document.createElement('meta');
      ogUrl.setAttribute('property', 'og:url');
      document.head.appendChild(ogUrl);
    }
    ogUrl.setAttribute('content', fullUrl);

    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) {
      ogTitle.setAttribute('content', title);
    }
  }, [pathname]);

  useEffect(() => {
    const handlePopState = () => {
      setPathname(normalizePath(window.location.pathname));
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const navigate = useCallback((to: string) => {
    if (typeof window === 'undefined') return;
    if (to.startsWith('#')) {
      const target = document.getElementById(to.slice(1));
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
      }
      return;
    }

    const [pathPart, hashPart] = to.split('#');
    const cleanPath = normalizePath(pathPart || '/');

    if (cleanPath !== normalizePath(window.location.pathname)) {
      window.history.pushState({}, '', to);
      setPathname(cleanPath);
    }

    if (hashPart) {
      window.setTimeout(() => {
        const el = document.getElementById(hashPart);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
        }
      }, 70);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  return { pathname, navigate };
}
