import React from 'react';
import { ArrowUp } from 'lucide-react';
import { profile } from '../data/portfolioData';
import '../styles/Footer.css';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="editorial-container footer__inner">
        <a href="#home" className="footer__brand" aria-label={`${profile.brand} home`}>
          {profile.brand}
        </a>

        <p className="footer__copy">
          &copy; {year} {profile.name}. Crafted with React, Motion &amp; GSAP.
        </p>

        <a href="#home" className="footer__top-btn">
          Back to top
          <ArrowUp size={13} strokeWidth={1.85} aria-hidden="true" />
        </a>
      </div>
    </footer>
  );
}
