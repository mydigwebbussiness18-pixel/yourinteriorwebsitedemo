import React, { lazy, Suspense, useState } from 'react';
import { Maximize2 } from 'lucide-react';
import {
  PortfolioProject,
  VISUALIZATION_CONCEPTS,
  VisualizationConcept,
} from '../data/studioData';
import { useLanguage } from '../i18n/LanguageContext';
import type { CameraPreset, LightingMood } from './SpatialSculptureCanvas';
import { ResilientMedia } from './VisualAssetCard';
import { ScrollReveal } from './ScrollReveal';

const SpatialSculptureCanvas = lazy(() =>
  import('./SpatialSculptureCanvas').then((m) => ({
    default: m.SpatialSculptureCanvas,
  }))
);

interface VisualizationSectionProps {
  onOpenConcept: (project: PortfolioProject) => void;
}

export const VisualizationSection: React.FC<VisualizationSectionProps> = ({
  onOpenConcept,
}) => {
  const { t } = useLanguage();
  const [cameraPreset, setCameraPreset] = useState<CameraPreset>('overview');
  const [lightingMood, setLightingMood] = useState<LightingMood>('golden');

  const handleOpenFullscreen = (concept: VisualizationConcept) => {
    onOpenConcept({
      id: concept.id,
      title: concept.title,
      primaryCategory: 'Architecture',
      categories: ['Architecture'],
      statusLabel: 'Original Studio 3D Visualization · Conceptual Rendering',
      summary: concept.conceptNote,
      designConcept:
        'Multi-angle 3D interior visualization prepared by SHILLJA DESIGN STUDIO to preview volume, lighting mood, and custom cabinetry before execution.',
      materials: ['3D Spatial Study', 'Lighting & Finish Preview'],
      image: concept.image,
      imageAlt: concept.imageAlt,
      hasTextOverlay: true,
      aspectRatio: concept.aspectRatio,
    });
  };

  return (
    <section
      id="visualization"
      className="py-16 sm:py-24 lg:py-28 bg-[#FFFFFF] text-[#20201E] overflow-x-clip"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <ScrollReveal
          variant="fade-up"
          duration={0.65}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 sm:mb-14"
        >
          <div className="max-w-2xl">
            <p className="text-xs tracking-[0.2em] uppercase text-[#B89B68] font-semibold mb-3">
              {t.visualization.eyebrow}
            </p>
            <h2 className="font-serif text-[clamp(2rem,3.6vw,3.35rem)] leading-[1.08] tracking-tight font-medium text-[#20201E]">
              {t.visualization.title}
            </h2>
          </div>
          <p className="text-sm sm:text-base text-[#20201E]/75 max-w-md leading-relaxed">
            {t.visualization.subtitle}
          </p>
        </ScrollReveal>

        {/* Interactive Three.js Architectural Study */}
        <ScrollReveal variant="zoom-in" duration={0.8} className="mb-10 sm:mb-12">
          <Suspense
            fallback={
              <div className="w-full h-[360px] sm:h-[440px] lg:h-[520px] rounded-2xl bg-[#1A1A18] border border-[#D8C9B5]/30 animate-pulse" />
            }
          >
            <SpatialSculptureCanvas
              activePreset={cameraPreset}
              activeMood={lightingMood}
              onPresetChange={setCameraPreset}
              onMoodChange={setLightingMood}
            />
          </Suspense>
        </ScrollReveal>

        {/* 5 Original Shillja 3D Visualization Multi-View Boards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-7 items-start">
          {VISUALIZATION_CONCEPTS.map((concept, idx) => {
            const loc = t.visualization.concepts[concept.id];
            const title = loc?.title ?? concept.title;
            const category = loc?.category ?? concept.category;
            const conceptNote = loc?.conceptNote ?? concept.conceptNote;

            return (
              <ScrollReveal
                key={concept.id}
                variant="fade-up"
                duration={0.65}
                delay={(idx % 2) * 100}
                className={
                  idx === VISUALIZATION_CONCEPTS.length - 1
                    ? 'md:col-span-2 md:max-w-3xl md:mx-auto w-full'
                    : 'w-full'
                }
              >
                <button
                  type="button"
                  onClick={() => handleOpenFullscreen(concept)}
                  className="group w-full text-left rounded-xl overflow-hidden bg-[#F5F0E8] border border-[#D8C9B5] flex flex-col cursor-pointer card-lift-glow focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B89B68]"
                >
                  <div className="aspect-[16/9] w-full overflow-hidden bg-[#20201E]">
                    <ResilientMedia
                      src={concept.image}
                      alt={concept.imageAlt}
                      title={title}
                      fit="contain"
                      className="w-full h-full"
                    />
                  </div>

                  <div className="p-5 sm:p-6 flex items-start justify-between gap-4 border-t border-[#D8C9B5]">
                    <div>
                      <div className="text-xs text-[#B89B68] font-medium mb-1">
                        {category} · {conceptNote}
                      </div>
                      <h3 className="font-serif text-xl sm:text-2xl font-medium text-[#20201E] group-hover:text-[#B89B68] transition-colors">
                        {title}
                      </h3>
                    </div>

                    <span className="w-9 h-9 rounded-md border border-[#D8C9B5] bg-[#FFFFFF] flex items-center justify-center text-[#20201E] group-hover:bg-[#20201E] group-hover:text-[#FFFFFF] group-hover:border-[#20201E] transition-colors shrink-0 mt-1">
                      <Maximize2 className="w-4 h-4" />
                    </span>
                  </div>
                </button>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
};
