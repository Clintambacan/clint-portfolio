import React, { useCallback, useEffect, useState } from 'react';
import { usePrefersReducedMotion } from './hooks/usePrefersReducedMotion';
import { useSmoothScroll } from './hooks/useSmoothScroll';
import LoadingScreen from './components/LoadingScreen';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Education from './components/Education';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Trainings from './components/Trainings';
import Contact from './components/Contact';
import Footer from './components/Footer';
import LightboxModal from './components/LightboxModal';

export default function App() {
  const reducedMotion = usePrefersReducedMotion();
  useSmoothScroll(reducedMotion);

  const [isLoading, setIsLoading] = useState(!reducedMotion);
  const [lightboxItem, setLightboxItem] = useState(null);

  const handleSceneReady = useCallback(() => {
    setIsLoading(false);
  }, []);

  // Safety fallback so the loading screen never blocks longer than 1.4s
  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 1400);
    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      <a href="#main-content" className="skip-link">
        Skip to content
      </a>

      <LoadingScreen isVisible={isLoading} />
      <Navbar />

      <main id="main-content">
        <Hero reducedMotion={reducedMotion} onSceneReady={handleSceneReady} />
        <About reducedMotion={reducedMotion} onOpenLightbox={setLightboxItem} />
        <Education reducedMotion={reducedMotion} />
        <Skills reducedMotion={reducedMotion} />
        <Projects reducedMotion={reducedMotion} onOpenLightbox={setLightboxItem} />
        <Trainings reducedMotion={reducedMotion} onOpenLightbox={setLightboxItem} />
        <Contact reducedMotion={reducedMotion} />
      </main>

      <Footer />

      <LightboxModal item={lightboxItem} onClose={() => setLightboxItem(null)} />
    </>
  );
}
