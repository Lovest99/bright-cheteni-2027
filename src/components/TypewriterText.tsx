import { useEffect, useState } from 'react';

interface TypewriterTextProps {
  phrases: string[];
  className?: string;
  typingSpeedMs?: number;
  deletingSpeedMs?: number;
  pauseMs?: number;
}

export function TypewriterText({
  phrases,
  className = '',
  typingSpeedMs = 52,
  deletingSpeedMs = 30,
  pauseMs = 2100,
}: TypewriterTextProps) {
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [displayed, setDisplayed] = useState(phrases[0] || '');
  const [isDeleting, setIsDeleting] = useState(false);
  const [hasStartedCycle, setHasStartedCycle] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setPrefersReducedMotion(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  useEffect(() => {
    if (prefersReducedMotion || phrases.length <= 1) {
      setDisplayed(phrases[0] || '');
      return;
    }

    const currentPhrase = phrases[phraseIndex % phrases.length];

    // Hold initial phrase briefly on first paint so hero text is immediately readable
    if (!hasStartedCycle) {
      const initialTimer = window.setTimeout(() => {
        setHasStartedCycle(true);
        setIsDeleting(true);
      }, pauseMs);
      return () => window.clearTimeout(initialTimer);
    }

    if (!isDeleting && displayed === currentPhrase) {
      const holdTimer = window.setTimeout(() => {
        setIsDeleting(true);
      }, pauseMs);
      return () => window.clearTimeout(holdTimer);
    }

    if (isDeleting && displayed === '') {
      setIsDeleting(false);
      setPhraseIndex((prev) => (prev + 1) % phrases.length);
      return;
    }

    const delay = isDeleting ? deletingSpeedMs : typingSpeedMs;
    const tickTimer = window.setTimeout(() => {
      const nextText = isDeleting
        ? currentPhrase.slice(0, Math.max(0, displayed.length - 1))
        : currentPhrase.slice(0, displayed.length + 1);
      setDisplayed(nextText);
    }, delay);

    return () => window.clearTimeout(tickTimer);
  }, [
    displayed,
    deletingSpeedMs,
    hasStartedCycle,
    isDeleting,
    pauseMs,
    phraseIndex,
    phrases,
    prefersReducedMotion,
    typingSpeedMs,
  ]);

  return (
    <span className="inline-flex items-baseline">
      <span className={className}>{displayed}</span>
      {!prefersReducedMotion && phrases.length > 1 && (
        <span
          aria-hidden="true"
          className="inline-block w-[2px] h-[0.88em] bg-[#2E63D6] ml-1 translate-y-[0.06em] animate-caret"
        />
      )}
    </span>
  );
}
