import React, { useEffect, useRef, useState } from 'react';

export type DividerVariant =
  | 'hairline-datum'
  | 'editorial-emblem'
  | 'geometric-grid'
  | 'dual-axis'
  | 'tone-step';

export type SurfaceTone = 'ivory' | 'white' | 'charcoal';

interface ArchitecturalDividerProps {
  variant: DividerVariant;
  topTone: SurfaceTone;
  bottomTone: SurfaceTone;
  flipStep?: boolean;
}

const TONE_BG: Record<SurfaceTone, string> = {
  ivory: 'bg-[#F5F0E8]',
  white: 'bg-[#FFFFFF]',
  charcoal: 'bg-[#20201E]',
};

type DividerRevealCallback = () => void;

const dividerCallbackMap = new WeakMap<Element, DividerRevealCallback>();
let sharedDividerObserver: IntersectionObserver | null = null;

function getSharedDividerObserver(): IntersectionObserver {
  if (!sharedDividerObserver) {
    sharedDividerObserver = new IntersectionObserver(
      (entries, obs) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const cb = dividerCallbackMap.get(entry.target);
            if (cb) {
              cb();
              dividerCallbackMap.delete(entry.target);
            }
            obs.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.15, rootMargin: '0px 0px -20px 0px' }
    );
  }
  return sharedDividerObserver;
}

export const ArchitecturalDivider: React.FC<ArchitecturalDividerProps> = ({
  variant,
  topTone,
  bottomTone,
  flipStep = false,
}) => {
  const ref = useRef<HTMLDivElement | null>(null);
  const [revealed, setRevealed] = useState<boolean>(() => {
    if (typeof window === 'undefined') return true;
    return (
      window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
      typeof IntersectionObserver === 'undefined'
    );
  });

  useEffect(() => {
    if (revealed) return;
    const el = ref.current;
    if (!el) return;

    const observer = getSharedDividerObserver();
    dividerCallbackMap.set(el, () => setRevealed(true));
    observer.observe(el);

    return () => {
      dividerCallbackMap.delete(el);
      observer.unobserve(el);
    };
  }, [revealed]);

  const isDarkBoundary = topTone === 'charcoal' || bottomTone === 'charcoal';
  const sameTone = topTone === bottomTone;

  const lineClass = isDarkBoundary
    ? 'bg-[#B89B68]/45'
    : 'bg-[#D8C9B5]';

  const subtleLineClass = isDarkBoundary
    ? 'bg-white/15'
    : 'bg-[#A99A89]/45';

  return (
    <div
      ref={ref}
      aria-hidden="true"
      data-revealed={revealed ? 'true' : 'false'}
      className="arch-divider relative w-full overflow-x-clip select-none pointer-events-none"
    >
      {/* Top & Bottom split halves create an ultra-crisp, zero-gap surface transition */}
      <div className="relative w-full">
        <div className={`h-3 sm:h-4 w-full ${TONE_BG[topTone]}`} />
        <div className={`h-3 sm:h-4 w-full ${TONE_BG[bottomTone]}`} />

        {/* Architectural Seam Content */}
        <div className="absolute inset-0 flex items-center justify-center px-4 sm:px-6 lg:px-8">
          <div className="w-full max-w-7xl mx-auto relative flex items-center justify-center">
            {variant === 'hairline-datum' && (
              <div className="w-full flex items-center justify-center">
                <span
                  className={`arch-divider-accent h-2 w-px shrink-0 ${
                    isDarkBoundary ? 'bg-[#B89B68]/50' : 'bg-[#A99A89]/60'
                  }`}
                />
                <div
                  className={`arch-divider-line h-px flex-1 ${lineClass}`}
                  style={{ transformOrigin: 'right center' }}
                />
                <div className="arch-divider-accent flex items-center gap-2 px-3 sm:px-4 shrink-0">
                  <span className="w-1 h-1 bg-[#B89B68]/75" />
                  <span className="w-10 sm:w-16 h-px bg-[#B89B68]" />
                  <span className="w-1 h-1 bg-[#B89B68]/75" />
                </div>
                <div
                  className={`arch-divider-line h-px flex-1 ${lineClass}`}
                  style={{ transformOrigin: 'left center' }}
                />
                <span
                  className={`arch-divider-accent h-2 w-px shrink-0 ${
                    isDarkBoundary ? 'bg-[#B89B68]/50' : 'bg-[#A99A89]/60'
                  }`}
                />
              </div>
            )}

            {variant === 'editorial-emblem' && (
              <div className="w-full flex items-center justify-center">
                <div
                  className={`arch-divider-line h-px flex-1 ${
                    sameTone ? 'bg-[#D8C9B5]' : lineClass
                  }`}
                  style={{ transformOrigin: 'right center' }}
                />
                <div className="arch-divider-accent flex items-center gap-2.5 px-4 shrink-0">
                  <span className="w-3 h-px bg-[#B89B68]/70" />
                  <span className="w-2 h-2 rotate-45 border border-[#B89B68] bg-transparent" />
                  <span className="w-3 h-px bg-[#B89B68]/70" />
                </div>
                <div
                  className={`arch-divider-line h-px flex-1 ${
                    sameTone ? 'bg-[#D8C9B5]' : lineClass
                  }`}
                  style={{ transformOrigin: 'left center' }}
                />
              </div>
            )}

            {variant === 'geometric-grid' && (
              <div className="w-full flex items-center justify-center">
                <div
                  className={`arch-divider-line h-px flex-1 ${lineClass}`}
                  style={{ transformOrigin: 'right center' }}
                />
                <div className="arch-divider-accent relative mx-2 sm:mx-3 w-20 sm:w-28 h-3 border-x border-[#B89B68]/55 flex items-center justify-center shrink-0">
                  <span className="w-full h-px bg-[#B89B68]/45" />
                  <span className="absolute w-1.5 h-1.5 border border-[#B89B68] bg-[#F5F0E8]" />
                </div>
                <div
                  className={`arch-divider-line h-px flex-1 ${lineClass}`}
                  style={{ transformOrigin: 'left center' }}
                />
              </div>
            )}

            {variant === 'dual-axis' && (
              <div className="w-full flex flex-col gap-[5px]">
                <div className="w-full flex items-center">
                  <div
                    className={`arch-divider-line h-px w-[78%] sm:w-[84%] ${lineClass}`}
                    style={{ transformOrigin: 'left center' }}
                  />
                  <span className="arch-divider-accent w-1.5 h-1.5 border-r border-t border-[#B89B68]/70 shrink-0" />
                </div>
                <div className="w-full flex items-center justify-end">
                  <span className="arch-divider-accent w-1.5 h-1.5 border-l border-b border-[#B89B68]/70 shrink-0" />
                  <div
                    className={`arch-divider-line h-px w-[64%] sm:w-[70%] ${subtleLineClass}`}
                    style={{ transformOrigin: 'right center' }}
                  />
                </div>
              </div>
            )}

            {variant === 'tone-step' && (
              <div className="w-full relative flex items-center">
                {/* Base continuous architectural datum line */}
                <div
                  className={`arch-divider-line w-full h-px ${
                    isDarkBoundary ? 'bg-[#B89B68]/35' : lineClass
                  }`}
                  style={{ transformOrigin: 'center center' }}
                />
                {/* Asymmetric architectural plinth step accent */}
                <div
                  className={`arch-divider-accent absolute top-1/2 -translate-y-1/2 flex items-center gap-2 px-3 py-1 border ${
                    bottomTone === 'charcoal'
                      ? 'bg-[#20201E] border-[#B89B68]/55'
                      : bottomTone === 'white'
                        ? 'bg-[#FFFFFF] border-[#B89B68]/50'
                        : 'bg-[#F5F0E8] border-[#B89B68]/50'
                  } ${
                    flipStep
                      ? 'right-6 sm:right-14'
                      : 'left-6 sm:left-14'
                  }`}
                >
                  <span className="w-4 sm:w-7 h-px bg-[#B89B68]" />
                  <span className="w-1.5 h-1.5 rotate-45 border border-[#B89B68]" />
                  <span className="w-2 h-px bg-[#A99A89]" />
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
