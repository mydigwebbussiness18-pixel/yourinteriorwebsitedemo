import React, { useEffect, useRef } from 'react';

export const ScrollProgressIndicator: React.FC = () => {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const barRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    let rafId: number | null = null;

    const updateProgress = () => {
      rafId = null;
      const bar = barRef.current;
      const track = trackRef.current;
      if (!bar || !track) return;

      const docEl = document.documentElement;
      const scrollTop =
        window.scrollY ?? window.pageYOffset ?? docEl.scrollTop ?? 0;
      const maxScroll = Math.max(0, docEl.scrollHeight - window.innerHeight);

      let ratio = 0;
      if (maxScroll > 0) {
        ratio = scrollTop >= maxScroll - 1 ? 1 : scrollTop / maxScroll;
        ratio = Math.min(1, Math.max(0, ratio));
      }

      bar.style.transform = `scale3d(${ratio}, 1, 1)`;
      track.setAttribute('aria-valuenow', String(Math.round(ratio * 100)));
    };

    const scheduleUpdate = () => {
      if (rafId !== null) return;
      rafId = window.requestAnimationFrame(updateProgress);
    };

    updateProgress();

    window.addEventListener('scroll', scheduleUpdate, { passive: true });
    window.addEventListener('resize', scheduleUpdate, { passive: true });

    const resizeObserver =
      typeof ResizeObserver !== 'undefined'
        ? new ResizeObserver(() => scheduleUpdate())
        : null;

    if (resizeObserver) {
      resizeObserver.observe(document.documentElement);
    }

    return () => {
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
      }
      window.removeEventListener('scroll', scheduleUpdate);
      window.removeEventListener('resize', scheduleUpdate);
      resizeObserver?.disconnect();
    };
  }, []);

  return (
    <div
      ref={trackRef}
      role="progressbar"
      aria-label="Page reading progress"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={0}
      className="fixed top-0 inset-x-0 z-[55] h-[2.5px] sm:h-[3px] pointer-events-none select-none bg-transparent overflow-hidden"
    >
      <div
        ref={barRef}
        style={{ transform: 'scale3d(0, 1, 1)' }}
        className="h-full w-full origin-left bg-gradient-to-r from-[#A99A89] via-[#B89B68] to-[#D8C9B5] shadow-[0_0_8px_rgba(184,155,104,0.5)] transition-transform duration-100 ease-out motion-reduce:transition-none will-change-transform"
      />
    </div>
  );
};
