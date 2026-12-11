import { useCallback, useEffect, useState } from 'react';
import { PROJECTS } from '../data/portfolio';

interface RouteMeta {
  title: string;
  description: string;
}

function getMetaForPath(pathname: string): RouteMeta {
  if (pathname === '/' || pathname === '') {
    return {
      title: 'Bright Cheteni — Full-Stack Software Engineer | Applied AI & Automation',
      description:
        'Full-Stack Software Engineer building typed TypeScript/React apps, PHP/Laravel and SQL backends, and bounded AI workflows. Open to remote Software Engineering roles.',
    };
  }
  if (pathname === '/work') {
    return {
      title: 'Selected Work & Case Studies | Bright Cheteni',
      description:
        'Five flagship architecture case studies and 10 live web deployments across SaaS, FinOps, marketplaces, client platforms, and experimental applied AI builds.',
    };
  }
  if (pathname.startsWith('/work/')) {
    const slug = pathname.replace('/work/', '').replace(/\/+$/, '');
    const match = PROJECTS.find((p) => p.slug === slug);
    return match
      ? {
          title: `${match.title} — Case Study | Bright Cheteni`,
          description: `${match.tagline} ${match.caseStudy.outcome}`,
        }
      : {
          title: 'Case Study | Bright Cheteni',
          description:
            'Architecture diagram, engineering tradeoffs, technologies, and public deployment evidence.',
        };
  }
  if (pathname === '/lab/analytico') {
    return {
      title: 'Analytico Product Lab (Web Worker CSV) | Bright Cheteni',
      description:
        'Inspectable zero-upload browser Web Worker CSV analysis engine computing deterministic deltas and ±2σ outliers without touching external servers.',
    };
  }
  if (pathname === '/capabilities') {
    return {
      title: 'Engineering Capabilities & Stack | Bright Cheteni',
      description:
        'Capabilities spanning Frontend, Backend, Databases, AI Systems, Agentic Workflows, and Deployment with interactive production stack proof.',
    };
  }
  if (pathname === '/engineering') {
    return {
      title: 'Engineering Boundaries & System Architecture | Bright Cheteni',
      description:
        'How deterministic boundaries, Web Worker limits, and applied machine learning work cleanly together in production applications.',
    };
  }
  if (pathname === '/about') {
    return {
      title: 'About Bright Cheteni | Experience & NUST BSc CS',
      description:
        'Lead Software Engineer at Sichel Technologies, founder at Webspect AI & Dev, and BSc Computer Science graduate (NUST) specializing in applied AI & full-stack systems.',
    };
  }
  if (pathname === '/notes') {
    return {
      title: 'Engineering Field Notes | Bright Cheteni',
      description:
        'Short technical engineering notes covering inspectable analytics, privacy boundaries, and progressive compatibility.',
    };
  }
  if (pathname === '/testimonials') {
    return {
      title: 'Testimonials, Delivery Record & References | Bright Cheteni',
      description:
        'Interactive 3D delivery globe, verified client engagement outcomes, leadership accountability, and interview reference channels for Bright Cheteni.',
    };
  }
  if (pathname === '/contact') {
    return {
      title: 'Contact & Remote Interviews | Bright Cheteni',
      description:
        'Schedule a remote Software Engineering interview or product consultation with Bright Cheteni via email, LinkedIn, WhatsApp, or inspect his public CV.',
    };
  }
  return {
    title: 'Bright Cheteni — Full-Stack Software Engineer | Applied AI & Automation',
    description:
      'Full-Stack Software Engineer building typed TypeScript/React apps, PHP/Laravel and SQL backends, and bounded AI workflows.',
  };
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
    const { title, description } = getMetaForPath(pathname);
    document.title = title;

    const fullUrl = `${window.location.origin}${pathname === '/' ? '/' : pathname}`;

    let canonical = document.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      document.head.appendChild(canonical);
    }
    canonical.setAttribute('href', fullUrl);

    const setMetaTag = (attr: 'name' | 'property', key: string, content: string) => {
      let el = document.querySelector(`meta[${attr}="${key}"]`);
      if (!el) {
        el = document.createElement('meta');
        el.setAttribute(attr, key);
        document.head.appendChild(el);
      }
      el.setAttribute('content', content);
    };

    setMetaTag('name', 'description', description);
    setMetaTag('property', 'og:url', fullUrl);
    setMetaTag('property', 'og:title', title);
    setMetaTag('property', 'og:description', description);
    setMetaTag('property', 'og:image', `${window.location.origin}/mist-scroll-poster.jpg`);
    setMetaTag('name', 'twitter:title', title);
    setMetaTag('name', 'twitter:description', description);
    setMetaTag('name', 'twitter:image', `${window.location.origin}/mist-scroll-poster.jpg`);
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
