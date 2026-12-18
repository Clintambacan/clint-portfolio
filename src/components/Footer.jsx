import React from 'react';
import { PROFILE, SOCIAL_LINKS } from '../data/profile';
import Icon3D from './Icon3D';
import './Footer.css';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="container site-footer__inner">
        <div className="site-footer__brand">
          <a href="#top" className="site-footer__logo">
            <span className="site-footer__logo-badge" aria-hidden="true">
              <Icon3D name="logo-flat" size={24} alt="" />
            </span>
            <span>{PROFILE.shortBrand}</span>
          </a>
          <p className="site-footer__meta">
            © {year} {PROFILE.name}. Built with React, Vite &amp; Three.js.
          </p>
        </div>

        <nav className="site-footer__links" aria-label="Footer navigation">
          <a href="#about">About</a>
          <a href="#education">Education</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#trainings">Trainings</a>
        </nav>

        <div className="site-footer__actions">
          {SOCIAL_LINKS.github && (
            <a
              href={SOCIAL_LINKS.github}
              target="_blank"
              rel="noreferrer"
              className="footer-icon-btn"
              aria-label="GitHub"
            >
              <Icon3D name="github" size={20} alt="" />
            </a>
          )}
          {SOCIAL_LINKS.linkedin && (
            <a
              href={SOCIAL_LINKS.linkedin}
              target="_blank"
              rel="noreferrer"
              className="footer-icon-btn"
              aria-label="LinkedIn"
            >
              <Icon3D name="linkedin" size={20} alt="" />
            </a>
          )}
          <a href={`mailto:${PROFILE.contact.email}`} className="pill-btn pill-btn--sm">
            <Icon3D name="contact-mail" size={16} alt="" />
            <span>Contact</span>
          </a>
        </div>
      </div>
    </footer>
  );
}
