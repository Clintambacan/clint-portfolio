import React, { useEffect, useState } from 'react';
import { PROFILE } from '../data/profile';
import Icon3D from './Icon3D';
import './Navbar.css';

const NAV_LINKS = [
  { label: 'Home', href: '#top', icon: 'home' },
  { label: 'About', href: '#about', icon: 'about' },
  { label: 'Education', href: '#education', icon: 'education' },
  { label: 'Skills', href: '#skills', icon: 'skills' },
  { label: 'Projects', href: '#projects', icon: 'projects' },
  { label: 'Trainings', href: '#trainings', icon: 'trainings' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleLinkClick = () => setMenuOpen(false);

  return (
    <header className={`site-nav ${scrolled ? 'site-nav--scrolled' : ''}`}>
      <div className="container site-nav__inner">
        <a href="#top" className="site-nav__brand" aria-label="Clint Hazael D. Tambacan Home">
          <Icon3D name="logo-3d" size={32} loading="eager" alt="" />
          <span>{PROFILE.shortBrand}</span>
        </a>

        <nav className="site-nav__links" aria-label="Primary navigation">
          {NAV_LINKS.map((item) => (
            <a key={item.href} href={item.href} className="site-nav__link">
              <Icon3D name={item.icon} size={16} loading="eager" alt="" className="site-nav__link-icon" />
              <span>{item.label}</span>
            </a>
          ))}
        </nav>

        <div className="site-nav__actions">
          <a href="#contact" className="pill-btn pill-btn--sm site-nav__cta">
            <Icon3D name="contact-mail" size={16} loading="eager" alt="" />
            <span>Contact</span>
          </a>
          <button
            type="button"
            className="site-nav__burger"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-drawer"
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            <Icon3D name={menuOpen ? 'close' : 'menu'} size={20} loading="eager" alt="" />
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <div
        id="mobile-nav-drawer"
        className={`mobile-drawer ${menuOpen ? 'mobile-drawer--open' : ''}`}
        aria-hidden={!menuOpen}
      >
        <nav className="mobile-drawer__nav" aria-label="Mobile navigation">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="mobile-drawer__link"
              tabIndex={menuOpen ? 0 : -1}
              onClick={handleLinkClick}
            >
              <Icon3D name={item.icon} size={20} loading="eager" alt="" />
              <span>{item.label}</span>
            </a>
          ))}
          <a
            href="#contact"
            className="pill-btn pill-btn--primary mobile-drawer__cta"
            tabIndex={menuOpen ? 0 : -1}
            onClick={handleLinkClick}
          >
            <Icon3D name="contact-mail" size={18} loading="eager" alt="" />
            <span>Contact Me</span>
          </a>
        </nav>
      </div>
    </header>
  );
}
