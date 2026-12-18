import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Check, Copy, Download, Send } from 'lucide-react';
import { PROFILE, SOCIAL_LINKS } from '../data/profile';
import Icon3D from './Icon3D';
import './Contact.css';

export default function Contact({ reducedMotion }) {
  const [copiedKey, setCopiedKey] = useState('');

  const copyValue = async (key, text) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      setTimeout(() => setCopiedKey(''), 1800);
    } catch {
      // Clipboard API unavailable in restricted contexts
    }
  };

  const hasSocials = Boolean(SOCIAL_LINKS.github || SOCIAL_LINKS.linkedin);

  const revealProps = reducedMotion
    ? {}
    : {
        initial: { opacity: 0, y: 24 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true, amount: 0.2 },
        transition: { duration: 0.65, ease: [0.16, 1, 0.3, 1] },
      };

  return (
    <section id="contact" className="section contact-section">
      <div className="container">
        <motion.div className="contact-shell glass-card" {...revealProps}>
          <div className="contact-shell__glow" aria-hidden="true" />

          <div className="contact-shell__head">
            <span className="section-eyebrow">
              <Icon3D name="contact-mail" size={20} alt="" />
              <span>06 · Get In Touch</span>
            </span>
            <h2 className="section-title">
              Let&apos;s Connect &amp; <span>Build Together</span>
            </h2>
            <p className="section-subtitle">
              Open to internship opportunities, IT collaborations, web system development, and
              emerging technology projects.
            </p>
          </div>

          <div className="contact-cards">
            <div className="contact-card">
              <div className="contact-card__icon" aria-hidden="true">
                <Icon3D name="contact-mail" size={26} alt="" />
              </div>
              <div className="contact-card__body">
                <span className="contact-card__label">Email</span>
                <a href={`mailto:${PROFILE.contact.email}`} className="contact-card__value">
                  {PROFILE.contact.email}
                </a>
              </div>
              <button
                type="button"
                className="contact-copy-btn"
                onClick={() => copyValue('email', PROFILE.contact.email)}
                aria-label="Copy email address"
              >
                {copiedKey === 'email' ? <Check size={15} /> : <Copy size={15} />}
              </button>
            </div>

            <div className="contact-card">
              <div className="contact-card__icon" aria-hidden="true">
                <Icon3D name="phone" size={26} alt="" />
              </div>
              <div className="contact-card__body">
                <span className="contact-card__label">Phone</span>
                <a href={`tel:${PROFILE.contact.phone}`} className="contact-card__value">
                  {PROFILE.contact.phone}
                </a>
              </div>
              <button
                type="button"
                className="contact-copy-btn"
                onClick={() => copyValue('phone', PROFILE.contact.phone)}
                aria-label="Copy phone number"
              >
                {copiedKey === 'phone' ? <Check size={15} /> : <Copy size={15} />}
              </button>
            </div>

            <div className="contact-card">
              <div className="contact-card__icon" aria-hidden="true">
                <Icon3D name="location" size={26} alt="" />
              </div>
              <div className="contact-card__body">
                <span className="contact-card__label">Location</span>
                <span className="contact-card__value">{PROFILE.contact.location}</span>
              </div>
            </div>
          </div>

          <div className="contact-actions">
            <a
              href={`mailto:${PROFILE.contact.email}?subject=Hello%20Clint%20%E2%80%94%20Portfolio%20Inquiry`}
              className="pill-btn pill-btn--primary"
            >
              <Send size={16} aria-hidden="true" />
              <span>Send an Email</span>
            </a>

            {PROFILE.cvUrl && (
              <a
                href={PROFILE.cvUrl}
                download={PROFILE.cvFileName}
                className="pill-btn"
              >
                <Download size={16} aria-hidden="true" />
                <span>Download CV</span>
              </a>
            )}

            {hasSocials && (
              <div className="contact-socials" aria-label="Social profiles">
                {SOCIAL_LINKS.github && (
                  <a
                    href={SOCIAL_LINKS.github}
                    target="_blank"
                    rel="noreferrer"
                    className="pill-btn"
                    aria-label="GitHub profile"
                  >
                    <Icon3D name="github" size={20} alt="" />
                    <span>GitHub</span>
                  </a>
                )}
                {SOCIAL_LINKS.linkedin && (
                  <a
                    href={SOCIAL_LINKS.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="pill-btn"
                    aria-label="LinkedIn profile"
                  >
                    <Icon3D name="linkedin" size={20} alt="" />
                    <span>LinkedIn</span>
                  </a>
                )}
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
