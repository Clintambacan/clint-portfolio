import React, { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { Award, FileCheck2 } from 'lucide-react';
import { TRAININGS } from '../data/trainings';
import Icon3D from './Icon3D';
import './Trainings.css';

const VENUE_FILTERS = [
  { id: 'all', label: 'All (12)' },
  { id: 'Google Meet', label: 'Google Meet' },
  { id: 'Zoom Meeting', label: 'Zoom Meeting' },
  { id: 'Northern Bukidnon State College', label: 'NBSC Campus' },
];

export default function Trainings({ reducedMotion, onOpenLightbox }) {
  const [activeFilter, setActiveFilter] = useState('all');

  const filtered = useMemo(() => {
    if (activeFilter === 'all') return TRAININGS;
    return TRAININGS.filter((item) => item.venue === activeFilter);
  }, [activeFilter]);

  const revealProps = reducedMotion
    ? {}
    : {
        initial: { opacity: 0, y: 20 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true, amount: 0.15 },
        transition: { duration: 0.55, ease: [0.16, 1, 0.3, 1] },
      };

  return (
    <section id="trainings" className="section trainings-section">
      <div className="container">
        <motion.div className="section-header" {...revealProps}>
          <span className="section-eyebrow">
            <Icon3D name="trainings" size={20} alt="" />
            <span>05 · Continuous Learning (2026)</span>
          </span>
          <h2 className="section-title">
            Conferences, Trainings <span>&amp; Seminars</span>
          </h2>
          <p className="section-subtitle">
            Twelve cybersecurity, IoT, AI, software development, and campus technology events
            attended in 2026 — ordered chronologically, with certificate previews where available.
          </p>
        </motion.div>

        <div className="trainings-filters" role="tablist" aria-label="Filter trainings by venue">
          {VENUE_FILTERS.map((filter) => (
            <button
              key={filter.id}
              type="button"
              role="tab"
              aria-selected={activeFilter === filter.id}
              className={`filter-pill ${activeFilter === filter.id ? 'filter-pill--active' : ''}`}
              onClick={() => setActiveFilter(filter.id)}
            >
              {filter.label}
            </button>
          ))}
        </div>

        <div className="trainings-grid">
          {filtered.map((item) => (
            <motion.article
              key={item.id}
              className="training-card glass-card"
              layout={!reducedMotion}
              {...revealProps}
            >
              <div className="training-card__top">
                <div className="training-card__badges-left">
                  <div className="date-badge" aria-label={item.date}>
                    <span className="date-badge__month">{item.month}</span>
                    <span className="date-badge__day">{item.day}</span>
                  </div>
                  {item.iconName && (
                    <div className="training-topic-icon" aria-hidden="true">
                      <Icon3D name={item.iconName} size={32} alt="" />
                    </div>
                  )}
                </div>

                <div className="training-card__tags">
                  <span className="training-type">{item.type}</span>
                  {item.highlight && (
                    <span className="training-highlight">
                      <Award size={12} aria-hidden="true" />
                      {item.highlight}
                    </span>
                  )}
                </div>
              </div>

              <h3 className="training-card__title">{item.title}</h3>

              <div className="training-card__meta">
                <span className="training-card__venue">
                  <Icon3D name="location" size={15} alt="" />
                  <span>{item.venue}</span>
                </span>
                <span className="training-card__date-full">
                  <Icon3D name="calendar-check" size={15} alt="" />
                  <span>{item.date}</span>
                </span>
              </div>

              {item.organizer && (
                <p className="training-card__org">Organized by {item.organizer}</p>
              )}

              {item.image && (
                <button
                  type="button"
                  className="training-cert-btn"
                  onClick={() => onOpenLightbox(item)}
                  aria-label={`View certificate or photo for ${item.title}`}
                >
                  <img src={item.image} alt={item.imageAlt || item.title} loading="lazy" />
                  <span className="training-cert-btn__label">
                    <FileCheck2 size={14} aria-hidden="true" />
                    <span>View Certificate / Photo</span>
                    <Icon3D name="external-link" size={14} alt="" />
                  </span>
                </button>
              )}
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
