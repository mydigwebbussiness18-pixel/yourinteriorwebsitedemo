import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, ChevronLeft, ChevronRight, ArrowRight } from 'lucide-react';
import { PortfolioProject } from '../data/studioData';
import { useLanguage } from '../i18n/LanguageContext';
import { ResilientMedia } from './VisualAssetCard';

interface LightboxModalProps {
  project: PortfolioProject | null;
  initialGalleryIndex?: number;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
  onInquire: (projectId: string) => void;
}

export const LightboxModal: React.FC<LightboxModalProps> = ({
  project,
  initialGalleryIndex = 0,
  onClose,
  onPrev,
  onNext,
  onInquire,
}) => {
  const { t } = useLanguage();
  const [activeGalleryIdx, setActiveGalleryIdx] = useState(initialGalleryIndex);

  useEffect(() => {
    setActiveGalleryIdx(initialGalleryIndex);
  }, [project, initialGalleryIndex]);

  useEffect(() => {
    if (!project) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') onPrev();
      if (e.key === 'ArrowRight') onNext();
    };
    window.addEventListener('keydown', handleKey);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKey);
    };
  }, [project, onClose, onPrev, onNext]);

  const gallery =
    project?.galleryImages && project.galleryImages.length > 0
      ? project.galleryImages
      : project?.image
        ? [
            {
              src: project.image,
              alt: project.imageAlt,
              hasTextOverlay: project.hasTextOverlay,
            },
          ]
        : [];

  const safeGalleryIdx =
    activeGalleryIdx >= 0 && activeGalleryIdx < gallery.length
      ? activeGalleryIdx
      : 0;
  const activeImage = gallery[safeGalleryIdx] || gallery[0];

  const handleEnquireClick = () => {
    if (!project) return;
    onInquire(project.id);
    onClose();
    window.setTimeout(() => {
      document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });
    }, 80);
  };

  const portfolioLoc = project ? t.portfolio.projects[project.id] : undefined;
  const vizLoc = project ? t.visualization.concepts[project.id] : undefined;

  const displayTitle = vizLoc?.title ?? portfolioLoc?.title ?? project?.title ?? '';
  const displayCategory =
    vizLoc?.category ??
    portfolioLoc?.primaryCategoryLabel ??
    (project ? t.portfolio.categories[project.primaryCategory] : '');
  const displayStatus =
    portfolioLoc?.statusLabel ?? project?.statusLabel ?? '';
  const displaySummary =
    vizLoc?.conceptNote ?? portfolioLoc?.summary ?? project?.summary ?? '';
  const displayConcept =
    portfolioLoc?.designConcept ?? project?.designConcept ?? '';
  const displayMaterials =
    portfolioLoc?.materials ?? project?.materials ?? [];

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={displayTitle}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-[90] bg-[#20201E]/95 flex items-center justify-center p-2.5 sm:p-5 lg:p-8"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-6xl h-[92dvh] max-h-[92dvh] lg:h-[min(88dvh,780px)] lg:max-h-[88dvh] bg-[#20201E] border border-white/15 rounded-xl overflow-hidden flex flex-col lg:grid lg:grid-cols-12 lg:grid-rows-[minmax(0,1fr)] shadow-2xl"
          >
            {/* Mobile & Tablet Top Header Bar */}
            <div className="lg:hidden shrink-0 flex items-center justify-between gap-3 px-4 py-3 bg-[#1A1A18] border-b border-white/10">
              <div className="min-w-0">
                <p className="text-[11px] uppercase tracking-wider text-[#B89B68] font-medium truncate">
                  {displayCategory} · {displayStatus}
                </p>
                <p className="font-serif text-base font-medium text-white truncate">
                  {displayTitle}
                </p>
              </div>
              <button
                type="button"
                aria-label={t.lightbox.closeAria}
                onClick={onClose}
                className="w-10 h-10 rounded-md bg-[#2D2C29] border border-white/15 text-[#FFFFFF] hover:bg-[#B89B68] hover:text-[#20201E] flex items-center justify-center transition-colors shrink-0 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Responsive Split Content */}
            <div className="flex-1 min-h-0 overflow-y-auto overscroll-contain lg:overflow-visible lg:col-span-12 lg:grid lg:grid-cols-12 lg:grid-rows-[minmax(0,1fr)] lg:h-full">
              {/* Media Column (8/12 on desktop) */}
              <div className="lg:col-span-8 min-w-0 lg:h-full lg:min-h-0 flex flex-col bg-[#141412]">
                <div className="w-full h-[42dvh] sm:h-[48dvh] lg:h-auto lg:flex-1 lg:min-h-0 p-3 sm:p-5 flex items-center justify-center overflow-hidden">
                  <ResilientMedia
                    src={activeImage?.src}
                    alt={activeImage?.alt || project.imageAlt}
                    title={displayTitle}
                    blueprintVariant={project.blueprintVariant}
                    fit="contain"
                    className="w-full h-full max-w-full max-h-full"
                  />
                </div>

                {/* Controls & Thumbnails Bar OUTSIDE the image frame */}
                <div className="shrink-0 px-3 sm:px-4 py-2.5 border-t border-white/10 bg-[#1A1A18] flex flex-wrap items-center justify-between gap-2.5">
                  {gallery.length > 1 ? (
                    <div className="flex items-center gap-2 overflow-x-auto py-0.5 max-w-full">
                      {gallery.map((item, idx) => (
                        <button
                          key={item.src}
                          type="button"
                          aria-label={item.alt}
                          onClick={() => setActiveGalleryIdx(idx)}
                          className={`w-11 h-14 sm:w-12 sm:h-14 rounded overflow-hidden border transition-all shrink-0 cursor-pointer bg-[#20201E] ${
                            idx === safeGalleryIdx
                              ? 'border-[#B89B68] opacity-100 ring-1 ring-[#B89B68]'
                              : 'border-white/15 opacity-55 hover:opacity-90'
                          }`}
                        >
                          <img
                            src={item.src}
                            alt={item.alt}
                            loading="lazy"
                            decoding="async"
                            referrerPolicy="no-referrer"
                            className="w-full h-full object-contain"
                          />
                        </button>
                      ))}
                    </div>
                  ) : (
                    <span className="text-[11px] font-mono text-[#A99A89]">
                      {t.lightbox.uncroppedNote}
                    </span>
                  )}

                  {/* Previous / Next Project Buttons */}
                  <div className="flex items-center gap-2 ml-auto shrink-0">
                    <button
                      type="button"
                      aria-label={t.lightbox.prevBtn}
                      onClick={onPrev}
                      className="inline-flex items-center gap-1 h-9 px-3 rounded-md bg-[#282724] border border-white/15 text-xs font-medium text-[#FFFFFF] hover:bg-[#B89B68] hover:text-[#20201E] transition-colors cursor-pointer"
                    >
                      <ChevronLeft className="w-4 h-4" />
                      <span className="hidden sm:inline">{t.lightbox.prevBtn}</span>
                    </button>
                    <button
                      type="button"
                      aria-label={t.lightbox.nextBtn}
                      onClick={onNext}
                      className="inline-flex items-center gap-1 h-9 px-3 rounded-md bg-[#282724] border border-white/15 text-xs font-medium text-[#FFFFFF] hover:bg-[#B89B68] hover:text-[#20201E] transition-colors cursor-pointer"
                    >
                      <span className="hidden sm:inline">{t.lightbox.nextBtn}</span>
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>

              {/* Right Details Column (4/12 on desktop) */}
              <div className="lg:col-span-4 min-w-0 lg:h-full lg:min-h-0 flex flex-col bg-[#20201E] border-t lg:border-t-0 lg:border-l border-white/10 text-[#F5F0E8]">
                <div className="hidden lg:flex shrink-0 items-center justify-between gap-3 px-6 pt-5 pb-3 border-b border-white/10">
                  <div className="flex flex-wrap items-center gap-1.5 text-xs text-[#B89B68] min-w-0">
                    <span>{displayCategory}</span>
                    <span aria-hidden="true">·</span>
                    <span className="truncate">{displayStatus}</span>
                  </div>
                  <button
                    type="button"
                    aria-label={t.lightbox.closeAria}
                    onClick={onClose}
                    className="w-9 h-9 rounded-md bg-[#2D2C29] border border-white/15 text-[#FFFFFF] hover:bg-[#B89B68] hover:text-[#20201E] flex items-center justify-center transition-colors shrink-0 cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                {/* Scrollable Architectural Specs */}
                <div className="p-5 sm:p-6 lg:flex-1 lg:min-h-0 lg:overflow-y-auto space-y-5">
                  <div>
                    <div className="lg:hidden flex flex-wrap items-center gap-2 text-xs text-[#B89B68] mb-2">
                      <span>{displayCategory}</span>
                      <span aria-hidden="true">·</span>
                      <span>{displayStatus}</span>
                    </div>

                    <h3 className="font-serif text-2xl sm:text-[1.7rem] font-medium text-white leading-tight mb-3">
                      {displayTitle}
                    </h3>

                    <p className="text-sm text-[#F5F0E8]/85 leading-relaxed">
                      {displaySummary}
                    </p>
                  </div>

                  <div className="py-4 border-y border-white/10">
                    <p className="text-xs uppercase tracking-wider text-[#B89B68] mb-1.5 font-semibold">
                      {t.lightbox.designConceptHeading}
                    </p>
                    <p className="text-xs sm:text-sm text-[#D8C9B5]/90 leading-relaxed">
                      {displayConcept}
                    </p>
                  </div>

                  <div>
                    <p className="text-xs uppercase tracking-wider text-[#B89B68] mb-2 font-semibold">
                      {t.lightbox.materialsHeading}
                    </p>
                    <p className="text-sm text-[#F5F0E8]/85 leading-relaxed">
                      {displayMaterials.join(' · ')}
                    </p>
                  </div>
                </div>

                {/* Desktop Pinned Action Button */}
                <div className="hidden lg:block shrink-0 px-6 py-4 border-t border-white/10 bg-[#20201E]">
                  <button
                    type="button"
                    onClick={handleEnquireClick}
                    className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 bg-[#B89B68] hover:bg-[#D8C9B5] text-[#20201E] text-xs font-semibold tracking-wider uppercase rounded-md transition-colors cursor-pointer whitespace-normal sm:whitespace-nowrap text-center leading-snug"
                  >
                    <span>{t.lightbox.enquireCta}</span>
                    <ArrowRight className="w-4 h-4 shrink-0" />
                  </button>
                </div>
              </div>
            </div>

            {/* Mobile & Tablet Pinned Bottom Action Bar */}
            <div className="lg:hidden shrink-0 px-4 py-3 border-t border-white/10 bg-[#1A1A18]">
              <button
                type="button"
                onClick={handleEnquireClick}
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-3.5 bg-[#B89B68] hover:bg-[#D8C9B5] text-[#20201E] text-xs font-semibold tracking-wider uppercase rounded-md transition-colors cursor-pointer whitespace-normal sm:whitespace-nowrap text-center leading-snug"
              >
                <span>{t.lightbox.enquireCta}</span>
                <ArrowRight className="w-4 h-4 shrink-0" />
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
