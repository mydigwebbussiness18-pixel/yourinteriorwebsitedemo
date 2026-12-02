import React, { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Maximize2 } from 'lucide-react';
import {
  PORTFOLIO_CATEGORIES,
  PORTFOLIO_PROJECTS,
  PortfolioCategory,
  PortfolioProject,
} from '../data/studioData';
import { ResilientMedia } from './VisualAssetCard';

interface PortfolioSectionProps {
  onOpenProject: (project: PortfolioProject) => void;
}

export const PortfolioSection: React.FC<PortfolioSectionProps> = ({
  onOpenProject,
}) => {
  const [activeFilter, setActiveFilter] =
    useState<PortfolioCategory>('All Projects');

  const filteredProjects = useMemo(() => {
    if (activeFilter === 'All Projects') return PORTFOLIO_PROJECTS;
    return PORTFOLIO_PROJECTS.filter((project) =>
      project.categories.includes(activeFilter)
    );
  }, [activeFilter]);

  return (
    <section id="projects" className="py-20 sm:py-28 bg-[#F7F4EF] text-[#181615]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header + Filter Controls */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-12">
          <div className="max-w-2xl">
            <p className="text-xs tracking-[0.2em] uppercase text-[#8A6D43] font-semibold mb-3">
              Selected Portfolio
            </p>
            <h2 className="font-serif text-[clamp(2rem,3.6vw,3.25rem)] leading-[1.1] tracking-tight font-medium text-[#181615]">
              Curated Residences & Executive Interiors
            </h2>
          </div>

          {/* Interactive Category Filter Segmented Bar */}
          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="flex items-center gap-1.5 flex-wrap p-1.5 bg-[#EFEAE1] border border-[#E2DAD0] rounded-lg"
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
                  className={`px-3.5 py-2 text-xs font-medium rounded-md transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B89768] ${
                    isActive
                      ? 'bg-[#181615] text-[#FAF8F5] shadow-sm'
                      : 'text-[#4A433D] hover:text-[#181615] hover:bg-[#FAF8F5]/70'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Dynamic Bento / Editorial Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, idx) => {
              const isLargeFeature =
                activeFilter === 'All Projects' && idx === 0;
              return (
                <motion.div
                  layout
                  key={project.id}
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.97 }}
                  transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                  className={
                    isLargeFeature ? 'md:col-span-2 lg:col-span-2' : ''
                  }
                >
                  <button
                    type="button"
                    onClick={() => onOpenProject(project)}
                    className="group relative w-full text-left rounded-xl overflow-hidden bg-[#181615] border border-[#E2DAD0] block cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B89768]"
                  >
                    <div
                      className={`w-full overflow-hidden ${
                        isLargeFeature
                          ? 'aspect-[16/10] sm:aspect-[16/9]'
                          : 'aspect-[4/3]'
                      }`}
                    >
                      <div className="w-full h-full transition-transform duration-700 ease-out group-hover:scale-105">
                        <ResilientMedia
                          src={project.image}
                          alt={project.imageAlt}
                          title={project.title}
                          blueprintVariant={project.blueprintVariant}
                          className="w-full h-full object-cover"
                        />
                      </div>
                    </div>

                    {/* Measured Gradient Scrim for 4.5:1 text contrast */}
                    <div
                      className="absolute inset-0 bg-gradient-to-t from-[#181615]/92 via-[#181615]/35 to-transparent"
                      aria-hidden="true"
                    />

                    {/* Top-right lightbox expand affordance */}
                    <div className="absolute top-4 right-4 w-10 h-10 rounded-md bg-[#181615]/75 border border-white/15 flex items-center justify-center text-[#FAF8F5] opacity-85 group-hover:opacity-100 group-hover:bg-[#B89768] group-hover:text-[#181615] transition-colors">
                      <Maximize2 className="w-4 h-4" />
                    </div>

                    {/* Bottom Project Caption (Clean unboxed metadata, zero pills) */}
                    <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6 text-[#FAF8F5]">
                      <div className="flex items-center gap-2 text-xs text-[#D4B98C] mb-1.5">
                        <span>{project.primaryCategory}</span>
                        <span aria-hidden="true">·</span>
                        <span>{project.location}</span>
                        <span aria-hidden="true">·</span>
                        <span className="font-mono tabular-nums">
                          {project.area}
                        </span>
                      </div>

                      <h3 className="font-serif text-2xl sm:text-3xl font-medium tracking-tight text-white">
                        {project.title}
                      </h3>
                    </div>
                  </button>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
};
