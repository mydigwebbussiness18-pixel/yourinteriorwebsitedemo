import { useMemo, useState } from 'react';
import {
  PORTFOLIO_PROJECTS,
  PortfolioProject,
  VISUALIZATION_CONCEPTS,
} from './data/studioData';
import { Preloader } from './components/Preloader';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { ServicesSection } from './components/ServicesSection';
import { PortfolioSection } from './components/PortfolioSection';
import { BeforeAfterSection } from './components/BeforeAfterSection';
import { VisualizationSection } from './components/VisualizationSection';
import { ProcessSection } from './components/ProcessSection';
import { WhyChooseUsSection } from './components/WhyChooseUsSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { FaqSection } from './components/FaqSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { LightboxModal } from './components/LightboxModal';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { ScrollProgressIndicator } from './components/ScrollProgressIndicator';
import { ArchitecturalDivider } from './components/ArchitecturalDivider';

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
      </main>

      <ArchitecturalDivider
        variant="tone-step"
        topTone="ivory"
        bottomTone="charcoal"
        flipStep
      />

      <Footer
        onSelectService={(serviceTitle) =>
          setPreselectedProjectType(serviceTitle)
        }
      />

      <FloatingWhatsApp />

      <LightboxModal
        project={lightboxProject}
        initialGalleryIndex={initialGalleryIndex}
        onClose={() => setLightboxProject(null)}
        onPrev={handlePrevProject}
        onNext={handleNextProject}
        onInquire={handleInquireFromProject}
      />
    </div>
  );
}
