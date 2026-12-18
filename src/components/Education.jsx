import React from 'react';
import { motion } from 'framer-motion';
import { PROFILE } from '../data/profile';
import Icon3D from './Icon3D';
import './Education.css';

export default function Education({ reducedMotion }) {
  const revealProps = (delay = 0) =>
    reducedMotion
      ? {}
      : {
          initial: { opacity: 0, y: 24 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true, amount: 0.25 },
          transition: { duration: 0.65, delay, ease: [0.16, 1, 0.3, 1] },
        };

  return (
    <section id="education" className="section education-section">
      <div className="container">
        <motion.div className="section-header" {...revealProps()}>
          <span className="section-eyebrow">
            <Icon3D name="education" size={20} alt="" />
            <span>02 · Academic Journey</span>
          </span>
          <h2 className="section-title">
            Education <span>Timeline</span>
          </h2>
        </motion.div>

        <div className="edu-timeline">
          <div className="edu-timeline__rail" aria-hidden="true" />
          {PROFILE.education.map((edu, index) => (
            <motion.article
              key={edu.institution}
              className={`edu-item ${edu.current ? 'edu-item--current' : ''}`}
              {...revealProps(index * 0.08)}
            >
              <div className="edu-item__node" aria-hidden="true">
                <Icon3D name="education" size={22} alt="" />
              </div>

              <div className="edu-item__card glass-card">
                <div className="edu-item__top">
                  <span className="edu-item__level">{edu.level}</span>
                  <span className="edu-item__period">{edu.period}</span>
                </div>
                <h3 className="edu-item__school">{edu.institution}</h3>
                {edu.detail && <p className="edu-item__detail">{edu.detail}</p>}
                {edu.location && (
                  <p className="edu-item__location">
                    <Icon3D name="location" size={16} alt="" />
                    <span>{edu.location}</span>
                  </p>
                )}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
