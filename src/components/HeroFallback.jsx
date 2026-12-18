import React from 'react';
import { PROFILE } from '../data/profile';

/**
 * Pure CSS/SVG monochrome blue fallback rendered when WebGL is unavailable
 * or while the lazy 3D scene is loading.
 */
export default function HeroFallback() {
  return (
    <div className="hero-fallback" aria-hidden="true">
      <div className="hero-fallback__glow" />
      <div className="hero-fallback__orb hero-fallback__orb--one" />
      <div className="hero-fallback__orb hero-fallback__orb--two" />
      <div className="hero-fallback__orb hero-fallback__orb--three" />
      <div className="hero-fallback__stage">
        <span className="hero-fallback__word">{PROFILE.hero3DText}</span>
      </div>
      <div className="hero-fallback__floor" />
    </div>
  );
}
