import React from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { SERVICES, ServiceItem } from '../data/studioData';
import { ResilientMedia } from './VisualAssetCard';

interface ServicesSectionProps {
  onSelectService: (serviceTitle: string) => void;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({
  onSelectService,
}) => {
  const handleCardAction = (service: ServiceItem) => {
    onSelectService(service.title);
    document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="services"
      className="py-20 sm:py-28 bg-[#FAF8F5] border-y border-[#E2DAD0] text-[#181615]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
          <div className="max-w-2xl">
            <p className="text-xs tracking-[0.2em] uppercase text-[#8A6D43] font-semibold mb-3">
              Our Services
            </p>
            <h2 className="font-serif text-[clamp(2rem,3.6vw,3.25rem)] leading-[1.1] tracking-tight font-medium text-[#181615]">
              Nine Architectural Disciplines Under One Atelier
            </h2>
          </div>
          <p className="text-sm sm:text-base text-[#6E655E] max-w-md leading-relaxed">
            From private coastal villas and urban 3BHK sanctuaries to executive
            commercial spaces, each discipline is delivered with single-point
            accountability.
          </p>
        </div>

        {/* 9 Service Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {SERVICES.map((service, idx) => (
            <motion.article
              key={service.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{
                duration: 0.55,
                delay: Math.min((idx % 3) * 0.08, 0.24),
                ease: [0.16, 1, 0.3, 1],
              }}
              className="group bg-[#F7F4EF] border border-[#E2DAD0] rounded-xl overflow-hidden flex flex-col transition-all duration-300 hover:border-[#B89768]"
            >
              {/* Visual Header */}
              <div className="relative aspect-[4/3] overflow-hidden bg-[#231F1D]">
                <div className="w-full h-full transition-transform duration-700 ease-out group-hover:scale-105">
                  <ResilientMedia
                    src={service.image}
                    alt={`${service.title} showcase by Studio Élégance`}
                    title={service.title}
                    blueprintVariant={service.blueprintVariant}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#181615]/55 via-transparent to-transparent opacity-70 group-hover:opacity-45 transition-opacity duration-300"
                  aria-hidden="true"
                />
              </div>

              {/* Card Body */}
              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  {/* Unboxed Typographic Metadata (No Pills) */}
                  <div className="flex items-center gap-2 text-xs text-[#8A6D43] font-medium mb-2.5">
                    <span className="font-mono tabular-nums">{service.index}</span>
                    <span aria-hidden="true">·</span>
                    <span>{service.category}</span>
                  </div>

                  <h3 className="font-serif text-2xl font-medium text-[#181615] leading-snug mb-3 group-hover:text-[#4A3728] transition-colors">
                    {service.title}
                  </h3>

                  <p className="text-sm text-[#4A433D] leading-relaxed mb-5">
                    {service.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-[#E2DAD0] flex items-center justify-between gap-3">
                  <span className="text-xs text-[#6E655E] truncate">
                    {service.deliverables.join(' · ')}
                  </span>

                  <button
                    type="button"
                    onClick={() => handleCardAction(service)}
                    aria-label={`Inquire about ${service.title}`}
                    className="inline-flex items-center gap-1 text-xs font-semibold tracking-wider uppercase text-[#181615] hover:text-[#8A6D43] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B89768] rounded-sm py-1"
                  >
                    <span>Inquire</span>
                    <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </button>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};
