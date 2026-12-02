import React, { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Maximize2 } from 'lucide-react';
import {
  PORTFOLIO_CATEGORIES,
  PORTFOLIO_PROJECTS,
  PortfolioCategory,
  PortfolioProject,
  STUDIO_ASSETS,
} from '../data/studioData';
import { useLanguage } from '../i18n/LanguageContext';
import { ResilientMedia } from './VisualAssetCard';
import { ScrollReveal } from './ScrollReveal';

interface PortfolioSectionProps {
  onOpenProject: (project: PortfolioProject, galleryIndex?: number) => void;
}

const SAMPAD_MONOGRAPH_SLIDES = [
  {
    src: STUDIO_ASSETS.sampadSlide1,
    alt: '01/05 – Project Sampad Primero: A Bedroom of Quiet Luxury',
  },
  {
    src: STUDIO_ASSETS.sampadSlide2,
    alt: '02/05 – Project Sampad Primero: The Design',
  },
  {
    src: STUDIO_ASSETS.sampadSlide3,
    alt: '03/05 – Project Sampad Primero: The Wardrobe',
  },
  {
    src: STUDIO_ASSETS.sampadSlide4,
    alt: '04/05 – Project Sampad Primero: The Details',
  },
  {
    src: STUDIO_ASSETS.sampadSlide5,
    alt: '05/05 – Project Sampad Primero: The Complete Space',
  },
];

export const PortfolioSection: React.FC<PortfolioSectionProps> = ({
  onOpenProject,
}) => {
  const { t } = useLanguage();
  const [activeFilter, setActiveFilter] =
    useState<PortfolioCategory>('All Projects');

  const filteredProjects = useMemo(() => {
    if (activeFilter === 'All Projects') return PORTFOLIO_PROJECTS;
    return PORTFOLIO_PROJECTS.filter((project) =>
      project.categories.includes(activeFilter)
    );
  }, [activeFilter]);

  const getAspectClass = (ratio?: PortfolioProject['aspectRatio']) => {
    if (ratio === '4/5') return 'aspect-[4/5]';
    if (ratio === '3/4') return 'aspect-[3/4]';
    if (ratio === '16/9') return 'aspect-[16/9]';
    return 'aspect-[4/3]';
  };

  const sampadProject = PORTFOLIO_PROJECTS[0];

  return (
    <section
      id="projects"
      className="py-16 sm:py-24 lg:py-28 bg-[#F5F0E8] text-[#20201E] overflow-x-clip"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header + Filter Controls */}
        <ScrollReveal
          variant="fade-up"
          duration={0.65}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 lg:gap-8 mb-10 sm:mb-12"
        >
          <div className="max-w-2xl">
            <p className="text-xs tracking-[0.2em] uppercase text-[#B89B68] font-semibold mb-3">
              {t.portfolio.eyebrow}
            </p>
            <h2 className="font-serif text-[clamp(2rem,3.6vw,3.35rem)] leading-[1.1] tracking-tight font-medium text-[#20201E] mb-3">
              {t.portfolio.title}
            </h2>
            <p className="text-sm text-[#20201E]/75 leading-relaxed">
              {t.portfolio.subtitle}
            </p>
          </div>

          {/* Interactive Category Filter Segmented Bar */}
          <div
            role="tablist"
            aria-label={t.portfolio.filterTablistAria}
            className="flex items-center gap-1.5 flex-wrap p-1.5 bg-[#FFFFFF] border border-[#D8C9B5] rounded-lg w-full lg:w-auto"
          >
            {PORTFOLIO_CATEGORIES.map((category) => {
              const isActive = activeFilter === category;
              return (
                <button
                  key={category}
                  role="tab"
                  aria-selected={isActive}
                  type="button"
                  onClick={() => setActiveFilter(category)}
                  className={`px-3 sm:px-3.5 py-2 text-xs font-medium rounded-md transition-colors duration-200 whitespace-normal sm:whitespace-nowrap text-center shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B89B68] ${
                    isActive
                      ? 'bg-[#20201E] text-[#FFFFFF] shadow-sm'
                      : 'text-[#20201E]/75 hover:text-[#20201E] hover:bg-[#F5F0E8]'
                  }`}
                >
                  {t.portfolio.categories[category]}
                </button>
              );
            })}
          </div>
        </ScrollReveal>

        {/* Dedicated Featured 5-Slide Series: Project Sampad Primero */}
        {(activeFilter === 'All Projects' ||
          activeFilter === 'Bedroom' ||
          activeFilter === 'Residential') && (
          <ScrollReveal variant="zoom-in" duration={0.7} className="mb-12 sm:mb-14 min-w-0 max-w-full">
            <div className="bg-[#FFFFFF] border border-[#D8C9B5] rounded-xl p-4 sm:p-7 lg:p-8 min-w-0 max-w-full overflow-hidden">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-5 sm:mb-6">
                <div className="min-w-0">
                  <p className="text-xs tracking-[0.18em] uppercase text-[#B89B68] font-semibold mb-1">
                    {t.portfolio.featuredEyebrow}
                  </p>
                  <h3 className="font-serif text-xl sm:text-2xl lg:text-3xl font-medium text-[#20201E]">
                    {t.portfolio.featuredTitle}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => onOpenProject(sampadProject, 0)}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-[#20201E] hover:bg-[#B89B68] text-[#FFFFFF] hover:text-[#20201E] text-xs font-semibold uppercase tracking-wider rounded-md transition-colors whitespace-normal sm:whitespace-nowrap text-center shrink-0 cursor-pointer"
                >
                  <Maximize2 className="w-3.5 h-3.5 shrink-0" />
                  <span>{t.portfolio.openMonographCta}</span>
                </button>
              </div>

              {/* Mobile horizontal snap-strip (keeps full text crisp & legible), Tablet 3-col, Desktop 5-col */}
              <div className="w-full max-w-full flex overflow-x-auto snap-x snap-mandatory gap-3 pb-2 sm:pb-0 sm:grid sm:grid-cols-3 lg:grid-cols-5 sm:gap-4 sm:overflow-visible">
                {SAMPAD_MONOGRAPH_SLIDES.map((slide, idx) => (
                  <button
                    key={slide.src}
                    type="button"
                    onClick={() => onOpenProject(sampadProject, idx)}
                    aria-label={slide.alt}
                    className="group relative aspect-[4/5] w-[72vw] max-w-[260px] sm:w-full sm:max-w-none shrink-0 snap-center rounded-lg overflow-hidden bg-[#F5F0E8] border border-[#D8C9B5] cursor-pointer card-lift-glow focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B89B68]"
                  >
                    <ResilientMedia
                      src={slide.src}
                      alt={slide.alt}
                      fit="contain"
                      className="w-full h-full"
                    />
                  </button>
                ))}
              </div>
              <p className="sm:hidden mt-2 text-[11px] text-[#A99A89] text-center">
                {t.portfolio.mobileSwipeHint}
              </p>
            </div>
          </ScrollReveal>
        )}

        {/* Balanced 2-Column Editorial Portfolio Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-7 items-start"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, idx) => {
              const loc = t.portfolio.projects[project.id];
              const title = loc?.title ?? project.title;
              const categoryLabel =
                loc?.primaryCategoryLabel ?? project.primaryCategory;
              const statusLabel = loc?.statusLabel ?? project.statusLabel;

              return (
                <motion.div
                  layout
                  key={project.id}
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.97 }}
                  transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                >
                  <ScrollReveal variant="fade-up" duration={0.6} delay={(idx % 2) * 90}>
                    <button
                      type="button"
                      onClick={() => onOpenProject(project, 0)}
                      className="group w-full text-left rounded-xl overflow-hidden bg-[#FFFFFF] border border-[#D8C9B5] flex flex-col cursor-pointer card-lift-glow focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B89B68]"
                    >
                      {/* Exact aspect ratio frame with object-contain for text-overlay assets */}
                      <div
                        className={`relative w-full overflow-hidden bg-[#20201E] ${getAspectClass(
                          project.aspectRatio
                        )}`}
                      >
                        <ResilientMedia
                          src={project.image}
                          alt={project.imageAlt}
                          title={title}
                          blueprintVariant={project.blueprintVariant}
                          fit={project.hasTextOverlay ? 'contain' : 'cover'}
                          className="w-full h-full"
                        />
                      </div>

                      {/* Clean Metadata Card Footer */}
                      <div className="p-4 sm:p-6 flex items-start justify-between gap-4 border-t border-[#D8C9B5]">
                        <div className="min-w-0">
                          <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#B89B68] font-medium mb-1">
                            <span>{categoryLabel}</span>
                            <span aria-hidden="true">·</span>
                            <span>{statusLabel}</span>
                          </div>

                          <h3 className="font-serif text-xl sm:text-2xl font-medium tracking-tight text-[#20201E] group-hover:text-[#B89B68] transition-colors">
                            {title}
                          </h3>
                        </div>

                        <span className="w-9 h-9 rounded-md border border-[#D8C9B5] flex items-center justify-center text-[#20201E] group-hover:bg-[#20201E] group-hover:text-[#FFFFFF] group-hover:border-[#20201E] transition-colors shrink-0 mt-0.5">
                          <Maximize2 className="w-4 h-4" />
                        </span>
                      </div>
                    </button>
                  </ScrollReveal>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
};
