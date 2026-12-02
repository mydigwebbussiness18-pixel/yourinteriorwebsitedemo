import React, { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'motion/react';
import { IMAGES, STUDIO_STATS } from '../data/studioData';
import { ResilientMedia } from './VisualAssetCard';

interface AnimatedCounterProps {
  target: number;
  suffix: string;
  start: boolean;
}

const AnimatedCounter: React.FC<AnimatedCounterProps> = ({ target, suffix, start }) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!start) return;
    let rafId = 0;
    const duration = 1200;
    const startTime = performance.now();

    const step = (now: number) => {
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(eased * target));
      if (progress < 1) {
        rafId = requestAnimationFrame(step);
      }
    };

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [start, target]);

  return (
    <span className="tabular-nums">
      {count}
      {suffix}
    </span>
  );
};

export const AboutSection: React.FC = () => {
  const statsRef = useRef<HTMLDivElement | null>(null);
  const statsInView = useInView(statsRef, { once: true, margin: '-80px' });

  return (
    <section id="about" className="py-20 sm:py-28 bg-[#F7F4EF] text-[#181615]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Asymmetric 2-Column Editorial Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-stretch">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 flex flex-col justify-between py-2"
          >
            <div>
              <p className="text-xs tracking-[0.2em] uppercase text-[#8A6D43] font-semibold mb-4">
                About Studio Élégance
              </p>
              <h2 className="font-serif text-[clamp(2rem,3.6vw,3.25rem)] leading-[1.1] tracking-tight text-[#181615] font-medium mb-6">
                Quiet Architecture Crafted for How You Truly Live
              </h2>
              <p className="text-base text-[#4A433D] leading-relaxed mb-5">
                Founded as a multidisciplinary interior architecture practice, Studio
                Élégance creates serene, enduring residences and flagship commercial
                environments. Every commission begins with spatial proportion—honoring
                natural light, axial sightlines, and honest tactile materials.
              </p>
              <p className="text-base text-[#4A433D] leading-relaxed mb-8">
                From bookmatched Italian stone and hand-rubbed walnut joinery to
                precision MEP coordination and bespoke lighting choreography, our
                architects oversee every millimeter from first sketch to final styling.
              </p>
            </div>

            {/* Three Craft Pillars separated by hairline rules */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-8 border-t border-[#E2DAD0]">
              <div>
                <h3 className="font-serif text-xl font-medium text-[#181615] mb-1.5">
                  Design Philosophy
                </h3>
                <p className="text-sm text-[#6E655E] leading-relaxed">
                  Restrained luxury rooted in natural stone, timber, and warm light.
                </p>
              </div>
              <div>
                <h3 className="font-serif text-xl font-medium text-[#181615] mb-1.5">
                  Architectural Rigor
                </h3>
                <p className="text-sm text-[#6E655E] leading-relaxed">
                  Structural space planning paired with seamless acoustic engineering.
                </p>
              </div>
              <div>
                <h3 className="font-serif text-xl font-medium text-[#181615] mb-1.5">
                  Obsessive Detail
                </h3>
                <p className="text-sm text-[#6E655E] leading-relaxed">
                  Custom brass inlays, shadow-gap joinery, and museum-grade finishes.
                </p>
              </div>
            </div>
          </motion.div>

          {/* Right Lifestyle Imagery (Matching Height via items-stretch) */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6"
          >
            <div className="relative h-full min-h-[380px] lg:min-h-[520px] rounded-xl overflow-hidden bg-[#EFEAE1]">
              <ResilientMedia
                src={IMAGES.villaCourtyard}
                alt="Luxury modern villa courtyard atrium designed by Studio Élégance"
                className="w-full h-full object-cover"
              />
              <div
                className="absolute inset-x-0 bottom-0 p-6 bg-gradient-to-t from-[#181615]/80 via-[#181615]/35 to-transparent text-[#FAF8F5]"
              >
                <p className="text-xs tracking-widest uppercase text-[#D4B98C] mb-1">
                  Atelier Monograph
                </p>
                <p className="font-serif text-xl">
                  Indoor-Outdoor Courtyard Living · Alibaug Residence
                </p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Full-Width 4-Column Animated Statistics Row */}
        <div
          ref={statsRef}
          className="mt-16 pt-12 border-t border-[#E2DAD0] grid grid-cols-2 lg:grid-cols-4 gap-8"
        >
          {STUDIO_STATS.map((stat) => (
            <div key={stat.label} className="space-y-1.5">
              <div className="font-serif text-4xl sm:text-5xl font-medium text-[#181615] tracking-tight">
                <AnimatedCounter
                  target={stat.value}
                  suffix={stat.suffix}
                  start={statsInView}
                />
              </div>
              <div className="text-sm font-semibold text-[#2A2624]">
                {stat.label}
              </div>
              <p className="text-xs text-[#6E655E] leading-relaxed">
                {stat.detail}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
