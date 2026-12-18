import React from 'react';
import { motion } from 'framer-motion';
import {
  SiPhp,
  SiHtml5,
  SiJavascript,
  SiBootstrap,
  SiMysql,
  SiSupabase,
  SiGit,
  SiGithub,
  SiXampp,
} from 'react-icons/si';
import { FaCss3Alt, FaFileWord, FaFilePowerpoint } from 'react-icons/fa';
import { VscVscode } from 'react-icons/vsc';
import { SKILL_GROUPS } from '../data/skills';
import Icon3D from './Icon3D';
import './Skills.css';

const CATEGORY_3D_ICONS = {
  'programming-web': 'web-dev',
  database: 'database',
  tools: 'tools',
  other: 'responsive',
};

// Accurate, sharp technology brand icons via react-icons (Step 6)
const TECH_BRAND_ICONS = {
  PHP: SiPhp,
  HTML: SiHtml5,
  CSS: FaCss3Alt,
  JavaScript: SiJavascript,
  Bootstrap: SiBootstrap,
  MySQL: SiMysql,
  Supabase: SiSupabase,
  'Visual Studio Code': VscVscode,
  XAMPP: SiXampp,
  Git: SiGit,
  GitHub: SiGithub,
  'Microsoft Word': FaFileWord,
  'Microsoft PowerPoint': FaFilePowerpoint,
};

// 3D competency icons for "Other" skills
const COMPETENCY_3D_ICONS = {
  'Responsive Web Design': 'responsive',
  'Database Design and Management': 'database',
  'CRUD Operations': 'web-dev',
  'System Development': 'projects',
  'Basic IoT Development': 'iot',
  'Software Testing and Debugging': 'testing',
};

export default function Skills({ reducedMotion }) {
  const revealProps = (delay = 0) =>
    reducedMotion
      ? {}
      : {
          initial: { opacity: 0, y: 24 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true, amount: 0.18 },
          transition: { duration: 0.65, delay, ease: [0.16, 1, 0.3, 1] },
        };

  return (
    <section id="skills" className="section skills-section">
      <div className="container">
        <motion.div className="section-header" {...revealProps()}>
          <span className="section-eyebrow">
            <Icon3D name="skills" size={20} alt="" />
            <span>03 · Technical Capabilities</span>
          </span>
          <h2 className="section-title">
            Skills &amp; <span>Stack</span>
          </h2>
          <p className="section-subtitle">
            Technologies, tools, and engineering fundamentals applied across web systems, databases,
            and IoT prototypes.
          </p>
        </motion.div>

        <div className="skills-grid">
          {SKILL_GROUPS.map((group, idx) => {
            const groupIcon = CATEGORY_3D_ICONS[group.id] || 'skills';
            return (
              <motion.article
                key={group.id}
                className="skill-card glass-card"
                {...revealProps(idx * 0.08)}
              >
                <div className="skill-card__glow" aria-hidden="true" />
                <div className="skill-card__header">
                  <div className="skill-card__icon" aria-hidden="true">
                    <Icon3D name={groupIcon} size={36} float={!reducedMotion} alt="" />
                  </div>
                  <div>
                    <h3 className="skill-card__title">{group.category}</h3>
                    <p className="skill-card__sub">{group.subtitle}</p>
                  </div>
                </div>

                <div className="skill-chips">
                  {group.items.map((item) => {
                    const BrandIcon = TECH_BRAND_ICONS[item.name];
                    const compIconName = COMPETENCY_3D_ICONS[item.name];

                    return (
                      <div key={item.name} className="skill-chip">
                        {BrandIcon && (
                          <BrandIcon
                            className="skill-chip__brand-icon"
                            size={16}
                            aria-hidden="true"
                          />
                        )}
                        {!BrandIcon && compIconName && (
                          <Icon3D name={compIconName} size={18} alt="" />
                        )}
                        <span className="skill-chip__name">{item.name}</span>
                        {item.badge ? (
                          <span className="skill-chip__badge">{item.badge}</span>
                        ) : (
                          <span className="skill-chip__meta">{item.level}</span>
                        )}
                      </div>
                    );
                  })}
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
