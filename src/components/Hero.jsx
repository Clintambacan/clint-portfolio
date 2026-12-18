import React, { Component, Suspense, lazy, useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { PROFILE } from '../data/profile';
import { useWebGLSupport } from '../hooks/useWebGLSupport';
import HeroFallback from './HeroFallback';
import Icon3D from './Icon3D';
import './Hero.css';

const HeroScene3D = lazy(() => import('./HeroScene3D'));

class SceneErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch() {
    this.props.onReady?.();
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

export default function Hero({ reducedMotion, onSceneReady }) {
  const webglSupported = useWebGLSupport();
  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth < 768 : false
  );

  useEffect(() => {
    const onResize = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener('resize', onResize, { passive: true });
    return () => window.removeEventListener('resize', onResize);
  }, []);

  useEffect(() => {
    if (!webglSupported) {
      onSceneReady?.();
    }
  }, [webglSupported, onSceneReady]);

  return (
    <section id="top" className="hero" aria-label="Introduction">
      {/* Background 3D Canvas or Static Fallback */}
      <div className="hero__canvas-wrap">
        {webglSupported ? (
          <SceneErrorBoundary fallback={<HeroFallback />} onReady={onSceneReady}>
            <Suspense fallback={<HeroFallback />}>
              <HeroScene3D
                isMobile={isMobile}
                reducedMotion={reducedMotion}
                onReady={onSceneReady}
              />
            </Suspense>
          </SceneErrorBoundary>
        ) : (
          <HeroFallback />
        )}
      </div>

      {/* Subtle atmospheric vignette for legible typography */}
      <div className="hero__vignette" aria-hidden="true" />

      {/* Foreground Content */}
      <div className="container hero__overlay">
        <motion.div
          className="hero__top-tag"
          initial={reducedMotion ? false : { opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.15 }}
        >
          <span className="hero__eyebrow">{PROFILE.heroEyebrow}</span>
        </motion.div>

        <motion.div
          className="hero__bottom"
          initial={reducedMotion ? false : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="hero__identity">
            <p className="hero__degree">{PROFILE.yearLevel} · Northern Bukidnon State College</p>
            <h1 className="hero__name">{PROFILE.name}</h1>
            <p className="hero__role">{PROFILE.title}</p>
          </div>

          <div className="hero__actions">
            <a href="#projects" className="pill-btn pill-btn--primary">
              <Icon3D name="projects" size={18} loading="eager" alt="" />
              <span>View Projects</span>
            </a>
            {PROFILE.cvUrl && (
              <a
                href={PROFILE.cvUrl}
                download={PROFILE.cvFileName}
                className="pill-btn"
              >
                <Icon3D name="trainings" size={18} loading="eager" alt="" />
                <span>Download CV</span>
              </a>
            )}
            <a href="#contact" className="pill-btn">
              <Icon3D name="contact-mail" size={18} loading="eager" alt="" />
              <span>Contact Me</span>
            </a>
          </div>
        </motion.div>

        <a href="#about" className="hero__scroll" aria-label="Scroll to About section">
          <span>Scroll</span>
          <Icon3D name="scroll-down" size={20} loading="eager" float={!reducedMotion} alt="" />
        </a>
      </div>
    </section>
  );
}
