import { useEffect, useRef } from 'react';

interface ScrollPerspectiveBackdropProps {
  pathname: string;
}

export function ScrollPerspectiveBackdrop({
  pathname,
}: ScrollPerspectiveBackdropProps) {
  const stageRef = useRef<HTMLDivElement>(null);
  const cubeTopRightRef = useRef<HTMLDivElement>(null);
  const frameMidLeftRef = useRef<HTMLDivElement>(null);
  const gyroMidRightRef = useRef<HTMLDivElement>(null);
  const cubeLowerLeftRef = useRef<HTMLDivElement>(null);
  const horizonPlaneRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    let rafId = 0;

    const applyPerspective = () => {
      rafId = 0;
      const maxScroll = Math.max(
        document.documentElement.scrollHeight - window.innerHeight,
        800
      );
      const scrollY = window.scrollY;
      const progress = Math.min(Math.max(scrollY / maxScroll, 0), 1);

      if (stageRef.current) {
        const originX = 46 + progress * 10; // shifts 46% -> 56%
        const originY = 22 + progress * 58; // shifts vanishing point 22% -> 80% on scroll
        const perspectivePx = 1150 - progress * 240; // tightens camera depth 1150px -> 910px
        stageRef.current.style.perspective = `${perspectivePx.toFixed(0)}px`;
        stageRef.current.style.perspectiveOrigin = `${originX.toFixed(1)}% ${originY.toFixed(1)}%`;
      }

      if (cubeTopRightRef.current) {
        const rx = 24 + progress * 155;
        const ry = -32 + progress * 210;
        const rz = 12 + progress * 48;
        const ty = -progress * 110;
        cubeTopRightRef.current.style.transform = `translate3d(0, ${ty.toFixed(1)}px, 40px) rotateX(${rx.toFixed(1)}deg) rotateY(${ry.toFixed(1)}deg) rotateZ(${rz.toFixed(1)}deg)`;
      }

      if (frameMidLeftRef.current) {
        const rx = -18 + progress * 95;
        const ry = 28 - progress * 140;
        const tz = -60 + progress * 90;
        const ty = progress * 65;
        frameMidLeftRef.current.style.transform = `translate3d(0, ${ty.toFixed(1)}px, ${tz.toFixed(1)}px) rotateX(${rx.toFixed(1)}deg) rotateY(${ry.toFixed(1)}deg)`;
      }

      if (gyroMidRightRef.current) {
        const rx = 52 - progress * 125;
        const ry = 18 + progress * 165;
        const rz = -15 + progress * 90;
        const ty = -progress * 80;
        gyroMidRightRef.current.style.transform = `translate3d(0, ${ty.toFixed(1)}px, -40px) rotateX(${rx.toFixed(1)}deg) rotateY(${ry.toFixed(1)}deg) rotateZ(${rz.toFixed(1)}deg)`;
      }

      if (cubeLowerLeftRef.current) {
        const rx = 14 - progress * 120;
        const ry = 42 + progress * 170;
        const ty = -progress * 95;
        cubeLowerLeftRef.current.style.transform = `translate3d(0, ${ty.toFixed(1)}px, 20px) rotateX(${rx.toFixed(1)}deg) rotateY(${ry.toFixed(1)}deg)`;
      }

      if (horizonPlaneRef.current) {
        const rx = 74 - progress * 18; // tilts floor grid perspective as user descends
        const rz = -8 + progress * 16;
        horizonPlaneRef.current.style.transform = `translate3d(-50%, 0, -220px) rotateX(${rx.toFixed(1)}deg) rotateZ(${rz.toFixed(1)}deg)`;
      }
    };

    applyPerspective();

    if (prefersReduced) return;

    const handleScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(applyPerspective);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [pathname]);

  const cubeFaceClass =
    'absolute inset-0 border border-slate-400/45 dark:border-sky-400/25 bg-white/35 dark:bg-sky-950/15 backdrop-blur-[1px] rounded-md';

  const emeraldFaceClass =
    'absolute inset-0 border border-teal-500/35 dark:border-emerald-400/25 bg-teal-50/30 dark:bg-emerald-950/15 backdrop-blur-[1px] rounded-md';

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 z-0 pointer-events-none overflow-hidden select-none no-print"
    >
      {/* 1. Ambient Color Washes (Light Clean Paper / Dark Obsidian Depth) */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_65%_50%_at_12%_10%,rgba(37,99,235,0.065),transparent_70%),radial-gradient(ellipse_55%_45%_at_88%_78%,rgba(13,148,136,0.055),transparent_70%)] dark:bg-[radial-gradient(ellipse_65%_50%_at_12%_10%,rgba(56,189,248,0.09),transparent_70%),radial-gradient(ellipse_55%_45%_at_88%_78%,rgba(52,211,153,0.07),transparent_70%)]" />

      {/* 2. Architectural Precision Drafting Grid */}
      <div className="absolute inset-0 bg-arch-grid opacity-90 dark:opacity-100" />

      {/* 3. Subtle Tactile Mineral / Paper Grain */}
      <div className="absolute inset-0 bg-noise-grain opacity-[0.032] dark:opacity-[0.055] mix-blend-multiply dark:mix-blend-screen" />

      {/* 4. Real 3D Spatial Perspective Stage reacting to scrollY */}
      <div
        ref={stageRef}
        className="absolute inset-0"
        style={{
          perspective: '1150px',
          perspectiveOrigin: '46% 22%',
          transformStyle: 'preserve-3d',
        }}
      >
        {/* 3D Object A: Upper-Right Isometric 6-Face Wireframe Cube (96px) */}
        <div
          className="hidden sm:block absolute top-[14%] right-[6%] lg:right-[9%] w-24 h-24"
          style={{ transformStyle: 'preserve-3d' }}
        >
          <div
            ref={cubeTopRightRef}
            className="w-full h-full relative"
            style={{ transformStyle: 'preserve-3d' }}
          >
            <div
              className={cubeFaceClass}
              style={{ transform: 'translateZ(48px)' }}
            />
            <div
              className={cubeFaceClass}
              style={{ transform: 'rotateY(180deg) translateZ(48px)' }}
            />
            <div
              className={cubeFaceClass}
              style={{ transform: 'rotateY(90deg) translateZ(48px)' }}
            />
            <div
              className={cubeFaceClass}
              style={{ transform: 'rotateY(-90deg) translateZ(48px)' }}
            />
            <div
              className={cubeFaceClass}
              style={{ transform: 'rotateX(90deg) translateZ(48px)' }}
            />
            <div
              className={cubeFaceClass}
              style={{ transform: 'rotateX(-90deg) translateZ(48px)' }}
            />
          </div>
        </div>

        {/* 3D Object B: Mid-Left Stacked Parallax Architectural Plates */}
        <div
          className="hidden md:block absolute top-[32%] left-[3%] lg:left-[5%] w-40 h-40"
          style={{ transformStyle: 'preserve-3d' }}
        >
          <div
            ref={frameMidLeftRef}
            className="w-full h-full relative"
            style={{ transformStyle: 'preserve-3d' }}
          >
            <div
              className="absolute inset-0 rounded-2xl border border-slate-400/40 dark:border-slate-600/40 bg-white/25 dark:bg-slate-900/25"
              style={{ transform: 'translateZ(-32px)' }}
            />
            <div
              className="absolute inset-4 rounded-xl border border-blue-500/35 dark:border-sky-400/30 bg-blue-50/20 dark:bg-sky-950/15"
              style={{ transform: 'translateZ(0px)' }}
            />
            <div
              className="absolute inset-9 rounded-lg border border-slate-500/40 dark:border-slate-500/35"
              style={{ transform: 'translateZ(34px)' }}
            />
          </div>
        </div>

        {/* 3D Object C: Mid-Right Dual Intersecting Gyroscope Planes */}
        <div
          className="hidden sm:block absolute top-[55%] right-[4%] lg:right-[7%] w-44 h-44"
          style={{ transformStyle: 'preserve-3d' }}
        >
          <div
            ref={gyroMidRightRef}
            className="w-full h-full relative"
            style={{ transformStyle: 'preserve-3d' }}
          >
            <div
              className="absolute inset-0 rounded-full border border-blue-600/30 dark:border-sky-400/25"
              style={{ transform: 'rotateX(65deg)' }}
            />
            <div
              className="absolute inset-3 rounded-full border border-teal-600/30 dark:border-emerald-400/25"
              style={{ transform: 'rotateY(65deg)' }}
            />
            <div
              className="absolute inset-8 rounded-xl border border-slate-400/40 dark:border-slate-600/40"
              style={{ transform: 'translateZ(20px) rotateZ(45deg)' }}
            />
          </div>
        </div>

        {/* 3D Object D: Lower-Left Emerald-Tinted 6-Face Prism Cube (80px) */}
        <div
          className="hidden sm:block absolute bottom-[14%] left-[5%] lg:left-[8%] w-20 h-20"
          style={{ transformStyle: 'preserve-3d' }}
        >
          <div
            ref={cubeLowerLeftRef}
            className="w-full h-full relative"
            style={{ transformStyle: 'preserve-3d' }}
          >
            <div
              className={emeraldFaceClass}
              style={{ transform: 'translateZ(40px)' }}
            />
            <div
              className={emeraldFaceClass}
              style={{ transform: 'rotateY(180deg) translateZ(40px)' }}
            />
            <div
              className={emeraldFaceClass}
              style={{ transform: 'rotateY(90deg) translateZ(40px)' }}
            />
            <div
              className={emeraldFaceClass}
              style={{ transform: 'rotateY(-90deg) translateZ(40px)' }}
            />
            <div
              className={emeraldFaceClass}
              style={{ transform: 'rotateX(90deg) translateZ(40px)' }}
            />
            <div
              className={emeraldFaceClass}
              style={{ transform: 'rotateX(-90deg) translateZ(40px)' }}
            />
          </div>
        </div>

        {/* 3D Object E: Deep Architectural Perspective Grid Floor Plane */}
        <div
          ref={horizonPlaneRef}
          className="absolute -bottom-24 left-1/2 w-[150vw] h-[420px] border-t border-slate-300/40 dark:border-slate-700/35 bg-arch-grid opacity-60 dark:opacity-50"
          style={{
            transform: 'translate3d(-50%, 0, -220px) rotateX(74deg) rotateZ(-8deg)',
          }}
        />
      </div>
    </div>
  );
}
