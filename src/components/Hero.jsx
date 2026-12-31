import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowDownRight, Download } from 'lucide-react';
import { floatingHeroTags, profile } from '../data/portfolioData';
import '../styles/Hero.css';

gsap.registerPlugin(ScrollTrigger);

const easeEditorial = [0.16, 1, 0.3, 1];

export default function Hero({ onResumeClick }) {
  const sectionRef = useRef(null);
  const portraitRef = useRef(null);
  const slabRef = useRef(null);
  const ghostRef = useRef(null);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return undefined;

    const mm = gsap.matchMedia();

    mm.add('(min-width: 900px)', () => {
      const ctx = gsap.context(() => {
        gsap.to(portraitRef.current, {
          yPercent: 10,
          scale: 1.04,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        });

        gsap.to(slabRef.current, {
          yPercent: -12,
          xPercent: 4,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        });

        gsap.to(ghostRef.current, {
          xPercent: 8,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        });
      }, sectionRef);

      return () => ctx.revert();
    });

    return () => mm.revert();
  }, []);

  const handleResume = (e) => {
    if (!profile.resumeUrl) {
      e.preventDefault();
      onResumeClick();
    }
  };

  return (
    <section id="home" ref={sectionRef} className="hero" aria-label="Introduction">
      <div className="hero__backdrop-slab" aria-hidden="true" />
      <span ref={ghostRef} className="hero__ghost-text" aria-hidden="true">
        Developer
      </span>

      <div className="editorial-container hero__grid">
        <div>
          <motion.div
            className="hero__status-row"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: easeEditorial }}
          >
            <span className="hero__greeting">{profile.greeting}</span>
            <span className="hero__status">
              <span className="hero__status-dot" aria-hidden="true" />
              {profile.availability}
            </span>
          </motion.div>

          <h1 className="hero__name">
            <span style={{ display: 'block', overflow: 'hidden' }}>
              <motion.span
                className="hero__name-line"
                initial={{ y: '108%' }}
                animate={{ y: '0%' }}
                transition={{ duration: 0.85, delay: 0.12, ease: easeEditorial }}
              >
                {profile.firstName}
              </motion.span>
            </span>
            <span style={{ display: 'block', overflow: 'hidden' }}>
              <motion.span
                className="hero__name-offset"
                initial={{ y: '108%' }}
                animate={{ y: '0%' }}
                transition={{ duration: 0.9, delay: 0.24, ease: easeEditorial }}
              >
                {profile.lastName}
              </motion.span>
            </span>
          </h1>

          <motion.div
            className="hero__meta-row"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.38, ease: easeEditorial }}
          >
            <p className="hero__role">{profile.headline}</p>
            <p className="hero__summary">{profile.heroSummary}</p>
          </motion.div>

          <motion.div
            className="hero__actions"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.5, ease: easeEditorial }}
          >
            <a href="#projects" className="action-btn action-btn--primary">
              View Projects
              <ArrowDownRight size={15} strokeWidth={1.9} aria-hidden="true" />
            </a>
            <a href="#contact" className="action-btn action-btn--ghost">
              Contact Me
            </a>
            <a
              href={profile.resumeUrl || '#contact'}
              download={Boolean(profile.resumeUrl)}
              className="action-btn action-btn--link"
              onClick={handleResume}
            >
              <Download size={14} strokeWidth={1.8} aria-hidden="true" />
              Download Resume
            </a>
          </motion.div>
        </div>

        <div className="hero__visual">
          <div className="hero__frame-stack">
            <div ref={slabRef} className="hero__frame-slab" aria-hidden="true" />
            <div className="hero__frame-accent" aria-hidden="true" />

            <motion.div
              ref={portraitRef}
              className="hero__portrait-mask"
              initial={{ clipPath: 'inset(100% 0% 0% 0%)', opacity: 0.4 }}
              animate={{ clipPath: 'inset(0% 0% 0% 0%)', opacity: 1 }}
              transition={{ duration: 1.05, delay: 0.2, ease: easeEditorial }}
            >
              {profile.portraitImage && (
                <img
                  src={profile.portraitImage}
                  alt={`Portrait of ${profile.name}`}
                  className="hero__portrait"
                />
              )}
            </motion.div>

            {floatingHeroTags.map((tag, index) => (
              <motion.span
                key={tag.label}
                className={`hero__float-tag hero__float-tag--${tag.pos}`}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.65,
                  delay: 0.62 + index * 0.12,
                  ease: easeEditorial,
                }}
              >
                {tag.label}
              </motion.span>
            ))}
          </div>
        </div>
      </div>

      <div className="editorial-container hero__bottom">
        <a href="#about" className="hero__scroll-cue">
          <span className="hero__scroll-track" aria-hidden="true">
            <span className="hero__scroll-runner" />
          </span>
          Scroll to explore
        </a>
        <span className="hero__bottom-note">{profile.subHeadline}</span>
      </div>
    </section>
  );
}
