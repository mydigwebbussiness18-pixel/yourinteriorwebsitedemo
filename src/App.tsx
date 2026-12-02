import { useState } from 'react';
import { PORTFOLIO_PROJECTS, PortfolioProject } from './data/studioData';
import { Preloader } from './components/Preloader';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { ServicesSection } from './components/ServicesSection';
import { PortfolioSection } from './components/PortfolioSection';
import { ProcessSection } from './components/ProcessSection';
import { WhyChooseUsSection } from './components/WhyChooseUsSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { LightboxModal } from './components/LightboxModal';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';

export default function App() {
  const [lightboxProject, setLightboxProject] =
    useState<PortfolioProject | null>(null);
  const [preselectedProjectType, setPreselectedProjectType] = useState('');

  const scrollToSection = (selector: string) => {
    document.querySelector(selector)?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleOpenProject = (project: PortfolioProject) => {
    setLightboxProject(project);
  };

  const handlePrevProject = () => {
    if (!lightboxProject) return;
    const idx = PORTFOLIO_PROJECTS.findIndex((p) => p.id === lightboxProject.id);
    const prevIdx =
      (idx - 1 + PORTFOLIO_PROJECTS.length) % PORTFOLIO_PROJECTS.length;
    setLightboxProject(PORTFOLIO_PROJECTS[prevIdx]);
  };

  const handleNextProject = () => {
    if (!lightboxProject) return;
    const idx = PORTFOLIO_PROJECTS.findIndex((p) => p.id === lightboxProject.id);
    const nextIdx = (idx + 1) % PORTFOLIO_PROJECTS.length;
    setLightboxProject(PORTFOLIO_PROJECTS[nextIdx]);
  };

  const handleInquireFromProject = (projectTitle: string) => {
    const matched =
      projectTitle.includes('Kitchen')
        ? 'Modular Kitchen Design'
        : projectTitle.includes('Bedroom')
          ? 'Bedroom Design'
          : projectTitle.includes('Office')
            ? 'Office Interior Design'
            : projectTitle.includes('Villa')
              ? 'Luxury Villa Design'
              : projectTitle.includes('Apartment')
                ? 'Modern Apartment Interiors'
                : projectTitle.includes('Commercial')
                  ? 'Commercial Interior Design'
                  : 'Living Room Design';
    setPreselectedProjectType(matched);
  };

  return (
    <div className="min-h-screen bg-[#F7F4EF] text-[#181615] relative">
      <Preloader />

      <Navbar onQuoteClick={() => scrollToSection('#contact')} />

      <main>
        <HeroSection
          onExploreProjects={() => scrollToSection('#projects')}
          onFreeConsultation={() => scrollToSection('#contact')}
        />

        <AboutSection />

        <ServicesSection
          onSelectService={(serviceTitle) =>
            setPreselectedProjectType(serviceTitle)
          }
        />

        <PortfolioSection onOpenProject={handleOpenProject} />

        <ProcessSection />

        <WhyChooseUsSection />

        <TestimonialsSection />

        <ContactSection preselectedProjectType={preselectedProjectType} />
      </main>

      <Footer
        onSelectService={(serviceTitle) =>
          setPreselectedProjectType(serviceTitle)
        }
      />

      <FloatingWhatsApp />

      <LightboxModal
        project={lightboxProject}
        onClose={() => setLightboxProject(null)}
        onPrev={handlePrevProject}
        onNext={handleNextProject}
        onInquire={handleInquireFromProject}
      />
    </div>
  );
}
