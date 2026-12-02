import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { SERVICES, ServiceItem, STUDIO_ASSETS } from '../data/studioData';
import { useLanguage } from '../i18n/LanguageContext';
import { ResilientMedia } from './VisualAssetCard';
import { ScrollReveal } from './ScrollReveal';

interface ServicesSectionProps {
  onSelectService: (serviceId: string) => void;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({
  onSelectService,
}) => {
  const { t } = useLanguage();

  const handleExploreService = (service: ServiceItem) => {
    onSelectService(service.id);
    document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  const getAspectClass = (ratio?: ServiceItem['aspectRatio']) => {
    if (ratio === '16/9') return 'aspect-[16/9]';
    if (ratio === '4/5') return 'aspect-[4/5]';
    return 'aspect-[4/3]';
  };

  return (
    <section
      id="services"
      className="py-20 sm:py-28 bg-[#FFFFFF] text-[#20201E] overflow-x-clip"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header + Original Studio Services Overview Card */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center mb-16">
          <ScrollReveal
            variant="fade-right"
            duration={0.65}
            className="lg:col-span-7 space-y-5"
          >
            <p className="text-xs tracking-[0.2em] uppercase text-[#B89B68] font-semibold">
              {t.services.eyebrow}
            </p>
            <h2 className="font-serif text-[clamp(2rem,3.6vw,3.35rem)] leading-[1.1] tracking-tight font-medium text-[#20201E]">
              {t.services.title}
            </h2>
            <p className="text-sm sm:text-base text-[#20201E]/80 leading-relaxed max-w-2xl">
              {t.services.subtitle}
            </p>
            <div className="pt-2 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => {
                  onSelectService('complete-solutions');
                  document
                    .querySelector('#contact')
                    ?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 sm:px-6 py-3.5 bg-[#20201E] hover:bg-[#B89B68] text-[#FFFFFF] hover:text-[#20201E] text-xs font-semibold tracking-wider uppercase rounded-md transition-colors whitespace-normal sm:whitespace-nowrap text-center leading-snug cursor-pointer"
              >
                <span>{t.services.enquireAllCta}</span>
                <ArrowUpRight className="w-4 h-4 shrink-0" />
              </button>
            </div>
          </ScrollReveal>

          {/* Original "OUR SERVICES." Graphic preserved 100% uncropped */}
          <ScrollReveal
            variant="zoom-in"
            duration={0.75}
            delay={100}
            className="lg:col-span-5"
          >
            <div
              className="w-full max-w-md mx-auto aspect-[4/5] rounded-xl overflow-hidden bg-[#F5F0E8] border border-[#D8C9B5] shadow-[0_12px_36px_rgba(32,32,30,0.06)] animate-float-medium"
              style={{ animationDelay: '0.5s' }}
            >
              <ResilientMedia
                src={STUDIO_ASSETS.servicesBoard}
                alt="SHILLJA DESIGN STUDIO Our Services: Design Consulting, Turnkey Interiors, 3D Visualisation"
                fit="contain"
                className="w-full h-full"
              />
            </div>
          </ScrollReveal>
        </div>

        {/* 10 Service Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7 items-start">
          {SERVICES.map((service, idx) => {
            const loc = t.services.items[service.id];
            const title = loc?.title ?? service.title;
            const category = loc?.category ?? service.category;
            const description = loc?.description ?? service.description;
            const deliverables = loc?.deliverables ?? service.deliverables;

            return (
              <ScrollReveal
                key={service.id}
                variant="fade-up"
                duration={0.6}
                delay={(idx % 3) * 90}
              >
                <article className="group bg-[#F5F0E8] border border-[#D8C9B5] rounded-xl overflow-hidden flex flex-col card-lift-glow">
                  {/* Visual Header sized strictly to image aspect ratio with zero overlay text */}
                  <div
                    className={`relative w-full overflow-hidden bg-[#20201E] ${getAspectClass(
                      service.aspectRatio
                    )}`}
                  >
                    <ResilientMedia
                      src={service.image}
                      alt={`${title} — SHILLJA DESIGN STUDIO`}
                      title={title}
                      blueprintVariant={service.blueprintVariant}
                      fit={service.hasTextOverlay ? 'contain' : 'cover'}
                      className="w-full h-full"
                    />
                  </div>

                  {/* Card Body */}
                  <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between min-w-0">
                    <div className="min-w-0">
                      <div className="flex items-center gap-2 text-xs text-[#B89B68] font-medium mb-2.5">
                        <span className="font-mono tabular-nums">
                          {service.index}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{category}</span>
                      </div>

                      <h3 className="font-serif text-2xl font-medium text-[#20201E] leading-snug mb-3 group-hover:text-[#B89B68] transition-colors">
                        {title}
                      </h3>

                      <p className="text-sm text-[#20201E]/80 leading-relaxed mb-5">
                        {description}
                      </p>
                    </div>

                    <div className="pt-4 border-t border-[#D8C9B5] flex flex-col items-start sm:flex-row sm:items-center justify-between gap-2.5 sm:gap-3">
                      <span className="text-xs text-[#A99A89] leading-relaxed sm:min-w-0 sm:line-clamp-2">
                        {deliverables.join(' · ')}
                      </span>

                      <button
                        type="button"
                        onClick={() => handleExploreService(service)}
                        aria-label={`${t.services.exploreServiceCta}: ${title}`}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-wider uppercase text-[#20201E] hover:text-[#B89B68] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B89B68] rounded-sm py-1"
                      >
                        <span>{t.services.exploreServiceCta}</span>
                        <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </button>
                    </div>
                  </div>
                </article>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
};
