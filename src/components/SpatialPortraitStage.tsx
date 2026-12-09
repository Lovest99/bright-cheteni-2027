import { useEffect, useRef, useState } from 'react';
import { Layers } from 'lucide-react';
import { ResilientImage } from './ResilientImage';

interface SpatialPortraitStageProps {
  src: string;
  alt: string;
  name: string;
  role: string;
  onActionClick?: () => void;
  actionLabel?: string;
}

export function SpatialPortraitStage({
  src,
  alt,
  name,
  role,
  onActionClick,
  actionLabel = 'Experience & CV →',
}: SpatialPortraitStageProps) {
  const [inspectDepth, setInspectDepth] = useState(false);

  const stageRef = useRef<HTMLDivElement>(null);
  const backPlaneRef = useRef<HTMLDivElement>(null);
  const haloPlaneRef = useRef<HTMLDivElement>(null);
  const midPlaneRef = useRef<HTMLDivElement>(null);
  const sheenRef = useRef<HTMLDivElement>(null);
  const shadowRef = useRef<HTMLDivElement>(null);
  const subjectRef = useRef<HTMLDivElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const inspectRef = useRef(false);

  useEffect(() => {
    inspectRef.current = inspectDepth;
  }, [inspectDepth]);

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;

    const reducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    if (reducedMotion) {
      if (inspectDepth) {
        if (backPlaneRef.current) {
          backPlaneRef.current.style.transform =
            'perspective(1100px) rotateY(-12deg) rotateX(5deg) translate3d(-14px, 4px, -64px)';
        }
        if (midPlaneRef.current) {
          midPlaneRef.current.style.transform =
            'perspective(1100px) rotateY(-12deg) rotateX(5deg) translate3d(-4px, 0px, -12px)';
        }
        if (subjectRef.current) {
          subjectRef.current.style.transform =
            'perspective(1100px) rotateY(-12deg) rotateX(5deg) translate3d(12px, -4px, 42px)';
        }
        if (frameRef.current) {
          frameRef.current.style.transform =
            'perspective(1100px) rotateY(-12deg) rotateX(5deg) translate3d(20px, -6px, 72px)';
        }
      } else {
        [backPlaneRef, midPlaneRef, subjectRef, frameRef].forEach((r) => {
          if (r.current) r.current.style.transform = '';
        });
      }
      return;
    }

    let rafId = 0;
    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;
    let currentDepth = inspectRef.current ? 1 : 0;
    let scrollFactor = 0;
    let hovering = false;

    const tick = (now: number) => {
      const targetDepth = inspectRef.current ? 1 : 0;
      currentDepth += (targetDepth - currentDepth) * 0.085;

      // Calm idle optical drift so depth is tangible without pointer input
      const idleYaw = Math.sin(now * 0.00055) * 0.18;
      const idlePitch = Math.cos(now * 0.00042) * 0.14;

      const aimX = hovering ? targetX : idleYaw + currentDepth * 0.48;
      const aimY = hovering ? targetY : idlePitch - currentDepth * 0.28;

      currentX += (aimX - currentX) * 0.085;
      currentY += (aimY - currentY) * 0.085;

      const pitch = currentY + scrollFactor * 2.1;
      const yaw = currentX;

      const zBack = -36 - currentDepth * 34;
      const zHalo = -14 - currentDepth * 14;
      const zMid = 0;
      const zShadow = 12 + currentDepth * 8;
      const zSubject = 28 + currentDepth * 20;
      const zFrame = 48 + currentDepth * 28;

      const depthGain = 1 + currentDepth * 0.75;

      if (backPlaneRef.current) {
        backPlaneRef.current.style.transform = `perspective(1100px) rotateX(${(pitch * 2.1 * depthGain).toFixed(2)}deg) rotateY(${(-yaw * 2.8 * depthGain).toFixed(2)}deg) translate3d(${(-yaw * 12 * depthGain).toFixed(2)}px, ${(-pitch * 9 * depthGain).toFixed(2)}px, ${zBack.toFixed(1)}px)`;
      }

      if (haloPlaneRef.current) {
        const lightX = 52 + yaw * 14;
        const lightY = 46 + pitch * 12;
        haloPlaneRef.current.style.transform = `perspective(1100px) rotateX(${(pitch * 2.4 * depthGain).toFixed(2)}deg) rotateY(${(-yaw * 3.1 * depthGain).toFixed(2)}deg) translate3d(${(-yaw * 5).toFixed(2)}px, ${(-pitch * 5).toFixed(2)}px, ${zHalo.toFixed(1)}px)`;
        haloPlaneRef.current.style.background = `radial-gradient(circle at ${lightX.toFixed(1)}% ${lightY.toFixed(1)}%, rgba(217, 119, 6, 0.16) 0%, rgba(37, 99, 235, 0.15) 34%, transparent 68%)`;
      }

      if (midPlaneRef.current) {
        midPlaneRef.current.style.transform = `perspective(1100px) rotateX(${(pitch * 2.8 * depthGain).toFixed(2)}deg) rotateY(${(-yaw * 3.5 * depthGain).toFixed(2)}deg) translate3d(${(yaw * 4 * depthGain).toFixed(2)}px, ${(pitch * 4 * depthGain).toFixed(2)}px, ${zMid}px)`;
      }

      if (sheenRef.current) {
        const sheenX = 50 + yaw * 32;
        const sheenY = 36 + pitch * 28;
        sheenRef.current.style.background = `radial-gradient(circle 280px at ${sheenX.toFixed(1)}% ${sheenY.toFixed(1)}%, rgba(255, 255, 255, 0.34), rgba(56, 189, 248, 0.06) 45%, transparent 72%)`;
      }

      if (shadowRef.current) {
        shadowRef.current.style.transform = `perspective(1100px) rotateX(${(pitch * 3.2 * depthGain).toFixed(2)}deg) rotateY(${(-yaw * 3.8 * depthGain).toFixed(2)}deg) translate3d(${(-yaw * 10 + 12).toFixed(2)}px, ${(-pitch * 6 + 10).toFixed(2)}px, ${zShadow.toFixed(1)}px)`;
      }

      if (subjectRef.current) {
        subjectRef.current.style.transform = `perspective(1100px) rotateX(${(pitch * 3.5 * depthGain).toFixed(2)}deg) rotateY(${(-yaw * 4.4 * depthGain).toFixed(2)}deg) translate3d(${(yaw * 13 * depthGain).toFixed(2)}px, ${(pitch * 9 * depthGain).toFixed(2)}px, ${zSubject.toFixed(1)}px)`;
      }

      if (frameRef.current) {
        frameRef.current.style.transform = `perspective(1100px) rotateX(${(pitch * 4.0 * depthGain).toFixed(2)}deg) rotateY(${(-yaw * 4.9 * depthGain).toFixed(2)}deg) translate3d(${(yaw * 19 * depthGain).toFixed(2)}px, ${(pitch * 12 * depthGain).toFixed(2)}px, ${zFrame.toFixed(1)}px)`;
      }

      rafId = window.requestAnimationFrame(tick);
    };

    const handlePointerMove = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return;
      const rect = stage.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      hovering = true;
      const normX = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      const normY = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
      targetX = Math.max(-1, Math.min(1, normX));
      targetY = Math.max(-1, Math.min(1, normY));
    };

    const handlePointerLeave = () => {
      hovering = false;
      targetX = 0;
      targetY = 0;
    };

    const handleScroll = () => {
      const y = Math.min(window.scrollY / 650, 1);
      scrollFactor = y - 0.12;
    };

    stage.addEventListener('pointermove', handlePointerMove, { passive: true });
    stage.addEventListener('pointerleave', handlePointerLeave, { passive: true });
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    rafId = window.requestAnimationFrame(tick);

    return () => {
      stage.removeEventListener('pointermove', handlePointerMove);
      stage.removeEventListener('pointerleave', handlePointerLeave);
      window.removeEventListener('scroll', handleScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [inspectDepth]);

  return (
    <div
      ref={stageRef}
      className="h-80 sm:h-[380px] lg:h-full min-h-[345px] rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-gradient-to-b from-[#F8FAFC] via-[#F1F5F9] to-[#E2E8F0] dark:from-[#0D1117] dark:via-[#0A0E15] dark:to-[#07090D] flex flex-col justify-between shadow-lg dark:shadow-2xl select-none surface-inner-rim"
    >
      {/* 6-Plane Optical 3D Stage */}
      <div className="relative flex-1 min-h-0 flex items-end justify-center px-5 pt-6 overflow-hidden [transform-style:preserve-3d]">
        {/* Layer 1 (Backplane Z: -36px -> -70px): Architectural Grid + Precision Compass Dial */}
        <div
          ref={backPlaneRef}
          aria-hidden="true"
          className="absolute inset-[-24px] pointer-events-none will-change-transform"
        >
          <div className="absolute inset-0 bg-arch-grid opacity-85" />
          <svg
            viewBox="0 0 400 400"
            className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[340px] h-[340px] text-slate-400/50 dark:text-slate-600/45"
            fill="none"
          >
            <circle
              cx="200"
              cy="200"
              r="158"
              stroke="currentColor"
              strokeWidth="0.75"
            />
            <circle
              cx="200"
              cy="200"
              r="116"
              stroke="currentColor"
              strokeWidth="0.85"
              strokeDasharray="4 6"
            />
            <line
              x1="20"
              y1="200"
              x2="380"
              y2="200"
              stroke="currentColor"
              strokeWidth="0.6"
              strokeOpacity="0.5"
            />
            <line
              x1="200"
              y1="20"
              x2="200"
              y2="380"
              stroke="currentColor"
              strokeWidth="0.6"
              strokeOpacity="0.5"
            />
          </svg>
        </div>

        {/* Layer 2 (Rim Keylight Plane Z: -14px): Dynamic Warm Ochre + Cobalt Studio Halo */}
        <div
          ref={haloPlaneRef}
          aria-hidden="true"
          className="absolute inset-[-12px] pointer-events-none will-change-transform"
          style={{
            background:
              'radial-gradient(circle at 52% 46%, rgba(217, 119, 6, 0.16) 0%, rgba(37, 99, 235, 0.15) 34%, transparent 68%)',
          }}
        />

        {/* Layer 3 (Midplane Z: 0px): Frosted Coated Architectural Glass + Cursor Specular Sheen */}
        <div
          ref={midPlaneRef}
          aria-hidden="true"
          className="absolute inset-x-7 top-6 bottom-5 rounded-2xl border border-slate-300/75 dark:border-slate-700/70 bg-white/50 dark:bg-[#111827]/50 backdrop-blur-[3px] pointer-events-none will-change-transform shadow-sm overflow-hidden"
        >
          {/* Specular Edge Highlight */}
          <div
            ref={sheenRef}
            className="absolute inset-0 pointer-events-none mix-blend-overlay dark:mix-blend-screen opacity-75"
          />
        </div>

        {/* Layer 4 (Shadow Plane Z: +12px): Grounded Offset Silhouette Shadow for True Separation */}
        <div
          ref={shadowRef}
          aria-hidden="true"
          className="absolute inset-0 flex items-end justify-center pointer-events-none will-change-transform opacity-20 dark:opacity-45 blur-[12px] brightness-0"
        >
          <img
            src={src}
            alt=""
            decoding="async"
            aria-hidden="true"
            className="w-full h-full max-h-[330px] lg:max-h-[365px] object-contain object-bottom"
          />
        </div>

        {/* Layer 5 (Subject Plane Z: +28px -> +48px): Crisp Cutout Portrait */}
        <div
          ref={subjectRef}
          className="relative z-10 w-full h-full flex items-end justify-center will-change-transform"
        >
          <ResilientImage
            src={src}
            alt={alt}
            loading="eager"
            fetchPriority="high"
            className="w-full h-full max-h-[335px] lg:max-h-[372px] object-contain object-bottom drop-shadow-[0_18px_22px_rgba(9,12,17,0.18)] dark:drop-shadow-[0_24px_30px_rgba(0,0,0,0.68)]"
          />
        </div>

        {/* Layer 6 (Foreground Reticle Z: +48px -> +76px): Precision Optical Brackets & Side Scale */}
        <div
          ref={frameRef}
          aria-hidden="true"
          className="absolute inset-5 pointer-events-none will-change-transform z-20"
        >
          <span className="absolute top-0 left-0 w-3.5 h-3.5 border-t border-l border-slate-400/75 dark:border-slate-500/70" />
          <span className="absolute top-0 right-0 w-3.5 h-3.5 border-t border-r border-slate-400/75 dark:border-slate-500/70" />
          <span className="absolute bottom-2 left-0 w-3.5 h-3.5 border-b border-l border-[#2563EB]/70 dark:border-[#38BDF8]/70" />
          <span className="absolute bottom-2 right-0 w-3.5 h-3.5 border-b border-r border-[#2563EB]/70 dark:border-[#38BDF8]/70" />

          {/* Minimal Right-Edge Optical Elevation Ticks */}
          <div className="hidden sm:flex flex-col items-end gap-2 absolute right-1 top-1/2 -translate-y-1/2 opacity-50">
            <span className="w-2.5 h-px bg-slate-500 dark:bg-slate-400" />
            <span className="w-1.5 h-px bg-slate-400 dark:bg-slate-500" />
            <span className="w-3.5 h-px bg-[#2563EB] dark:bg-[#38BDF8]" />
            <span className="w-1.5 h-px bg-slate-400 dark:bg-slate-500" />
            <span className="w-2.5 h-px bg-slate-500 dark:bg-slate-400" />
          </div>
        </div>
      </div>

      {/* Plinth Caption Bar with Live 3D Depth Inspection Toggle */}
      <div className="relative z-30 px-5 py-3 border-t border-slate-200 dark:border-slate-800 bg-white/95 dark:bg-[#0D1117]/95 backdrop-blur-xs flex flex-wrap items-center justify-between gap-2 text-xs">
        <span className="font-semibold text-[#090C11] dark:text-white">
          {name} · {role}
        </span>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setInspectDepth((prev) => !prev)}
            aria-pressed={inspectDepth}
            className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md font-mono text-[11px] border transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB] ${
              inspectDepth
                ? 'bg-[#090C11] text-white border-[#090C11] dark:bg-[#2563EB] dark:border-[#2563EB]'
                : 'bg-slate-50 dark:bg-[#111827] text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:border-slate-400 dark:hover:border-slate-500'
            }`}
          >
            <Layers className="w-3 h-3" aria-hidden="true" />
            <span>{inspectDepth ? 'Reset 3D' : '3D Layers'}</span>
          </button>

          {onActionClick && (
            <button
              type="button"
              onClick={onActionClick}
              className="font-mono text-[#2563EB] dark:text-[#38BDF8] hover:underline underline-offset-4 cursor-pointer py-0.5 whitespace-nowrap shrink-0"
            >
              {actionLabel}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
