import React from 'react';
import { motion } from 'framer-motion';
import { aboutParagraphs, education } from '../data/portfolioData';
import EditorialHeading from './EditorialHeading';
import '../styles/About.css';

const easeEditorial = [0.16, 1, 0.3, 1];

export default function About() {
  return (
    <section id="about" className="editorial-section about" aria-labelledby="about-heading">
      <div className="editorial-container">
        <div className="about__header">
          <div>
            <p className="eyebrow" style={{ marginBottom: '1.1rem' }}>
              <span className="eyebrow__line" aria-hidden="true" />
              01 &mdash; About
            </p>
            <EditorialHeading
              as="h2"
              text="Engineering with clarity and craft"
              accentWord="clarity"
              className="about__title"
            />
          </div>
          <span className="about__index" aria-hidden="true">
            Profile / 2026
          </span>
        </div>

        <div className="about__grid">
          <motion.aside
            className="about__aside"
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.8, ease: easeEditorial }}
          >
            <p className="about__manifesto">
              &ldquo;Clean structure underneath. Calm, purposeful interfaces on top.&rdquo;
            </p>

            <div className="about__facts">
              <div className="about__fact">
                <span className="about__fact-label">Degree</span>
                <span className="about__fact-val">
                  {education.degree} &mdash; {education.field}
                </span>
              </div>
              <div className="about__fact">
                <span className="about__fact-label">University</span>
                <span className="about__fact-val">{education.institution}</span>
              </div>
              <div className="about__fact">
                <span className="about__fact-label">Duration</span>
                <span className="about__fact-val">{education.years}</span>
              </div>
            </div>
          </motion.aside>

          <motion.div
            className="about__body"
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.85, delay: 0.12, ease: easeEditorial }}
          >
            {aboutParagraphs.map((paragraph, idx) => (
              <p
                key={idx}
                className={`about__paragraph ${idx === 0 ? 'about__paragraph--lead' : ''}`}
              >
                {paragraph}
              </p>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
