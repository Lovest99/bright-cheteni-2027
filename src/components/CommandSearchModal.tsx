import { useEffect, useMemo, useState } from 'react';
import { ArrowRight, Search, X } from 'lucide-react';
import { FIELD_NOTES, PROJECTS } from '../data/portfolio';

interface CommandItem {
  id: string;
  group: 'Page' | 'Case Study' | 'Field Note';
  title: string;
  subtitle: string;
  onSelect: () => void;
}

interface CommandSearchModalProps {
  open: boolean;
  onClose: () => void;
  onNavigate: (to: string) => void;
  onOpenCV: () => void;
}

export function CommandSearchModal({
  open,
  onClose,
  onNavigate,
  onOpenCV,
}: CommandSearchModalProps) {
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);

  const items: CommandItem[] = useMemo(() => {
    const pages: CommandItem[] = [
      {
        id: 'page-home',
        group: 'Page',
        title: 'Home — Executive Overview',
        subtitle: 'Hero, hiring snapshot, selected work preview, and journey',
        onSelect: () => onNavigate('/'),
      },
      {
        id: 'page-work',
        group: 'Page',
        title: `Selected Work Index (${PROJECTS.length} Projects)`,
        subtitle: 'Filter live Vercel systems, complete builds, and case studies',
        onSelect: () => onNavigate('/work'),
      },
      {
        id: 'page-lab',
        group: 'Page',
        title: 'Product Lab — Analytico CSV Explorer',
        subtitle: 'Interactive browser-local Web Worker CSV analysis',
        onSelect: () => onNavigate('/lab/analytico'),
      },
      {
        id: 'page-capabilities',
        group: 'Page',
        title: 'Capabilities & 14-Tool Tech Stack',
        subtitle: 'Product engineering, AI boundaries, and full-stack delivery',
        onSelect: () => onNavigate('/capabilities'),
      },
      {
        id: 'page-engineering',
        group: 'Page',
        title: 'Engineering Boundary & NUST Research',
        subtitle: 'Web Worker data path, trust boundaries, and CNN dissertation',
        onSelect: () => onNavigate('/engineering'),
      },
      {
        id: 'page-about',
        group: 'Page',
        title: 'About Bright Cheteni',
        subtitle: 'Career timeline across Sichel, Webspect, Chigs, Finmas & NUST',
        onSelect: () => onNavigate('/about'),
      },
      {
        id: 'page-testimonials',
        group: 'Page',
        title: 'Testimonials & 3D Delivery Globe',
        subtitle: 'Client delivery outcomes, leadership accountability & references',
        onSelect: () => onNavigate('/testimonials'),
      },
      {
        id: 'page-notes',
        group: 'Page',
        title: 'Field Notes',
        subtitle: 'Technical product decisions and compatibility notes',
        onSelect: () => onNavigate('/notes'),
      },
      {
        id: 'page-contact',
        group: 'Page',
        title: 'Contact & Hiring Inquiry',
        subtitle: 'Teams, founders, WhatsApp, email, and CV download',
        onSelect: () => onNavigate('/contact'),
      },
      {
        id: 'page-cv',
        group: 'Page',
        title: 'Inspect Public CV',
        subtitle: 'Printable curriculum vitae & direct PDF download',
        onSelect: () => onOpenCV(),
      },
    ];

    const projectItems: CommandItem[] = PROJECTS.map((p) => ({
      id: `proj-${p.id}`,
      group: 'Case Study',
      title: `${p.index}. ${p.title}`,
      subtitle: `${p.domain} · ${p.stage} · ${p.tagline}`,
      onSelect: () => onNavigate(`/work/${p.slug}`),
    }));

    const noteItems: CommandItem[] = FIELD_NOTES.map((n) => ({
      id: `note-${n.id}`,
      group: 'Field Note',
      title: n.title,
      subtitle: `${n.category} · ${n.readTime}`,
      onSelect: () => onNavigate(`/notes#${n.id}`),
    }));

    return [...pages, ...projectItems, ...noteItems];
  }, [onNavigate, onOpenCV]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter(
      (item) =>
        item.title.toLowerCase().includes(q) ||
        item.subtitle.toLowerCase().includes(q) ||
        item.group.toLowerCase().includes(q)
    );
  }, [items, query]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query, open]);

  useEffect(() => {
    if (!open) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      } else if (event.key === 'ArrowDown') {
        event.preventDefault();
        setActiveIndex((prev) =>
          filtered.length > 0 ? (prev + 1) % filtered.length : 0
        );
      } else if (event.key === 'ArrowUp') {
        event.preventDefault();
        setActiveIndex((prev) =>
          filtered.length > 0
            ? (prev - 1 + filtered.length) % filtered.length
            : 0
        );
      } else if (event.key === 'Enter' && filtered[activeIndex]) {
        event.preventDefault();
        filtered[activeIndex].onSelect();
        onClose();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [open, filtered, activeIndex, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center pt-[11vh] px-4 bg-slate-950/60 dark:bg-[#05070A]/80 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="Site-wide quick search"
      onClick={onClose}
    >
      <div
        className="w-full max-w-xl bg-white dark:bg-[#0D1117] border border-slate-200 dark:border-slate-700 rounded-2xl shadow-2xl overflow-hidden text-[#090C11] dark:text-slate-100"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 px-4 py-3.5 border-b border-slate-200 dark:border-slate-800">
          <Search
            className="w-4 h-4 text-[#2563EB] dark:text-[#38BDF8] shrink-0"
            aria-hidden="true"
          />
          <input
            type="text"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Jump to page, case study, Analytico Lab, or CV..."
            className="w-full text-sm bg-transparent text-[#090C11] dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close quick search"
            className="p-1.5 text-slate-400 hover:text-[#090C11] dark:hover:text-white rounded-md cursor-pointer"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <div className="max-h-80 overflow-y-auto divide-y divide-slate-100 dark:divide-slate-800/80">
          {filtered.map((item, idx) => {
            const isSelected = idx === activeIndex;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  item.onSelect();
                  onClose();
                }}
                onMouseEnter={() => setActiveIndex(idx)}
                className={`w-full text-left px-4 py-3 flex items-center justify-between gap-4 transition-colors cursor-pointer ${
                  isSelected
                    ? 'bg-slate-100 dark:bg-[#161E2E]'
                    : 'bg-white dark:bg-[#0D1117] hover:bg-slate-50 dark:hover:bg-[#131924]'
                }`}
              >
                <div className="min-w-0 space-y-0.5">
                  <div className="text-[11px] font-mono text-[#2563EB] dark:text-[#38BDF8] font-medium">
                    {item.group}
                  </div>
                  <div className="text-sm font-semibold text-[#090C11] dark:text-white truncate">
                    {item.title}
                  </div>
                  <div className="text-xs text-slate-500 dark:text-slate-400 truncate">
                    {item.subtitle}
                  </div>
                </div>
                <ArrowRight
                  className={`w-4 h-4 shrink-0 transition-opacity ${
                    isSelected
                      ? 'text-[#2563EB] dark:text-[#38BDF8] opacity-100'
                      : 'text-slate-300 dark:text-slate-600'
                  }`}
                  aria-hidden="true"
                />
              </button>
            );
          })}
          {filtered.length === 0 && (
            <div className="py-8 text-center text-sm text-slate-500 dark:text-slate-400">
              No matching pages or projects found.
            </div>
          )}
        </div>

        <div className="px-4 py-2.5 bg-slate-50 dark:bg-[#090C11] border-t border-slate-200 dark:border-slate-800 flex items-center justify-between text-[11px] font-mono text-slate-500 dark:text-slate-400">
          <span>↑ ↓ navigate · Enter open</span>
          <span>ESC close</span>
        </div>
      </div>
    </div>
  );
}
