import { lazy, Suspense, useMemo, useState } from 'react';
import {
  PORTFOLIO_PROJECTS,
  PortfolioProject,
  VISUALIZATION_CONCEPTS,
} from './data/studioData';
import { Preloader } from './components/Preloader';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { ScrollProgressIndicator } from './components/ScrollProgressIndicator';
import { ArchitecturalDivider } from './components/ArchitecturalDivider';

const AboutSection = lazy(() =>
  import('./components/AboutSection').then((m) => ({ default: m.AboutSection }))
);
const ServicesSection = lazy(() =>
  import('./components/ServicesSection').then((m) => ({
    default: m.ServicesSection,
  }))
);
const PortfolioSection = lazy(() =>
  import('./components/PortfolioSection').then((m) => ({
    default: m.PortfolioSection,
  }))
);
const BeforeAfterSection = lazy(() =>
  import('./components/BeforeAfterSection').then((m) => ({
    default: m.BeforeAfterSection,
  }))
);
const VisualizationSection = lazy(() =>
  import('./components/VisualizationSection').then((m) => ({
    default: m.VisualizationSection,
  }))
);
const ProcessSection = lazy(() =>
  import('./components/ProcessSection').then((m) => ({
    default: m.ProcessSection,
  }))
);
const WhyChooseUsSection = lazy(() =>
  import('./components/WhyChooseUsSection').then((m) => ({
    default: m.WhyChooseUsSection,
  }))
);
const TestimonialsSection = lazy(() =>
  import('./components/TestimonialsSection').then((m) => ({
    default: m.TestimonialsSection,
  }))
);
const FaqSection = lazy(() =>
  import('./components/FaqSection').then((m) => ({ default: m.FaqSection }))
);
const ContactSection = lazy(() =>
  import('./components/ContactSection').then((m) => ({
    default: m.ContactSection,
  }))
);
const Footer = lazy(() =>
  import('./components/Footer').then((m) => ({ default: m.Footer }))
);
const LightboxModal = lazy(() =>
  import('./components/LightboxModal').then((m) => ({
    default: m.LightboxModal,
  }))
);

export default function App() {
  const [lightboxProject, setLightboxProject] =
    useState<PortfolioProject | null>(null);
  const [initialGalleryIndex, setInitialGalleryIndex] = useState(0);
  const [preselectedProjectType, setPreselectedProjectType] = useState('');

  const allInspectableProjects = useMemo<PortfolioProject[]>(() => {
    const vizProjects: PortfolioProject[] = VISUALIZATION_CONCEPTS.map(
      (concept) => ({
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
      })
    );
    return [...PORTFOLIO_PROJECTS, ...vizProjects];
  }, []);

  const scrollToSection = (selector: string) => {
    document.querySelector(selector)?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleOpenProject = (
    project: PortfolioProject,
    galleryIndex = 0
  ) => {
    setInitialGalleryIndex(galleryIndex);
    setLightboxProject(project);
  };

  const handlePrevProject = () => {
    if (!lightboxProject) return;
    const idx = allInspectableProjects.findIndex(
      (p) => p.id === lightboxProject.id
    );
    if (idx === -1) return;
    const prevIdx =
      (idx - 1 + allInspectableProjects.length) % allInspectableProjects.length;
    setInitialGalleryIndex(0);
    setLightboxProject(allInspectableProjects[prevIdx]);
  };

  const handleNextProject = () => {
    if (!lightboxProject) return;
    const idx = allInspectableProjects.findIndex(
      (p) => p.id === lightboxProject.id
    );
    if (idx === -1) return;
    const nextIdx = (idx + 1) % allInspectableProjects.length;
    setInitialGalleryIndex(0);
    setLightboxProject(allInspectableProjects[nextIdx]);
  };

  const handleInquireFromProject = (projectId: string) => {
    const lower = projectId.toLowerCase();
    const matched = lower.includes('kitchen')
      ? 'modular-kitchen'
      : lower.includes('bedroom') || lower.includes('sampad')
        ? 'bedroom-interior'
        : lower.includes('commercial') || lower.includes('office')
          ? 'office-commercial'
          : lower.includes('dining')
            ? 'dining-area-design'
            : lower.includes('living') || lower.includes('mural') || lower.includes('suite')
              ? 'living-room-design'
              : 'residential-interior';
    setPreselectedProjectType(matched);
  };

  return (
    <div className="min-h-screen bg-[#F5F0E8] text-[#20201E] relative">
      <Preloader />

      <ScrollProgressIndicator />

      <Navbar onConsultationClick={() => scrollToSection('#contact')} />

      <main>
        <HeroSection
          onExploreProjects={() => scrollToSection('#projects')}
          onGetConsultation={() => scrollToSection('#contact')}
        />

        <ArchitecturalDivider
          variant="tone-step"
          topTone="charcoal"
          bottomTone="ivory"
        />

        <Suspense fallback={<div className="min-h-[320px] bg-[#F5F0E8]" />}>
          <AboutSection />

          <ArchitecturalDivider
            variant="editorial-emblem"
            topTone="ivory"
            bottomTone="white"
          />

          <ServicesSection
            onSelectService={(serviceTitle) =>
              setPreselectedProjectType(serviceTitle)
            }
          />

          <ArchitecturalDivider
            variant="geometric-grid"
            topTone="white"
            bottomTone="ivory"
          />

          <PortfolioSection onOpenProject={handleOpenProject} />

          <ArchitecturalDivider
            variant="tone-step"
            topTone="ivory"
            bottomTone="charcoal"
            flipStep
          />

          <BeforeAfterSection />

          <ArchitecturalDivider
            variant="tone-step"
            topTone="charcoal"
            bottomTone="white"
          />

          <VisualizationSection onOpenConcept={handleOpenProject} />

          <ArchitecturalDivider
            variant="dual-axis"
            topTone="white"
            bottomTone="ivory"
          />

          <ProcessSection />

          <ArchitecturalDivider
            variant="tone-step"
            topTone="ivory"
            bottomTone="charcoal"
            flipStep
          />

          <WhyChooseUsSection />

          <ArchitecturalDivider
            variant="tone-step"
            topTone="charcoal"
            bottomTone="white"
          />

          <TestimonialsSection />

          <ArchitecturalDivider
            variant="hairline-datum"
            topTone="white"
            bottomTone="ivory"
          />

          <FaqSection />

          <ArchitecturalDivider
            variant="editorial-emblem"
            topTone="ivory"
            bottomTone="ivory"
          />

          <ContactSection preselectedProjectType={preselectedProjectType} />
        </Suspense>
      </main>

      <ArchitecturalDivider
        variant="tone-step"
        topTone="ivory"
        bottomTone="charcoal"
        flipStep
      />

      <Suspense fallback={<div className="min-h-[260px] bg-[#20201E]" />}>
        <Footer
          onSelectService={(serviceTitle) =>
            setPreselectedProjectType(serviceTitle)
          }
        />
      </Suspense>

      <FloatingWhatsApp />

      {lightboxProject && (
        <Suspense fallback={null}>
          <LightboxModal
            project={lightboxProject}
            initialGalleryIndex={initialGalleryIndex}
            onClose={() => setLightboxProject(null)}
            onPrev={handlePrevProject}
            onNext={handleNextProject}
            onInquire={handleInquireFromProject}
          />
        </Suspense>
      )}
    </div>
  );
}
