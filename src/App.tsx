import { MotionConfig } from 'framer-motion';
import { useCallback, useEffect, useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { ProjectModal } from './components/ProjectModal';
import { ProjectShowcase } from './components/ProjectShowcase';
import { ScrollProgressBar } from './components/ScrollProgressBar';
import { StackSection } from './components/StackSection';
import type { SectionId } from './data/portfolio';

const OBSERVED_SECTIONS: SectionId[] = ['inicio', 'projetos', 'sobre', 'stack', 'contato'];

export default function App() {
  const [activeSection, setActiveSection] = useState<SectionId>('inicio');
  const [activeProjectIndex, setActiveProjectIndex] = useState(0);
  const [modalProjectIndex, setModalProjectIndex] = useState<number | null>(null);

  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return;

    const elements = OBSERVED_SECTIONS.map((id) => document.getElementById(id)).filter(
      (el): el is HTMLElement => el !== null,
    );

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible.length > 0) {
          setActiveSection(visible[0].target.id as SectionId);
        }
      },
      {
        rootMargin: '-35% 0px -45% 0px',
        threshold: [0.1, 0.25, 0.5],
      },
    );

    elements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  const handleCloseModal = useCallback(() => {
    setModalProjectIndex(null);
  }, []);

  const handleNavigateModal = useCallback((nextIndex: number) => {
    setModalProjectIndex(nextIndex);
    setActiveProjectIndex(nextIndex);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-canvas text-ink">
        <ScrollProgressBar />

        <a
          href="#conteudo-principal"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[70] focus:rounded-full focus:bg-deep-purple focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white focus:shadow-soft"
        >
          Pular para o conteúdo
        </a>

        <Header activeSection={activeSection} />

        <main id="conteudo-principal">
          <HeroSection />
          <ProjectShowcase
            activeIndex={activeProjectIndex}
            onChangeIndex={setActiveProjectIndex}
            onOpenDetails={setModalProjectIndex}
          />
          <AboutSection />
          <StackSection />
          <ContactSection />
        </main>

        <Footer />

        <ProjectModal
          projectIndex={modalProjectIndex}
          onClose={handleCloseModal}
          onNavigate={handleNavigateModal}
        />
      </div>
    </MotionConfig>
  );
}
