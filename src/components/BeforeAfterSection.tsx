import React, { useCallback, useRef, useState } from 'react';
import { MoveHorizontal, ArrowRight } from 'lucide-react';
import {
  BEFORE_AFTER_PROJECTS,
  BeforeAfterProject,
} from '../data/studioData';
import { useLanguage } from '../i18n/LanguageContext';
import { BareShellVisual, ResilientMedia } from './VisualAssetCard';
import { ScrollReveal } from './ScrollReveal';

export const BeforeAfterSection: React.FC = () => {
  const { t } = useLanguage();
  const [activeProject, setActiveProject] = useState<BeforeAfterProject>(
    BEFORE_AFTER_PROJECTS[0]
  );
  const [sliderPos, setSliderPos] = useState<number>(50);
  const [isDragging, setIsDragging] = useState<boolean>(false);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const clipLayerRef = useRef<HTMLDivElement | null>(null);
  const dividerLineRef = useRef<HTMLDivElement | null>(null);
  const readoutValueRef = useRef<HTMLSpanElement | null>(null);
  const dragRectRef = useRef<{ left: number; width: number } | null>(null);
  const dragPosRef = useRef<number>(50);
  const pendingClientXRef = useRef<number | null>(null);
  const dragRafRef = useRef<number | null>(null);

  const applySliderDom = useCallback((pct: number) => {
    dragPosRef.current = pct;
    if (clipLayerRef.current) {
      clipLayerRef.current.style.clipPath = `inset(0 ${100 - pct}% 0 0)`;
    }
    if (dividerLineRef.current) {
      dividerLineRef.current.style.left = `${pct}%`;
    }
    if (readoutValueRef.current) {
      readoutValueRef.current.textContent = String(Math.round(pct));
    }
  }, []);

  const flushDragFrame = useCallback(() => {
    dragRafRef.current = null;
    const clientX = pendingClientXRef.current;
    if (clientX === null) return;
    const rect =
      dragRectRef.current ?? containerRef.current?.getBoundingClientRect();
    if (!rect || rect.width <= 0) return;
    const rawPct = ((clientX - rect.left) / rect.width) * 100;
    const clamped = Math.max(4, Math.min(96, rawPct));
    applySliderDom(clamped);
  }, [applySliderDom]);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    const rect = containerRef.current?.getBoundingClientRect();
    if (rect && rect.width > 0) {
      dragRectRef.current = { left: rect.left, width: rect.width };
      const rawPct = ((e.clientX - rect.left) / rect.width) * 100;
      applySliderDom(Math.max(4, Math.min(96, rawPct)));
    }
    setIsDragging(true);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging) return;
    pendingClientXRef.current = e.clientX;
    if (dragRafRef.current === null) {
      dragRafRef.current = window.requestAnimationFrame(flushDragFrame);
    }
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (isDragging) {
      if (dragRafRef.current !== null) {
        window.cancelAnimationFrame(dragRafRef.current);
        flushDragFrame();
      }
      try {
        e.currentTarget.releasePointerCapture(e.pointerId);
      } catch {
        // Ignore if pointer capture already released
      }
      dragRectRef.current = null;
      pendingClientXRef.current = null;
      setSliderPos(dragPosRef.current);
      setIsDragging(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      setSliderPos((p) => {
        const next = Math.max(4, p - 4);
        dragPosRef.current = next;
        return next;
      });
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      setSliderPos((p) => {
        const next = Math.min(96, p + 4);
        dragPosRef.current = next;
        return next;
      });
    }
  };

  const selectTransformation = (proj: BeforeAfterProject) => {
    setActiveProject(proj);
    dragPosRef.current = 50;
    setSliderPos(50);
    containerRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  };

  const isPortrait = activeProject.aspectRatio === '4/5';
  const activeLoc = t.beforeAfter.projects[activeProject.id];
  const activeTitle = activeLoc?.title ?? activeProject.title;
  const activeSpaceType = activeLoc?.spaceType ?? activeProject.spaceType;
  const activeBeforeLabel = activeLoc?.beforeLabel ?? activeProject.beforeLabel;
  const activeAfterLabel = activeLoc?.afterLabel ?? activeProject.afterLabel;

  return (
    <section
      id="before-after"
      className="py-20 sm:py-28 bg-[#20201E] text-[#F5F0E8] overflow-x-clip"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <ScrollReveal
          variant="fade-up"
          duration={0.65}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12"
        >
          <div className="max-w-2xl">
            <p className="text-xs tracking-[0.22em] uppercase text-[#B89B68] font-semibold mb-3">
              {t.beforeAfter.eyebrow}
            </p>
            <h2 className="font-serif text-[clamp(2.1rem,3.8vw,3.45rem)] leading-[1.08] tracking-tight font-medium text-[#FFFFFF] mb-3">
              {t.beforeAfter.title}
            </h2>
            <p className="text-base sm:text-lg text-[#D8C9B5] leading-relaxed">
              {t.beforeAfter.subtitle}
            </p>
          </div>
          <p className="text-xs sm:text-sm text-[#A99A89] max-w-md leading-relaxed">
            {t.beforeAfter.helperText}
          </p>
        </ScrollReveal>

        {/* Main Interactive Comparison Viewport */}
        <ScrollReveal variant="zoom-in" duration={0.75} className="mb-12">
          <div
            className={`mx-auto ${
              isPortrait ? 'max-w-[500px]' : 'max-w-5xl'
            }`}
          >
            {/* Labels bar cleanly ABOVE the image so embedded logos/text inside images are never covered */}
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3 text-[11px] font-mono tracking-wider uppercase">
              <span className="px-2.5 py-1 rounded bg-[#2A2926] border border-white/15 text-[#F5F0E8] max-w-full leading-snug break-words">
                ← {activeBeforeLabel}
              </span>
              <span className="px-2.5 py-1 rounded bg-[#2A2926] border border-[#B89B68]/50 text-[#D8C9B5] max-w-full leading-snug break-words">
                {activeAfterLabel} →
              </span>
            </div>

            <div
              ref={containerRef}
              role="slider"
              tabIndex={0}
              aria-label={activeTitle}
              aria-valuemin={4}
              aria-valuemax={96}
              aria-valuenow={Math.round(sliderPos)}
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerUp}
              onPointerCancel={handlePointerUp}
              onKeyDown={handleKeyDown}
              className={`relative w-full rounded-xl overflow-hidden border border-[#B89B68]/50 select-none touch-none cursor-ew-resize bg-[#161614] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B89B68] ${
                isPortrait ? 'aspect-[4/5] max-h-[72dvh] mx-auto' : 'aspect-[16/9]'
              }`}
            >
              {/* RIGHT / FULL BASE LAYER: AFTER */}
              <div className="absolute inset-0 w-full h-full">
                <ResilientMedia
                  src={activeProject.afterImage}
                  alt={activeProject.afterImageAlt}
                  title={activeTitle}
                  loading="eager"
                  fit="contain"
                  className="w-full h-full pointer-events-none"
                />
              </div>

              {/* LEFT / CLIPPED LAYER: BEFORE */}
              <div
                ref={clipLayerRef}
                className={`absolute inset-0 w-full h-full bg-[#161614] ${
                  isDragging ? 'will-change-[clip-path]' : ''
                }`}
                style={{
                  clipPath: `inset(0 ${100 - sliderPos}% 0 0)`,
                }}
              >
                {activeProject.beforeImage ? (
                  <ResilientMedia
                    src={activeProject.beforeImage}
                    alt={activeProject.beforeImageAlt || 'Before site condition'}
                    title={activeTitle}
                    loading="eager"
                    fit="contain"
                    className="w-full h-full pointer-events-none"
                  />
                ) : (
                  <BareShellVisual
                    variant={activeProject.beforeVariant || 'living-shell'}
                  />
                )}
              </div>

              {/* Draggable Vertical Divider & Handle */}
              <div
                ref={dividerLineRef}
                className="pointer-events-none absolute inset-y-0 z-30 w-[2px] bg-[#B89B68] shadow-[0_0_16px_rgba(0,0,0,0.65)]"
                style={{ left: `${sliderPos}%`, transform: 'translateX(-50%)' }}
              >
                <div
                  className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-[#20201E] border-2 border-[#B89B68] text-[#F5F0E8] flex items-center justify-center shadow-xl transition-transform duration-150 ${
                    isDragging ? 'scale-110 bg-[#B89B68] text-[#20201E]' : ''
                  }`}
                >
                  <MoveHorizontal className="w-5 h-5" />
                </div>
              </div>
            </div>

            {/* Active Caption Bar cleanly BELOW the image frame */}
            <div className="mt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2 px-1">
              <div>
                <p className="text-xs text-[#B89B68] font-medium">
                  {activeSpaceType}
                </p>
                <h3 className="font-serif text-xl sm:text-2xl text-[#FFFFFF]">
                  {activeTitle}
                </h3>
              </div>
              <span className="text-xs font-mono text-[#D8C9B5] tabular-nums">
                {t.beforeAfter.splitInstruction} ·{' '}
                <span ref={readoutValueRef}>{Math.round(sliderPos)}</span>
                {t.beforeAfter.splitSuffix}
              </span>
            </div>
          </div>
        </ScrollReveal>

        {/* Transformation Projects Selector Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5 items-stretch">
          {BEFORE_AFTER_PROJECTS.map((proj, idx) => {
            const isActive = proj.id === activeProject.id;
            const loc = t.beforeAfter.projects[proj.id];
            const cardTitle = loc?.title ?? proj.title;
            const cardSpaceType = loc?.spaceType ?? proj.spaceType;
            const cardDesc = loc?.description ?? proj.description;

            return (
              <ScrollReveal
                key={proj.id}
                variant="fade-up"
                duration={0.6}
                delay={idx * 85}
                className="h-full"
              >
                <div
                  className={`h-full rounded-xl border p-4 sm:p-5 flex flex-col justify-between card-lift-glow-dark ${
                    isActive
                      ? 'bg-[#2B2A27] border-[#B89B68]'
                      : 'bg-[#262522] border-white/10'
                  }`}
                >
                  <div>
                    <div
                      className={`relative rounded-lg overflow-hidden mb-4 border border-white/10 bg-[#181816] ${
                        proj.aspectRatio === '4/5' ? 'aspect-[4/5]' : 'aspect-[16/9]'
                      }`}
                    >
                      <ResilientMedia
                        src={proj.afterImage}
                        alt={proj.afterImageAlt}
                        fit="contain"
                        className="w-full h-full"
                      />
                    </div>
                    <p className="text-[11px] font-mono uppercase tracking-wider text-[#B89B68] mb-1">
                      {cardSpaceType}
                    </p>
                    <h4 className="font-serif text-lg font-medium text-[#FFFFFF] mb-2">
                      {cardTitle}
                    </h4>
                    <p className="text-xs text-[#D8C9B5]/80 leading-relaxed mb-4">
                      {cardDesc}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => selectTransformation(proj)}
                    className={`w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-md text-xs font-semibold uppercase tracking-wider transition-colors whitespace-normal text-center leading-snug cursor-pointer ${
                      isActive
                        ? 'bg-[#B89B68] text-[#20201E]'
                        : 'bg-white/8 text-[#F5F0E8] hover:bg-[#B89B68] hover:text-[#20201E]'
                    }`}
                  >
                    <span>
                      {isActive
                        ? t.beforeAfter.currentlyComparingBtn
                        : t.beforeAfter.viewTransformationBtn}
                    </span>
                    <ArrowRight className="w-3.5 h-3.5 shrink-0" />
                  </button>
                </div>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
};
