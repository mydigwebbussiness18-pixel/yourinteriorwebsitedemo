import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, ChevronLeft, ChevronRight, ArrowRight } from 'lucide-react';
import { PortfolioProject } from '../data/studioData';
import { ResilientMedia } from './VisualAssetCard';

interface LightboxModalProps {
  project: PortfolioProject | null;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
  onInquire: (projectTitle: string) => void;
}

export const LightboxModal: React.FC<LightboxModalProps> = ({
  project,
  onClose,
  onPrev,
  onNext,
  onInquire,
}) => {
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

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={project.title}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-[90] bg-[#12100F]/95 flex items-center justify-center p-4 sm:p-6 lg:p-10"
          onClick={onClose}
        >
          {/* Close Button */}
          <button
            type="button"
            aria-label="Close lightbox"
            onClick={onClose}
            className="absolute top-4 right-4 sm:top-6 sm:right-6 z-20 w-11 h-11 rounded-md bg-[#2A2624] border border-white/15 text-[#FAF8F5] hover:bg-[#B89768] hover:text-[#181615] flex items-center justify-center transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Modal Content Panel */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-6xl bg-[#181615] border border-white/15 rounded-xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 shadow-2xl max-h-[90vh]"
          >
            {/* Left Media Viewport */}
            <div className="lg:col-span-8 relative bg-[#12100F] min-h-[260px] sm:min-h-[400px] lg:min-h-[540px] flex items-center justify-center">
              <ResilientMedia
                src={project.image}
                alt={project.imageAlt}
                title={project.title}
                blueprintVariant={project.blueprintVariant}
                className="w-full h-full max-h-[65vh] lg:max-h-[82vh] object-cover"
              />

              {/* Prev / Next Controls */}
              <div className="absolute inset-x-4 bottom-4 flex items-center justify-between pointer-events-none">
                <button
                  type="button"
                  aria-label="Previous project"
                  onClick={onPrev}
                  className="pointer-events-auto w-11 h-11 rounded-md bg-[#181615]/85 border border-white/15 text-[#FAF8F5] hover:bg-[#B89768] hover:text-[#181615] flex items-center justify-center transition-colors cursor-pointer"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  type="button"
                  aria-label="Next project"
                  onClick={onNext}
                  className="pointer-events-auto w-11 h-11 rounded-md bg-[#181615]/85 border border-white/15 text-[#FAF8F5] hover:bg-[#B89768] hover:text-[#181615] flex items-center justify-center transition-colors cursor-pointer"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Right Architectural Dossier */}
            <div className="lg:col-span-4 p-6 sm:p-8 flex flex-col justify-between overflow-y-auto text-[#F7F4EF] border-t lg:border-t-0 lg:border-l border-white/10">
              <div>
                <div className="flex items-center gap-2 text-xs text-[#D4B98C] mb-3">
                  <span>{project.primaryCategory}</span>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono tabular-nums">{project.year}</span>
                </div>

                <h3 className="font-serif text-3xl font-medium text-white leading-tight mb-4">
                  {project.title}
                </h3>

                <p className="text-sm text-[#EAE3D8]/85 leading-relaxed mb-6">
                  {project.summary}
                </p>

                {/* Specifications Table */}
                <div className="space-y-3 py-4 border-y border-white/10 text-xs mb-6">
                  <div className="flex items-center justify-between gap-4">
                    <span className="text-[#EAE3D8]/60 uppercase tracking-wider">
                      Location
                    </span>
                    <span className="text-[#FAF8F5] font-medium text-right">
                      {project.location}
                    </span>
                  </div>
                  <div className="flex items-center justify-between gap-4">
                    <span className="text-[#EAE3D8]/60 uppercase tracking-wider">
                      Floor Area
                    </span>
                    <span className="font-mono tabular-nums text-[#FAF8F5] font-medium">
                      {project.area}
                    </span>
                  </div>
                </div>

                {/* Curated Material Palette (Unboxed inline list) */}
                <div>
                  <p className="text-xs uppercase tracking-wider text-[#D4B98C] mb-2">
                    Signature Materials
                  </p>
                  <p className="text-sm text-[#EAE3D8]/85 leading-relaxed">
                    {project.materials.join(' · ')}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => {
                  onInquire(project.title);
                  onClose();
                  document
                    .querySelector('#contact')
                    ?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="mt-8 w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 bg-[#B89768] hover:bg-[#D4B98C] text-[#181615] text-xs font-semibold tracking-wider uppercase rounded-md transition-colors cursor-pointer"
              >
                <span>Inquire About Similar Space</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
