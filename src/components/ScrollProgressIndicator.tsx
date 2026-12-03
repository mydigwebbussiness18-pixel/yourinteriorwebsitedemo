import React, { useEffect, useRef } from 'react';

export const ScrollProgressIndicator: React.FC = () => {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const barRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    let rafId: number | null = null;
    let cachedMaxScroll = Math.max(
      0,
      document.documentElement.scrollHeight - window.innerHeight
    );
    let lastPct = -1;

    const measureMaxScroll = () => {
      cachedMaxScroll = Math.max(
        0,
        document.documentElement.scrollHeight - window.innerHeight
      );
    };

    const updateProgress = () => {
      rafId = null;
      const bar = barRef.current;
      const track = trackRef.current;
      if (!bar || !track) return;

      const scrollTop = window.scrollY ?? window.pageYOffset ?? 0;
      let ratio = 0;
      if (cachedMaxScroll > 0) {
        ratio =
          scrollTop >= cachedMaxScroll - 1
            ? 1
            : scrollTop / cachedMaxScroll;
        ratio = Math.min(1, Math.max(0, ratio));
      }

      bar.style.transform = `scale3d(${ratio.toFixed(4)}, 1, 1)`;
      const pct = Math.round(ratio * 100);
      if (pct !== lastPct) {
        lastPct = pct;
        track.setAttribute('aria-valuenow', String(pct));
      }
    };

    const scheduleUpdate = () => {
      if (rafId !== null) return;
      rafId = window.requestAnimationFrame(updateProgress);
    };

    const handleResizeOrLayout = () => {
      measureMaxScroll();
      scheduleUpdate();
    };

    measureMaxScroll();
    updateProgress();

    window.addEventListener('scroll', scheduleUpdate, { passive: true });
    window.addEventListener('resize', handleResizeOrLayout, { passive: true });

    const resizeObserver =
      typeof ResizeObserver !== 'undefined'
        ? new ResizeObserver(handleResizeOrLayout)
        : null;

    if (resizeObserver && document.body) {
      resizeObserver.observe(document.body);
    }

    return () => {
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
      }
      window.removeEventListener('scroll', scheduleUpdate);
      window.removeEventListener('resize', handleResizeOrLayout);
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
        className="h-full w-full origin-left bg-gradient-to-r from-[#A99A89] via-[#B89B68] to-[#D8C9B5] will-change-transform"
      />
    </div>
  );
};
