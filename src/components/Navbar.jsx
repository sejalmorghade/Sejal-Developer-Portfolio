import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Download, Menu, X } from 'lucide-react';
import { navLinks, profile } from '../data/portfolioData';
import '../styles/Navbar.css';

export default function Navbar({ onResumeClick }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 32);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const sections = navLinks
      .map((item) => document.getElementById(item.id))
      .filter(Boolean);

    if (!sections.length) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: '-32% 0px -56% 0px', threshold: 0 }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  const handleResume = (e) => {
    setIsMenuOpen(false);
    if (!profile.resumeUrl) {
      e.preventDefault();
      onResumeClick();
    }
  };

  return (
    <header className={`navbar ${isScrolled ? 'navbar--scrolled' : ''}`}>
      <div className="editorial-container navbar__inner">
        <a href="#home" className="navbar__brand" aria-label={`${profile.brand} home`}>
          {profile.brand}
          <span className="navbar__brand-dot" aria-hidden="true" />
        </a>

        <button
          type="button"
          className="navbar__toggle"
          aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={isMenuOpen}
          aria-controls="primary-navigation"
          onClick={() => setIsMenuOpen((v) => !v)}
        >
          {isMenuOpen ? <X size={18} strokeWidth={1.6} /> : <Menu size={18} strokeWidth={1.6} />}
        </button>

        <nav
          id="primary-navigation"
          className={`navbar__nav ${isMenuOpen ? 'navbar__nav--open' : ''}`}
          aria-label="Primary navigation"
        >
          <ul className="navbar__links">
            {navLinks.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    className={`navbar__link ${isActive ? 'navbar__link--active' : ''}`}
                    aria-current={isActive ? 'page' : undefined}
                    onClick={() => setIsMenuOpen(false)}
                  >
                    {link.label}
                    {isActive && (
                      <motion.span
                        className="navbar__link-indicator"
                        layoutId="nav-active-underline"
                        transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                      />
                    )}
                  </a>
                </li>
              );
            })}
          </ul>

          <a
            href={profile.resumeUrl || '#contact'}
            download={Boolean(profile.resumeUrl)}
            className="navbar__resume"
            onClick={handleResume}
          >
            <Download size={13} strokeWidth={1.8} aria-hidden="true" />
            Resume
          </a>
        </nav>
      </div>
    </header>
  );
}
