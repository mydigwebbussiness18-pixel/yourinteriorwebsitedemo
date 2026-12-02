import React, { useState } from 'react';
import { motion } from 'motion/react';
import { PROCESS_STEPS } from '../data/studioData';
import {
  CameraPreset,
  LightingMood,
  SpatialSculptureCanvas,
} from './SpatialSculptureCanvas';

export const ProcessSection: React.FC = () => {
  const [activeStepIndex, setActiveStepIndex] = useState(2);
  const [cameraPreset, setCameraPreset] = useState<CameraPreset>('overview');
  const [lightingMood, setLightingMood] = useState<LightingMood>('golden');

  const handleSelectStep = (idx: number) => {
    setActiveStepIndex(idx);
    setCameraPreset(PROCESS_STEPS[idx].cameraPreset);
    setLightingMood(PROCESS_STEPS[idx].lightingMood);
  };

  return (
    <section
      id="process"
      className="py-20 sm:py-28 bg-[#EFEAE1] border-y border-[#E2DAD0] text-[#181615]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
          <div className="max-w-2xl">
            <p className="text-xs tracking-[0.2em] uppercase text-[#8A6D43] font-semibold mb-3">
              Our Design Process
            </p>
            <h2 className="font-serif text-[clamp(2rem,3.6vw,3.25rem)] leading-[1.1] tracking-tight font-medium text-[#181615]">
              Six Disciplined Phases From Vision to Handover
            </h2>
          </div>
          <p className="text-sm sm:text-base text-[#4A433D] max-w-md leading-relaxed">
            Select any phase below to explore our methodology and inspect the
            live 3D architectural pavilion study.
          </p>
        </div>

        {/* 2-Column Interactive 3D Viewport + 6-Step List */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Interactive Three.js 3D Architectural Pavilion */}
          <div className="lg:col-span-6 lg:sticky lg:top-24">
            <SpatialSculptureCanvas
              activePreset={cameraPreset}
              activeMood={lightingMood}
              onPresetChange={setCameraPreset}
              onMoodChange={setLightingMood}
            />
            <div className="mt-4 flex items-center justify-between text-xs text-[#6E655E] px-1">
              <span>
                Active Phase:{' '}
                <strong className="text-[#181615]">
                  {PROCESS_STEPS[activeStepIndex].step}.{' '}
                  {PROCESS_STEPS[activeStepIndex].title}
                </strong>
              </span>
              <span className="font-mono tabular-nums">
                {PROCESS_STEPS[activeStepIndex].duration}
              </span>
            </div>
          </div>

          {/* 6-Step Editorial Process Stack */}
          <div className="lg:col-span-6 divide-y divide-[#D7CEC2] border-y border-[#D7CEC2]">
            {PROCESS_STEPS.map((item, idx) => {
              const isSelected = idx === activeStepIndex;
              return (
                <motion.button
                  key={item.step}
                  type="button"
                  onClick={() => handleSelectStep(idx)}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-40px' }}
                  transition={{ duration: 0.45, delay: idx * 0.05 }}
                  className={`w-full text-left py-6 px-4 sm:px-5 transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B89768] ${
                    isSelected
                      ? 'bg-[#FAF8F5]'
                      : 'hover:bg-[#FAF8F5]/60'
                  }`}
                >
                  <div className="flex items-start gap-5">
                    <span
                      className={`font-mono tabular-nums text-sm pt-1 font-medium transition-colors ${
                        isSelected ? 'text-[#8A6D43]' : 'text-[#6E655E]'
                      }`}
                    >
                      {item.step}.
                    </span>

                    <div className="flex-1 min-w-0">
                      <div className="flex items-baseline justify-between gap-4 mb-1.5">
                        <h3 className="font-serif text-2xl font-medium text-[#181615]">
                          {item.title}
                        </h3>
                        <span className="text-xs font-mono tabular-nums text-[#6E655E] whitespace-nowrap shrink-0">
                          {item.duration}
                        </span>
                      </div>
                      <p className="text-sm text-[#4A433D] leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </motion.button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
