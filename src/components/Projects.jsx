import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Activity,
  CheckCircle2,
  Cpu,
  FolderGit2,
  Thermometer,
  ZoomIn,
} from 'lucide-react';
import { PROJECTS } from '../data/projects';
import Icon3D from './Icon3D';
import './Projects.css';

function ProjectVisual({ project, reducedMotion, onOpenLightbox }) {
  if (project.image) {
    const primaryItem = project.gallery?.[1] ||
      project.gallery?.[0] || {
        title: project.title,
        event: project.organization,
        image: project.image,
        alt: project.imageAlt || project.title,
      };

    return (
      <div className="project-visual-stack">
        <button
          type="button"
          className="project-preview__img-wrap"
          onClick={() => onOpenLightbox?.(primaryItem)}
          aria-label={`Enlarge project photo: ${project.title}`}
        >
          <img src={project.image} alt={project.imageAlt || project.title} loading="lazy" />
          <span className="project-preview__badge-3d" aria-hidden="true">
            <Icon3D
              name={project.previewType === 'cyims' ? 'project-cyims' : 'project-esp32'}
              size={46}
              float={!reducedMotion}
              alt=""
            />
          </span>
          <span className="project-preview__zoom">
            <ZoomIn size={14} aria-hidden="true" />
            <span>View Photo</span>
          </span>
        </button>

        {project.gallery?.length > 0 && (
          <div className="project-gallery-strip" aria-label="Capstone defense and client photos">
            {project.gallery.map((item) => (
              <button
                key={item.id}
                type="button"
                className="project-gallery-thumb"
                onClick={() => onOpenLightbox?.(item)}
                aria-label={`View photo: ${item.title}`}
              >
                <img src={item.image} alt={item.alt} loading="lazy" />
                <span className="project-gallery-thumb__cap">{item.title}</span>
              </button>
            ))}
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="project-mockup">
      <div className="project-mockup__bar" aria-hidden="true">
        <span className="dot" />
        <span className="dot" />
        <span className="dot" />
        <span className="project-mockup__url">esp32-monitor.local/dashboard</span>
      </div>
      <div className="project-mockup__body">
        <div className="project-mockup__hero-emblem">
          <Icon3D
            name="project-esp32"
            size={84}
            sizeVariant="lg"
            float={!reducedMotion}
            alt="ESP32 DHT11 IoT temperature and humidity sensor 3D icon"
          />
        </div>
        <div className="mockup-row" aria-hidden="true">
          <div className="mockup-stat">
            <Thermometer size={15} />
            <div>
              <span className="mockup-stat__label">DHT11 Temp</span>
              <strong className="mockup-stat__val">Live Telemetry</strong>
            </div>
          </div>
          <div className="mockup-stat">
            <Cpu size={15} />
            <div>
              <span className="mockup-stat__label">Hardware</span>
              <strong className="mockup-stat__val">ESP32 Wi-Fi</strong>
            </div>
          </div>
        </div>
        <div className="mockup-panel" aria-hidden="true">
          <div className="mockup-wave-head">
            <span className="mockup-panel__tag">
              <Activity size={12} /> PHP / MySQL Stream
            </span>
            <span className="mockup-live-pill">Active</span>
          </div>
          <svg className="mockup-wave" viewBox="0 0 260 56" fill="none">
            <path
              d="M0 38 C 28 38, 36 16, 62 18 C 88 20, 96 44, 124 36 C 152 28, 162 10, 190 16 C 218 22, 232 34, 260 20"
              stroke="url(#waveGrad)"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
            <defs>
              <linearGradient id="waveGrad" x1="0" y1="0" x2="260" y2="0" gradientUnits="userSpaceOnUse">
                <stop stopColor="#2A2CFF" />
                <stop offset="1" stopColor="#A0D2E7" />
              </linearGradient>
            </defs>
          </svg>
        </div>
      </div>
    </div>
  );
}

function ProjectCard({ project, index, reducedMotion, onOpenLightbox }) {
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, gx: 50, gy: 50 });

  const handleMouseMove = (e) => {
    if (reducedMotion || window.innerWidth < 768) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    setTilt({
      rx: (0.5 - y) * 8,
      ry: (x - 0.5) * 10,
      gx: x * 100,
      gy: y * 100,
    });
  };

  const handleMouseLeave = () => {
    setTilt({ rx: 0, ry: 0, gx: 50, gy: 50 });
  };

  const revealProps = reducedMotion
    ? {}
    : {
        initial: { opacity: 0, y: 28 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true, amount: 0.2 },
        transition: { duration: 0.7, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] },
      };

  return (
    <motion.article
      className="project-card glass-card"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transform: `perspective(1050px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
        '--gx': `${tilt.gx}%`,
        '--gy': `${tilt.gy}%`,
      }}
      {...revealProps}
    >
      <div className="project-card__spotlight" aria-hidden="true" />

      <div className="project-card__visual">
        <ProjectVisual
          project={project}
          reducedMotion={reducedMotion}
          onOpenLightbox={onOpenLightbox}
        />
      </div>

      <div className="project-card__content">
        <div className="project-card__meta">
          <span className="project-card__number">{project.number}</span>
          <span className="project-card__badge">{project.badge}</span>
        </div>

        <h3 className="project-card__title">{project.title}</h3>
        <p className="project-card__org">{project.organization}</p>
        <p className="project-card__desc">{project.description}</p>

        <ul className="project-card__highlights">
          {project.highlights.map((point) => (
            <li key={point}>
              <CheckCircle2 size={15} aria-hidden="true" />
              <span>{point}</span>
            </li>
          ))}
        </ul>

        <div className="project-card__footer">
          <div className="project-card__stack">
            {project.techStack.map((tech) => (
              <span key={tech} className="project-tech-chip">
                {tech}
              </span>
            ))}
          </div>

          {(project.repoUrl || project.liveUrl) && (
            <div className="project-card__links">
              {project.repoUrl && (
                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="pill-btn pill-btn--sm"
                >
                  <FolderGit2 size={14} aria-hidden="true" />
                  <span>Source</span>
                </a>
              )}
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="pill-btn pill-btn--sm pill-btn--primary"
                >
                  <span>Live</span>
                  <Icon3D name="external-link" size={16} alt="" />
                </a>
              )}
            </div>
          )}
        </div>
      </div>
    </motion.article>
  );
}

export default function Projects({ reducedMotion, onOpenLightbox }) {
  return (
    <section id="projects" className="section projects-section">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">
            <Icon3D name="projects" size={20} alt="" />
            <span>04 · Featured Work</span>
          </span>
          <h2 className="section-title">
            Selected <span>Projects</span>
          </h2>
          <p className="section-subtitle">
            Academic capstone and hardware-web integration builds focused on real-world utility,
            structured databases, and responsive interfaces.
          </p>
        </div>

        <div className="projects-list">
          {PROJECTS.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={index}
              reducedMotion={reducedMotion}
              onOpenLightbox={onOpenLightbox}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
