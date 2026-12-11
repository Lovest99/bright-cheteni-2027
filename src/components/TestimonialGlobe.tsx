import * as React from 'react';
import { flushSync } from 'react-dom';
import createGlobe from 'cobe';
import type { Globe } from 'cobe';

type Vec3 = [number, number, number];
type GlState = 'pending' | 'ready' | 'unavailable';
type Tone = 1 | 2 | 3 | 4 | 5;

export interface GlobeTestimonial {
  id: string;
  /** Concise endorsement or verified delivery summary (clamped cleanly to 4 lines). */
  quote: string;
  name: string;
  role?: string;
  company?: string;
  category?: 'Client Review' | 'Leadership & Peers' | 'Product Collaboration';
  /** City shown on the card and in the pin's accessible name. */
  city: string;
  /** Short country code such as "ZW" or "GB". Distinct values feed the region counter. */
  country?: string;
  /** Pin latitude in degrees (south is negative). */
  lat: number;
  /** Pin longitude in degrees (west is negative). */
  lng: number;
  /** Optional square portrait URL; falls back cleanly to a crisp monogram emblem when omitted. */
  image?: string;
  monogram?: string;
  /** Optional verified rating (1-5); omitted when unrated to avoid unverified metrics. */
  rating?: number;
  /** Ring color chart token (1..5). */
  tone?: Tone;
  /** Linked portfolio case study or route for direct verification. */
  projectSlug?: string;
  route?: string;
  liveUrl?: string;
  verificationLabel?: string;
  source?: string;
  verifiedDate?: string;
}

export interface TestimonialGlobeLabels {
  previous: string;
  next: string;
  pin: string;
  countSingular?: string;
  countPlural?: string;
}

export interface TestimonialGlobeProps extends React.ComponentProps<'section'> {
  items: GlobeTestimonial[];
  eyebrow?: string;
  heading?: string;
  caption?: string;
  action?: React.ReactNode;
  autoRotate?: boolean;
  rotationSpeed?: number;
  autoplay?: boolean;
  interval?: number;
  active?: number | null;
  onActiveChange?: (index: number | null) => void;
  onOpenRoute?: (to: string) => void;
  size?: number;
  labels?: TestimonialGlobeLabels;
}

const GLOBE_RADIUS = 0.8;
const THETA = 0.3;
const PIN_ALTITUDE = 0.05;
const DRAG_FRICTION = 0.92;
const RELEASE_GRACE_MS = 80;
const TEXTURE_RETRY_MS = [150, 600, 1500];
const TURN_MS = 1200;
const SWAP_MS = 220;
const HOLD_MS = 7000;
const DRAG_SLOP = 6;
const SWIPE_MIN = 40;
const WIDE_MIN = 620;
const FRONT_MARGIN = 0.06;
const MAX_CONTENT = 1200;

const DEFAULT_LABELS: Required<TestimonialGlobeLabels> = {
  previous: 'Previous testimonial',
  next: 'Next testimonial',
  pin: 'Read testimonial from',
  countSingular: 'testimonial',
  countPlural: 'testimonials',
};

const RING = {
  1: 'ring-chart-1',
  2: 'ring-chart-2',
  3: 'ring-chart-3',
  4: 'ring-chart-4',
  5: 'ring-chart-5',
} as const;

const PING = {
  1: 'border-chart-1',
  2: 'border-chart-2',
  3: 'border-chart-3',
  4: 'border-chart-4',
  5: 'border-chart-5',
} as const;

const TONE_BADGE = {
  1: 'bg-[#2563EB]/12 text-[#1D4ED8] dark:bg-[#38BDF8]/15 dark:text-[#38BDF8]',
  2: 'bg-[#0D9488]/12 text-[#0F766E] dark:bg-[#34D399]/15 dark:text-[#34D399]',
  3: 'bg-sky-500/12 text-sky-700 dark:bg-sky-400/15 dark:text-sky-300',
  4: 'bg-amber-500/12 text-amber-700 dark:bg-amber-400/15 dark:text-amber-300',
  5: 'bg-indigo-500/12 text-indigo-700 dark:bg-indigo-400/15 dark:text-indigo-300',
} as const;

function cx(...classes: (string | false | null | undefined)[]) {
  return classes.filter(Boolean).join(' ');
}

const clamp01 = (value: number) => Math.min(1, Math.max(0, value));
const smooth = (t: number) => t * t * (3 - 2 * t);

function toneOf(item: GlobeTestimonial, index: number): Tone {
  return item.tone ?? (((index % 5) + 1) as Tone);
}

function initialsFor(item: GlobeTestimonial): string {
  if (item.monogram) return item.monogram;
  return item.name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p[0]?.toUpperCase() || '')
    .join('');
}

function toCartesian(lat: number, lng: number): Vec3 {
  const la = (lat * Math.PI) / 180;
  const lo = (lng * Math.PI) / 180 - Math.PI;
  const c = Math.cos(la);
  return [-c * Math.cos(lo), Math.sin(la), c * Math.sin(lo)];
}

function project([x, y, z]: Vec3, phi: number, theta: number, altitude: number) {
  const cp = Math.cos(phi);
  const sp = Math.sin(phi);
  const ct = Math.cos(theta);
  const st = Math.sin(theta);
  const radius = GLOBE_RADIUS * (1 + altitude);
  const sx = (cp * x + sp * z) * radius;
  const sy = (sp * st * x + ct * y - cp * st * z) * radius;
  const depth = -sp * ct * x + st * y + cp * ct * z;
  return {
    x: (sx + 1) / 2,
    y: (1 - sy) / 2,
    depth,
    rim: Math.hypot(sx, sy) - GLOBE_RADIUS,
  };
}

function facingPhi(lng: number) {
  return (3 * Math.PI) / 2 - (lng * Math.PI) / 180;
}

function nearestTurn(from: number, angle: number) {
  const tau = Math.PI * 2;
  return angle + tau * Math.round((from - angle) / tau);
}

function pinOpacity(depth: number, rim: number) {
  if (depth >= 0) return 0.45 + 0.55 * smooth(clamp01(depth / 0.3));
  const exposed = Math.max(clamp01(rim / 0.04), clamp01(1 + depth * 8));
  return 0.45 * exposed * clamp01(1 + depth * 3);
}

function pinScale(depth: number) {
  return 0.62 + 0.38 * smooth(clamp01((depth + 0.2) / 0.7));
}

function easeOutExpo(t: number) {
  return t >= 1 ? 1 : (1 - Math.pow(2, -10 * t)) / (1 - Math.pow(2, -10));
}

let colorCanvas: HTMLCanvasElement | null = null;

function resolveColor(scope: HTMLElement, candidates: string[]): Vec3 | null {
  const holder = document.createElement('span');
  holder.style.cssText = 'display:none;color:transparent';
  const probe = document.createElement('span');
  holder.appendChild(probe);
  scope.appendChild(holder);
  const unresolved = getComputedStyle(holder).color;
  let computed: string | null = null;
  for (const candidate of candidates) {
    probe.style.color = '';
    probe.style.color = candidate;
    const value = probe.style.color ? getComputedStyle(probe).color : unresolved;
    if (value !== unresolved) {
      computed = value;
      break;
    }
  }
  holder.remove();
  if (!computed) return null;
  colorCanvas ??= document.createElement('canvas');
  colorCanvas.width = colorCanvas.height = 1;
  const ctx = colorCanvas.getContext('2d', { willReadFrequently: true });
  if (!ctx) return null;
  ctx.clearRect(0, 0, 1, 1);
  ctx.fillStyle = computed;
  ctx.fillRect(0, 0, 1, 1);
  const [r = 0, g = 0, b = 0, a = 0] = ctx.getImageData(0, 0, 1, 1).data;
  return a === 0 ? null : [r / 255, g / 255, b / 255];
}

const themeToken = (name: string) => [`var(--${name})`, `var(--color-${name})`];

function luminance([r, g, b]: Vec3) {
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function useThemeTick() {
  const [tick, setTick] = React.useState(0);
  React.useEffect(() => {
    const bump = () => setTick((t) => t + 1);
    const observer = new MutationObserver(bump);
    for (const el of [document.documentElement, document.body]) {
      observer.observe(el, {
        attributes: true,
        attributeFilter: ['class', 'style', 'data-theme', 'data-mode'],
      });
    }
    const scheme = window.matchMedia('(prefers-color-scheme: dark)');
    scheme.addEventListener('change', bump);
    return () => {
      observer.disconnect();
      scheme.removeEventListener('change', bump);
    };
  }, []);
  return tick;
}

function useDevicePixelRatio() {
  const [dpr, setDpr] = React.useState(() =>
    typeof window === 'undefined' ? 1 : Math.min(window.devicePixelRatio || 1, 2)
  );
  React.useEffect(() => {
    let query: MediaQueryList | null = null;
    const watch = () => {
      query?.removeEventListener('change', watch);
      setDpr(Math.min(window.devicePixelRatio || 1, 2));
      query = window.matchMedia(`(resolution: ${window.devicePixelRatio}dppx)`);
      query.addEventListener('change', watch);
    };
    watch();
    return () => query?.removeEventListener('change', watch);
  }, []);
  return dpr;
}

function seededStars(count: number) {
  let seed = 11;
  const rand = () => {
    seed = (seed * 1103515245 + 12345) & 0x7fffffff;
    return seed / 0x7fffffff;
  };
  const stars: {
    id: number;
    left: number;
    top: number;
    size: number;
    delay: number;
    duration: number;
  }[] = [];
  while (stars.length < count) {
    const x = 0.02 + rand() * 0.96;
    const y = 0.02 + rand() * 0.96;
    if (Math.hypot(x - 0.5, y - 0.5) < 0.44) continue;
    stars.push({
      id: stars.length,
      left: x * 100,
      top: y * 100,
      size: rand() < 0.75 ? 1 : 2,
      delay: rand() * 4,
      duration: 2.5 + rand() * 3,
    });
  }
  return stars;
}

const STARS = seededStars(36);

const STAR_POINTS = Array.from({ length: 10 }, (_, k) => {
  const r = k % 2 ? 4.1 : 9.4;
  const a = (k * Math.PI) / 5 - Math.PI / 2;
  return `${(10 + r * Math.cos(a)).toFixed(2)},${(10.6 + r * Math.sin(a)).toFixed(2)}`;
}).join(' ');

function StarIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 20 20" aria-hidden="true" className={className}>
      <polygon
        points={STAR_POINTS}
        fill="currentColor"
        stroke="currentColor"
        strokeWidth="1.3"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function QuoteMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={className} fill="currentColor">
      <path d="M9.6 5.5C6.4 6.5 4.4 9.3 4.4 12.9v5.6h6.2v-6.2H7.7c.2-2 1.4-3.6 3.2-4.3L9.6 5.5Zm9.4 0c-3.2 1-5.2 3.8-5.2 7.4v5.6H20v-6.2h-2.9c.2-2 1.4-3.6 3.2-4.3L19 5.5Z" />
    </svg>
  );
}

function Chevron({ direction }: { direction: 'left' | 'right' }) {
  return (
    <svg
      viewBox="0 0 16 16"
      aria-hidden="true"
      className="size-4"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d={direction === 'left' ? 'M10 3.5 5.5 8l4.5 4.5' : 'M6 3.5 10.5 8 6 12.5'} />
    </svg>
  );
}

function GoogleMark({ className }: { className?: string }) {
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

function Portrait({
  src,
  monogram,
  tone,
  className,
}: {
  src?: string;
  monogram: string;
  tone: Tone;
  className?: string;
}) {
  const [failed, setFailed] = React.useState(false);
  const [shownSrc, setShownSrc] = React.useState(src);

  if (shownSrc !== src) {
    setShownSrc(src);
    setFailed(false);
  }

  if (!src || failed) {
    return (
      <span
        className={cx(
          'grid place-items-center font-mono text-[11px] font-bold tracking-tight select-none',
          TONE_BADGE[tone],
          className
        )}
      >
        {monogram}
      </span>
    );
  }

  return (
    <img
      src={src}
      alt=""
      loading="eager"
      referrerPolicy="no-referrer"
      draggable={false}
      decoding="async"
      className={cx('object-cover object-top', className)}
      onError={() => setFailed(true)}
    />
  );
}

interface QuoteCardProps {
  item: GlobeTestimonial;
  index: number;
  tone: Tone;
  roomy: boolean;
  mode: 'current' | 'leaving' | 'sizer';
  onOpenRoute?: (to: string) => void;
  ref?: React.ComponentProps<'figure'>['ref'];
}

const QuoteCard = React.memo(function QuoteCard({
  item,
  index,
  tone,
  roomy,
  mode,
  onOpenRoute,
  ref,
}: QuoteCardProps) {
  const rating =
    item.rating === undefined
      ? null
      : Math.max(0, Math.min(5, Math.round(item.rating)));
  const hidden = mode !== 'current';
  const meta = [item.role, item.company].filter(Boolean).join(' · ');
  const monogram = initialsFor(item);
  const routeTarget =
    item.route || (item.projectSlug ? `/work/${item.projectSlug}` : undefined);

  return (
    <figure
      ref={ref}
      data-quote-card={mode === 'current' ? '' : undefined}
      data-quote-leaving={mode === 'leaving' ? '' : undefined}
      data-index={mode === 'current' ? index : undefined}
      aria-hidden={hidden || undefined}
      inert={hidden || undefined}
      className={cx(
        'surface-inner-rim relative col-start-1 row-start-1 m-0 flex min-w-0 flex-col overflow-hidden rounded-2xl border border-border bg-card text-card-foreground shadow-xs',
        roomy ? 'p-4 sm:p-5' : 'px-4 py-3',
        mode === 'sizer' && 'invisible',
        mode === 'leaving' && 'pointer-events-none'
      )}
    >
      <div
        className={cx(
          'relative flex items-center gap-2',
          roomy ? 'h-6 pr-28' : 'h-6 pr-24'
        )}
      >
        <QuoteMark
          className={cx(
            'shrink-0 text-[#2563EB]/30 dark:text-[#38BDF8]/30',
            roomy ? 'size-5' : 'size-4'
          )}
        />
        {rating !== null && (
          <span
            role="img"
            aria-label={`Rated ${rating} out of 5`}
            className="flex items-center gap-0.5 shrink-0"
          >
            {[0, 1, 2, 3, 4].map((k) => (
              <StarIcon
                key={k}
                className={cx(
                  'size-3.5',
                  k < rating ? 'text-chart-4' : 'text-muted-foreground/30'
                )}
              />
            ))}
          </span>
        )}
        {item.source && (
          <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-medium text-muted-foreground truncate">
            <GoogleMark className="size-3 shrink-0" />
            <span className="truncate">
              {item.source}
              {item.verifiedDate ? ` · ${item.verifiedDate}` : ''}
            </span>
          </span>
        )}
      </div>

      <blockquote
        className={cx(
          'relative m-0 line-clamp-3 text-pretty text-foreground',
          roomy
            ? 'mt-2.5 text-[15px] leading-[1.6]'
            : 'mt-2 text-[13.5px] leading-[1.55]'
        )}
      >
        <p>“{item.quote}”</p>
      </blockquote>

      <figcaption
        className={cx(
          'relative mt-auto flex flex-wrap items-center gap-3',
          roomy ? 'pt-3.5' : 'pt-3'
        )}
      >
        <span
          className={cx(
            'relative block shrink-0 overflow-hidden rounded-full bg-muted ring-2 ring-offset-2 ring-offset-card',
            RING[tone],
            roomy ? 'size-10' : 'size-9'
          )}
        >
          {mode !== 'sizer' && (
            <Portrait
              src={item.image}
              monogram={monogram}
              tone={tone}
              className="size-full"
            />
          )}
        </span>

        <span className="min-w-0 flex-1">
          <span className="block truncate font-display text-sm font-bold text-foreground">
            {item.name}
          </span>
          {meta && (
            <span className="block truncate text-xs text-muted-foreground">
              {meta}
            </span>
          )}
        </span>

        <span className="shrink-0 text-right text-xs leading-tight text-muted-foreground">
          <span className="block font-medium text-foreground/80">{item.city}</span>
          {item.country && (
            <span className="mt-0.5 block font-mono text-[11px] uppercase tracking-wider">
              {item.country}
            </span>
          )}
        </span>
      </figcaption>

      {(routeTarget || item.liveUrl) && mode === 'current' && (
        <div className="relative mt-3.5 pt-2.5 border-t border-border/70 flex flex-wrap items-center justify-between gap-2 text-xs font-medium">
          {routeTarget ? (
            <button
              type="button"
              onClick={() => onOpenRoute?.(routeTarget)}
              className="text-[#2563EB] dark:text-[#38BDF8] hover:underline underline-offset-4 cursor-pointer"
            >
              Inspect related work →
            </button>
          ) : (
            <span />
          )}
          {item.liveUrl && (
            <a
              href={item.liveUrl}
              target="_blank"
              rel="noreferrer"
              className="font-mono text-[11px] text-muted-foreground hover:text-foreground transition-colors"
            >
              Live project ↗
            </a>
          )}
        </div>
      )}
    </figure>
  );
});

interface PinProps {
  item: GlobeTestimonial;
  index: number;
  tone: Tone;
  size: number;
  label: string;
  featured: boolean;
  approaching: boolean;
  pressed: boolean;
  tabbable: boolean;
  register: (index: number, el: HTMLButtonElement | null) => void;
  onEnter: (index: number, event: React.PointerEvent) => void;
  onLeave: (index: number, event: React.PointerEvent) => void;
  onPress: (index: number) => void;
  onKey: (index: number, event: React.KeyboardEvent) => void;
  onFocusPin: (index: number, target: HTMLElement) => void;
}

const Pin = React.memo(function Pin({
  item,
  index,
  tone,
  size,
  label,
  featured,
  approaching,
  pressed,
  tabbable,
  register,
  onEnter,
  onLeave,
  onPress,
  onKey,
  onFocusPin,
}: PinProps) {
  const monogram = initialsFor(item);
  return (
    <button
      ref={(el) => register(index, el)}
      type="button"
      data-pin={index}
      data-featured={featured ? '' : undefined}
      data-target={approaching ? '' : undefined}
      tabIndex={tabbable ? 0 : -1}
      aria-label={label}
      aria-current={featured ? 'true' : undefined}
      aria-pressed={pressed}
      className="group/pin absolute left-0 top-0 rounded-full opacity-0 outline-none will-change-transform cursor-pointer"
      style={{ width: size, height: size }}
      onPointerEnter={(event) => onEnter(index, event)}
      onPointerLeave={(event) => onLeave(index, event)}
      onClick={() => onPress(index)}
      onKeyDown={(event) => onKey(index, event)}
      onFocus={(event) => onFocusPin(index, event.currentTarget)}
    >
      <span
        aria-hidden="true"
        data-ping
        className={cx(
          'pointer-events-none absolute inset-0 rounded-full border-2 animate-ping [animation-duration:3s] motion-reduce:hidden',
          PING[tone],
          featured || approaching ? 'opacity-80' : 'opacity-25'
        )}
        style={{ animationDelay: `${(index % 5) * 0.6}s` }}
      />
      <span
        data-pin-face
        className={cx(
          'relative block size-full overflow-hidden rounded-full bg-card shadow-md ring-offset-2 ring-offset-background transition-[scale,box-shadow] duration-200 ease-out motion-reduce:transition-none',
          'group-focus-visible/pin:outline-2 group-focus-visible/pin:outline-offset-[5px] group-focus-visible/pin:outline-foreground',
          RING[tone],
          featured ? 'scale-[1.35] ring-[3px]' : 'ring-2'
        )}
      >
        <Portrait
          src={item.image}
          monogram={monogram}
          tone={tone}
          className="block size-full"
        />
      </span>
    </button>
  );
});

interface Turn {
  from: number;
  to: number;
  start: number;
  index: number;
  commit: boolean;
}

export function TestimonialGlobe({
  items,
  eyebrow,
  heading,
  caption,
  action,
  autoRotate = true,
  rotationSpeed = 0.12,
  autoplay = false,
  interval = 3800,
  active,
  onActiveChange,
  onOpenRoute,
  size = 430,
  labels,
  ref,
  className,
  onFocus,
  onBlur,
  ...rest
}: TestimonialGlobeProps) {
  const text = { ...DEFAULT_LABELS, ...labels };
  const count = items.length;
  const headingId = React.useId();
  const rootRef = React.useRef(null as HTMLElement | null);
  const stageRef = React.useRef(null as HTMLDivElement | null);
  const globeBoxRef = React.useRef(null as HTMLDivElement | null);
  const canvasHostRef = React.useRef(null as HTMLDivElement | null);
  const pinRefs = React.useRef([] as (HTMLButtonElement | null)[]);
  const regionRef = React.useRef(null as HTMLDivElement | null);
  const cardRef = React.useRef(null as HTMLElement | null);
  const leavingRef = React.useRef(null as HTMLElement | null);
  const leaderRef = React.useRef(null as SVGGElement | null);
  const lineRef = React.useRef(null as SVGLineElement | null);
  const startDotRef = React.useRef(null as SVGCircleElement | null);
  const endDotRef = React.useRef(null as SVGCircleElement | null);
  const globeRef = React.useRef(null as Globe | null);
  const kickRef = React.useRef(() => {});
  const swipeRef = React.useRef(
    null as { id: number; x: number; y: number } | null
  );
  const writtenRef = React.useRef(
    [] as { el: HTMLElement; opacity: number; z: string; hit: string }[]
  );

  const [width, setWidth] = React.useState(0);
  const [glState, setGlState] = React.useState('pending' as GlState);
  const [glVersion, setGlVersion] = React.useState(0);
  const [reduced, setReduced] = React.useState(false);
  const [visible, setVisible] = React.useState(true);
  const [internal, setInternal] = React.useState(
    (count > 0 ? 0 : null) as number | null
  );
  const [pinned, setPinned] = React.useState(false);
  const [hoverPin, setHoverPin] = React.useState(null as number | null);
  const [cardHover, setCardHover] = React.useState(false);
  const [keyboard, setKeyboard] = React.useState(false);
  const [interacting, setInteracting] = React.useState(false);
  const [target, setTarget] = React.useState(null as number | null);
  const [isDark, setIsDark] = React.useState(false);
  const themeTick = useThemeTick();
  const dpr = useDevicePixelRatio();

  const controlled = active !== undefined;
  const requested = controlled ? active : internal;
  const featured =
    requested !== null && requested >= 0 && requested < count
      ? Math.floor(requested)
      : null;

  const pad = width >= 1024 ? 12 : width >= 620 ? 10 : 4;
  const inner = Math.max(0, Math.min(width, MAX_CONTENT) - pad * 2);
  const wide = inner >= WIDE_MIN;
  const diameter = Math.max(
    0,
    Math.round(
      width === 0
        ? Math.min(size, 280)
        : wide
          ? Math.min(size, inner * 0.43)
          : Math.min(size, 280, inner * 0.78)
    )
  );
  const pinSize =
    count > 12
      ? diameter >= 350
        ? 32
        : diameter >= 280
          ? 28
          : 24
      : diameter >= 350
        ? 40
        : diameter >= 280
          ? 34
          : 30;
  const columnGap = width >= 1024 ? 40 : 24;
  const roomy = wide && Math.min(inner - diameter - columnGap, 544) >= 380;
  const ready = glState !== 'pending';
  const running =
    autoplay &&
    !reduced &&
    count > 1 &&
    !pinned &&
    hoverPin === null &&
    !cardHover &&
    !keyboard &&
    !interacting &&
    visible;

  const live = React.useRef({
    phi: 0,
    theta: THETA,
    velocity: 0,
    dragging: false,
    interacting: false,
    pressed: false,
    moved: false,
    pointerId: -1,
    pressX: 0,
    pressY: 0,
    lastX: 0,
    lastMoveAt: 0,
    moveGap: 0,
    turn: null as Turn | null,
    vectors: [] as Vec3[],
    longitudes: [] as number[],
    depths: [] as number[],
    size: diameter,
    pin: pinSize,
    wide,
    featured: null as number | null,
    requested: null as number | null,
    front: -1,
    spin: false,
    follow: false,
    speed: rotationSpeed,
    reduced: false,
    onScreen: true,
    started: false,
    globeX: 0,
    globeY: 0,
    anchorX: 0,
    anchorY: 0,
    anchored: false,
    leaderShown: false,
    growStart: 0,
    growing: false,
    controlled,
    pinnedNow: false,
    onChange: onActiveChange,
  });
  const handlers = React.useRef({
    arrive: (_index: number) => {},
    front: (_index: number) => {},
    settle: () => {},
  });

  const setRoot = React.useCallback(
    (el: HTMLElement | null) => {
      rootRef.current = el;
      if (typeof ref === 'function') ref(el);
      else if (ref) ref.current = el;
    },
    [ref]
  );

  const kick = () => kickRef.current();

  const select = React.useCallback((index: number | null) => {
    const s = live.current;
    if (index === s.featured) return;
    s.requested = index;
    if (!s.controlled) {
      s.featured = index;
      s.growStart = performance.now();
      setInternal(index);
    }
    s.onChange?.(index);
  }, []);

  const turnTo = React.useCallback((index: number, commit: boolean) => {
    const s = live.current;
    const lng = s.longitudes[index];
    if (lng === undefined) return;
    if (s.turn && s.turn.index === index && s.turn.commit === commit) return;
    const to = nearestTurn(s.phi, facingPhi(lng));
    s.velocity = 0;
    if (s.reduced) {
      s.phi = to;
      s.turn = null;
      if (commit) handlers.current.arrive(index);
    } else {
      s.turn = { from: s.phi, to, start: performance.now(), index, commit };
    }
    kickRef.current();
  }, []);

  const go = React.useCallback(
    (index: number) => {
      select(index);
      turnTo(index, false);
    },
    [select, turnTo]
  );

  React.useLayoutEffect(() => {
    const s = live.current;
    if (s.vectors.length !== items.length) {
      s.front = -1;
      s.depths.length = items.length;
    }
    s.vectors = items.map((item) => toCartesian(item.lat, item.lng));
    s.longitudes = items.map((item) => item.lng);
    if (!s.started && diameter > 0) {
      s.started = true;
      const first = featured === null ? undefined : items[featured];
      if (first) s.phi = facingPhi(first.lng);
    }
    if (s.featured !== featured) {
      const fromHost = controlled && featured !== s.requested;
      s.featured = featured;
      s.requested = featured;
      s.growStart = performance.now();
      if (fromHost && featured !== null && s.started) turnTo(featured, false);
    }
    s.size = diameter;
    s.pin = pinSize;
    s.wide = wide;
    s.speed = rotationSpeed;
    s.reduced = reduced;
    s.controlled = controlled;
    s.pinnedNow = pinned;
    s.onChange = onActiveChange;
    s.spin = autoRotate && !reduced && !pinned && !keyboard;
    s.follow =
      (!autoplay || interacting) &&
      !pinned &&
      hoverPin === null &&
      !keyboard &&
      !cardHover;
    handlers.current = {
      arrive: (index) => {
        setTarget(null);
        select(index);
      },
      front: (index) => select(index),
      settle: () => setInteracting(false),
    };
    kickRef.current();
  });

  React.useLayoutEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const measure = () => setWidth(root.clientWidth);
    const observer = new ResizeObserver(measure);
    observer.observe(root);
    measure();
    return () => observer.disconnect();
  }, []);

  const measureAnchor = React.useCallback(() => {
    const stage = stageRef.current;
    const box = globeBoxRef.current;
    const region = regionRef.current;
    const s = live.current;
    if (!stage || !box || !region) {
      s.anchored = false;
      return;
    }
    const sr = stage.getBoundingClientRect();
    const br = box.getBoundingClientRect();
    const rr = region.getBoundingClientRect();
    s.globeX = br.left - sr.left;
    s.globeY = br.top - sr.top;
    s.anchorX = rr.left - sr.left;
    s.anchorY = rr.top - sr.top + Math.min(44, rr.height / 2);
    s.anchored = rr.width > 0;
    kickRef.current();
  }, []);

  React.useLayoutEffect(() => {
    measureAnchor();
    const stage = stageRef.current;
    const region = regionRef.current;
    if (!stage || !region) return;
    const observer = new ResizeObserver(measureAnchor);
    observer.observe(stage);
    observer.observe(region);
    return () => observer.disconnect();
  }, [measureAnchor, wide, diameter]);

  React.useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const s = live.current;
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onMotion = () => {
      s.reduced = motion.matches;
      setReduced(motion.matches);
      kickRef.current();
    };
    const sync = () => {
      setVisible(s.onScreen && !document.hidden);
      kickRef.current();
    };
    const observer = new IntersectionObserver((entries) => {
      const entry = entries[entries.length - 1];
      s.onScreen = entry?.isIntersecting ?? true;
      sync();
    });
    onMotion();
    motion.addEventListener('change', onMotion);
    document.addEventListener('visibilitychange', sync);
    observer.observe(root);
    return () => {
      motion.removeEventListener('change', onMotion);
      document.removeEventListener('visibilitychange', sync);
      observer.disconnect();
    };
  }, []);

  const place = React.useCallback((now: number) => {
    const s = live.current;
    const written = writtenRef.current;
    const { vectors, size: d, phi, theta } = s;
    let front = -1;
    let frontDepth = -Infinity;
    let featuredPoint: {
      x: number;
      y: number;
      depth: number;
      scale: number;
    } | null = null;
    for (let i = 0; i < vectors.length; i++) {
      const vector = vectors[i];
      if (!vector) continue;
      const point = project(vector, phi, theta, PIN_ALTITUDE);
      s.depths[i] = point.depth;
      if (point.depth > frontDepth) {
        frontDepth = point.depth;
        front = i;
      }
      const el = pinRefs.current[i];
      if (!el) continue;
      const isFeatured = i === s.featured;
      const opacity = Math.round(pinOpacity(point.depth, point.rim) * 100) / 100;
      const scale = pinScale(point.depth);
      const z = String((isFeatured ? 100 : 0) + Math.round((point.depth + 1) * 40));
      const hit = opacity > 0.4 ? 'auto' : 'none';
      const prev = written[i]?.el === el ? written[i] : undefined;
      if (!prev || prev.opacity !== opacity) el.style.opacity = String(opacity);
      if (!prev || prev.z !== z) el.style.zIndex = z;
      if (!prev || prev.hit !== hit) el.style.pointerEvents = hit;
      written[i] = { el, opacity, z, hit };
      if (opacity > 0) {
        el.style.transform = `translate3d(${(point.x * d).toFixed(2)}px, ${(point.y * d).toFixed(2)}px, 0) translate(-50%, -50%) scale(${scale.toFixed(3)})`;
      }
      if (isFeatured)
        featuredPoint = {
          x: point.x * d,
          y: point.y * d,
          depth: point.depth,
          scale,
        };
    }

    if (front >= 0 && front !== s.front) {
      const current = s.depths[s.front] ?? -Infinity;
      if (s.front < 0) s.front = front;
      else if (frontDepth > current + FRONT_MARGIN) {
        s.front = front;
        if (s.follow && !s.turn) handlers.current.front(front);
      }
    }

    const group = leaderRef.current;
    const line = lineRef.current;
    const startDot = startDotRef.current;
    const endDot = endDotRef.current;
    s.growing = false;
    if (!group || !line || !startDot || !endDot) return;
    const show =
      s.wide &&
      s.anchored &&
      !s.turn &&
      !!featuredPoint &&
      featuredPoint.depth > 0.15;
    if (show !== s.leaderShown) {
      s.leaderShown = show;
      group.style.opacity = show ? '1' : '0';
      if (show) s.growStart = now;
    }
    if (!show || !featuredPoint) return;
    const x0 = s.globeX + featuredPoint.x;
    const y0 = s.globeY + featuredPoint.y;
    const dx = s.anchorX - x0;
    const dy = s.anchorY - y0;
    const distance = Math.hypot(dx, dy) || 1;
    const gap = (s.pin / 2) * 1.35 * featuredPoint.scale + 6;
    const length = Math.max(0, distance - gap);
    const grow = s.reduced ? 1 : smooth(clamp01((now - s.growStart) / 360));
    s.growing = grow < 1;
    const sx = x0 + (dx / distance) * gap;
    const sy = y0 + (dy / distance) * gap;
    line.style.transform = `translate(${sx.toFixed(2)}px, ${sy.toFixed(2)}px) rotate(${Math.atan2(dy, dx).toFixed(4)}rad) scaleX(${Math.max(0.001, length * grow).toFixed(2)})`;
    startDot.style.transform = `translate(${sx.toFixed(2)}px, ${sy.toFixed(2)}px)`;
    endDot.style.transform = `translate(${s.anchorX.toFixed(2)}px, ${s.anchorY.toFixed(2)}px) scale(${grow >= 1 ? 1 : 0})`;
  }, []);

  React.useLayoutEffect(() => {
    place(performance.now());
  }, [place, diameter, pinSize, featured, wide, count]);

  const hasSize = diameter > 0;

  React.useEffect(() => {
    const host = canvasHostRef.current;
    if (!host || !hasSize) return;
    const canvas = document.createElement('canvas');
    canvas.style.cssText = 'width:100%;height:100%;display:block';
    host.appendChild(canvas);

    const s = live.current;
    let globe: Globe | null = null;
    try {
      globe = createGlobe(canvas, {
        devicePixelRatio: dpr,
        width: s.size,
        height: s.size,
        phi: s.phi,
        theta: s.theta,
        dark: 1,
        diffuse: 1.2,
        mapSamples: 16000,
        mapBrightness: 6,
        baseColor: [0.3, 0.3, 0.3],
        markerColor: [1, 1, 1],
        glowColor: [0.5, 0.5, 0.5],
        markers: [],
        markerElevation: 0,
      });
    } catch {
      globe = null;
    }

    const gl = globe
      ? ((canvas.getContext('webgl2') ??
          canvas.getContext('webgl')) as WebGLRenderingContext | null)
      : null;
    globeRef.current = globe;

    let raf = 0;
    let last = 0;
    let renderedSize = s.size;
    let phiLabel = '';
    const isBusy = () =>
      s.dragging ||
      s.interacting ||
      s.turn !== null ||
      s.growing ||
      Math.abs(s.velocity) > 1e-4 ||
      (s.spin && s.speed !== 0);

    const frame = (now: number) => {
      raf = 0;
      const dt = last ? Math.min((now - last) / 1000, 0.1) : 0;
      last = now;
      const turn = s.turn;
      if (turn) {
        const t = s.reduced ? 1 : clamp01((now - turn.start) / TURN_MS);
        s.phi = turn.from + (turn.to - turn.from) * easeOutExpo(t);
        s.velocity = 0;
        if (t >= 1) {
          s.turn = null;
          s.phi = turn.to;
          if (turn.commit) handlers.current.arrive(turn.index);
        }
      } else if (!s.dragging) {
        if (Math.abs(s.velocity) > 1e-4) {
          const steps = dt * 60;
          s.phi += s.velocity * steps;
          s.velocity *= Math.pow(DRAG_FRICTION, steps);
        } else {
          s.velocity = 0;
          if (s.spin) s.phi += s.speed * dt;
        }
      }
      if (s.interacting && !s.dragging && s.velocity === 0) {
        s.interacting = false;
        handlers.current.settle();
      }
      if (globe) {
        if (s.size !== renderedSize) {
          renderedSize = s.size;
          globe.update({
            phi: s.phi,
            theta: s.theta,
            width: s.size,
            height: s.size,
          });
        } else {
          globe.update({ phi: s.phi, theta: s.theta });
        }
      }
      place(now);
      const label = s.phi.toFixed(2);
      if (label !== phiLabel) {
        phiLabel = label;
        host.dataset.phi = label;
      }
      if (isBusy() && s.onScreen && !document.hidden)
        raf = requestAnimationFrame(frame);
      else last = 0;
    };

    kickRef.current = () => {
      if (!raf) raf = requestAnimationFrame(frame);
    };
    kickRef.current();

    const retries = TEXTURE_RETRY_MS.map((ms) =>
      window.setTimeout(() => kickRef.current(), ms)
    );

    const onLost = (event: Event) => {
      event.preventDefault();
      setGlState('unavailable');
    };
    const onRestored = () => setGlVersion((v) => v + 1);
    canvas.addEventListener('webglcontextlost', onLost);
    canvas.addEventListener('webglcontextrestored', onRestored);
    setGlState(gl ? 'ready' : 'unavailable');

    return () => {
      cancelAnimationFrame(raf);
      retries.forEach((id) => window.clearTimeout(id));
      canvas.removeEventListener('webglcontextlost', onLost);
      canvas.removeEventListener('webglcontextrestored', onRestored);
      kickRef.current = () => {};
      globe?.destroy();
      gl?.getExtension('WEBGL_lose_context')?.loseContext();
      globeRef.current = null;
      host.replaceChildren();
      setGlState('pending');
    };
  }, [hasSize, dpr, glVersion]);

  React.useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const background = resolveColor(root, themeToken('background'));
    const onDark = background
      ? luminance(background) < 0.5
      : document.documentElement.classList.contains('dark');
    setIsDark(onDark);
    const globe = globeRef.current;
    if (!globe) return;
    globe.update({
      dark: onDark ? 1 : 0,
      diffuse: onDark ? 1.35 : 0.85,
      mapBrightness: onDark ? 6.4 : 1.75,
      baseColor: onDark ? [0.22, 0.31, 0.46] : [0.91, 0.94, 0.98],
      glowColor: onDark ? [0.24, 0.42, 0.74] : [0.78, 0.86, 0.98],
      markers: [],
    });
    kickRef.current();
  }, [ready, glVersion, themeTick]);

  React.useEffect(() => {
    if (!running) return;
    const id = window.setTimeout(() => {
      const next = ((live.current.featured ?? -1) + 1) % count;
      setTarget(next);
      turnTo(next, true);
    }, Math.max(0, interval - TURN_MS));
    return () => window.clearTimeout(id);
  }, [running, featured, interval, count, turnTo]);

  React.useEffect(() => {
    if (running) return;
    const s = live.current;
    if (s.turn?.commit) {
      s.turn = null;
      kickRef.current();
    }
    setTarget(null);
  }, [running]);

  React.useEffect(() => {
    if (!pinned) return;
    const id = window.setTimeout(() => setPinned(false), HOLD_MS);
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setPinned(false);
    };
    document.addEventListener('keydown', onKey);
    return () => {
      window.clearTimeout(id);
      document.removeEventListener('keydown', onKey);
    };
  }, [pinned, featured]);

  const [cards, setCards] = React.useState({
    shown: featured,
    leaving: null as number | null,
    key: 0,
  });
  if (cards.shown !== featured) {
    setCards({
      shown: featured,
      leaving: reduced ? null : cards.shown,
      key: cards.key + 1,
    });
  }
  React.useLayoutEffect(() => {
    if (cards.key === 0 || live.current.reduced) return;
    const enter = cardRef.current;
    const exit = leavingRef.current;
    enter?.animate(
      [
        { opacity: 0, transform: 'translateY(14px)' },
        { opacity: 1, transform: 'translateY(0)' },
      ],
      { duration: SWAP_MS, easing: 'cubic-bezier(0.2, 0.8, 0.2, 1)' }
    );
    exit?.animate(
      [
        { opacity: 1, transform: 'translateY(0) scale(1)' },
        { opacity: 0, transform: 'translateY(12px) scale(0.98)' },
      ],
      {
        duration: SWAP_MS,
        easing: 'cubic-bezier(0.4, 0, 1, 1)',
        fill: 'forwards',
      }
    );
    const key = cards.key;
    const id = window.setTimeout(
      () => setCards((c) => (c.key === key ? { ...c, leaving: null } : c)),
      SWAP_MS
    );
    return () => window.clearTimeout(id);
  }, [cards.key]);

  const step = (delta: number) => {
    if (count === 0) return;
    go((((featured ?? (delta > 0 ? -1 : 0)) + delta) % count + count) % count);
  };

  const registerPin = React.useCallback(
    (index: number, el: HTMLButtonElement | null) => {
      pinRefs.current[index] = el;
    },
    []
  );

  const onPinEnter = React.useCallback(
    (index: number, event: React.PointerEvent) => {
      if (event.pointerType === 'touch' || live.current.dragging) return;
      flushSync(() => {
        setHoverPin(index);
        select(index);
      });
    },
    [select]
  );

  const onPinLeave = React.useCallback(
    (index: number, event: React.PointerEvent) => {
      if (event.pointerType === 'touch') return;
      setHoverPin((current) => (current === index ? null : current));
    },
    []
  );

  const onPinKey = React.useCallback(
    (index: number, event: React.KeyboardEvent) => {
      const total = live.current.vectors.length;
      if (event.altKey || event.ctrlKey || event.metaKey || total === 0) return;
      let next: number;
      if (event.key === 'ArrowRight') next = (index + 1) % total;
      else if (event.key === 'ArrowLeft') next = (index - 1 + total) % total;
      else if (event.key === 'Home') next = 0;
      else if (event.key === 'End') next = total - 1;
      else return;
      event.preventDefault();
      go(next);
      pinRefs.current[next]?.focus({ preventScroll: true });
    },
    [go]
  );

  const onPinPress = React.useCallback(
    (index: number) => {
      const s = live.current;
      if (s.moved) {
        s.moved = false;
        return;
      }
      if (s.pinnedNow && s.featured === index) {
        setPinned(false);
        return;
      }
      select(index);
      setPinned(true);
      turnTo(index, false);
    },
    [select, turnTo]
  );

  const onPinFocus = React.useCallback(
    (index: number, target: HTMLElement) => {
      if (!target.matches(':focus-visible')) return;
      select(index);
      if ((live.current.depths[index] ?? -1) < 0.55) turnTo(index, false);
    },
    [select, turnTo]
  );

  const beginDrag = (event: React.PointerEvent) => {
    const s = live.current;
    s.dragging = true;
    s.interacting = true;
    s.turn = null;
    event.currentTarget.setPointerCapture(event.pointerId);
    setInteracting(true);
    kick();
  };

  const endDrag = () => {
    const s = live.current;
    s.dragging = false;
    s.pressed = false;
    s.pointerId = -1;
    kick();
  };

  const tabStop = featured ?? 0;
  const avg = (() => {
    const rated = items.filter((item) => typeof item.rating === 'number');
    if (rated.length === 0) return null;
    return (
      rated.reduce((sum, item) => sum + (item.rating ?? 0), 0) / rated.length
    ).toFixed(1);
  })();
  const countries = new Set(items.map((item) => item.country ?? item.city)).size;
  const shownItem = cards.shown === null ? undefined : items[cards.shown];
  const leavingItem = cards.leaving === null ? undefined : items[cards.leaving];
  const headingSize = wide
    ? width >= 1024
      ? 'text-2xl sm:text-[1.9rem] leading-[1.14]'
      : 'text-2xl leading-[1.15]'
    : width >= 420
      ? 'text-[1.45rem] leading-[1.15]'
      : 'text-xl leading-tight';

  return (
    <section
      {...rest}
      ref={setRoot}
      data-slot="testimonial-globe"
      data-layout={wide ? 'wide' : 'stacked'}
      data-active={featured ?? ''}
      data-paused={pinned ? 'true' : 'false'}
      data-autoplay={running ? 'running' : 'held'}
      data-gl={glState}
      aria-labelledby={
        rest['aria-labelledby'] ?? (heading ? headingId : undefined)
      }
      className={cx(
        'relative isolate w-full overflow-hidden text-foreground',
        className
      )}
      onFocus={(event) => {
        onFocus?.(event);
        if ((event.target as HTMLElement).matches(':focus-visible'))
          setKeyboard(true);
      }}
      onBlur={(event) => {
        onBlur?.(event);
        const next = event.relatedTarget as Node | null;
        if (!next || !event.currentTarget.contains(next)) setKeyboard(false);
      }}
    >
      <div
        ref={stageRef}
        className={cx(
          'relative mx-auto w-full',
          wide
            ? 'grid items-center gap-y-4 py-1'
            : 'flex flex-col items-center gap-4 py-1'
        )}
        style={{
          maxWidth: MAX_CONTENT,
          paddingInline: pad,
          ...(wide
            ? {
                gridTemplateColumns: `${diameter}px minmax(0, 34rem)`,
                columnGap,
                justifyContent: 'center',
              }
            : {}),
        }}
      >
        <header
          className={cx(
            'flex min-w-0 flex-col',
            wide
              ? 'col-start-2 row-start-1 items-start self-end text-left'
              : 'w-full items-center text-center'
          )}
        >
          {eyebrow && (
            <p className="m-0 text-xs font-mono font-semibold text-[#2563EB] dark:text-[#38BDF8]">
              {eyebrow}
            </p>
          )}
          {heading && (
            <h2
              id={headingId}
              className={cx(
                'font-display m-0 mt-1.5 text-balance font-bold tracking-tight heading-gradient-primary',
                headingSize
              )}
            >
              {heading}
            </h2>
          )}
          {caption && (
            <p className="m-0 mt-2 max-w-prose text-pretty text-xs sm:text-sm text-muted-foreground leading-relaxed">
              {caption}
            </p>
          )}

          <div
            className={cx(
              'flex flex-wrap items-center gap-x-4 gap-y-2',
              wide ? 'mt-3 justify-start' : 'mt-2.5 justify-center'
            )}
          >
            <dl className="m-0 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs sm:text-sm text-muted-foreground">
              <div className="flex items-baseline gap-1.5">
                <dt className="order-2">
                  {count === 1 ? text.countSingular : text.countPlural}
                </dt>
                <dd className="order-1 m-0 font-semibold tabular-nums text-foreground">
                  {count}
                </dd>
              </div>
              {avg !== null && (
                <>
                  <span aria-hidden="true" className="h-3 w-px bg-border" />
                  <div className="flex items-baseline gap-1">
                    <dt className="order-2">average</dt>
                    <dd className="order-1 m-0 inline-flex items-center gap-1 font-semibold tabular-nums text-foreground">
                      <StarIcon className="size-3.5 self-center text-chart-4" />
                      {avg}
                    </dd>
                  </div>
                </>
              )}
              <span aria-hidden="true" className="h-3 w-px bg-border" />
              <div className="flex items-baseline gap-1.5">
                <dt className="order-2">
                  {countries === 1 ? 'country' : 'countries'}
                </dt>
                <dd className="order-1 m-0 font-semibold tabular-nums text-foreground">
                  {countries}
                </dd>
              </div>
              <span aria-hidden="true" className="h-3 w-px bg-border" />
              <div className="inline-flex items-center gap-1.5 text-xs font-medium text-foreground">
                <GoogleMark className="size-3.5 shrink-0" />
                <span>Backed by Google Reviews</span>
              </div>
            </dl>
            {action}
          </div>
        </header>

        <div
          ref={globeBoxRef}
          data-globe-box
          className={cx(
            'relative shrink-0 touch-pan-y select-none',
            wide && 'col-start-1 row-span-2 row-start-1 self-center'
          )}
          style={{ width: diameter, height: diameter }}
          onPointerDown={(event) => {
            if (
              !event.isPrimary ||
              (event.pointerType === 'mouse' && event.button !== 0)
            )
              return;
            const s = live.current;
            s.pressed = true;
            s.moved = false;
            s.pointerId = event.pointerId;
            s.pressX = s.lastX = event.clientX;
            s.pressY = event.clientY;
            s.lastMoveAt = event.timeStamp;
            s.moveGap = 0;
            s.velocity = 0;
            if (!(event.target as Element).closest('[data-pin]'))
              beginDrag(event);
          }}
          onPointerMove={(event) => {
            const s = live.current;
            if (!s.pressed || event.pointerId !== s.pointerId) return;
            if (!s.dragging) {
              if (
                Math.hypot(
                  event.clientX - s.pressX,
                  event.clientY - s.pressY
                ) < DRAG_SLOP
              )
                return;
              s.moved = true;
              beginDrag(event);
            }
            const now = event.timeStamp;
            const delta = ((event.clientX - s.lastX) / Math.max(s.size, 1)) * Math.PI;
            const elapsed = Math.max(now - s.lastMoveAt, 1);
            s.moveGap = elapsed;
            s.lastX = event.clientX;
            s.lastMoveAt = now;
            s.phi += delta;
            s.velocity = (delta / elapsed) * (1000 / 60);
            if (Math.abs(event.clientX - s.pressX) > DRAG_SLOP) s.moved = true;
          }}
          onPointerUp={(event) => {
            const s = live.current;
            if (event.pointerId !== s.pointerId) return;
            if (s.dragging) {
              const grace = Math.min(
                250,
                Math.max(RELEASE_GRACE_MS, s.moveGap * 1.5)
              );
              if (s.reduced || event.timeStamp - s.lastMoveAt > grace)
                s.velocity = 0;
              if (event.currentTarget.hasPointerCapture(event.pointerId))
                event.currentTarget.releasePointerCapture(event.pointerId);
            }
            endDrag();
          }}
          onPointerCancel={() => {
            live.current.velocity = 0;
            endDrag();
          }}
          onLostPointerCapture={(event) => {
            if (event.pointerId === live.current.pointerId) endDrag();
          }}
        >
          <div
            aria-hidden="true"
            className={cx(
              'pointer-events-none absolute inset-0',
              !isDark && 'opacity-25'
            )}
          >
            {STARS.map((star) => (
              <span
                key={star.id}
                className="absolute rounded-full bg-foreground/50 animate-pulse motion-reduce:animate-none"
                style={{
                  left: `${star.left}%`,
                  top: `${star.top}%`,
                  width: star.size,
                  height: star.size,
                  animationDelay: `${star.delay}s`,
                  animationDuration: `${star.duration}s`,
                }}
              />
            ))}
          </div>

          {glState === 'unavailable' && (
            <div
              aria-hidden="true"
              data-globe-fallback
              className="pointer-events-none absolute inset-[10%] overflow-hidden rounded-full border border-border"
              style={{
                background:
                  'radial-gradient(circle at 36% 30%, color-mix(in oklab, var(--color-foreground) 12%, transparent), color-mix(in oklab, var(--color-foreground) 3%, transparent) 72%)',
              }}
            >
              <svg
                viewBox="0 0 100 100"
                className="size-full text-foreground/15"
                fill="none"
                stroke="currentColor"
                strokeWidth="0.6"
              >
                <ellipse cx="50" cy="50" rx="50" ry="14" />
                <ellipse cx="50" cy="50" rx="50" ry="32" />
                <line x1="0" y1="50" x2="100" y2="50" />
                <ellipse cx="50" cy="50" rx="18" ry="50" />
                <ellipse cx="50" cy="50" rx="36" ry="50" />
                <line x1="50" y1="0" x2="50" y2="100" />
              </svg>
            </div>
          )}

          {/* Subtle Atmospheric Aura & Meridian Ring Behind Globe */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-[6%] rounded-full bg-[radial-gradient(circle_at_50%_45%,rgba(37,99,235,0.14),rgba(13,148,136,0.05)_52%,transparent_72%)] dark:bg-[radial-gradient(circle_at_50%_45%,rgba(56,189,248,0.18),rgba(37,99,235,0.08)_50%,transparent_74%)]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-[8%] rounded-full border border-dashed border-[#2563EB]/15 dark:border-[#38BDF8]/15"
          />

          <div
            ref={canvasHostRef}
            data-globe
            aria-hidden="true"
            className={cx(
              'absolute inset-0 cursor-grab transition-opacity duration-150 active:cursor-grabbing motion-reduce:transition-none',
              ready ? 'opacity-100' : 'opacity-0'
            )}
          />

          <div className="pointer-events-none absolute inset-0">
            {items.map((item, i) => (
              <Pin
                key={item.id}
                item={item}
                index={i}
                tone={toneOf(item, i)}
                size={pinSize}
                label={`${text.pin} ${item.name}, ${item.city}`}
                featured={i === featured}
                approaching={target === i}
                pressed={i === featured && pinned}
                tabbable={i === tabStop}
                register={registerPin}
                onEnter={onPinEnter}
                onLeave={onPinLeave}
                onPress={onPinPress}
                onKey={onPinKey}
                onFocusPin={onPinFocus}
              />
            ))}
          </div>
        </div>

        <div
          className={cx(
            'relative w-full min-w-0',
            wide ? 'col-start-2 row-start-2 self-start' : 'max-w-md'
          )}
          onPointerEnter={(event) => {
            if (event.pointerType !== 'touch') setCardHover(true);
          }}
          onPointerLeave={(event) => {
            if (event.pointerType !== 'touch') setCardHover(false);
          }}
        >
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-8 -bottom-4 -z-10 h-10 rounded-[100%] bg-black opacity-[0.08] blur-2xl dark:opacity-55"
          />
          <div
            ref={regionRef}
            data-quote-region
            aria-live={running ? 'off' : 'polite'}
            aria-atomic="true"
            className="grid touch-pan-y"
            onPointerDown={(event) => {
              if (event.pointerType === 'mouse') return;
              swipeRef.current = {
                id: event.pointerId,
                x: event.clientX,
                y: event.clientY,
              };
            }}
            onPointerUp={(event) => {
              const swipe = swipeRef.current;
              if (!swipe || swipe.id !== event.pointerId) return;
              swipeRef.current = null;
              const dx = event.clientX - swipe.x;
              const dy = event.clientY - swipe.y;
              if (
                Math.abs(dx) > SWIPE_MIN &&
                Math.abs(dx) > Math.abs(dy) * 1.5
              )
                step(dx < 0 ? 1 : -1);
            }}
            onPointerCancel={() => {
              swipeRef.current = null;
            }}
          >
            {items.map((item, i) => (
              <QuoteCard
                key={`sizer-${item.id}`}
                item={item}
                index={i}
                tone={toneOf(item, i)}
                roomy={roomy}
                mode="sizer"
              />
            ))}
            {leavingItem && cards.leaving !== null && (
              <QuoteCard
                key={`leaving-${cards.key}`}
                ref={leavingRef}
                item={leavingItem}
                index={cards.leaving}
                tone={toneOf(leavingItem, cards.leaving)}
                roomy={roomy}
                mode="leaving"
              />
            )}
            {shownItem && cards.shown !== null && (
              <QuoteCard
                key={`card-${cards.key}`}
                ref={cardRef}
                item={shownItem}
                index={cards.shown}
                tone={toneOf(shownItem, cards.shown)}
                roomy={roomy}
                mode="current"
                onOpenRoute={onOpenRoute}
              />
            )}
          </div>

          {count > 1 && (
            <div
              className={cx(
                'mt-2.5 flex flex-wrap items-center justify-between gap-2 px-0.5',
                !wide && 'justify-center'
              )}
            >
              <div
                role="tablist"
                aria-label="Featured testimonial reviewers"
                className="flex items-center gap-1.5"
              >
                {items
                  .map((person, idx) => ({ person, idx }))
                  .slice(0, 9)
                  .map(({ person, idx }) => {
                    const isActive = idx === featured;
                    const tone = toneOf(person, idx);
                    return (
                      <button
                        key={person.id}
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        aria-label={`${person.name}, ${person.city}`}
                        title={`${person.name} · ${person.city}`}
                        onClick={() => {
                          setPinned(true);
                          go(idx);
                        }}
                        className={cx(
                          'relative size-6 sm:size-7 rounded-full overflow-hidden border transition-all duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring',
                          isActive
                            ? cx(
                                'scale-110 ring-2 ring-offset-2 ring-offset-background border-transparent shadow-xs',
                                RING[tone]
                              )
                            : 'border-border/80 opacity-70 hover:opacity-100 hover:scale-105'
                        )}
                      >
                        <Portrait
                          src={person.image}
                          monogram={initialsFor(person)}
                          tone={tone}
                          className="size-full"
                        />
                      </button>
                    );
                  })}
              </div>

              <span className="font-mono text-[11px] text-muted-foreground">
                {pinned ? 'Paused · click pin to resume' : `${count} verified on Google`}
              </span>
            </div>
          )}

          {count > 1 && (
            <div
              className={cx(
                'absolute z-10 flex items-center gap-0.5',
                roomy ? 'right-4 top-3.5' : 'right-3 top-2.5'
              )}
            >
              <button
                type="button"
                aria-label={text.previous}
                className="grid size-7 place-items-center rounded-full text-muted-foreground transition-colors hover:bg-muted hover:text-foreground cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                onClick={() => step(-1)}
              >
                <Chevron direction="left" />
              </button>
              <span className="min-w-12 text-center text-xs tabular-nums text-muted-foreground font-mono">
                {featured === null ? '–' : featured + 1} / {count}
              </span>
              <button
                type="button"
                aria-label={text.next}
                className="grid size-7 place-items-center rounded-full text-muted-foreground transition-colors hover:bg-muted hover:text-foreground cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                onClick={() => step(1)}
              >
                <Chevron direction="right" />
              </button>
            </div>
          )}
        </div>

        {wide && (
          <svg
            aria-hidden="true"
            data-leader
            className="pointer-events-none absolute left-0 top-0 z-[95] size-px overflow-visible text-foreground"
          >
            <g
              ref={leaderRef}
              className="opacity-0 transition-opacity duration-200 motion-reduce:transition-none"
            >
              <line
                ref={lineRef}
                x1="0"
                y1="0"
                x2="1"
                y2="0"
                stroke="currentColor"
                strokeOpacity="0.38"
                strokeWidth="1"
                vectorEffect="non-scaling-stroke"
              />
              <circle ref={startDotRef} r="2.5" className="fill-foreground/60" />
              <circle
                ref={endDotRef}
                r="3.5"
                className="fill-background stroke-foreground/50"
                strokeWidth="1.2"
              />
            </g>
          </svg>
        )}
      </div>
    </section>
  );
}

export default TestimonialGlobe;
