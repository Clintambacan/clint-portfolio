import React from 'react';
import { motion } from 'framer-motion';
import { Download, Sparkles, ZoomIn } from 'lucide-react';
import { PROFILE } from '../data/profile';
import Icon3D from './Icon3D';
import './About.css';

export default function About({ reducedMotion, onOpenLightbox }) {
  const revealProps = reducedMotion
    ? {}
    : {
        initial: { opacity: 0, y: 26 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true, amount: 0.2 },
        transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] },
      };

  return (
    <section id="about" className="section about-section">
      <div className="container">
        <motion.div className="section-header" {...revealProps}>
          <span className="section-eyebrow">
            <Icon3D name="about" size={20} alt="" />
            <span>01 · About Me</span>
          </span>
          <h2 className="section-title">
            Building Practical <span>Digital Solutions</span>
          </h2>
        </motion.div>

        <div className="about-grid">
          {/* Portrait Column */}
          <motion.div className="about-portrait-wrap" {...revealProps}>
            <div className="about-portrait-card glass-card">
              <div className="about-portrait-frame">
                <img
                  src={PROFILE.profileImage}
                  alt={PROFILE.profileImageAlt}
                  loading="lazy"
                />
              </div>
              <div className="about-portrait-footer">
                <span className="about-badge">
                  <Sparkles size={14} aria-hidden="true" />
                  {PROFILE.yearLevel}
                </span>
                <span className="about-location">
                  <Icon3D name="location" size={18} alt="" />
                  <span>Libona, Bukidnon</span>
                </span>
              </div>
            </div>
          </motion.div>

          {/* Bio & Personal Info Column */}
          <motion.div className="about-content" {...revealProps}>
            <div className="about-intro glass-card">
              <div className="about-intro__top">
                <div className="about-intro__label">
                  <Icon3D name="about" size={20} alt="" />
                  <span>Introduction</span>
                </div>
                {PROFILE.cvUrl && (
                  <a
                    href={PROFILE.cvUrl}
                    download={PROFILE.cvFileName}
                    className="pill-btn pill-btn--sm pill-btn--primary"
                  >
                    <Download size={14} aria-hidden="true" />
                    <span>Download CV (PDF)</span>
                  </a>
                )}
              </div>
              <p className="about-intro__text">{PROFILE.intro}</p>
            </div>

            <div className="about-details" aria-label="Personal details">
              {PROFILE.personalDetails.map((item) => (
                <div key={item.label} className="about-detail-item glass-card">
                  <span className="about-detail-item__label">{item.label}</span>
                  <span className="about-detail-item__value">{item.value}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Competition Achievement Highlight Strip */}
        {PROFILE.achievements?.length > 0 && (
          <motion.div className="about-achievements" {...revealProps}>
            <div className="about-achievements__header">
              <div className="about-achievements__title">
                <Icon3D name="competition" size={24} float={!reducedMotion} alt="" />
                <h3>Competition &amp; Campus Highlights</h3>
              </div>
              <p className="about-achievements__sub">
                BukCodenon 2: Tech Arena — Inter-Campus Technology Competition (Sept. 24, 2026)
              </p>
            </div>

            <div className="achievement-strip">
              {PROFILE.achievements.map((photo) => (
                <button
                  key={photo.id}
                  type="button"
                  className="achievement-thumb glass-card"
                  onClick={() => onOpenLightbox(photo)}
                  aria-label={`View photo: ${photo.title}`}
                >
                  <img src={photo.image} alt={photo.alt} loading="lazy" />
                  <span className="achievement-thumb__overlay">
                    <ZoomIn size={16} aria-hidden="true" />
                    <span>{photo.title}</span>
                  </span>
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </div>
    </section>
  );
}
