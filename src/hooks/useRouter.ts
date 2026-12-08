import { useCallback, useEffect, useState } from 'react';
import { PROJECTS } from '../data/portfolio';

function getTitleForPath(pathname: string): string {
  if (pathname === '/' || pathname === '') {
    return 'Bright Cheteni | AI Systems Engineer & Full-Stack Product Developer';
  }
  if (pathname === '/work') {
    return 'Selected Work | Bright Cheteni';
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
    return 'Contact | Bright Cheteni';
  }
  return 'Bright Cheteni | AI Systems Engineer & Full-Stack Product Developer';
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
    document.title = getTitleForPath(pathname);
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
